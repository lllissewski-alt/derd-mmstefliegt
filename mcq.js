// Fragen mit 4 Antworten für Duell, Überleben, Quiz-Board und Training. Die richtige Antwort bleibt auf dem Server.
const Q = require("./questions");
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let pool = null, CAT = null;
const short = (x) => x.qs || x.q;
const getPool = () => pool || (pool = Q.BASE.filter((x) => x.type === "text" && (x.d || x.g) && short(x).length < 120 && !/Ergänze|Rätsel|^Complete the|^Riddle|^Wahr oder falsch|^Wofür steht (die Abkürzung|[A-Z„])/.test(x.q) && !/^https?:/.test(x.img || "")));
const cats = () => CAT || (CAT = [...new Set(getPool().map((x) => x.cat))]);
const fam = (x) => (x.f || x.g || "~" + x.cat);
const kind = (x) => (x.show || x.open ? "show" : x.cmp ? "cmp" : x.img ? "img" : "text");
const pickOne = (l) => l[Math.floor(Math.random() * l.length)];
const weighted = (l, w) => { let r = Math.random() * l.reduce((s, x) => s + w(x), 0); for (const x of l) if ((r -= w(x)) <= 0) return x; return l[l.length - 1]; };
function build(x) {
  const ds = Q.distractors(x, 3); if (ds.length < 3) return null;
  const opts = shuffle([x.a[0], ...ds]);
  return { h: x.h, cat: x.cat, q: short(x), img: x.img || "", opts, ans: opts.indexOf(x.a[0]), lvl: x.lvl };
}
// Eine Frage der gewünschten Stufen. used = Set der schon gestellten (Hash und Antwort), lastCat = Thema der letzten Frage.
// used.avoid = Liste von Sets: Fragen, die die Mitspieler früher schon hatten. used.trail = letzte Fragenarten (für Abwechslung).
const KW = { show: 0.7, text: 0.08, img: 0.32, cmp: 0.03 };   // fast nur Fragen im Show-Stil, Vergleiche nur ab und zu
function one(lvls, used, lastCat, onlyCat) {
  const av = (used && used.avoid) || [], trail = (used && used.trail) || [];
  const isOld = (x) => av.some((s) => s.has(x.h));
  const hart = lvls.length === 1 && lvls[0] === 3 && Math.random() < 0.2;   // Spezialwissen nur bei „Schwer“ und auch da selten
  const all = getPool().filter((x) => lvls.includes(x.lvl) && (hart || !x.nische) && !Q.BANNED.has(x.h) && !(used && (used.has(x.h) || Q.ansKeys(x).some((k) => used.has(k)))));
  if (!all.length) return null;
  const byCat = {}; for (const x of all) (byCat[x.cat] = byCat[x.cat] || []).push(x);
  let cs = onlyCat ? (byCat[onlyCat] ? [onlyCat] : []) : shuffle(Object.keys(byCat).filter((c) => c !== lastCat));
  if (!cs.length && !onlyCat && byCat[lastCat]) cs = [lastCat];
  const lastKind = trail.length ? trail[trail.length - 1].split("|")[0] : "";
  for (const fresh of [true, false]) for (let t = 0; t < Math.max(cs.length, 12) && cs.length; t++) {
    let list = byCat[cs[t % cs.length]]; if (fresh) list = list.filter((x) => !isOld(x));
    if (!list.length) continue;
    const kinds = {}; for (const x of list) (kinds[kind(x)] = kinds[kind(x)] || []).push(x);
    const k = weighted(Object.keys(kinds), (z) => KW[z] * (z === lastKind && (z === "img" || z === "cmp") ? 0.15 : 1));   // Bild- und Vergleichsfragen selten direkt hintereinander
    const fams = {}; for (const x of kinds[k]) (fams[fam(x)] = fams[fam(x)] || []).push(x);
    const f = weighted(Object.values(fams), (l) => Math.sqrt(l.length) * (Q.selten(l[0]) ? 0.12 : fam(l[0])[0] === "~" ? 1.6 : 1) * (trail.some((z) => z === k + "|" + fam(l[0])) ? 0.05 : 1));
    const x = weighted(f, (z) => (z.show ? 3 : 1)), q = build(x); if (!q) continue;
    if (used) { for (const z of Q.ansKeys(x)) used.add(z); (used.trail = used.trail || []).push(k + "|" + fam(x)); if (used.trail.length > 6) used.trail.shift(); }
    return q;
  }
  return null;
}
// n Fragen für ein Duell: gemischte Themen, überwiegend leicht und mittel.
function many(n, lvls, third, avoid) {
  const out = [], used = new Set(); used.avoid = avoid || []; let last = null;
  for (let i = 0; i < n * 3 && out.length < n; i++) {
    const q = one(i % 3 === 2 ? (third || [2]) : lvls, used, last); if (!q) continue;
    used.add(q.h); last = q.cat; out.push(q);
  }
  return out;
}
const byHash = (h) => { const x = getPool().find((y) => y.h === h); return x && !Q.BANNED.has(h) ? build(x) : null; };
module.exports = { one, many, shuffle, cats, byHash, build };
