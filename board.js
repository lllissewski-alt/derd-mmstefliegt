// Quiz-Board: 5 Themen mit je 5 Feldern (100 bis 500 Punkte). Reihum wählt einer ein Feld, ALLE beantworten die Frage.
// Richtig = Feldwert, falsch = halber Feldwert abgezogen, nichts antworten = 0. Wer am schnellsten richtig war, wählt das nächste Feld.
// Ein verstecktes Doppel-Feld: nur der Wählende antwortet und setzt selbst Punkte ein.
// 2 bis 6 Spieler in privaten Lobbys (Code oder Freund einladen). Die richtige Antwort bleibt auf dem Server.
const mcq = require("./mcq");
const clean = (s, n) => String(s || "").replace(/[<>\u0000-\u001f]/g, "").trim().slice(0, n);
const FID = /^[A-Z0-9]{6,10}$/;
const VALUES = [100, 200, 300, 400, 500];
const LVLS = [[1], [1], [2], [2, 3], [3]];
const MS = +process.env.BOARD_MS || 20000, REVEAL = +process.env.BOARD_REVEAL || 3200, MAXP = 6, NCAT = 5;
const CODE = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const lobbies = new Map();
const newCode = () => { let c; do c = Array.from({ length: 4 }, () => CODE[Math.floor(Math.random() * CODE.length)]).join(""); while (lobbies.has(c)); return c; };

// Baut das Brett: 5 zufällige Themen, je 5 Fragen (Stufe steigt von oben nach unten).
function makeBoard(sel) {
  const have = mcq.cats(), pre = (sel || []).filter((c) => have.includes(c)).slice(0, NCAT);
  const all = [...mcq.shuffle(pre), ...mcq.shuffle(have.filter((c) => !pre.includes(c)))], used = new Set(), cols = [];
  for (const cat of all) {
    if (cols.length >= NCAT) break;
    const cells = [];
    for (let r = 0; r < 5; r++) {
      const q = mcq.one(LVLS[r], used, null, cat) || mcq.one([1, 2, 3], used, null, cat);
      if (!q) break;
      used.add(q.h); cells.push({ q, done: false });
    }
    if (cells.length === 5) cols.push({ cat, cells });
  }
  return cols.length === NCAT ? cols : null;
}
const pubBoard = (L) => L.cols.map((c) => ({ cat: c.cat, done: c.cells.map((x) => x.done) }));
const pubPlayers = (L) => L.ps.map((p) => ({ id: p.s.id, name: p.name, av: p.av, score: p.score, host: p === L.ps[0], bot: !!p.bot }));
const BOTN = [["Robo", "p.cowboy"], ["Pixel", "p.samurai"], ["Quizbot", "p.pharao"], ["Nova", "p.ranger"], ["Zack", "p.bayer"]];
const BOTP = [0.88, 0.78, 0.62, 0.5, 0.4];   // Trefferquote der Bots je Feldwert
const rnd = (a, b) => a + Math.random() * (b - a);

