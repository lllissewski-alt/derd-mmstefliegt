// Verpixelt-aufdecken (@pix:) mit echten Tierfotos. Die anderen verpixelten Fotos stehen in data/questions-36-fotos.js.
// Schatten, verpixelte Flaggen und verpixelte Emojis gibt es nicht mehr (Wunsch vom 02.01.2027).
module.exports = (BASE) => {
  const even = (arr, n) => { const s = Math.max(1, Math.floor(arr.length / n)); return arr.filter((_, i) => i % s === 0).slice(0, n); };
  const mk = (x, img, q, f, lvl) => { const c = { ...x, img, q, f, g: x.g ? x.g + "-v" : undefined, lvl: Math.min(3, lvl) }; delete c.h; return c; };
  return even(BASE.filter((x) => x.f === "tier-foto"), 90).map((x) => mk(x, "@pix:" + x.img, "Welches Tier wird hier langsam sichtbar?", "bild-pixel-tier", x.lvl));
};
// Auch in der mittleren Stufe gibt es Motive, die als klares Foto jeder sofort erkennt
const LEICHT = new Set("Basketballkorb Mausefalle Bügeleisen Bumerang Korkenzieher Nussknacker Triangel Xylofon Fondue Federball Rugbyball Dartscheibe Venedig Rom Berlin Pistazie Reh Elch Biber Hyäne Leopard Gepard Uhu Lama Stinktier Libelle Heuschrecke Hummer Buckelwal Gabelstapler Matroschka Hammerhai Otter Hornisse Seerose Ramen".split(" ").concat("VW Käfer", "Space Shuttle"));
const leichtBild = new Set([...require("./data/fotos").fotos, ...require("./data/tierfotos").fotos].filter((x) => LEICHT.has(x.a[0])).map((x) => x.img));
// Bilderfragen ohne echtes Bild fliegen raus: Schatten, Uhren, Formen zählen, Muster, verpixelte Flaggen und alle Emojis, die keinen Film, keine Serie und kein Märchen zeigen
module.exports.bloed = (x) => {
  const i = x.img || ""; if (!i) return false;
  if (leichtBild.has(i) && /^(i:)?(tier-foto|foto-[A-Z])$/.test(x.f || "")) return true;
  // Zu leicht: klares Foto von etwas, das jeder kennt, und die bekanntesten Flaggen und Umrisse. Verpixelt dürfen die Motive bleiben.
  if (x.lvl === 1 && (/^(i:)?(tier-foto|foto-[A-Z]|umriss|flagge)$/.test(x.f || x.g || "") || /flagcdn|\/qi\/flag\//.test(i))) return true;
  if (/^(https?:|\/)/.test(i)) return /^\/qi\/(clock|cnt|seq)\//.test(i);
  if (i[0] === "@") return !i.startsWith("@pix:/qi/t/");
  return !/Film|Serie|Märchen|film|series|fairy tale/.test(x.q);
};
