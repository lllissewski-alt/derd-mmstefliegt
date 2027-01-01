// Quiz-Board: 5 Themen mit je 5 Feldern (100 bis 500 Punkte). Wer ein Feld wählt, darf zuerst antworten.
// Richtig = Feldwert. Falsch = der halbe Feldwert wird abgezogen, dann können die anderen buzzern:
// Wer zuerst buzzert, darf antworten (richtig = halber Feldwert, falsch = halber Feldwert weg, die anderen dürfen buzzern).
// Ein verstecktes Doppel-Feld: nur der Wählende antwortet und setzt selbst Punkte ein.
// Team gegen Team (L.team): p.t = 0 rot, 1 blau, L.ts = Punkte der Teams. Die Teams wählen abwechselnd, im Team geht es reihum.
// Einer antwortet, das Team schickt ihm Tipps. Liegt er falsch, darf das andere Team buzzern.
// 2 bis 6 Spieler (Teams und Fernseher: 8) in privaten Lobbys (Code oder Freund einladen). Die richtige Antwort bleibt auf dem Server.
const LG = require("./sprachen"), LANG = global.QLANG || "de";
const BU = require("./buehne"), PL = require("./platz"), mcq = require("./mcq"), themen = require("./themen"), brain = require("./brain"), judge = require("./judge");
const clean = (s, n) => String(s || "").replace(/[<>\u0000-\u001f]/g, "").trim().slice(0, n);
const FID = /^[A-Z0-9]{6,10}$/;
const VALUES = [100, 200, 300, 400, 500];
const halb = (v) => Math.round(v / 2), minus = (v) => -halb(v);   // falsch kostet nur die Hälfte
const MS = +process.env.BOARD_MS || 20000, BUZZ = +process.env.BOARD_BUZZ || 8000, BA = +process.env.BOARD_BA || 12000, TX = +process.env.BOARD_TX || 6000, REVEAL = +process.env.BOARD_REVEAL || 3200, MAXP = 6, NCAT = 5;
const CODE = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const lobbies = new Map(); LG.regCodes(LANG, (c) => lobbies.has(c), "bd");
const newCode = () => { let c; do c = Array.from({ length: 4 }, () => CODE[Math.floor(Math.random() * CODE.length)]).join(""); while (lobbies.has(c)); return c; };

const RAR = new Set(["Wer bin ich?", "Teekesselchen", "Filme schlecht erklärt", "Spiele & Bücher erklärt", "Ort gesucht", "Was passt?", "Rätsel & Zahlen", "Bilderrätsel", "Kreativ gefragt"]);
// Schulfächer und Listen: höchstens eins pro Board, wenn die Themen ausgelost werden. Selbst aussuchen geht immer.
const FACH = new Set(["Chemie & Physik", "Jahreszahlen", "Kunst & Klassik", "Sprachen & Währungen", "Hauptstädte", "Flaggen & Umrisse", "Politik & Herrscher", "Antike & Mittelalter", "Neuere Geschichte", "Erfinder & Entdecker", "Fremdsprachen", "Abkürzungen & Kennzeichen", "Wörter & Grammatik", "Götter, Sagen & Bibel", "Berge, Flüsse & Meere"]);
// Baut das Brett: 5 zufällige Themen, je 5 Fragen (Stufe steigt von oben nach unten).
function makeBoard(sel, avoid, typed) {
  const have = themen.cats(typed), pre = (sel || []).filter((c) => have.includes(c)).slice(0, NCAT);
  const rest = mcq.shuffle(have.filter((c) => !pre.includes(c))), rar = rest.filter((c) => RAR.has(c)), leicht = rest.filter((c) => !RAR.has(c)); const fach = leicht.filter((c) => FACH.has(c)), norm = leicht.filter((c) => !FACH.has(c));   // Rätsel-Themen kommen zufällig nur selten, höchstens eins pro Board
  if (fach.length && Math.random() < 0.75) norm.splice(Math.floor(Math.random() * NCAT), 0, fach.shift());
  if (rar.length && Math.random() < 0.15) norm.splice(Math.floor(Math.random() * NCAT), 0, rar.shift());
  const all = [...pre.length ? mcq.shuffle(pre) : [], ...norm, ...fach, ...rar], used = new Set(), cols = []; used.avoid = avoid || [];
  for (const cat of all) {
    if (cols.length >= NCAT) break;
    const qs = themen.column(cat, typed, used);
    if (qs) cols.push({ cat, cells: qs.map((q) => ({ q, done: false })) });
  }
  return cols.length === NCAT ? cols : null;
}
const pubBoard = (L) => L.cols.map((c) => ({ cat: c.cat, done: c.cells.map((x) => x.done) }));
const pubPlayers = (L) => L.ps.map((p) => ({ id: p.s.id, name: p.name, av: p.av, score: p.score, host: p === L.ps[0], bot: !!p.bot, ...(L.T ? { c: p.c, weg: !!p.weg } : p.weg ? { weg: true } : {}), ...(L.team ? { t: p.t } : {}) }));
const TN = ["Team Rot", "Team Blau"], TMAX = 4, inT = (L, t) => L.ps.filter((p) => p.t === t), klein = (L) => (inT(L, 0).length <= inT(L, 1).length ? 0 : 1);
const tx = (L) => (L.team ? { team: true, ts: L.ts } : {});
const maxP = (L) => (L.T || L.team ? 8 : MAXP);   // am Fernseher dürfen es acht sein
const BOTN = [["Robo", "p.cowboy"], ["Pixel", "p.samurai"], ["Quizbot", "p.pharao"], ["Nova", "p.ranger"], ["Zack", "p.bayer"]];
const BOTP = [0.88, 0.78, 0.62, 0.5, 0.4];   // Trefferquote der Bots je Feldwert
const rnd = (a, b) => a + Math.random() * (b - a);

