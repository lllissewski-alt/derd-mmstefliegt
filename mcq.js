// Fragen mit 4 Antworten für Duell und Überleben. Die richtige Antwort bleibt auf dem Server.
const Q = require("./questions");
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let pool = null;
const getPool = () => pool || (pool = Q.BASE.filter((x) => x.type === "text" && (x.d || x.g) && x.q.length < 120 && !/Ergänze|Rätsel|^Wahr oder falsch/.test(x.q) && (!x.img || !/^https?:/.test(x.img))));
// Eine zufällige Frage der gewünschten Stufen. used = schon gestellte (Text), lastCat = Thema der letzten Frage.
function one(lvls, used, lastCat, onlyCat) {
  const all = getPool().filter((x) => lvls.includes(x.lvl) && !Q.BANNED.has(x.h) && !(used && used.has(x.h)));
  const cats = onlyCat ? (all.some((x) => x.cat === onlyCat) ? [onlyCat] : []) : [...new Set(all.map((x) => x.cat))].filter((c) => c !== lastCat);
  for (let t = 0; t < 12 && all.length; t++) {
    const cat = cats.length ? cats[Math.floor(Math.random() * cats.length)] : lastCat;
    const list = all.filter((x) => x.cat === cat);
    if (!list.length) continue;
    const x = list[Math.floor(Math.random() * list.length)], ds = Q.distractors(x, 3);
    if (ds.length < 3) continue;
    const opts = shuffle([x.a[0], ...ds]);
    return { h: x.h, cat: x.cat, q: x.q, img: x.img || "", opts, ans: opts.indexOf(x.a[0]), lvl: x.lvl };
  }
  return null;
}
// n Fragen für ein Duell: gemischte Themen, überwiegend leicht und mittel.
function many(n, lvls, third) {
  const out = [], used = new Set(); let last = null;
  for (let i = 0; i < n * 3 && out.length < n; i++) {
    const q = one(i % 3 === 2 ? (third || [2]) : lvls, used, last); if (!q) continue;
    used.add(q.h); last = q.cat; out.push(q);
  }
  return out;
}
const cats = () => [...new Set(getPool().map((x) => x.cat))];
module.exports = { one, many, shuffle, cats };
