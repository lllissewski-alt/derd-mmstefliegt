// Tierfragen mit echten Fotos (Liste: data/tierfotos.js, Bilder: data/tierfotos.json)
const { fotos, Q_DE } = require("./tierfotos");
module.exports = () => fotos.map((x) => ({ cat: "Natur & Tiere", q: Q_DE, img: x.img, a: [...x.a], d: [...x.d], lvl: x.lvl, type: "text", f: "tier-foto", foto: true, fixed: true }));