module.exports = (io) => {
  const find = (s) => s.bl;
  const to = (L, ev, d) => { for (const p of L.ps) { p.s.emit(ev, d); if (ev === "bd:end") p.sah = !p.weg; } BU.merker(L).send(ev, d); };
  const lobbyState = (L) => ({ code: L.code, phase: L.phase, players: pubPlayers(L), cats: themen.cats(L.typed), sel: L.sel, typed: L.typed, max: maxP(L), team: !!L.team });
  const humans = (L) => L.ps.filter((p) => !p.bot);
  const clearBots = (L) => { for (const t of L.bt || []) clearTimeout(t); L.bt = []; };
  const later = (L, ms, fn) => { (L.bt = L.bt || []).push(setTimeout(fn, ms)); };
  const neuBot = (L) => {
    const used = new Set(L.ps.map((p) => p.name)), b = BOTN.find((x) => !used.has(x[0])) || ["Bot" + (L.botNr = (L.botNr || 5) + 1), "p.cowboy"];
    return { s: { id: "bot-" + L.code + "-" + b[0], emit() {} }, fid: "", name: b[0], av: b[1], score: 0, dran: 0, bot: true };
  };
  const botRein = (L, t) => { const b = neuBot(L); if (L.team) b.t = t ?? klein(L); L.ps.push(b); if (L.T) L.T.farbe(b); return b; };
  // Punkte geben: einzeln und fürs Team
  const punkte = (L, p, d) => { const u = L.cur; p.score += d; if (L.team) L.ts[p.t] += d; u.delta.set(p, (u.delta.get(p) || 0) + d); };
  // Diese Frage ist für den Spieler (im Team: für sein ganzes Team) vorbei
  const vorbei = (L, p) => { L.cur.tried.add(p); if (L.team) L.cur.tt.add(p.t); };
  // Wer wählt für Team t? Wer am seltensten dran war. Bots nur, wenn sonst keiner im Team ist.
  const ausTeam = (L, t) => { const l = inT(L, t), m = l.filter((p) => !p.bot), da = m.filter((p) => !p.weg), x = da.length ? da : m.length ? m : l; return x.slice().sort((a, b) => (a.dran || 0) - (b.dran || 0))[0]; };
  const sync = (L) => to(L, "bd:lobby", lobbyState(L));

  function leave(s) {
    const L = find(s); if (!L) return; s.bl = null;
    const p = L.ps.find((q) => q.s === s); if (p) raus(L, p);
  }
  function raus(L, was) {
    const i = L.ps.indexOf(was); if (i < 0) return; L.ps.splice(i, 1); clearTimeout(was.wt); BU.niemand(L);
    if (!humans(L).length) { clearTimeout(L.timer); clearBots(L); lobbies.delete(L.code); if (L.T) L.T.leer(L); return; }
    if (L.phase === "lobby") return sync(L);
    if (L.team && L.phase !== "end" && !inT(L, was.t).length) botRein(L, was.t);   // ein leeres Team bekommt einen Bot
    to(L, "bd:left", { name: was.name });
    if (L.ps.length < 2 && L.phase !== "end" && !L.ps.some((p) => p.bot)) return finish(L, "Alle anderen haben das Spiel verlassen.");
    const wasChooser = L.chooser === was;
    if (wasChooser) L.chooser = L.team ? ausTeam(L, L.phase === "pick" || L.phase === "wager" ? was.t : 1 - was.t) : L.ps[i % L.ps.length];
    const u = L.cur;
    if ((L.phase === "q" || L.phase === "ba") && u && u.turn === was) { vorbei(L, was); goBuzz(L); }
    else if (L.phase === "buzz" && u) { if (!buzzers(L).length) reveal(L, null); else to(L, "bd:buzzopen", buzzMsg(L)); }
    else if (wasChooser && (L.phase === "pick" || L.phase === "wager")) toPick(L);
  }

  function start(L) {
    const cols = makeBoard(L.sel, humans(L).map((p) => brain.seenOf(p.s)), L.typed); if (!cols) return false;
    L.cols = cols; L.phase = "pick"; L.dd = null;
    const cand = []; for (let c = 0; c < NCAT; c++) for (let r = 2; r < 5; r++) cand.push([c, r]);
    L.dd = cand[Math.floor(Math.random() * cand.length)];
    if (L.team) { L.ts = [0, 0]; for (const t of [0, 1]) if (!inT(L, t).length) botRein(L, t); }
    for (const p of L.ps) { p.score = 0; p.dran = 0; }
    L.chooser = L.team ? ausTeam(L, Math.random() < 0.5 ? 0 : 1) : L.ps[Math.floor(Math.random() * L.ps.length)];
    to(L, "bd:start", { cats: L.cols.map((c) => c.cat), ...tx(L) });
    L.timer = setTimeout(() => toPick(L), 1200);
    return true;
  }
  function toPick(L) {
    clearTimeout(L.timer); clearBots(L); L.phase = "pick"; L.cur = null;
    to(L, "bd:board", { board: pubBoard(L), players: pubPlayers(L), ...tx(L), chooser: L.chooser.s.id, left: L.cols.reduce((n, c) => n + c.cells.filter((x) => !x.done).length, 0) });
    if (L.chooser.weg) return wegWahl(L);
    if (L.chooser.bot) later(L, rnd(1600, 3200), () => {
      const free = []; L.cols.forEach((c, ci) => c.cells.forEach((x, r) => { if (!x.done) free.push([ci, r]); }));
      if (free.length && L.phase === "pick") { const [c, r] = free[Math.floor(Math.random() * free.length)]; pick(L, L.chooser, c, r); }
    });
  }
  // Handy des Wählenden ist gerade weg: nach 6 Sekunden ist der Nächste dran
  const wegWahl = (L) => later(L, 6000, () => { const c = L.chooser; if (L.phase !== "pick" || !c.weg) return; if (L.team) { const n = ausTeam(L, c.t), m = n.weg ? ausTeam(L, 1 - c.t) : n; if (m.weg) return wegWahl(L); L.chooser = m; return toPick(L); } const i = L.ps.indexOf(c), n = L.ps.map((_, k) => L.ps[(i + 1 + k) % L.ps.length]).find((q) => !q.weg); if (n && n !== c) { L.chooser = n; toPick(L); } else wegWahl(L); });
  function pick(L, p, c, r) {
    if (L.phase !== "pick" || L.chooser !== p) return;
    c = Math.floor(+c); r = Math.floor(+r);
    const cell = L.cols[c] && L.cols[c].cells[r]; if (!cell || cell.done) return;
    cell.done = true;
    L.cur = { c, r, cell, value: VALUES[r], dd: !!(L.dd && L.dd[0] === c && L.dd[1] === r), tried: new Set(), tt: new Set(), dead: [], delta: new Map(), turn: null, picker: p }; p.dran = (p.dran || 0) + 1;
    if (L.cur.dd) {
      L.phase = "wager";
      const max = Math.max(500, L.team ? L.ts[p.t] : p.score), opts = [...new Set([100, 300, 500, max])].filter((x) => x <= max).sort((a, b) => a - b);
      L.cur.opts = opts;
      to(L, "bd:dd", { c, r, cat: L.cols[c].cat, chooser: p.s.id, opts, board: pubBoard(L) });
      L.timer = setTimeout(() => wager(L, p, opts[0]), 20000);
      if (p.bot) later(L, rnd(1500, 2600), () => wager(L, p, opts[Math.min(1, opts.length - 1)]));
    } else showQ(L);
  }
  function wager(L, p, v) {
    if (L.phase !== "wager" || L.chooser !== p) return;
    v = Math.floor(+v); if (!L.cur.opts.includes(v)) return;
    clearTimeout(L.timer); L.cur.value = v; showQ(L);
  }
  const qInfo = (L) => { const u = L.cur, q = u.cell.q; return { c: u.c, r: u.r, cat: L.cols[u.c].cat, value: u.value, dd: u.dd, who: u.turn.s.id, h: q.h, text: q.q, img: q.img, typed: L.typed, opts: L.typed ? [] : q.opts, dead: u.dead, board: pubBoard(L), ...tx(L) }; };
  // Stufe 1: Der Wählende antwortet allein.
  function showQ(L) {
    L.phase = "q"; const u = L.cur, q = u.cell.q; u.turn = L.chooser; clearBots(L); for (const p of humans(L)) brain.mark(p.s, q.h);
    const ms = MS + (L.typed ? TX : 0);   // Tippen dauert länger als Klicken
    to(L, "bd:q", { ...qInfo(L), ms }); botTipp(L);
    L.timer = setTimeout(() => { vorbei(L, u.turn); to(L, "bd:fb", { id: u.turn.s.id, k: -1, d: 0, dead: u.dead, players: pubPlayers(L), ...tx(L) }); goBuzz(L); }, ms + 1200);
    if (u.turn.bot) botAnswer(L, u.turn, rnd(MS * 0.12, MS * 0.5));
  }
  // Tipp ans eigene Team: nur Mitspieler im Team sehen ihn, das andere Team nicht
  function tipp(L, p, k, t) {
    const u = L.cur; if (!L.team || !u || (L.phase !== "q" && L.phase !== "ba") || !u.turn || u.turn === p || u.turn.t !== p.t) return;
    const m = { id: p.s.id };
    if (L.typed) { m.t = clean(t, 60); if (!m.t) return; } else { m.k = Math.floor(+k); if (!(m.k >= 0 && m.k < 4) || u.dead.includes(m.k)) return; }
    for (const q of inT(L, p.t)) q.s.emit("bd:tip", m);
  }
  const botTipp = (L) => {
    if (!L.team) return; const u = L.cur, q = u.cell.q;
    for (const b of inT(L, u.turn.t)) if (b.bot && b !== u.turn) later(L, rnd(1500, 4000), () => { const w = Math.random() < BOTP[u.r] ? q.ans : Math.floor(Math.random() * 4); tipp(L, b, w, q.opts && q.opts[w]); });
  };
  const botAnswer = (L, b, ms) => {
    const u = L.cur, q = u.cell.q, right = Math.random() < BOTP[u.r];
    const wrong = q.opts.map((_, x) => x).filter((x) => x !== q.ans && !u.dead.includes(L.typed ? q.opts[x] : x));
    if (L.typed && !right && !wrong.length) return later(L, ms, () => answer(L, b, 0, LANG === "en" ? "No idea" : "Keine Ahnung"));
    const k = right || !wrong.length ? q.ans : wrong[Math.floor(Math.random() * wrong.length)];
    later(L, ms, () => answer(L, b, k, L.typed ? q.opts[k] : undefined));
  };
  function answer(L, p, k, t) {
    const u = L.cur; if (!u || (L.phase !== "q" && L.phase !== "ba") || u.turn !== p) return;
    let ok;
    if (L.typed) {   // frei getippte Antwort, geprüft wie im Hauptspiel
      k = clean(t, 60); if (!k) return;
      const Q = brain.byH.get(u.cell.q.h); ok = Q ? judge.check(Q, k) : k.toLowerCase() === u.cell.q.right.toLowerCase();
    } else { k = Math.floor(+k); if (!(k >= 0 && k < 4) || u.dead.includes(k)) return; ok = k === u.cell.q.ans; }
    clearTimeout(L.timer); clearBots(L);
    if (!p.bot && !u.dead.length) brain.answer(u.cell.q.h, ok, L.typed);
    const d = ok ? (L.phase === "ba" ? halb(u.value) : u.value) : minus(u.value);   // wer erst nach dem Buzzern dran ist, bekommt nur die halben Punkte
    punkte(L, p, d); vorbei(L, p);
    if (ok) return reveal(L, p);
    u.dead.push(k);
    to(L, "bd:fb", { id: p.s.id, k, d, dead: u.dead, players: pubPlayers(L), ...tx(L) });
    if (u.dd) return reveal(L, null);
    goBuzz(L);
  }
  // Stufe 2: Die anderen können buzzern.
  const buzzers = (L) => L.ps.filter((p) => (L.team ? !L.cur.tt.has(p.t) : !L.cur.tried.has(p)));
  const buzzMsg = (L) => ({ ids: buzzers(L).map((p) => p.s.id), dead: L.cur.dead, ms: BUZZ });
  function goBuzz(L) {
    clearTimeout(L.timer); clearBots(L); const u = L.cur;
    if (u.dd || (!L.typed && L.cur.dead.length >= 3) || !buzzers(L).length) return reveal(L, null);
    L.phase = "buzz"; u.turn = null;
    to(L, "bd:buzzopen", buzzMsg(L));
    L.timer = setTimeout(() => reveal(L, null), BUZZ);
    for (const b of buzzers(L)) if (b.bot && !(L.team && inT(L, b.t).some((q) => !q.bot)) && Math.random() < BOTP[u.r]) later(L, rnd(900, BUZZ * 0.7), () => buzz(L, b));
  }
  function buzz(L, p) {
    const u = L.cur; if (L.phase !== "buzz" || !u || !buzzers(L).includes(p)) return;
    clearTimeout(L.timer); clearBots(L); L.phase = "ba"; u.turn = p;
    const ms = BA + (L.typed ? TX / 2 : 0);
    to(L, "bd:buzzed", { id: p.s.id, dead: u.dead, ms }); botTipp(L);
    L.timer = setTimeout(() => {   // gebuzzert, aber nicht rechtzeitig geantwortet: zählt als falsch
      const d = minus(u.value); punkte(L, p, d); vorbei(L, p);
      to(L, "bd:fb", { id: p.s.id, k: -1, d, dead: u.dead, players: pubPlayers(L), ...tx(L) }); goBuzz(L);
    }, ms + 1200);
    if (p.bot) botAnswer(L, p, rnd(1200, 4500));
  }
  function reveal(L, winner) {
    if (L.phase === "reveal") return; clearTimeout(L.timer); clearBots(L); L.phase = "reveal";
    const u = L.cur, q = u.cell.q;
    const res = [...u.delta].filter(([p]) => L.ps.includes(p)).map(([p, d]) => ({ id: p.s.id, d }));
    // Reihum: Nach jeder Frage ist der Nächste dran, egal wer richtig lag. (Ist der Wählende gegangen, wurde schon ein Nachfolger bestimmt.)
    const i = L.ps.indexOf(u.picker); if (i >= 0) L.chooser = L.team ? ausTeam(L, 1 - u.picker.t) : L.ps[(i + 1) % L.ps.length];
    to(L, "bd:res", { c: u.c, r: u.r, ans: q.ans, right: q.right, ...brain.extra(q.h, L.typed), res, winner: winner && L.ps.includes(winner) ? winner.s.id : null, players: pubPlayers(L), ...tx(L), next: L.chooser.s.id });
    const left = L.cols.some((c) => c.cells.some((x) => !x.done));
    L.timer = setTimeout(() => (left ? toPick(L) : finish(L)), REVEAL * (brain.extra(q.h).info ? 1.4 : 1));
  }
  function finish(L, why) {
    clearTimeout(L.timer); clearBots(L); L.phase = "end";
    const rank = [...L.ps].sort((a, b) => b.score - a.score);
    const top = rank[0] ? rank[0].score : 0, w = !L.team || L.ts[0] === L.ts[1] ? -1 : L.ts[0] > L.ts[1] ? 0 : 1, winners = rank.filter((p) => (L.team ? w < 0 || p.t === w : p.score === top)).map((p) => p.s.id);
    to(L, "bd:end", { players: pubPlayers(L).sort((a, b) => b.score - a.score), winners, why: why || "", ...(L.team ? { team: { ts: L.ts, w } } : {}) });
  }

  io.on("connection", (s) => {
    const who = (m) => ({ s, fid: FID.test(String(m && m.fid)) ? m.fid : "", name: clean(m && m.name, 14) || "Spieler", av: clean(m && m.av, 40) || "p.cowboy", score: 0 });
    const guard = (fn) => (m) => { try { fn(m || {}); } catch (e) { console.log("[BOARD]", e.message); } };
    s.on("bd:create", guard((m) => {
      leave(s);
      const L = { G: new PL.Merk(), code: newCode(), ps: [], phase: "lobby", cols: [], timer: null, sel: [], bt: [], typed: m.typed !== false }; lobbies.set(L.code, L);
      L.team = m.team === true; const ich = who(m); if (L.team) ich.t = 0; L.ps.push(ich); s.bl = L; L.sel = []; platz(L, ich); sync(L);
    }));
    s.on("bd:join", guard((m) => {
      const code = clean(m.code, 4).toUpperCase(), L = lobbies.get(code);
      if (!L) return s.emit("bd:err", LG.noCode(LANG, code, "Diese Lobby gibt es nicht (mehr)."));
      if (find(s) === L) return sync(L);
      if (LG.sperre(L, s)) return s.emit("bd:err", LG.sperre(L, s));
      if (L.phase !== "lobby") return s.emit("bd:err", "Das Spiel läuft schon. Warte auf die nächste Runde.");
      if (L.ps.length >= maxP(L) && L.ps[L.ps.length - 1].bot) L.ps.pop(); else if (L.team && L.ps.some((p) => p.bot)) { const t = klein(L); if (inT(L, t).length >= TMAX) L.ps.splice(L.ps.findIndex((p) => p.bot), 1); }   // ein Bot macht Platz
      if (L.ps.length >= maxP(L)) return s.emit("bd:err", "Die Lobby ist voll (höchstens " + maxP(L) + " Spieler).");
      leave(s); const neu = who(m); if (L.team) neu.t = klein(L); L.ps.splice(humans(L).length, 0, neu); s.bl = L; if (L.T) L.T.mit(s, neu); platz(L, neu); sync(L);
    }));
    s.on("bd:start", guard(() => {
      const L = find(s); if (!L || L.phase !== "lobby" || L.ps[0].s !== s) return;
      if (L.ps.length < 1) return;
      if (!start(L)) s.emit("bd:err", "Es konnten nicht genug Fragen gefunden werden.");
    }));
    s.on("bd:cats", guard((m) => {
      const L = find(s); if (!L || L.phase !== "lobby" || L.ps[0].s !== s) return;
      const have = themen.cats(L.typed); L.sel = [...new Set(Array.isArray(m.list) ? m.list : [])].filter((c) => have.includes(c)).slice(0, NCAT); sync(L);
    }));
    s.on("bd:mode", guard((m) => { const L = find(s); if (!L || L.phase !== "lobby" || L.ps[0].s !== s) return; 
      if (typeof m.typed === "boolean" || m.team === undefined) L.typed = !!m.typed;
      if (typeof m.team === "boolean" && m.team !== !!L.team) {
        if (!m.team && !L.T) { while (L.ps.length > MAXP && L.ps.some((p) => p.bot)) L.ps.splice(L.ps.findLastIndex((p) => p.bot), 1); if (L.ps.length > MAXP) return s.emit("bd:err", "Ohne Teams dürfen höchstens 6 mitspielen."); }
        L.team = m.team; for (const p of L.ps) p.t = undefined; if (L.team) for (const p of L.ps) p.t = klein(L);
      }
      const have = themen.cats(L.typed); L.sel = L.sel.filter((c) => have.includes(c)); sync(L); }));
    // Team wechseln: jeder für sich selbst, der Gastgeber für alle; auslosen darf nur der Gastgeber
    s.on("bd:team", guard((m) => {
      const L = find(s); if (!L || L.phase !== "lobby" || !L.team) return; const host = L.ps[0].s === s, ich = L.ps.find((p) => p.s === s);
      if (m.los) { if (!host) return; const l = mcq.shuffle([...L.ps]); for (const p of L.ps) p.t = undefined; for (const p of l) p.t = klein(L); return sync(L); }
      const p = m.id == null ? ich : L.ps.find((q) => q.s.id === m.id); if (!p || p !== ich && !host || m.t !== 0 && m.t !== 1 || p.t === m.t) return;
      if (inT(L, m.t).length >= TMAX) { const b = inT(L, m.t).find((q) => q.bot); if (!b) return s.emit("bd:err", TN[m.t] + " ist voll."); b.t = p.t; }
      p.t = m.t; sync(L);
    }));
    s.on("bd:tip", guard((m) => { const L = find(s), p = L && L.ps.find((x) => x.s === s); if (!p || Date.now() - (p.tz || 0) < 250) return; p.tz = Date.now(); tipp(L, p, m.k, m.t); }));
    s.on("bd:kick", guard((m) => LG.kick(find(s), s, m.id, leave, sync, raus)));
    s.on("bd:bots", guard((m) => {
      const L = find(s); if (!L || L.phase !== "lobby" || L.ps[0].s !== s) return;
      if (m.act === "clear") L.ps = humans(L);
      else {
        const want = m.act === "add" ? L.ps.length + 1 : Math.max(4, L.ps.length);
        while (L.ps.length < Math.min(want, maxP(L))) botRein(L);
      }
      sync(L);
    }));
    s.on("bd:pick", guard((m) => { const L = find(s); const p = L && L.ps.find((x) => x.s === s); if (p) pick(L, p, m.c, m.r); }));
    s.on("bd:wager", guard((m) => { const L = find(s); const p = L && L.ps.find((x) => x.s === s); if (p) wager(L, p, m.v); }));
    s.on("bd:ans", guard((m) => { const L = find(s); const p = L && L.ps.find((x) => x.s === s); if (p) answer(L, p, m.k, m.t); }));
    s.on("bd:buzz", guard(() => { const L = find(s); const p = L && L.ps.find((x) => x.s === s); if (p) buzz(L, p); }));
    s.on("bd:again", guard(() => {
      const L = find(s); if (!L || L.phase !== "end" || L.ps[0].s !== s) return;
      L.phase = "lobby"; for (const p of L.ps) p.score = 0; sync(L);
    }));
    s.on("bd:inv", guard((m) => {
      const L = find(s); if (!L || L.phase !== "lobby" || !s.fid || !FID.test(String(m.to))) return;
      const me = L.ps.find((p) => p.s === s);
      for (const n of LG.ios) for (const [, t] of n.sockets.sockets) if (t.fid === m.to && t.friends && t.friends.has(s.fid) && !t.rm && !t.noreq && !t.bl && !t.pk) t.emit("bd:inv", { name: me ? me.name : "Ein Freund", code: L.code, lang: LANG });
    }));
    s.on("bd:leave", () => leave(s));
    s.on("disconnect", () => { const L = find(s), p = L && L.ps.find((x) => x.s === s); if (!p) return leave(s); s.bl = null; BU.pause(L, p, raus); if (L.phase === "lobby") return sync(L); to(L, "tv:wer", { players: pubPlayers(L) }); if (L.phase === "pick" && L.chooser === p) wegWahl(L); });
  });
  // Handy kurz weg oder Seite neu geladen: zurück auf denselben Platz (siehe platz.js, am Fernseher siehe buehne.js)
  function zurueck(L, p, s) { if (p.s !== s) BU.heim(L, p, s, "bl", pubPlayers); if (L.phase === "lobby") return sync(L); s.emit("bd:lobby", lobbyState(L)); BU.merker(L).zeig(s, false, p.sah); to(L, "tv:wer", { players: pubPlayers(L) }); }
  const platz = (L, p) => PL.geben(p.s, p, { k: "bd", lang: LANG, code: L.code, da: () => lobbies.get(L.code) === L && L.ps.includes(p), raus: () => { if (p.s.bl === L) p.s.bl = null; raus(L, p); }, hin: (s) => { if (find(s) && find(s) !== L) leave(s); BU.wdda(s, "bd"); zurueck(L, p, s); platz(L, p); } });
  if (LANG === "de") BU.M.bd = { of: (s) => s.bl, ps: (L) => L.ps, leute: humans, sock: (p) => (p.weg ? null : p.s), lobby: (L) => L.phase === "lobby", chef: (L) => L.ps[0].s, sync, raus, leave, zurueck };
};
module.exports._test = { makeBoard, VALUES };
