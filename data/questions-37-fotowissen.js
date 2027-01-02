// Wissensfragen zu bekannten Fotos (Liste: data/foto-wissen.js)
module.exports = () => require("./foto-wissen").wissen.map((x) => ({ cat: x.cat, q: x.q, img: x.img, a: [...x.a], d: [...x.d], lvl: x.lvl, type: "text", f: "foto-wissen", foto: true, fixed: true, th: x.th }));
