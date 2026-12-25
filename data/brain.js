// Das „Gehirn“ des Fragensystems:
// 1. Lernt aus echten Antworten, wie schwer eine Frage wirklich ist (und rückt ihre Stufe um höchstens eins).
// 2. Merkt sich je Spieler, welche Fragen er schon hatte (gemeinsam für alle Modi; die Liste liegt beim Spieler im Browser).
const path = require("path");
const SUF = global.QLANG && global.QLANG !== "de" ? global.QLANG + "__" : "";   // andere Sprache = eigene Ablage
const Q = require("./questions");
const st = require("./store")("__qstats__" + SUF, (process.env.QSTATS_FILE || path.join(__dirname, "qstats.json")) + SUF, () => ({ v: 1, s: {} }));
const MINLVL = 15, MINSHOW = 5, MAXSEEN = 1500;
const byH = new Map(); for (const x of Q.BASE) { x.lvl0 = x.lvl; byH.set(x.h, x); }
const S = () => (st.data && st.data.s) || (st.data = { v: 1, s: {} }).s;
// Eintrag: [Auswahl gestellt, Auswahl richtig, getippt gestellt, getippt richtig]
function relevel(h) {
  const x = byH.get(h), e = S()[h]; if (!x || !Array.isArray(e)) return;
  if (!(e[0] >= MINLVL)) { x.lvl = x.lvl0; return; }
  const prior = x.lvl0 === 1 ? 0.85 : x.lvl0 === 2 ? 0.65 : 0.45, p = (e[1] + prior * 8) / (e[0] + 8);
  const want = p >= 0.8 ? 1 : p >= 0.52 ? 2 : 3;
  x.lvl = Math.max(x.lvl0 - 1, Math.min(x.lvl0 + 1, want));
}
let dirty = false;
function answer(h, ok, typed) {
  if (!byH.has(h)) return; const s = S(), e = Array.isArray(s[h]) ? s[h] : (s[h] = [0, 0, 0, 0]), i = typed ? 2 : 0;
  e[i]++; if (ok) e[i + 1]++;
  if (e[i] > 2000) { e[i] = Math.round(e[i] / 2); e[i + 1] = Math.round(e[i + 1] / 2); }   // neuere Antworten zählen mehr
  dirty = true; if (!typed) relevel(h);
}
const pct = (h, typed) => { const e = S()[h], i = typed ? 2 : 0; return Array.isArray(e) && e[i] >= MINSHOW ? Math.round(e[i + 1] / e[i] * 100) : undefined; };
const extra = (h, typed) => { const x = byH.get(h); return { pct: pct(h, typed), info: (x && x.info) || undefined }; };
setInterval(() => { if (dirty) { dirty = false; st.save(); } }, +process.env.QSTATS_MS || 60000).unref();
st.ready.then(() => { for (const h of Object.keys(S())) byH.has(h) ? relevel(h) : delete S()[h]; });

const seenOf = (s) => s.sq || (s.sq = new Set());
const mark = (s, h) => { if (!s || !h) return; const q = seenOf(s); q.delete(h); q.add(h); if (q.size > MAXSEEN) q.delete(q.values().next().value); };
module.exports = { answer, pct, extra, mark, seenOf, byH, ready: st.ready, _relevel: relevel, _stats: S };
module.exports.attach = (io) => io.on("connection", (s) => {
  s.on("seen", (l) => { if (!Array.isArray(l) || s.sqIn) return; s.sqIn = true; const now = [...seenOf(s)]; s.sq = new Set(); for (const h of l.slice(-MAXSEEN)) if (typeof h === "string" && byH.has(h)) s.sq.add(h); for (const h of now) mark(s, h); });
});
