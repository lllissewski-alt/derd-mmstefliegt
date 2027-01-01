// Duell: Zwei Spieler beantworten gleichzeitig dieselben Fragen. Richtig = 100 Punkte, dazu bis 50 für Tempo.
// Schnellsuche (zufälliger Gegner), Raumcode für Freunde, Computer-Gegner und Revanche.
const LG = require("./sprachen"), LANG = global.QLANG || "de";
const mcq = require("./mcq");
const rank = require("./rank");
const brain = require("./brain");
const readToken = require("./accounts").readToken, PL = require("./platz"), HALT = Math.min(PL.HALT, 60000);
const N = +process.env.DUEL_ROUNDS || 8, MS = +process.env.DUEL_MS || 12000, REVEAL = +process.env.DUEL_REVEAL || 2200;
const clean = (s, n) => String(s || "").replace(/[<>\u0000-\u001f]/g, "").trim().slice(0, n);
const queue = [];            // wartende Spieler (Schnellsuche)
const rqueue = [];           // wartende Spieler (Ranked), mit Wartezeit
const recent = new Map();    // Spielerpaar -> Zeiten der letzten Ranked-Spiele (gegen Wertungs-Tausch)
const codes = new Map(); LG.regCodes(LANG, (c) => codes.has(c), "du");     // Raumcode -> wartender Spieler
const CODE = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const newCode = () => { let c; do c = Array.from({ length: 4 }, () => CODE[Math.floor(Math.random() * CODE.length)]).join(""); while (codes.has(c)); return c; };
const BOTMS = +process.env.DUEL_BOT_MS || 8000;
const BOTS = [["Robo", "p.cowboy"], ["Pixel", "p.cowboy"], ["Quizbot", "p.cowboy"]];