module.exports = (io) => {
  const find = (s) => s.bl;
  const to = (L, ev, d) => { for (const p of L.ps) p.s.emit(ev, d); };
  const lobbyState = (L) => ({ code: L.code, phase: L.phase, players: pubPlayers(L), cats: mcq.cats(), sel: L.sel });
  const humans = (L) => L.ps.filter((p) => !p.bot);
  const clearBots = (L) => { for (const t of L.bt || []) clearTimeout(t); L.bt = []; };
  const later = (L, ms, fn) => { (L.bt = L.bt || []).push(setTimeout(fn, ms)); };
  const sync = (L) => to(L, "bd:lobby", lobbyState(L));

  function leave(s) {
    const L = find(s); if (!L) return; s.bl = null;
    const i = L.ps.findIndex((p) => p.s === s); if (i < 0) return;
    const was = L.ps[i]; L.ps.splice(i, 1);
    if (!humans(L).length) { clearTimeout(L.timer); clearBots(L); lobbies.delete(L.code); return; }
    if (L.phase === "lobby") return sync(L);
    to(L, "bd:left", { name: was.name });
    if (L.ps.length < 2 && L.phase !== "end") return finish(L, "Alle anderen haben das Spiel verlassen.");
    if (L.chooser === was) { L.chooser = L.ps[i % L.ps.length]; if (L.phase === "pick" || L.phase === "wager") toPick(L); }
    else if (L.phase === "q" || L.phase === "wager") checkAllAnswered(L);
  }

  function start(L) {
    const cols = makeBoard(L.sel); if (!cols) return false;
    L.cols = cols; L.phase = "pick"; L.dd = null;
    const cand = []; for (let c = 0; c < NCAT; c++) for (let r = 2; r < 5; r++) cand.push([c, r]);
    L.dd = cand[Math.floor(Math.random() * cand.length)];
    for (const p of L.ps) p.score = 0;
    L.chooser = L.ps[Math.floor(Math.random() * L.ps.length)];
    to(L, "bd:start", { cats: L.cols.map((c) => c.cat) });
    L.timer = setTimeout(() => toPick(L), 1200);
    return true;
  }
  function toPick(L) {
    clearTimeout(L.timer); L.phase = "pick"; L.cur = null;
    clearBots(L);
    to(L, "bd:board", { board: pubBoard(L), players: pubPlayers(L), chooser: L.chooser.s.id, left: L.cols.reduce((n, c) => n + c.cells.filter((x) => !x.done).length, 0) });
    if (L.chooser.bot) later(L, rnd(1600, 3200), () => {
      const free = []; L.cols.forEach((c, ci) => c.cells.forEach((x, r) => { if (!x.done) free.push([ci, r]); }));
      if (free.length && L.phase === "pick") { const [c, r] = free[Math.floor(Math.random() * free.length)]; pick(L, L.chooser, c, r); }
    });
  }
  function pick(L, p, c, r) {
    if (L.phase !== "pick" || L.chooser !== p) return;
    c = Math.floor(+c); r = Math.floor(+r);
    const cell = L.cols[c] && L.cols[c].cells[r]; if (!cell || cell.done) return;
    cell.done = true;
    L.cur = { c, r, cell, value: VALUES[r], dd: !!(L.dd && L.dd[0] === c && L.dd[1] === r), ans: new Map(), got: new Set() };
    if (L.cur.dd) {
      L.phase = "wager";
      const max = Math.max(500, p.score), opts = [...new Set([100, 300, 500, max])].filter((x) => x <= max).sort((a, b) => a - b);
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
  function showQ(L) {
    L.phase = "q"; const u = L.cur, q = u.cell.q; u.t0 = Date.now();
    to(L, "bd:q", { c: u.c, r: u.r, cat: L.cols[u.c].cat, value: u.value, dd: u.dd, chooser: L.chooser.s.id, text: q.q, img: q.img, opts: q.opts, ms: MS, board: pubBoard(L) });
    L.timer = setTimeout(() => reveal(L), MS + 1200);
    clearBots(L);
    for (const b of eligible(L)) if (b.bot) {
      const right = Math.random() < BOTP[u.r] , k = right ? q.ans : [0, 1, 2, 3].filter((x) => x !== q.ans)[Math.floor(Math.random() * 3)];
      later(L, rnd(MS * 0.12, MS * 0.65), () => answer(L, b, k));
    }
  }
  const eligible = (L) => (L.cur.dd ? [L.chooser] : L.ps);
  function answer(L, p, k) {
    if (L.phase !== "q" || !L.cur) return;
    if (L.cur.dd && p !== L.chooser) return;
    if (L.cur.ans.has(p)) return;
    k = Math.floor(+k); if (!(k >= 0 && k < 4)) return;
    L.cur.ans.set(p, { k, t: Date.now() - L.cur.t0 });
    for (const o of L.ps) if (o !== p) o.s.emit("bd:got", { id: p.s.id });
    checkAllAnswered(L);
  }
  function checkAllAnswered(L) {
    if (L.phase !== "q" || !L.cur) return;
    if (eligible(L).every((p) => L.cur.ans.has(p) || !L.ps.includes(p))) reveal(L);
  }
  function reveal(L) {
    if (L.phase !== "q") return; clearTimeout(L.timer); clearBots(L); L.phase = "reveal";
    const u = L.cur, q = u.cell.q, res = [];
    let fastest = null;
    for (const p of eligible(L)) {
      const a = u.ans.get(p); let d = 0, ok = false;
      if (a && a.t <= MS + 1200) {
        if (a.k === q.ans) { ok = true; d = u.value; if (!fastest || a.t < fastest.t) fastest = { p, t: a.t }; }
        else d = -(u.dd ? u.value : Math.round(u.value / 2));
      }
      p.score += d; if (L.ps.includes(p)) res.push({ id: p.s.id, pick: a ? a.k : -1, ok, d });
    }
    if (fastest && L.ps.includes(fastest.p)) L.chooser = fastest.p;
    else { const i = L.ps.indexOf(L.chooser); L.chooser = L.ps[(i + 1) % L.ps.length]; }
    to(L, "bd:res", { c: u.c, r: u.r, ans: q.ans, res, players: pubPlayers(L), next: L.chooser.s.id });
    const left = L.cols.some((c) => c.cells.some((x) => !x.done));
    L.timer = setTimeout(() => (left ? toPick(L) : finish(L)), REVEAL);
  }
  function finish(L, why) {
    clearTimeout(L.timer); clearBots(L); L.phase = "end";
    const rank = [...L.ps].sort((a, b) => b.score - a.score);
    const top = rank[0] ? rank[0].score : 0, winners = rank.filter((p) => p.score === top).map((p) => p.s.id);
    to(L, "bd:end", { players: pubPlayers(L).sort((a, b) => b.score - a.score), winners, why: why || "" });
  }

  io.on("connection", (s) => {
    const who = (m) => ({ s, fid: FID.test(String(m && m.fid)) ? m.fid : "", name: clean(m && m.name, 14) || "Spieler", av: clean(m && m.av, 40) || "p.cowboy", score: 0 });
    const guard = (fn) => (m) => { try { fn(m || {}); } catch (e) { console.log("[BOARD]", e.message); } };
    s.on("bd:create", guard((m) => {
      leave(s);
      const L = { code: newCode(), ps: [], phase: "lobby", cols: [], timer: null, sel: [], bt: [] }; lobbies.set(L.code, L);
      L.ps.push(who(m)); s.bl = L; L.sel = []; sync(L);
    }));
    s.on("bd:join", guard((m) => {
      const code = clean(m.code, 4).toUpperCase(), L = lobbies.get(code);
      if (!L) return s.emit("bd:err", "Diese Lobby gibt es nicht (mehr).");
      if (find(s) === L) return sync(L);
      if (L.phase !== "lobby") return s.emit("bd:err", "Das Spiel läuft schon. Warte auf die nächste Runde.");
      if (L.ps.length >= MAXP && L.ps[L.ps.length - 1].bot) L.ps.pop();   // ein Bot macht Platz
      if (L.ps.length >= MAXP) return s.emit("bd:err", "Die Lobby ist voll (höchstens 6 Spieler).");
      leave(s); L.ps.splice(humans(L).length, 0, who(m)); s.bl = L; sync(L);
    }));
    s.on("bd:start", guard(() => {
      const L = find(s); if (!L || L.phase !== "lobby" || L.ps[0].s !== s) return;
      if (L.ps.length < 1) return;
      if (!start(L)) s.emit("bd:err", "Es konnten nicht genug Fragen gefunden werden.");
    }));
    s.on("bd:cats", guard((m) => {
      const L = find(s); if (!L || L.phase !== "lobby" || L.ps[0].s !== s) return;
      const have = mcq.cats(); L.sel = [...new Set(Array.isArray(m.list) ? m.list : [])].filter((c) => have.includes(c)).slice(0, NCAT); sync(L);
    }));
    s.on("bd:bots", guard((m) => {
      const L = find(s); if (!L || L.phase !== "lobby" || L.ps[0].s !== s) return;
      if (m.act === "clear") L.ps = humans(L);
      else {
        const want = m.act === "add" ? L.ps.length + 1 : Math.max(4, L.ps.length);
        const used = new Set(L.ps.map((p) => p.name));
        while (L.ps.length < Math.min(want, MAXP)) {
          const b = BOTN.find((x) => !used.has(x[0])) || ["Bot" + L.ps.length, "p.cowboy"]; used.add(b[0]);
          L.ps.push({ s: { id: "bot-" + L.code + "-" + b[0], emit() {} }, fid: "", name: b[0], av: b[1], score: 0, bot: true });
        }
      }
      sync(L);
    }));
    s.on("bd:pick", guard((m) => { const L = find(s); const p = L && L.ps.find((x) => x.s === s); if (p) pick(L, p, m.c, m.r); }));
    s.on("bd:wager", guard((m) => { const L = find(s); const p = L && L.ps.find((x) => x.s === s); if (p) wager(L, p, m.v); }));
    s.on("bd:ans", guard((m) => { const L = find(s); const p = L && L.ps.find((x) => x.s === s); if (p) answer(L, p, m.k); }));
    s.on("bd:again", guard(() => {
      const L = find(s); if (!L || L.phase !== "end" || L.ps[0].s !== s) return;
      L.phase = "lobby"; for (const p of L.ps) p.score = 0; sync(L);
    }));
    s.on("bd:inv", guard((m) => {
      const L = find(s); if (!L || L.phase !== "lobby" || !s.fid || !FID.test(String(m.to))) return;
      const me = L.ps.find((p) => p.s === s);
      for (const [, t] of io.sockets.sockets) if (t.fid === m.to && t.friends && t.friends.has(s.fid) && !t.rm && !t.noreq && !t.bl) t.emit("bd:inv", { name: me ? me.name : "Ein Freund", code: L.code });
    }));
    s.on("bd:leave", () => leave(s));
    s.on("disconnect", () => leave(s));
  });
};
module.exports._test = { makeBoard, VALUES, LVLS };
