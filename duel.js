// Duell: Zwei Spieler beantworten gleichzeitig dieselben Fragen. Richtig = 100 Punkte, dazu bis 50 für Tempo.
// Schnellsuche (zufälliger Gegner), Raumcode für Freunde, Computer-Gegner und Revanche.
const mcq = require("./mcq");
const N = +process.env.DUEL_ROUNDS || 8, MS = +process.env.DUEL_MS || 12000, REVEAL = +process.env.DUEL_REVEAL || 2200;
const clean = (s, n) => String(s || "").replace(/[<>\u0000-\u001f]/g, "").trim().slice(0, n);
const queue = [];            // wartende Spieler (Schnellsuche)
const codes = new Map();     // Raumcode -> wartender Spieler
const CODE = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const newCode = () => { let c; do c = Array.from({ length: 4 }, () => CODE[Math.floor(Math.random() * CODE.length)]).join(""); while (codes.has(c)); return c; };
const BOTMS = +process.env.DUEL_BOT_MS || 8000;
const BOTS = [["Robo", "p.cowboy"], ["Pixel", "p.cowboy"], ["Quizbot", "p.cowboy"]];

module.exports = (io) => {
  const DIFFS = { leicht: [[1, 2], [2]], mittel: [[2], [2, 3]], schwer: [[3], [3]] };
  const pl = (s) => ({ s, fid: s.dfid, name: s.dname, av: s.dav, bot: false, diff: s.ddiff || "mittel" });
  const unq = (s) => { const i = queue.findIndex((p) => p.s === s); if (i >= 0) queue.splice(i, 1); for (const [c, p] of codes) if (p.s === s) codes.delete(c); };
  const send = (p, ev, d) => { if (!p.bot) p.s.emit(ev, d); };

  function startMatch(a, b) {
    const m = { a, b, diff: a.diff || "mittel", qs: mcq.many(N, ...DIFFS[a.diff || "mittel"]), i: -1, score: [0, 0], ok: [0, 0], ans: [null, null], timer: null, over: false, again: [false, false] };
    if (m.qs.length < 3) { m.qs = mcq.many(N, [1, 2]); m.diff = "leicht"; if (m.qs.length < 3) return; }
    a.s && (a.s.dm = m); b.s && (b.s.dm = m);
    send(a, "du:match", { opp: { name: b.name, av: b.av, bot: b.bot }, n: m.qs.length, diff: m.diff });
    send(b, "du:match", { opp: { name: a.name, av: a.av, bot: a.bot }, n: m.qs.length, diff: m.diff });
    m.timer = setTimeout(() => ask(m), 2200);
  }
  function ask(m) {
    if (m.over) return;
    m.i++; if (m.i >= m.qs.length) return end(m, "fertig");
    const q = m.qs[m.i]; m.ans = [null, null]; m.t0 = Date.now();
    const base = { i: m.i, n: m.qs.length, cat: q.cat, text: q.q, img: q.img, opts: q.opts, ms: MS };
    send(m.a, "du:q", { ...base, me: m.score[0], opp: m.score[1] });
    send(m.b, "du:q", { ...base, me: m.score[1], opp: m.score[0] });
    for (const side of [0, 1]) {
      const p = side ? m.b : m.a;
      if (p.bot) {   // Computer: antwortet nach 2 bis 9 Sekunden, trifft in etwa 70 % richtig
        const d = BOTMS * (0.25 + Math.random() * 0.75), right = Math.random() < (q.lvl >= 2 ? 0.6 : 0.78);
        m.botT = setTimeout(() => { const k = right ? q.ans : [0, 1, 2, 3].filter((x) => x !== q.ans)[Math.floor(Math.random() * 3)]; take(m, side, m.i, k); }, d);
      }
    }
    m.timer = setTimeout(() => reveal(m), MS + 1200);
  }
  function take(m, side, i, k) {
    if (m.over || i !== m.i || m.ans[side]) return;
    m.ans[side] = { k, t: Date.now() - m.t0 };
    const other = side ? m.a : m.b; send(other, "du:got", { i });
    if (m.ans[0] && m.ans[1]) { clearTimeout(m.timer); reveal(m); }
  }
  function reveal(m) {
    if (m.over || m.shown === m.i) return; m.shown = m.i; clearTimeout(m.timer); clearTimeout(m.botT);
    const q = m.qs[m.i], gain = [0, 0], oks = [false, false];
    for (const s of [0, 1]) { const a = m.ans[s]; if (a && a.k === q.ans && a.t <= MS + 1200) { oks[s] = true; gain[s] = 100 + Math.round(50 * Math.max(0, MS - a.t) / MS); m.score[s] += gain[s]; m.ok[s]++; } }
    const pick = (s) => (m.ans[s] ? m.ans[s].k : -1);
    send(m.a, "du:res", { i: m.i, ans: q.ans, pick: pick(0), oppPick: pick(1), ok: oks[0], oppOk: oks[1], gain: gain[0], oppGain: gain[1], me: m.score[0], opp: m.score[1] });
    send(m.b, "du:res", { i: m.i, ans: q.ans, pick: pick(1), oppPick: pick(0), ok: oks[1], oppOk: oks[0], gain: gain[1], oppGain: gain[0], me: m.score[1], opp: m.score[0] });
    m.timer = setTimeout(() => ask(m), REVEAL);
  }
  function end(m, why, leaver) {
    if (m.over) return; m.over = true; clearTimeout(m.timer); clearTimeout(m.botT);
    const w = leaver === 0 ? 1 : leaver === 1 ? 0 : m.score[0] === m.score[1] ? -1 : m.score[0] > m.score[1] ? 0 : 1;
    for (const side of [0, 1]) {
      const p = side ? m.b : m.a, o = side ? m.a : m.b;
      send(p, "du:end", { win: w === -1 ? null : w === side, me: m.score[side], opp: m.score[1 - side], ok: m.ok[side], n: m.qs.length, why, oppName: o.name });
    }
  }
  const rematch = (m, side) => {
    if (!m.over) return; m.again[side] = true;
    const o = side ? m.a : m.b; if (o.bot) m.again[1 - side] = true;
    send(o, "du:again", {});
    if (m.again[0] && m.again[1]) { if (m.a.s) m.a.s.dm = null; if (m.b.s) m.b.s.dm = null; startMatch(m.a, m.b); }
  };

  io.on("connection", (s) => {
    const who = (d) => { s.dfid = clean(d && d.fid, 10); s.dname = clean(d && d.name, 14) || "Spieler"; s.dav = clean(d && d.av, 40) || "p.cowboy"; s.ddiff = DIFFS[d && d.diff] ? d.diff : "mittel"; return /^[A-Z0-9]{6,10}$/.test(s.dfid); };
    const leave = () => {
      unq(s); const m = s.dm; s.dm = null;
      if (m && !m.over) end(m, "Dein Gegner hat das Spiel verlassen.", m.a.s === s ? 0 : 1);
    };
    s.on("du:find", (d) => {
      if (!who(d)) return; leave();
      const i = queue.findIndex((p) => p.fid !== s.dfid && p.s.connected);
      if (i >= 0) { const o = queue.splice(i, 1)[0]; startMatch(o, pl(s)); }
      else { queue.push(pl(s)); s.emit("du:wait", {}); }
    });
    s.on("du:create", (d) => { if (!who(d)) return; leave(); const c = newCode(); codes.set(c, pl(s)); s.emit("du:wait", { code: c }); });
    s.on("du:join", (d) => {
      if (!who(d)) return; const c = clean(d && d.code, 4).toUpperCase(), o = codes.get(c);
      if (!o || !o.s.connected || o.s === s) return s.emit("du:err", "Diesen Raumcode gibt es nicht (mehr).");
      leave(); codes.delete(c); startMatch(o, pl(s));
    });
    s.on("du:bot", (d) => {
      if (!who(d)) return; leave();
      const b = BOTS[Math.floor(Math.random() * BOTS.length)];
      startMatch(pl(s), { s: null, fid: "BOT", name: b[0], av: b[1], bot: true });
    });
    s.on("du:ans", (d) => { const m = s.dm; if (!m || !d) return; take(m, m.a.s === s ? 0 : 1, +d.i, Math.floor(+d.k)); });
    s.on("du:again", () => { const m = s.dm; if (m) rematch(m, m.a.s === s ? 0 : 1); });
    s.on("du:leave", leave);
    s.on("disconnect", leave);
  });
};
