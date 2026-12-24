// Training: allein, ohne Zeitdruck. Richtig = nächste Frage wird schwerer, falsch = leichter.
// Falsch beantwortete Fragen kommen nach ein paar Fragen wieder, bis sie sitzen (auch beim nächsten Mal: die Liste liegt im Browser).
const mcq = require("./mcq"), brain = require("./brain");
const hashes = (l, n) => (Array.isArray(l) ? l : []).filter((h) => typeof h === "string" && brain.byH.has(h)).slice(-n);
module.exports = (io) => io.on("connection", (s) => {
  let t = null;
  const next = () => {
    if (!t) return; t.i++; let q = null, again = false;
    const due = t.wrong.findIndex((w) => w.at <= t.i);
    if (due >= 0 && (t.only || !t.rep)) {   
      const w = t.wrong.splice(due, 1)[0]; q = mcq.byHash(w.h); again = !!q; }
    if (!q) {
      const lo = Math.floor(t.skill), lvl = Math.min(3, Math.max(1, Math.random() < t.skill - lo ? lo + 1 : lo));
      const cat = t.cats.length ? t.cats[Math.floor(Math.random() * t.cats.length)] : null;
      for (const l of [[lvl], [1, 2, 3]]) { q = mcq.one(l, t.used, t.last, cat); if (q) break; }
      if (!q) { t.used = new Set(); t.used.avoid = [brain.seenOf(s)]; q = mcq.one([1, 2, 3], t.used, t.last, cat); }
    }
    if (!q) return s.emit("tr:err", "Zu diesem Thema gibt es gerade keine Fragen.");
    t.rep = again; t.used.add(q.h); t.last = q.cat; t.q = q; t.open = true; brain.mark(s, q.h);
    s.emit("tr:q", { i: t.i, h: q.h, cat: q.cat, text: q.q, img: q.img, opts: q.opts, lvl: q.lvl, skill: t.skill, again, n: t.n, ok: t.ok, run: t.run, best: t.best });
  };
  s.on("tr:cats", () => s.emit("tr:cats", mcq.cats()));
  s.on("tr:start", (m) => {
    m = m && typeof m === "object" ? m : {}; const have = mcq.cats();
    t = { i: -1, n: 0, ok: 0, run: 0, best: 0, skill: 1.3, last: null, used: new Set(), cats: (Array.isArray(m.cats) ? m.cats : []).filter((c) => have.includes(c)).slice(0, 12), wrong: [], miss: {}, rep: false, only: !!m.only, open: false };
    t.used.avoid = [brain.seenOf(s)];
    const old = hashes(m.wrong, 200).filter((h) => !t.cats.length || t.cats.includes(brain.byH.get(h).cat)).sort(() => Math.random() - 0.5).slice(0, 8);
    old.forEach((h, k) => { t.wrong.push({ h, at: m.only ? k : 2 + k * 4 }); t.used.add(h); });
    next();
  });
  s.on("tr:ans", (m) => {
    if (!t || !t.open || !m || +m.i !== t.i) return; const k = Math.floor(+m.k); if (!(k >= 0 && k < 4)) return;
    t.open = false; const q = t.q, ok = k === q.ans; t.n++;
    if (ok) { t.ok++; t.run++; t.best = Math.max(t.best, t.run); t.skill = Math.min(3, t.skill + 0.2); }
    else { t.run = 0; t.skill = Math.max(1, t.skill - 0.3); const c = t.miss[q.h] = (t.miss[q.h] || 0) + 1; if (c <= 2) t.wrong.push({ h: q.h, at: t.i + (c === 1 ? 5 : 11) + Math.floor(Math.random() * 3) }); t.wrong.sort((a, b) => a.at - b.at); }
    brain.answer(q.h, ok);
    s.emit("tr:res", { i: t.i, h: q.h, cat: q.cat, ok, ans: q.ans, pick: k, n: t.n, good: t.ok, run: t.run, best: t.best, skill: t.skill, ...brain.extra(q.h) });
  });
  s.on("tr:next", () => { if (t && !t.open) next(); });
  s.on("tr:quit", () => { t = null; });
  s.on("disconnect", () => { t = null; });
});
