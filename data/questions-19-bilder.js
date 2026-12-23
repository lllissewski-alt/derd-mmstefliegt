// Bildfragen, die der Server als SVG erzeugt (qimg.js): Länderumrisse, Uhren, Formen zählen, Muster fortsetzen.
const GEO = require("../data/geo-paths.json");
const REG = {
  eu: "Italien Spanien Frankreich Deutschland Polen Ukraine Griechenland Portugal Großbritannien Irland Island Schweiz Österreich Dänemark Rumänien Niederlande Belgien Tschechien Ungarn Norwegen Schweden Finnland Zypern",
  am: "Mexiko Argentinien Chile Peru Kolumbien Kanada USA Kuba Bolivien Venezuela Uruguay Paraguay Ecuador Brasilien Grönland",
  af: "Ägypten Marokko Algerien Libyen Nigeria Kenia Madagaskar Südafrika Äthiopien Tansania Somalia Angola",
  as: "Japan Indien China Russland Kasachstan Mongolei Indonesien Philippinen Vietnam Thailand Südkorea Saudi-Arabien Iran Pakistan Irak Sri Lanka Malaysia Afghanistan Nepal Türkei",
  oz: "Australien Neuseeland Papua-Neuguinea Indonesien Philippinen Madagaskar Japan",
};
const R = Object.fromEntries(Object.entries(REG).map(([k, v]) => [k, v.split(" ")]));
const EASY = new Set("Italien Japan Australien Brasilien Indien Frankreich Spanien Deutschland Ägypten Türkei Norwegen Schweden Griechenland Portugal Großbritannien Mexiko Argentinien Chile Kanada USA China Russland Kuba Island Madagaskar Südafrika Neuseeland Irland Schweiz Österreich".split(" "));
const HARD = new Set("Paraguay Ecuador Bolivien Uruguay Afghanistan Nepal Somalia Angola Tansania Papua-Neuguinea Sri Lanka Zypern Tschechien Ungarn Rumänien Libyen Kasachstan Mongolei Irak Pakistan Venezuela Kolumbien Peru".split(" "));
const pick = (arr, n, seed) => { const a = arr.slice(); let s = seed; const out = []; while (out.length < n && a.length) { s = (s * 1103515245 + 12345) >>> 0; out.push(a.splice(s % a.length, 1)[0]); } return out; };
const hs = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

module.exports = () => {
  const out = [];
  for (const name of Object.keys(GEO)) {
    const reg = Object.keys(R).find((k) => R[k].includes(name) && k !== "oz") || "as";
    const others = R[reg].filter((x) => x !== name && GEO[x]);
    if (others.length < 3) continue;
    out.push({ cat: "Geografie", q: "Zu welchem Land gehört dieser Umriss?", img: `/qi/geo/${encodeURIComponent(name)}.svg`, a: [name], d: pick(others, 3, hs(name)), type: "text", lvl: EASY.has(name) ? 1 : HARD.has(name) ? 3 : 2, g: "umriss" });
  }
  // Uhren
  const pad = (n) => String(n).padStart(2, "0");
  const times = [];
  for (const h of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) times.push([h, 0, 1]);
  for (const h of [2, 4, 6, 8, 10, 12, 3, 7]) times.push([h, 30, 1]);
  for (const h of [1, 5, 9, 11, 3, 7]) times.push([h, 15, 2], [h, 45, 2]);
  for (const [h, m] of [[2, 20], [4, 10], [6, 25], [8, 35], [10, 40], [12, 50], [3, 55], [5, 5], [7, 20], [9, 10], [11, 35], [1, 40]]) times.push([h, m, 3]);
  const fmt = (h, m) => `${h}:${pad(m)} Uhr`;
  for (const [h, m, lvl] of times) {
    const step = lvl === 3 ? 5 : lvl === 2 ? 15 : 30;
    const wrong = new Set(); let k = 1;
    const cand = [[h, (m + step) % 60, 0], [(h % 12) + 1, m, 0], [h, (m + 60 - step) % 60, 0], [((h + 10) % 12) + 1, m, 0], [(h % 12) + 1, (m + 30) % 60, 0], [m / 5 | 0 || 12, (h * 5) % 60, 0]];
    for (const [hh, mm] of cand) { const f = fmt(hh, mm); if (f !== fmt(h, m)) wrong.add(f); if (wrong.size >= 3) break; }
    if (wrong.size < 3) continue;
    out.push({ cat: "Sprache & Logik", q: "Wie spät zeigt die Uhr?", img: `/qi/clock/${pad(h)}${pad(m)}.svg`, a: [fmt(h, m)], d: [...wrong], type: "text", lvl, g: "uhr" });
  }
  // Formen zählen
  const forms = { kreis: ["Kreise", "Kreis"], quadrat: ["Quadrate", "Quadrat"], dreieck: ["Dreiecke", "Dreieck"], stern: ["Sterne", "Stern"] };
  let seed = 1;
  for (const f of Object.keys(forms)) for (const n of [2, 3, 4, 5, 6, 7]) {
    const wrong = [n + 1, n - 1, n + 2, n - 2, n + 3].filter((x) => x > 0).slice(0, 3).map(String);
    out.push({ cat: "Sprache & Logik", q: `Wie viele ${forms[f][0]} siehst du?`, img: `/qi/cnt/${f}${n}-${seed++}.svg`, a: [String(n)], d: wrong, type: "text", lvl: n <= 3 ? 1 : n <= 5 ? 2 : 3, g: "zaehlen" });
  }
  // Muster fortsetzen
  const L = { k: "Kreis", q: "Quadrat", d: "Dreieck", s: "Stern" };
  for (const p of ["kq", "kd", "ks", "qd", "qs", "ds", "kqd", "kqs", "kds", "qds", "kkq", "qqd", "ddk", "ssk", "kqq", "dsd"]) {
    const next = L[p[5 % p.length]];
    out.push({ cat: "Sprache & Logik", q: "Welche Form gehört an die Stelle des Fragezeichens?", img: `/qi/seq/${p}.svg`, a: [next], d: Object.values(L).filter((x) => x !== next), type: "text", lvl: p.length === 2 ? 1 : 2, g: "muster" });
  }
  return out;
};
