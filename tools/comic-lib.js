// Kleine Zeichenhelfer für den frankobelgischen Comic-Stil: dicke Tuschekonturen, flache Farben, Rasterpunkte.
const INK = "#1a1523";
const st = (w = 2.4) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const P = (d, fill, w = 2.4, x = "") => `<path d="${d}" fill="${fill}" ${w ? st(w) : ""} ${x}/>`;
const L = (d, w = 2.2, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const E = (cx, cy, rx, ry, fill, w = 2.4, x = "") => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${w ? st(w) : ""} ${x}/>`;
const C = (cx, cy, r, fill, w = 2.4, x = "") => E(cx, cy, r, r, fill, w, x);
const R = (x, y, w, h, rx, fill, sw = 2.4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${sw ? st(sw) : ""}/>`;
const star4 = (cx, cy, r, fill = "#fff") => `<path d="M${cx} ${cy - r}Q${cx + r * .18} ${cy - r * .18} ${cx + r} ${cy}Q${cx + r * .18} ${cy + r * .18} ${cx} ${cy + r}Q${cx - r * .18} ${cy + r * .18} ${cx - r} ${cy}Q${cx - r * .18} ${cy - r * .18} ${cx} ${cy - r}Z" fill="${fill}"/>`;
const star5 = (cx, cy, r, fill, w = 1.6) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? "L" : "M") + (cx + rr * Math.cos(a)).toFixed(2) + " " + (cy + rr * Math.sin(a)).toFixed(2); } return P(d + "Z", fill, w); };
const rays = (cx, cy, n, color, op = 1, rad = 160, off = 0) => { let d = ""; for (let i = 0; i < n; i++) { const a0 = off + i * 2 * Math.PI / n, a1 = a0 + Math.PI / n; d += `M${cx} ${cy}L${(cx + rad * Math.cos(a0)).toFixed(1)} ${(cy + rad * Math.sin(a0)).toFixed(1)}L${(cx + rad * Math.cos(a1)).toFixed(1)} ${(cy + rad * Math.sin(a1)).toFixed(1)}Z`; } return `<path d="${d}" fill="${color}" opacity="${op}"/>`; };

const SKIN = { light: "#fde2c4", tan: "#f3bd8c", dark: "#c98b5e", pale: "#ffe9d6" };
const eyes = (cx, cy, gap = 7.2, o = {}) => { const { w = 3.3, h = 4.5, look = 0.6, brow = INK, lash = false, bw = 2.2, bt = 0 } = o; let s = ""; for (const sx of [-1, 1]) { const x = cx + sx * gap; s += E(x, cy, w, h, "#fff", 1.7) + C(x + look, cy + .5, 2, INK, 0) + C(x + look + .7, cy - .6, .75, "#fff", 0); s += L(`M${x - 4.4} ${cy - h - 2.2 + bt * sx}Q${x} ${cy - h - 4.4 - bt} ${x + 4.4} ${cy - h - 2.2 - bt * sx}`, bw, brow); if (lash) s += L(`M${x + sx * w} ${cy - 2}l${sx * 2.4} -1.8`, 1.6); } return s; };
const nose = (cx, cy, skin, r = 3.6) => E(cx, cy, r + .8, r, skin, 2) + E(cx - 1.2, cy - 1.2, 1.1, .8, "#fff", 0, 'opacity=".7"');
const smile = (cx, cy, w = 6.5, d = 5) => L(`M${cx - w} ${cy}Q${cx} ${cy + d} ${cx + w} ${cy}`, 2.2);
const grin = (cx, cy, w = 7.5, d = 9) => `<path d="M${cx - w} ${cy}Q${cx} ${cy + d} ${cx + w} ${cy}Q${cx} ${cy + 1.6} ${cx - w} ${cy}Z" fill="#6b1d2e" ${st(2)}/>` + `<path d="M${cx - w * .8} ${cy + .6}Q${cx} ${cy + 3} ${cx + w * .8} ${cy + .6}L${cx + w * .6} ${cy + 3}Q${cx} ${cy + 4.6} ${cx - w * .6} ${cy + 3}Z" fill="#fff"/>`;
const cheeks = (cx, cy, gap = 11) => E(cx - gap, cy, 3, 2, "#f58f7c", 0, 'opacity=".55"') + E(cx + gap, cy, 3, 2, "#f58f7c", 0, 'opacity=".55"');
const neck = (skin) => R(43, 56, 14, 18, 3, skin, 2.2);
const head = (skin, o = {}) => { const { cx = 50, cy = 43, rx = 17, ry = 19 } = o; return C(cx - rx + .5, cy + 2, 3.8, skin, 2.2) + C(cx + rx - .5, cy + 2, 3.8, skin, 2.2) + E(cx, cy, rx, ry, skin, 2.4); };
const torso = (fill, x = "") => P("M10 106Q12 72 50 69Q88 72 90 106Z", fill, 2.4, x);

// Medaillon: runder Hintergrund mit Strahlen + Raster; Inhalt wird am Kreis beschnitten, "pop" ragt darüber hinaus.
function medal(id, { bg, ray, content, pop = "", rayOp = .35, hub = [50, 62] }) {
  const u = id + "_";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%"><defs><clipPath id="${u}c"><circle cx="50" cy="50" r="47"/></clipPath><pattern id="${u}h" width="3.4" height="3.4" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="1.7" cy="1.7" r=".8" fill="${INK}" opacity=".2"/></pattern></defs>` +
    `<circle cx="50" cy="50" r="47" fill="${bg}"/><g clip-path="url(#${u}c)">${rays(hub[0], hub[1], 18, ray, rayOp)}<rect x="0" y="62" width="100" height="40" fill="url(#${u}h)"/>${content}</g>` +
    `<circle cx="50" cy="50" r="47" fill="none" ${st(3.2)}/>${pop}</svg>`;
}
module.exports = { INK, st, P, L, E, C, R, star4, star5, rays, SKIN, eyes, nose, smile, grin, cheeks, neck, head, torso, medal };
