// Fragen mit echten Fotos (Liste: data/fotos.js) und Emoji-Rätsel zu Filmen und Serien
const { fotos, EMO } = require("./fotos");
const st = (x, i) => [1, 1, 2, 4][x.lvl] + (x.lvl < 3 ? i % 2 : 0);   // Stufe im Quiz-Board: leicht 1-2, mittel 2-3, schwer 4
module.exports = () => [
  ...fotos.map((x, i) => ({ cat: x.cat, q: x.q, img: x.img, a: [...x.a], d: [...x.d], lvl: x.lvl, type: "text", f: "foto-" + x.art, foto: true, fixed: true, th: x.th + st(x, i) })),
  ...fotos.filter((x) => x.pq).map((x, i) => ({ cat: x.cat, q: x.pq, img: "@pix:" + x.img, a: [...x.a], d: [...x.d], lvl: x.lvl, type: "text", f: "bild-pixel-" + x.art, foto: true, fixed: true, th: "x" + st(x, i) })),
  ...EMO.map((x, i) => ({ cat: "Film & Musik", q: x.q, img: x.img, a: [...x.a], d: [...x.d], lvl: x.lvl, type: "text", f: "emoji-film", foto: true, fixed: true, th: "x" + st(x, i) })),
];
