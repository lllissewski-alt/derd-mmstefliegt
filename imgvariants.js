// Leitet aus vorhandenen Bildfragen neue Varianten ab: Schatten-Raten (@shadow:) und Verpixelt-aufdecken (@pix:).
module.exports = (BASE) => {
  const out = [];
  const isEmo = (x) => x.img && !/^(https?:|\/|@)/.test(x.img) && x.type === "text" && x.d && x.d.length >= 3 && [...x.img].length <= 3;
  const tiere = BASE.filter((x) => isEmo(x) && /^Welches Tier ist das\?/.test(x.q));
  const dinge = BASE.filter((x) => isEmo(x) && x.q === "Was ist das?");
  const flags = BASE.filter((x) => x.g === "flagge" && /^https:\/\/flagcdn/.test(x.img || "") && x.type === "text");
  const even = (arr, n) => { const s = Math.max(1, Math.floor(arr.length / n)); return arr.filter((_, i) => i % s === 0).slice(0, n); };
  const mk = (x, img, q, f, lvl) => { const c = { ...x, img, q, f, g: x.g ? x.g + "-v" : undefined, lvl: Math.min(3, lvl) }; delete c.h; return c; };
  for (const x of tiere) out.push(mk(x, "@shadow:" + x.img, "Welches Tier ist dieser Schatten?", "bild-schatten-tier", x.lvl + 1));
  for (const x of even(dinge, 36)) out.push(mk(x, "@shadow:" + x.img, "Was ist dieser Schatten?", "bild-schatten-ding", x.lvl + 1));
  for (const x of even(flags, 40)) out.push(mk(x, "@pix:" + x.img, "Zu welchem Land gehört diese verpixelte Flagge?", "bild-pixel-flagge", x.lvl + 1));
  for (const x of even(tiere, 25)) out.push(mk(x, "@pix:" + x.img, "Welches Tier wird hier langsam sichtbar?", "bild-pixel-tier", x.lvl));
  for (const x of even(dinge, 20)) out.push(mk(x, "@pix:" + x.img, "Was wird hier langsam sichtbar?", "bild-pixel-ding", x.lvl));
  // Gibt es Tierfotos, ersetzen sie die Tier-Emojis (nur die Schatten bleiben)
  const fotos = BASE.filter((x) => x.foto);
  if (fotos.length) {
    for (let i = BASE.length - 1; i >= 0; i--) if (tiere.includes(BASE[i])) BASE.splice(i, 1);
    for (let i = out.length - 1; i >= 0; i--) if (out[i].f === "bild-pixel-tier") out.splice(i, 1);
    for (const x of even(fotos, 45)) out.push(mk(x, "@pix:" + x.img, "Welches Tier wird hier langsam sichtbar?", "bild-pixel-tier", x.lvl));
  }
  return out.filter((x) => x.g !== undefined || true);
};
