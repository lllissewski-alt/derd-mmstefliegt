// Quiz-Board: 40 Themen mit fünf Schwierigkeitsstufen (100 bis 500 Punkte). Die Einstufung steht in data/themen.js.
// „Tippen“ stellt nur Fragen, die man ohne Auswahl beantworten kann. Vergleiche („Wer wurde zuerst geboren: …?“) kommen dort nie vor.
const Q = require("./questions"), brain = require("./brain"), mcq = require("./mcq");
const EN = global.QLANG === "en", D = require("./data/themen");
const INFO = new Map();   // Hash -> [Thema, Stufe, tippbar]
for (const [k, l] of Object.entries(EN ? D.en : D.de)) for (const h of l.split(" ")) INFO.set(h, [D.namen[k[0]], +k[1], k[2] !== "-"]);
for (const x of Q.BASE) if (x.foto && x.th) INFO.set(x.h, [D.namen[x.th[0]], +x.th[1], true]); else if ((x.img || "").startsWith("@pix:/qi/t/") || (x.img || "").startsWith("/qi/t/")) INFO.set(x.h, [D.namen.A, [1, 1, 3, 5][x.lvl] + (x.lvl < 3 && parseInt(x.h, 36) % 2), true]);   // Tierfotos: leicht 1-2, mittel 3-4, schwer 5
for (const x of Q.BASE) if (x.th && /^kreativ-/.test(x.f || "")) INFO.set(x.h, ["Kreativ gefragt", +x.th[1], true]);   // kreative Fragen (Paket 33)
for (const x of Q.BASE) if (x.th && !INFO.has(x.h) && D.namen[x.th[0]]) INFO.set(x.h, [D.namen[x.th[0]], +x.th[1], true]);   // neue Fragen bringen Thema und Stufe selbst mit
const NOMC = /Ergänze|^Complete the|^Wofür steht (die Abkürzung|[A-Z„])|^What does the abbreviation/;
const pools = {};
// Alle Fragen eines Modus: Thema -> Liste von [Frage, Stufe]
function pool(typed) {
  const key = typed ? "t" : "m"; if (pools[key]) return pools[key];
  const P = new Map();
  for (const x of Q.BASE) {
    const i = INFO.get(x.h); if (!i || x.cmp || (typed ? !i[2] : x.type !== "text" || !(x.d || x.g) || NOMC.test(x.q))) continue;
    if ((x.qs || x.q).length >= 130 || x.nische) continue;   // Spezialwissen kommt nicht aufs Brett
    (P.get(i[0]) || P.set(i[0], []).get(i[0])).push([x, i[1]]);
  }
  // Nur Themen, die für jede Punktzahl genug Fragen haben
  for (const [c, l] of P) { const n = (a) => l.filter((z) => a.includes(z[1])).length; if (l.length < 25 || n([1, 2]) < 8 || n([3, 4]) < 8) P.delete(c); }
  return (pools[key] = P);
}
const cats = (typed) => { const P = pool(typed); return [...Object.values(D.namen), "Kreativ gefragt"].filter((c) => P.has(c)); };
const lvlOf = (x, l) => Math.max(1, Math.min(5, l + (x.lvl - (x.lvl0 || x.lvl))));   // was sich im Spiel als leichter oder schwerer zeigt, rückt eine Stufe
const fam = (x) => x.f || x.g || "~" + x.h;
function build(x, typed) {
  const b = mcq.build(x); if (b) return { ...b, right: (typed && x.multi ? "zum Beispiel " : "") + x.a[0] };
  return typed ? { h: x.h, cat: x.cat, q: x.qs || x.q, img: x.img || "", opts: [x.a[0]], ans: 0, lvl: x.lvl, right: (x.multi ? "zum Beispiel " : "") + x.a[0] } : null;
}
// Welche Stufen auf welches Feld kommen: 100 und 200 kann fast jeder, 500 ist schwer, aber noch Allgemeinwissen
const FELD = { 1: [1, 2], 2: [2, 1], 3: [2, 3, 1], 4: [3, 4, 2], 5: [4, 3, 2] };
// Fünf Fragen eines Themas, von leicht (100) nach schwer (500). used = schon benutzte Fragen und Antworten, used.avoid = früher gestellte.
function column(cat, typed, used) {
  const all = (pool(typed).get(cat) || []).filter(([x]) => !Q.BANNED.has(x.h)).map(([x, l]) => [x, lvlOf(x, l)]);
  const old = (x) => (used.avoid || []).some((s) => s.has(x.h)), out = [], fams = {};
  for (let r = 1; r <= 5; r++) {
    const ok = ([x]) => !used.has(x.h) && !Q.ansKeys(x).some((k) => used.has(k));
    let got = null;
    for (const [n, st] of FELD[r].entries()) {   // die passende Stufe, sonst die nächste
      let l = all.filter((z) => z[1] === st && ok(z)); if (!l.length) continue;
      const neu = l.filter((z) => !old(z[0])); if (neu.length) l = neu; else if (n === 0 && all.some((z) => z[1] === FELD[r][1] && ok(z) && !old(z[0]))) continue;
      const G = {}; for (const z of l) (G[fam(z[0])[0] === "~" ? "~" : fam(z[0])] = G[fam(z[0])[0] === "~" ? "~" : fam(z[0])] || []).push(z);
      const ks = Object.keys(G), w = (k) => Math.sqrt(G[k].length) * (k === "~" ? 2 : 1) * Math.pow(k === "~" ? 1 : 0.2, fams[k] || 0);   // Abwechslung: gleiche Art von Frage selten zweimal
      for (let t = 0; t < 12 && !got; t++) {
        let z = Math.random() * ks.reduce((s, k) => s + w(k), 0), k = ks[ks.length - 1]; for (const y of ks) if ((z -= w(y)) <= 0) { k = y; break; }
        const [x, lv] = G[k][Math.floor(Math.random() * G[k].length)], q = build(x, typed);
        if (q) { got = { ...q, st: lv }; fams[k] = (fams[k] || 0) + 1; used.add(x.h); for (const y of Q.ansKeys(x)) used.add(y); }
      }
      if (got) break;
    }
    if (!got) return null;
    out.push(got);
  }
  return out.sort((a, b) => a.st - b.st);
}
module.exports = { cats, column, INFO, pool };
