// Stadt, Land, Fluss: private Lobbys (Code oder Freund einladen), 1 bis 8 Spieler.
// Ablauf je Runde: Buchstabe wird gezogen, alle füllen die Felder aus. Wer fertig ist, ruft "Stopp" (die anderen haben noch kurz Zeit).
// Danach prüfen die Spieler die Antworten gemeinsam (Antwort anzweifeln). Punkte: einzigartig 20, gleiche Antwort 10, ungültig/leer 0.
const clean = (s, n) => String(s || "").replace(/[<>\u0000-\u001f]/g, "").trim().slice(0, n);
const FID = /^[A-Z0-9]{6,10}$/;
const BU = require("./buehne"), PL = require("./platz"), LG = require("./sprachen"), LANG = global.QLANG || "de";
const EN = LANG === "en", words = require(EN ? "./data/en-slf-words" : "./data/slf-words");
const CATS = EN ? ["City", "Country", "River", "Animal", "Name", "Job", "Plant", "Food", "Object", "Sport", "Brand", "Movie or Show", "Body part", "Mountain", "Drink", "Clothing", "Instrument", "Vehicle", "Colour", "Fruit or Vegetable", "Game", "Island"] : ["Stadt", "Land", "Fluss", "Tier", "Name", "Beruf", "Pflanze", "Essen", "Gegenstand", "Sportart", "Marke", "Film oder Serie", "Körperteil", "Berg oder Gebirge", "Getränk", "Kleidung", "Instrument", "Fahrzeug", "Farbe", "Obst oder Gemüse", "Spiel oder Game", "Insel"];
const BOTN = [["Robo", "p.cowboy"], ["Pixel", "p.samurai"], ["Quizbot", "p.pharao"], ["Nova", "p.ranger"], ["Zack", "p.bayer"], ["Luna", "p.cowboy"], ["Max", "p.samurai"]];
const rnd = (a, b) => a + Math.random() * (b - a);
const DEF = EN ? ["City", "Country", "River", "Animal", "Name"] : ["Stadt", "Land", "Fluss", "Tier", "Name"];
const LETTERS = "ABCDEFGHIJKLMNOPRSTUVWZ".split("");
const MAXP = 8, GRACE = +process.env.SL_GRACE || 1500, VOTE = +process.env.SL_VOTE || 0, RES = +process.env.SL_RES || 10000, SLACK = +process.env.SL_SLACK || 3000;
const NOTIME = +process.env.SL_NOTIME || 600000;   // „Ohne Zeit“: Notbremse nach 10 Minuten, falls jemand nicht mehr reagiert
const DRAW = +process.env.SL_DRAW || 3000;   // so lange dauert die Buchstaben-Auslosung (letzter Teil: Buchstabe steht fest)
const CODE = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const lobbies = new Map(); LG.regCodes(LANG, (c) => lobbies.has(c), "sl");
const newCode = () => { let c; do c = Array.from({ length: 4 }, () => CODE[Math.floor(Math.random() * CODE.length)]).join(""); while (lobbies.has(c)); return c; };

// Vergleichsform: Groß/Klein, Umlaute, Artikel und Satzzeichen spielen keine Rolle.
const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim().replace(/^(der|die|das|ein|eine|the|a|an|le|la) /, "");
const firstLetter = (s) => { const n = String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "s").replace(/^[^a-z]+/, ""); return n ? n[0].toUpperCase() : ""; };
const okShape = (s, letter) => { const t = String(s || "").trim(); if (t.length < 2 || !/[a-zA-ZäöüÄÖÜß]{2}/.test(t)) return false; return firstLetter(t) === letter || firstLetter(t.replace((EN ? /^(the|a|an) /i : /^(der|die|das|ein|eine) /i), "")) === letter; };