module.exports = (io) => {
  const DIFFS = { leicht: [[1], [1, 2]], mittel: [[1, 2], [2]], schwer: [[2, 3], [3]] };
  const pl = (s) => ({ s, fid: s.dfid, name: s.dname, av: s.dav, bot: false, diff: s.ddiff || "mittel" });
  const unq = (s) => { const i = queue.findIndex((p) => p.s === s); if (i >= 0) queue.splice(i, 1); const j = rqueue.findIndex((p) => p.s === s); if (j >= 0) rqueue.splice(j, 1); for (const [c, p] of codes) if (p.s === s) codes.delete(c); };
  // Jeder merkt sich sein letztes Bild (p.zu), damit er nach einer Unterbrechung weiterspielen kann
  const send = (p, ev, d) => { if (p.bot) return; const z = p.zu || (p.zu = []); if (ev === "du:match" || ev === "du:end") z.length = 0; else if (ev === "du:q") z.length = Math.min(z.length, 1); z.push({ ev, d, t: Date.now() }); if (ev === "du:end") p.sah = !p.weg; p.s.emit(ev, d); };
  const wartet = (p) => { for (const [c, q] of codes) if (q === p) return c; return ""; };
  const fort = (p) => { clearTimeout(p.wt); p.fort = true; const c = wartet(p), m = p.m; if (c) codes.delete(c); if (p.s.dm === m) p.s.dm = null; if (m && !m.over) end(m, "Dein Gegner hat das Spiel verlassen.", m.a === p ? 0 : 1); };
  const weg = (p, ms) => { p.weg = true; clearTimeout(p.wt); p.wt = setTimeout(() => { try { fort(p); } catch (e) { console.log("[DUELL]", e.message); } }, ms); p.wt.unref(); };
  const platz = (p) => PL.geben(p.s, p, { k: "du", lang: LANG, code: wartet(p), da: () => !p.fort && !!(p.m || wartet(p)), raus: () => fort(p), hin: (s) => zurueck(p, s) });
  function zurueck(p, s) {
    const alt = p.s, m = p.m; if (alt !== s) { if (s.dm && s.dm !== m) s.emit("wd:weg", {}); if (alt.dm === m) alt.dm = null; PL.ersetzt(alt, s); s.pic = alt.pic; s.ddiff = alt.ddiff; s.dfid = p.fid; s.dname = p.name; s.dav = p.av; p.s = s; }
    clearTimeout(p.wt); p.weg = false; s.dm = m || null; s.emit("wd:da", { k: "du" }); platz(p); if (!m) return s.emit("du:wait", { code: wartet(p) });
    const o = m.a === p ? m.b : m.a, side = m.a === p ? 0 : 1; if (p.priv && o.priv && o.s && o.s.pic) s.emit("pics", { opp: o.s.pic });
    for (const { ev, d, t } of p.zu || []) s.emit(ev, { ...d, ...(d.ms ? { ms: Math.max(400, d.ms - (Date.now() - t)) } : {}), ...(ev === "du:q" && m.ans[side] ? { mein: m.ans[side].k } : {}), ...(ev === "du:end" && p.sah ? { schon: true } : {}), spaet: true });
  }

  function startMatch(a, b, ranked) {
    const rk = ranked ? rank.diffFor(Math.round((rank.eloOf(a.rec) + rank.eloOf(b.rec)) / 2)) : null;
    const m = { a, b, ranked: !!ranked, diff: ranked ? "ranked" : a.diff || "mittel", qs: mcq.many(N, ...(rk || DIFFS[a.diff || "mittel"]), [a.s, b.s].filter(Boolean).map(brain.seenOf)), i: -1, score: [0, 0], ok: [0, 0], ans: [null, null], timer: null, over: false, again: [false, false] };
    if (m.qs.length < 3) { m.qs = mcq.many(N, [1, 2]); m.diff = ranked ? "ranked" : "leicht"; if (m.qs.length < 3) return; }
    for (const p of [a, b]) { p.m = m; if (p.s) { p.s.dm = m; if (!p.weg) platz(p); } }
    const rv = (p) => (ranked ? rank.view(p.rec) : undefined);
    send(a, "du:match", { opp: { name: b.name, av: b.av, bot: b.bot, rk: rv(b) }, n: m.qs.length, diff: m.diff, ranked: !!ranked });
    send(b, "du:match", { opp: { name: a.name, av: a.av, bot: a.bot, rk: rv(a) }, n: m.qs.length, diff: m.diff, ranked: !!ranked });
    m.timer = setTimeout(() => ask(m), 2200);
  }
  function ask(m) {
    if (m.over) return;
    m.i++; if (m.i >= m.qs.length) return end(m, "fertig");
    const q = m.qs[m.i]; m.ans = [null, null]; m.t0 = Date.now(); brain.mark(m.a.s, q.h); brain.mark(m.b.s, q.h);
    const base = { i: m.i, h: q.h, n: m.qs.length, cat: q.cat, text: q.q, img: q.img, opts: q.opts, ms: MS };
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
    for (const s of [0, 1]) if (m.ans[s] && !(s ? m.b : m.a).bot && m.ans[s].k >= 0) brain.answer(q.h, oks[s]);
    const ex = brain.extra(q.h);
    const pick = (s) => (m.ans[s] ? m.ans[s].k : -1);
    send(m.a, "du:res", { i: m.i, ans: q.ans, pick: pick(0), oppPick: pick(1), ok: oks[0], oppOk: oks[1], gain: gain[0], oppGain: gain[1], me: m.score[0], opp: m.score[1], ...ex });
    send(m.b, "du:res", { i: m.i, ans: q.ans, pick: pick(1), oppPick: pick(0), ok: oks[1], oppOk: oks[0], gain: gain[1], oppGain: gain[0], me: m.score[1], opp: m.score[0], ...ex });
    m.timer = setTimeout(() => ask(m), REVEAL * (ex.info ? 1.8 : 1));
  }
  function end(m, why, leaver) {
    if (m.over) return; m.over = true; clearTimeout(m.timer); clearTimeout(m.botT);
    const w = leaver === 0 ? 1 : leaver === 1 ? 0 : m.score[0] === m.score[1] ? -1 : m.score[0] > m.score[1] ? 0 : 1;
    let rk = null;
    if (m.ranked && m.a.rec && m.b.rec) {
      const key = [m.a.u, m.b.u].sort().join("|"), now = Date.now(), list = (recent.get(key) || []).filter((t) => now - t < 36e5);
      const capped = list.length >= 4;   // gleiche zwei Spieler zu oft: keine Wertung mehr (gegen Tauschen)
      list.push(now); recent.set(key, list);
      rk = rank.result(m.a.rec, m.b.rec, m.score, m.ok, m.qs.length, w, leaver === 0 || leaver === 1, capped);
    }
    for (const side of [0, 1]) {
      const p = side ? m.b : m.a, o = side ? m.a : m.b;
      send(p, "du:end", { win: w === -1 ? null : w === side, me: m.score[side], opp: m.score[1 - side], ok: m.ok[side], n: m.qs.length, why, oppName: o.name, ranked: m.ranked, rk: rk ? rk[side] : undefined });
    }
  }
  const rematch = (m, side) => {
    if (!m.over || m.ranked) return; m.again[side] = true;
    const o = side ? m.a : m.b; if (o.bot) m.again[1 - side] = true;
    send(o, "du:again", {});
    if (m.again[0] && m.again[1]) { if (m.a.s) m.a.s.dm = null; if (m.b.s) m.b.s.dm = null; startMatch(m.a, m.b); }
  };

  // Gegner für Ranked: erst ähnliche Wertung, mit der Wartezeit wird der Bereich größer (200, dann +100 alle 8 Sekunden).
  function tryRanked() {
    const now = Date.now();
    for (let i = 0; i < rqueue.length; i++) for (let j = i + 1; j < rqueue.length; j++) {
      const a = rqueue[i], b = rqueue[j]; if (!a.s.connected || !b.s.connected || a.u === b.u) continue;
      const wait = Math.max(now - a.t0, now - b.t0), win = 200 + 100 * Math.floor(wait / 8000);
      if (Math.abs(rank.eloOf(a.rec) - rank.eloOf(b.rec)) <= win) { rqueue.splice(j, 1); rqueue.splice(i, 1); startMatch(a, b, true); return tryRanked(); }
    }
  }
  setInterval(tryRanked, 2000).unref();

  io.on("connection", (s) => {
    const who = (d) => { s.dfid = clean(d && d.fid, 10); s.dname = clean(d && d.name, 14) || "Spieler"; s.dav = clean(d && d.av, 40) || "p.cowboy"; s.ddiff = DIFFS[d && d.diff] ? d.diff : "mittel"; return /^[A-Z0-9]{6,10}$/.test(s.dfid); };
    const leave = () => {
      unq(s); const m = s.dm; s.dm = null; if (m) fort(m.a.s === s ? m.a : m.b);
    };
    s.on("du:find", (d) => {
      if (!who(d)) return; leave();
      const i = queue.findIndex((p) => p.fid !== s.dfid && p.s.connected);
      if (i >= 0) { const o = queue.splice(i, 1)[0]; startMatch(o, pl(s)); }
      else { queue.push(pl(s)); s.emit("du:wait", {}); }
    });
    const rview = async (d) => {
      await rank.db.ready; const u = readToken(d && d.token); if (!u) return null;
      return u;
    };
    s.on("rk:status", async (d) => {
      const u = await rview(d); if (!u) return s.emit("rk:status", { acc: false, board: rank.board() });
      s.emit("rk:status", { acc: true, me: rank.view(rank.get(u)), pos: rank.pos(u), board: rank.board(), place: rank.PLACE });
    });
    s.on("rk:friends", async (l) => {
      if (!Array.isArray(l)) return; await rank.db.ready;
      s.emit("rk:friends", rank.byFids(l.filter((x) => /^[A-Z0-9]{6,10}$/.test(String(x))).slice(0, 300)));
    });
    s.on("du:rfind", async (d) => {
      if (!who(d)) return; const u = await rview(d);
      if (!u) return s.emit("du:err", "Ranked geht nur mit Konto. Bitte melde dich an.");
      leave();
      if (rqueue.some((p) => p.u === u)) return s.emit("du:err", "Du suchst schon in einem anderen Fenster.");
      const rec = rank.ensure(u, s.dfid, s.dname, s.dav);
      rqueue.push({ ...pl(s), u, rec, ranked: true, t0: Date.now() });
      s.emit("du:wait", { ranked: true, me: rank.view(rec) }); tryRanked();
    });
    s.on("du:create", (d) => { if (!who(d)) return; leave(); const c = newCode(), p = pl(s); codes.set(c, p); platz(p); s.emit("du:wait", { code: c }); });
    s.on("du:join", (d) => {
      if (!who(d)) return; const c = clean(d && d.code, 4).toUpperCase(), o = codes.get(c);
      if (!o || !o.s.connected && !o.weg || o.s === s) return s.emit("du:err", LG.noCode(LANG, c, "Diesen Raumcode gibt es nicht (mehr)."));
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
    s.on("disconnect", () => {   // Platz eine Minute freihalten, auch beim Warten auf einen Freund (Link verschicken)
      const m = s.dm, w = [...codes.values()].find((p) => p.s === s), p = m ? (m.a.s === s ? m.a : m.b) : w; if (!p) return leave();
      s.dm = null; if (w) weg(w, PL.HALT); else { unq(s); weg(p, HALT); }   // wer einen Link verschickt, hat länger Zeit
    });
  });
};
