// Verpixelt-aufdecken (@pix:) mit echten Tierfotos. Die anderen verpixelten Fotos stehen in data/questions-36-fotos.js.
// Schatten, verpixelte Flaggen und verpixelte Emojis gibt es nicht mehr (Wunsch vom 02.01.2027).
module.exports = (BASE) => {
  const even = (arr, n) => { const s = Math.max(1, Math.floor(arr.length / n)); return arr.filter((_, i) => i % s === 0).slice(0, n); };
  const mk = (x, img, q, f, lvl) => { const c = { ...x, img, q, f, g: x.g ? x.g + "-v" : undefined, lvl: Math.min(3, lvl) }; delete c.h; return c; };
  return even(BASE.filter((x) => x.f === "tier-foto"), 90).map((x) => mk(x, "@pix:" + x.img, "Welches Tier wird hier langsam sichtbar?", "bild-pixel-tier", x.lvl));
};
// Bilderfragen ohne echtes Bild fliegen raus: Schatten, Uhren, Formen zählen, Muster, verpixelte Flaggen und alle Emojis, die keinen Film, keine Serie und kein Märchen zeigen
module.exports.bloed = (x) => {
  const i = x.img || ""; if (!i) return false;
  if (/^(https?:|\/)/.test(i)) return /^\/qi\/(clock|cnt|seq)\//.test(i);
  if (i[0] === "@") return !i.startsWith("@pix:/qi/t/");
  return !/Film|Serie|Märchen|film|series|fairy tale/.test(x.q);
};
