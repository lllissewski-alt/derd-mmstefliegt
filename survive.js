// Überleben: Du hast 3 Herzen. Jede falsche Antwort kostet eins. Die Fragen werden immer schwerer. Wie weit kommst du?
const path = require("path");
const mcq = require("./mcq");
const store = require("./store"), brain = require("./brain");
const SUF = global.QLANG && global.QLANG !== "de" ? global.QLANG + "__" : "";   // andere Sprache = eigene Ablage
const FILE = (process.env.SURVIVE_FILE || path.join(__dirname, "survive.json")) + SUF;
const MS = 15000, MS_HARD = 10000, REVEAL = +process.env.SURVIVE_REVEAL || 1600, HEARTS = 3;
const db = store("__survive__" + SUF, FILE, () => ({ top: [] }));
require("./hooks").on("forget", async (fid) => { await db.ready; db.data.top = db.data.top.filter((x) => x.fid !== fid); db.save(); });
const clean = (s, n) => String(s || "").replace(/[<>\u0000-\u001f]/g, "").trim().slice(0, n);
const lvlsFor = (n, d) => d === "schwer" ? (n < 3 ? [2] : n < 8 ? [2, 3] : [3]) : d === "mittel" ? (n < 3 ? [1, 2] : n < 8 ? [2] : n < 14 ? [2, 3] : [3]) : (n < 5 ? [1] : n < 10 ? [1, 2] : n < 16 ? [2] : n < 22 ? [2, 3] : [3]);
const msFor = (n, d) => (n >= (d === "schwer" ? 5 : d === "mittel" ? 9 : 12) ? MS_HARD : MS);
const pub = () => db.data.top.slice(0, 10).map((x, i) => ({ r: i + 1, name: x.name, av: x.av, score: x.score }));

module.exports = (io) => io.on("connection", (s) => {
  let run = null;
  const stop = () => { if (run) { clearTimeout(run.timer); run = null; } };
  const finish = async () => {
    if (!run) return; const r = run; clearTimeout(r.timer); run = null;
    await db.ready;
    let rank = 0;
    if (r.fid && r.score > 0 && r.diff !== "leicht") {
      const t = db.data.top, old = t.find((x) => x.fid === r.fid);
      if (!old) t.push({ fid: r.fid, name: r.name, av: r.av, score: r.score, t: Date.now() });
      else { old.name = r.name; old.av = r.av; if (r.score > old.score) { old.score = r.score; old.t = Date.now(); } }
      t.sort((a, b) => b.score - a.score || a.t - b.t); if (t.length > 50) t.length = 50;
      rank = t.findIndex((x) => x.fid === r.fid) + 1; db.save();
    }
    s.emit("sv:end", { score: r.score, rank, board: pub(), hearts: r.hearts });
  };
  const ask = () => {
    if (!run) return;
    const r = run, q = mcq.one(lvlsFor(r.score, r.diff), r.used, r.last) || mcq.one([1, 2, 3], r.used, r.last) || mcq.one([1, 2, 3], null, null);
    if (!q) return finish();
    brain.mark(s, q.h); r.used.add(q.h); r.last = q.cat; r.q = q; r.t0 = Date.now(); r.ms = msFor(r.score, r.diff); r.done = false; r.i++;
    s.emit("sv:q", { i: r.i, h: q.h, score: r.score, hearts: r.hearts, cat: q.cat, text: q.q, img: q.img, opts: q.opts, ms: r.ms, lvl: q.lvl });
    r.timer = setTimeout(() => answer(r.i, -1), r.ms + 1200);
  };
  const answer = (i, k) => {
    if (!run || run.done || i !== run.i) return;
    const r = run; r.done = true; clearTimeout(r.timer);
    const q = r.q, el = Date.now() - r.t0, ok = k >= 0 && el <= r.ms + 1200 && k === q.ans;
    if (ok) r.score++; else r.hearts--;
    if (k >= 0) brain.answer(q.h, ok);
    s.emit("sv:res", { ok, ans: q.ans, pick: k, score: r.score, hearts: r.hearts, ...brain.extra(q.h) });
    r.timer = setTimeout(() => (r.hearts <= 0 ? finish() : ask()), REVEAL * (brain.extra(q.h).info ? 2 : 1));
  };
  s.on("sv:status", async () => { await db.ready; s.emit("sv:status", { board: pub() }); });
  s.on("sv:start", (m) => {
    stop();
    run = { fid: /^[A-Z0-9]{6,10}$/.test(String(m && m.fid)) ? m.fid : "", name: clean(m && m.name, 14) || "Spieler", av: clean(m && m.av, 40), score: 0, hearts: HEARTS, diff: ["leicht", "mittel", "schwer"].includes(m && m.diff) ? m.diff : "leicht", used: new Set(), last: null, i: -1 };
    run.used.avoid = [brain.seenOf(s)];
    ask();
  });
  s.on("sv:ans", (m) => { if (m) answer(+m.i, Math.floor(+m.k)); });
  s.on("sv:quit", () => { if (run) finish(); });
  s.on("disconnect", () => { if (run) finish(); });
});
module.exports._lvlsFor = lvlsFor;