module.exports = (io) => {
  const find = (s) => s.sl;
  const to = (L, ev, d) => { for (const p of L.ps) { p.s.emit(ev, d); if (ev === "sl:end") p.sah = !p.weg; } BU.merker(L).send(ev, d); };
  const pubPlayers = (L) => L.ps.map((p) => ({ id: p.s.id, name: p.name, av: p.av, score: p.score, host: p === L.ps[0], bot: !!p.bot, ...(L.T ? { c: p.c, weg: !!p.weg } : p.weg ? { weg: true } : {}) }));
  const lobbyState = (L) => ({ code: L.code, phase: L.phase, players: pubPlayers(L), all: L.all, cats: L.cats, rounds: L.rounds, time: L.time, vt: L.vt });
  const sync = (L) => to(L, "sl:lobby", lobbyState(L));
  const later = (L, ms, fn) => { clearTimeout(L.timer); L.timer = setTimeout(fn, ms); };
  const humans = (L) => L.ps.filter((p) => !p.bot);
  const clearBots = (L) => { for (const t of L.bt || []) clearTimeout(t); L.bt = []; };

  function leave(s) {
    const L = find(s); if (!L) return; s.sl = null;
    const p = L.ps.find((q) => q.s === s); if (p) raus(L, p);
  }
  const fertig = (L) => L.ps.some((p) => p.fin && !p.bot) && L.ps.every((p) => p.fin || p.weg);   // wer gerade weg ist, hält die anderen nicht auf
  function raus(L, was) {
    const i = L.ps.indexOf(was); if (i < 0) return; L.ps.splice(i, 1); clearTimeout(was.wt); BU.niemand(L);
    if (!humans(L).length) { clearTimeout(L.timer); clearBots(L); lobbies.delete(L.code); if (L.T) L.T.leer(L); return; }
    if (L.phase === "lobby") return sync(L);
    to(L, "sl:left", { name: was.name, players: pubPlayers(L) });
    if (L.phase === "play" && L.ps.every((p) => p.fin)) endPlay(L);
    if (L.phase === "vote" && humans(L).some((p) => p.vok)) votesDone(L);
    if (L.phase === "play" && L.stopBy === was) L.stopBy = null;
  }

  function startRound(L) {
    clearTimeout(L.timer);
    const left = LETTERS.filter((x) => !L.usedL.has(x)); const pool = left.length ? left : LETTERS;
    L.letter = pool[Math.floor(Math.random() * pool.length)]; L.usedL.add(L.letter);
    L.round++; L.phase = "draw"; L.stopBy = null; L.rej = new Map();
    for (const p of L.ps) { p.fin = !!p.bot; p.ans = L.cats.map(() => ""); }
    clearBots(L);
    // Auslosung: erst rattern die Buchstaben durch, dann steht er fest. Die Zeit läuft erst danach.
    to(L, "sl:draw", { n: L.round, total: L.rounds, players: pubPlayers(L) });
    later(L, DRAW * 0.72, () => { to(L, "sl:letter", { letter: L.letter }); later(L, DRAW * 0.28, () => play(L)); });
  }
  function play(L) {
    if (L.phase !== "draw") return;
    L.phase = "play";
    for (const b of L.ps.filter((x) => x.bot)) {
      const know = rnd(0.55, 0.85);
      b.ans = L.cats.map((c) => { const w = words.pick(c, L.letter); return w.length && Math.random() < know ? w[Math.floor(Math.random() * w.length)] : ""; });
      const full = b.ans.every(Boolean);
      if (full && L.time) (L.bt = L.bt || []).push(setTimeout(() => botStop(L, b), L.time * 1000 * rnd(0.35, 0.8)));
    }
    // L.time 0 = ohne Zeit: Die Runde endet, wenn jemand STOPP ruft oder alle abgegeben haben (Bots drängeln dann nicht).
    to(L, "sl:round", { n: L.round, total: L.rounds, letter: L.letter, cats: L.cats, ms: L.time * 1000, players: pubPlayers(L) });
    later(L, L.time ? L.time * 1000 + SLACK : NOTIME, () => endPlay(L));
  }
  function submit(L, p, arr) {
    if (L.phase !== "play" || p.fin) return;
    p.ans = L.cats.map((_, i) => clean(Array.isArray(arr) ? arr[i] : "", 30)); p.fin = true;
    if (L.ps.every((x) => x.fin) || fertig(L)) return endPlay(L);
    to(L, "sl:done", { id: p.s.id });
  }
  function botStop(L, b) {
    if (L.phase !== "play" || L.stopBy || !L.ps.includes(b)) return;
    L.stopBy = b; to(L, "sl:stop", { by: b.name, ms: GRACE });
    later(L, GRACE + 800, () => endPlay(L));
  }
  function stop(L, p, arr) {
    if (L.phase !== "play" || L.stopBy) return;
    const a = L.cats.map((_, i) => clean(Array.isArray(arr) ? arr[i] : "", 30));
    if (a.some((x) => !okShape(x, L.letter))) return p.s.emit("sl:err", "Zum Stoppen müssen alle Felder mit " + L.letter + " ausgefüllt sein.");
    submit(L, p, a); if (L.phase !== "play") return;
    L.stopBy = p;
    to(L, "sl:stop", { by: p.name, ms: GRACE });
    later(L, GRACE + 800, () => endPlay(L));
  }
  function endPlay(L) {
    if (L.phase !== "play") return;
    clearTimeout(L.timer); L.phase = "vote";
    const table = L.cats.map((cat, ci) => ({ cat, items: L.ps.map((p) => ({ id: p.s.id, text: p.ans[ci] || "", auto: !!p.ans[ci] && okShape(p.ans[ci], L.letter) })).filter((x) => x.text) }));
    L.table = table;
    clearBots(L);
    const solo = humans(L).length < 2, vt = VOTE || L.vt * 1000;
    for (const p of L.ps) p.vok = false;
    to(L, "sl:vote", { letter: L.letter, table, ms: solo ? 0 : vt, players: pubPlayers(L) });
    later(L, solo ? 400 : vt + 600, () => score(L));
  }
  // Wer mit dem Prüfen fertig ist, drückt „Fertig“. Sind alle fertig, geht es sofort weiter.
  function votesDone(L) {
    if (L.phase !== "vote") return; const h = humans(L).filter((p) => !p.weg), n = h.filter((p) => p.vok).length;
    to(L, "sl:vok", { n, of: h.length }); if (h.length && n === h.length) score(L);
  }
  function rejVote(L, p, c, id) {
    if (L.phase !== "vote") return;
    c = Math.floor(+c); const row = L.table[c]; if (!row || !row.items.some((x) => x.id === id) || id === p.s.id) return;
    const key = c + ":" + id; const st = L.rej.get(key) || new Set();
    if (st.has(p.s.id)) st.delete(p.s.id); else st.add(p.s.id);
    L.rej.set(key, st);
  }
  function score(L) {
    if (L.phase !== "vote") return;
    clearTimeout(L.timer); L.phase = "res";
    const nh = humans(L).length, gain = new Map(L.ps.map((p) => [p.s.id, 0]));
    const rows = L.table.map((row, ci) => {
      const items = row.items.map((x) => {
        const n = (L.rej.get(ci + ":" + x.id) || new Set()).size, voters = nh - (L.ps.find((q) => q.s.id === x.id && !q.bot) ? 1 : 0);
        const rejected = voters > 0 && n * 2 > voters;
        return { ...x, rej: n, ok: x.auto && !rejected, pts: 0 };
      });
      const good = items.filter((x) => x.ok), cnt = new Map();
      for (const x of good) cnt.set(norm(x.text), (cnt.get(norm(x.text)) || 0) + 1);
      for (const x of good) { x.pts = cnt.get(norm(x.text)) === 1 ? 20 : 10; if (gain.has(x.id)) gain.set(x.id, gain.get(x.id) + x.pts); }
      return { cat: row.cat, items };
    });
    for (const p of L.ps) p.score += gain.get(p.s.id) || 0;
    to(L, "sl:res", { letter: L.letter, rows, gain: [...gain].map(([id, g]) => ({ id, g })), players: pubPlayers(L), last: L.round >= L.rounds, ms: RES });
    later(L, RES, () => (L.round >= L.rounds ? finish(L) : startRound(L)));
  }
  function finish(L) {
    clearTimeout(L.timer); L.phase = "end";
    const rank = pubPlayers(L).sort((a, b) => b.score - a.score), top = rank[0] ? rank[0].score : 0;
    to(L, "sl:end", { players: rank, winners: rank.filter((p) => p.score === top).map((p) => p.id) });
  }

  io.on("connection", (s) => {
    const who = (m) => ({ s, fid: FID.test(String(m && m.fid)) ? m.fid : "", name: clean(m && m.name, 14) || "Spieler", av: clean(m && m.av, 40) || "p.cowboy", score: 0, ans: [], fin: false });
    const guard = (fn) => (m) => { try { fn(m || {}); } catch (e) { console.log("[SLF]", e.message); } };
    const me = () => { const L = find(s); return L && { L, p: L.ps.find((x) => x.s === s) }; };
    s.on("sl:create", guard((m) => {
      leave(s);
      const L = { G: new PL.Merk(), code: newCode(), ps: [], phase: "lobby", cats: DEF.slice(), all: CATS.slice(), custom: 0, bt: [], rounds: 5, time: 60, vt: 60, usedL: new Set(), round: 0, timer: null }; lobbies.set(L.code, L);
      L.ps.push(who(m)); s.sl = L; platz(L, L.ps[0]); sync(L);
    }));
    s.on("sl:join", guard((m) => {
      const L = lobbies.get(clean(m.code, 4).toUpperCase());
      if (!L) return s.emit("sl:err", LG.noCode(LANG, clean(m.code, 4).toUpperCase(), "Diese Lobby gibt es nicht (mehr)."));
      if (find(s) === L) return sync(L);
      if (LG.sperre(L, s)) return s.emit("sl:err", LG.sperre(L, s));
      if (L.phase !== "lobby") return s.emit("sl:err", "Das Spiel läuft schon. Warte auf die nächste Runde.");
      if (L.ps.length >= MAXP && L.ps[L.ps.length - 1].bot) L.ps.pop();
      if (L.ps.length >= MAXP) return s.emit("sl:err", "Die Lobby ist voll (höchstens 8 Spieler).");
      leave(s); const neu = who(m); L.ps.splice(humans(L).length, 0, neu); s.sl = L; if (L.T) L.T.mit(s, neu); platz(L, neu); sync(L);
    }));
    s.on("sl:set", guard((m) => {
      const x = me(); if (!x || x.L.phase !== "lobby" || x.L.ps[0].s !== s) return; const L = x.L;
      if (Array.isArray(m.cats)) { const c = [...new Set(m.cats)].filter((v) => L.all.includes(v)).slice(0, 8); if (c.length >= 3) L.cats = L.all.filter((v) => c.includes(v)); }
      if ([3, 5, 8].includes(+m.rounds)) L.rounds = +m.rounds;
      if ([0, 45, 60, 90].includes(m.time)) L.time = +m.time;
      if ([30, 60, 90, 120].includes(m.vt)) L.vt = m.vt;   // Zeit zum Abstimmen
      sync(L);
    }));
    s.on("sl:addcat", guard((m) => {
      const x = me(); if (!x || x.L.phase !== "lobby" || x.L.ps[0].s !== s) return; const L = x.L;
      const n = clean(m.name, 20).replace(/\s+/g, " ");
      if (n.length < 2 || !/[a-zA-ZäöüÄÖÜß]{2}/.test(n)) return s.emit("sl:err", "Der Begriff braucht mindestens 2 Buchstaben.");
      if (L.all.some((c) => c.toLowerCase() === n.toLowerCase())) return s.emit("sl:err", "Den Begriff gibt es schon.");
      if (L.custom >= 8) return s.emit("sl:err", "Du kannst höchstens 8 eigene Begriffe anlegen.");
      L.custom++; L.all.push(n); if (L.cats.length < 8) L.cats = L.all.filter((v) => L.cats.includes(v) || v === n);
      sync(L);
    }));
    s.on("sl:kick", guard((m) => LG.kick(find(s), s, m.id, leave, sync, raus)));
    s.on("sl:bots", guard((m) => {
      const x = me(); if (!x || x.L.phase !== "lobby" || x.L.ps[0].s !== s) return; const L = x.L;
      if (m.act === "clear") L.ps = humans(L);
      else {
        const want = m.act === "add" ? L.ps.length + 1 : Math.max(4, L.ps.length), used = new Set(L.ps.map((p) => p.name));
        while (L.ps.length < Math.min(want, MAXP)) {
          const b = BOTN.find((q) => !used.has(q[0])) || ["Bot" + L.ps.length, "p.cowboy"]; used.add(b[0]);
          L.ps.push({ s: { id: "bot-" + L.code + "-" + b[0], emit() {} }, fid: "", name: b[0], av: b[1], score: 0, ans: [], fin: true, bot: true }); if (L.T) L.T.farbe(L.ps[L.ps.length - 1]);
        }
      }
      sync(L);
    }));
    s.on("sl:start", guard(() => {
      const x = me(); if (!x || x.L.phase !== "lobby" || x.L.ps[0].s !== s) return;
      x.L.round = 0; x.L.usedL = new Set(); for (const p of x.L.ps) p.score = 0; startRound(x.L);
    }));
    s.on("sl:stop", guard((m) => { const x = me(); if (x && x.p) stop(x.L, x.p, m.a); }));
    s.on("sl:fin", guard((m) => { const x = me(); if (x && x.p) submit(x.L, x.p, m.a); }));
    s.on("sl:rej", guard((m) => { const x = me(); if (x && x.p) rejVote(x.L, x.p, m.c, String(m.id)); }));
    s.on("sl:vok", guard(() => { const x = me(); if (!x || !x.p || x.L.phase !== "vote") return; x.p.vok = !x.p.vok; votesDone(x.L); }));
    s.on("sl:skip", guard(() => { const x = me(); if (x && x.L.ps[0].s === s && x.L.phase === "res") (x.L.round >= x.L.rounds ? finish : startRound)(x.L); }));
    s.on("sl:again", guard(() => {
      const x = me(); if (!x || x.L.phase !== "end" || x.L.ps[0].s !== s) return;
      x.L.phase = "lobby"; for (const p of x.L.ps) p.score = 0; sync(x.L);
    }));
    s.on("sl:inv", guard((m) => {
      const x = me(); if (!x || x.L.phase !== "lobby" || !s.fid || !FID.test(String(m.to))) return;
      for (const n of LG.ios) for (const [, t] of n.sockets.sockets) if (t.fid === m.to && t.friends && t.friends.has(s.fid) && !t.rm && !t.noreq && !t.bl && !t.sl && !t.pk) t.emit("sl:inv", { name: x.p ? x.p.name : "Ein Freund", code: x.L.code, lang: LANG });
    }));
    s.on("sl:leave", () => leave(s));
    s.on("disconnect", () => { const L = find(s), p = L && L.ps.find((x) => x.s === s); if (!p) return leave(s); s.sl = null; BU.pause(L, p, raus); if (L.phase === "lobby") return sync(L); to(L, "tv:wer", { players: pubPlayers(L) }); if (L.phase === "play" && fertig(L)) endPlay(L); else if (L.phase === "vote" && humans(L).some((q) => q.vok)) votesDone(L); });
  });
  // Handy kurz weg oder Seite neu geladen: zurück auf denselben Platz (siehe platz.js, am Fernseher siehe buehne.js)
  function zurueck(L, p, s) {
    const alt = p.s.id; if (p.s !== s) {
      if (L.rej) for (const [k, v] of [...L.rej]) { if (v.delete(alt)) v.add(s.id); if (k.endsWith(":" + alt)) { L.rej.delete(k); L.rej.set(k.slice(0, -alt.length) + s.id, v); } }
      if (L.table) for (const r of L.table) for (const x of r.items) if (x.id === alt) x.id = s.id;
      BU.heim(L, p, s, "sl", pubPlayers);
    }
    if (L.phase === "lobby") return sync(L); s.emit("sl:lobby", lobbyState(L)); BU.merker(L).zeig(s, false, p.sah); if (L.phase === "play" && p.fin) s.emit("sl:du", { a: p.ans }); to(L, "tv:wer", { players: pubPlayers(L) });
  }
  const platz = (L, p) => PL.geben(p.s, p, { k: "sl", lang: LANG, code: L.code, da: () => lobbies.get(L.code) === L && L.ps.includes(p), raus: () => { if (p.s.sl === L) p.s.sl = null; raus(L, p); }, hin: (s) => { if (find(s) && find(s) !== L) leave(s); BU.wdda(s, "sl"); zurueck(L, p, s); platz(L, p); } });
  if (LANG === "de") BU.M.sl = { of: (s) => s.sl, ps: (L) => L.ps, leute: humans, sock: (p) => (p.weg ? null : p.s), lobby: (L) => L.phase === "lobby", chef: (L) => L.ps[0].s, sync, raus, leave, zurueck };
};
module.exports._test = { norm, firstLetter, okShape, CATS };
