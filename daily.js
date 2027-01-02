// Tägliche Challenge: 10 Fragen pro Tag, für alle gleich, einmal pro Spieler, mit Tages-Rangliste.
// Die richtigen Antworten bleiben auf dem Server. Die Rangliste liegt in einer Datei (bei Render nach Neustart weg).
const fs = require("fs"), path = require("path");
const Q = require("./questions"), brain = require("./brain"), PL = require("./platz"), LANG = global.QLANG || "de";
const SUF = global.QLANG && global.QLANG !== "de" ? global.QLANG + "__" : "";   // andere Sprache = eigene Ablage
const FILE = (process.env.DAILY_FILE || path.join(__dirname, "daily.json")) + SUF;
const N = 10, MS = 15000, REVEAL = +process.env.DAILY_REVEAL || 2300;
const today = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" });
let db = {}; try { db = JSON.parse(fs.readFileSync(FILE, "utf8")); } catch (e) { db = {}; }
// Dauerhaft in Supabase, wenn SUPABASE_URL/SUPABASE_KEY gesetzt sind. Sonst nur Datei.
const cleanUrl = (u) => { u = String(u || "").trim().replace(/^["']|["']$/g, "").replace(/\/rest\/v1.*$/, "").replace(/\/+$/, ""); if (u && !/^https?:\/\//.test(u)) u = "https://" + u; return u; };
const URL_ = cleanUrl(process.env.SUPABASE_URL), KEY = String(process.env.SUPABASE_KEY || "").trim().replace(/^["']|["']$/g, "");
const REMOTE = !!(URL_ && KEY);
const sb = (method, q, body, prefer) => fetch(URL_ + "/rest/v1/" + q, { method, signal: AbortSignal.timeout(9000), headers: { apikey: KEY, ...(KEY.startsWith("eyJ") ? { authorization: "Bearer " + KEY } : {}), "content-type": "application/json", ...(prefer ? { prefer } : {}) }, body: body ? JSON.stringify(body) : undefined });
// Die Rangliste liegt in einer Zeile der vorhandenen Tabelle "accounts" (Nutzername __daily__, niemand kann sich damit anmelden).
// So überlebt sie jedes Hochladen neuer Dateien bei GitHub und jeden Render-Neustart, ohne dass du etwas in Supabase einrichten musst.
const ROW = "__daily__" + SUF;
let remoteOk = true;
const ready = (async () => {
  if (!REMOTE) return;
  try {
    const r = await sb("GET", "accounts?username=eq." + ROW + "&select=data");
    if (r.ok) { const j = await r.json(); if (j[0] && j[0].data && j[0].data.day) db = j[0].data; }
    else remoteOk = false;
  } catch (e) { remoteOk = false; }
  if (!remoteOk) console.log("[Challenge] Supabase nicht erreichbar – Rangliste liegt nur in einer Datei.");
})();
let dirty = false;
const save = () => { dirty = true; };
require("./hooks").on("forget", (fid) => { if (db && db.board) { db.board = db.board.filter((b) => b.fid !== fid); save(); } });
setInterval(async () => {
  if (!dirty) return; dirty = false;
  try { fs.writeFileSync(FILE + ".tmp", JSON.stringify(db)); fs.renameSync(FILE + ".tmp", FILE); } catch (e) { /* Datei ist nur Reserve */ }
  if (REMOTE && remoteOk) { try { const r = await sb("POST", "accounts?on_conflict=username", { username: ROW, display: "daily", salt: "x", pass_hash: "!" , data: db, updated_at: new Date().toISOString() }, "resolution=merge-duplicates,return=minimal"); if (!r.ok) { dirty = true; console.log("[Challenge] Speichern in Supabase fehlgeschlagen, Status " + r.status); } } catch (e) { dirty = true; } }
}, 4000).unref();
const rng = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const seedOf = (s) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const clean = (s, n) => String(s || "").replace(/[<>\u0000-\u001f]/g, "").trim().slice(0, n);
const shuffle = (arr, r) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function dayData(day) {
  if (db.day === day && db.qs) return db;
  const old = db.day === day ? db : null;
  if (old) return old;
  const r = rng(seedOf("df-daily|" + day));
  const pool = Q.BASE.filter((x) => !Q.BANNED.has(x.h) && !Q.selten(x) && !x.nische && x.type === "text" && x.lvl <= 2 && !/^https?:/.test(x.img || "") && (x.qs || x.q).length < 110 && (x.d || x.g) && !/Ergänze|Rätsel|^Complete the|^Riddle/.test(x.q));
  const cats = shuffle([...new Set(pool.map((x) => x.cat))], r);
  const qs = [];
  for (let i = 0; i < N; i++) {
    const cat = cats[i % cats.length];
    const wantImg = i % 4 === 2, inCat = wantImg ? pool.filter((x) => (x.foto || (x.img || "").startsWith("/qi/t/")) && !qs.some((y) => y.cat === x.cat && y.img)) : pool.filter((x) => x.cat === cat && !x.img);   // 2 von 10 Fragen mit Bild
    const wantShow = !wantImg && r() < 0.85, sub = inCat.filter((x) => !x.cmp && !!(x.show || x.open) === wantShow), cand = sub.length ? sub : inCat;
    for (let tries = 0; tries < 20 && cand.length; tries++) {
      const x = cand[Math.floor(r() * cand.length)];
      const ds = Q.distractors(x, 3);
      if (ds.length < 3 || qs.some((y) => y.h === x.h)) continue;
      const opts = shuffle([x.a[0], ...ds], r);
      qs.push({ h: x.h, q: x.qs || x.q, img: x.img || "", cat: x.cat, opts, ans: x.a[0] }); break;
    }
  }
  // Fortschritt der Vortage behalten (nur die letzten 7 Tage)
  const hist = (db.hist || []).filter((h) => h.day !== day).slice(-6);
  if (db.day && db.board) hist.push({ day: db.day, top: db.board.slice(0, 3) });
  db = { day, qs, board: [], played: {}, hist }; save();
  return db;
}
const rankOf = (d, fid) => d.board.findIndex((b) => b.fid === fid) + 1;
const pub = (d) => d.board.slice(0, 20).map((b, i) => ({ r: i + 1, name: b.name, av: b.av, pic: b.pic ? 1 : 0, score: b.score, ok: b.ok }));

const finish = (run, why) => {
  if (!run || run.done) return; run.done = true; clearTimeout(run.timer); clearTimeout(run.wt); const s = run.s;
  const d = dayData(run.day); if (d.day !== run.day) return;
  d.board.push({ fid: run.fid, name: run.name, av: run.av, score: run.score, ok: run.ok, t: Date.now() });
  d.board.sort((a, b) => b.score - a.score || a.t - b.t); save();
  s.emit("dq:end", { score: run.score, ok: run.ok, n: N, rank: rankOf(d, run.fid), total: d.board.length, board: pub(d), why: why || "" });
};
const ask = (run) => {
  if (!run || run.done) return; if (run.weg) { run.warte = true; return; } const s = run.s;   // Pause, bis er wieder da ist
  const d = dayData(run.day), q = d.qs[run.i];
  if (!q) return finish(run);
  run.t0 = Date.now(); run.open = true;
  if (q.h) brain.mark(s, q.h);
  run.erg = null; s.emit("dq:q", run.bild = { i: run.i, h: q.h, n: d.qs.length, text: q.q, img: q.img || "", cat: q.cat, opts: q.opts, ms: MS, score: run.score });
  clearTimeout(run.timer); run.timer = setTimeout(() => settle(run, -1), MS + 1200);
};
const settle = (run, k) => {
  if (!run || run.done || !run.open) return; const s = run.s; run.open = false; clearTimeout(run.timer);
  const d = dayData(run.day), q = d.qs[run.i], el = Date.now() - run.t0;
  const ok = k >= 0 && el <= MS + 1200 && q.opts[k] === q.ans;
  let gain = 0; if (ok) { gain = 100 + Math.round(50 * Math.max(0, MS - el) / MS); run.score += gain; run.ok++; }
  if (q.h && k >= 0) brain.answer(q.h, ok);
  s.emit("dq:res", run.erg = { ok, ans: q.ans, pick: k, gain, score: run.score, i: run.i, ...(q.h ? brain.extra(q.h) : {}) });
  run.i++; run.timer = setTimeout(() => (run.i >= d.qs.length ? finish(run) : ask(run)), REVEAL * (q.h && brain.extra(q.h).info ? 1.8 : 1));
};
// Der Lauf gehört zum Spieler, nicht zur Verbindung (siehe platz.js)
const platz = (run) => PL.geben(run.s, run, { k: "dq", lang: LANG, da: () => !run.done, raus: () => finish(run, "abgebrochen"), hin: (s) => {
  if (s !== run.s) { run.s.dq = null; PL.ersetzt(run.s, s); run.s = s; s.dq = run; } clearTimeout(run.wt); run.weg = false; s.emit("wd:da", { k: "dq" }); platz(run);
  if (run.warte) { run.warte = false; return ask(run); } s.emit("dq:q", { ...run.bild, ms: Math.max(400, MS - (Date.now() - run.t0)), spaet: true }); if (run.erg) s.emit("dq:res", run.erg);
} });

module.exports = (io) => {
  io.on("connection", (s) => {
    s.on("dq:status", async (m) => {
      await ready;
      const fid = clean(m && m.fid, 10), d = dayData(today());
      const mine = d.board.find((b) => b.fid === fid);
      s.emit("dq:status", { day: d.day, played: !!(fid && d.played[fid]), mine: mine ? { score: mine.score, ok: mine.ok, rank: rankOf(d, fid) } : null, total: d.board.length, board: pub(d), n: d.qs.length });
    });
    s.on("dq:start", async (m) => {
      await ready;
      const fid = clean(m && m.fid, 10); if (!/^[A-Z0-9]{6,10}$/.test(fid)) return;
      const d = dayData(today());
      if (d.played[fid] || (s.dq && !s.dq.done)) return s.emit("dq:status", { day: d.day, played: true, mine: (() => { const b = d.board.find((x) => x.fid === fid); return b ? { score: b.score, ok: b.ok, rank: rankOf(d, fid) } : null; })(), total: d.board.length, board: pub(d), n: d.qs.length });
      d.played[fid] = 1; save();
      s.dq = { s, fid, day: d.day, name: clean(m.name, 14) || "Spieler", av: clean(m.av, 40) || "p.cowboy", i: 0, score: 0, ok: 0, done: false }; platz(s.dq);
      ask(s.dq);
    });
    s.on("dq:ans", (m) => { const run = s.dq; if (!run || run.done || !run.open || !m || m.i !== run.i) return; const k = Number.isInteger(m.k) ? m.k : -1; settle(run, k >= 0 && k < 4 ? k : -1); });
    s.on("disconnect", () => { const run = s.dq; if (!run || run.done) return; run.weg = true; run.wt = setTimeout(() => finish(run, "abgebrochen"), PL.HALT); run.wt.unref(); });
  });
};
