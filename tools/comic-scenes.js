const { INK, st, P, L, E, C, R, star4, star5, rays } = require("./comic-lib");
const W = (inner, vb = "0 0 240 150", par = "xMidYMax slice") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" preserveAspectRatio="${par}">${inner}</svg>`;
const dots = (id, op = .22) => `<defs><pattern id="${id}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="2.5" cy="2.5" r="1.1" fill="${INK}" opacity="${op}"/></pattern></defs>`;

// ---------- Kartenhintergründe (unten verankert, Himmel bleibt transparent -> Banner scheint durch) ----------
const CARDS = [
  { id: "rays", name: "Comic-Strahlen", svg: W(rays(120, 150, 20, "#fff", .2, 320) + dots("hr") + `<rect x="0" y="100" width="240" height="50" fill="url(#hr)"/>`) },
  { id: "west", name: "Wilder Westen", svg: W(dots("hw") +
    P("M0 150V104L18 100L22 84L48 84L52 98L78 98L82 110L120 110V150Z", "#c2410c", 3.2) + P("M150 150V96L160 96L164 70L196 70L200 96L214 96L218 110L240 110V150Z", "#d9531e", 3.2) +
    L("M0 118H70M26 128H88M156 104H236M150 118H240", 2, "#7c2d12") +
    P("M0 150V128Q60 118 120 128T240 126V150Z", "#fbbf24", 3.2) + `<path d="M0 150V128Q60 118 120 128T240 126V150Z" fill="url(#hw)"/>` +
    P("M96 150V104Q96 98 102 98Q108 98 108 104V150Z", "#22a05a", 3) + P("M96 118Q86 118 86 108V100Q86 96 90 96Q94 96 94 100V110Q94 112 96 112Z", "#22a05a", 3) + P("M108 124Q118 124 118 114V108Q118 104 114 104Q110 104 110 108V116Q110 118 108 118Z", "#22a05a", 3) +
    C(190, 138, 7, "none", 2.4) + L("M184 138Q190 132 196 138M186 143Q190 136 195 142", 1.6)) },
  { id: "space", name: "Weltraum", svg: W(dots("hs") +
    [[24, 30, 3], [70, 14, 2.4], [130, 26, 3.4], [186, 12, 2.6], [220, 52, 3], [150, 64, 2], [44, 70, 2.2]].map(([x, y, r]) => star4(x, y, r * 1.8)).join("") +
    C(44, 150, 66, "#7c3aed", 3.4) + `<circle cx="44" cy="150" r="66" fill="url(#hs)"/>` + P("M-10 128Q40 112 100 128", "none", 0) + L("M-18 130Q44 110 104 132", 5, "#a78bfa") + C(30, 120, 6, "#6d28d9", 2.4) + C(62, 112, 4, "#6d28d9", 2.2) +
    C(196, 112, 22, "#e5e7eb", 3.4) + C(188, 106, 5, "#cbd5e1", 2.2) + C(204, 120, 4, "#cbd5e1", 2.2) + C(205, 103, 2.6, "#cbd5e1", 2) +
    P("M122 112L130 96L138 112L134 128H126Z", "#fff", 3) + P("M130 96Q134 88 130 82Q126 88 130 96Z", "#ef4444", 2.6) + P("M126 128L120 136L127 132Z M134 128L140 136L133 132Z", "#ef4444", 2.4) + C(130, 108, 3, "#38bdf8", 2) + P("M127 129Q130 142 133 129Z", "#fbbf24", 2)) },
  { id: "pirate", name: "Piratenbucht", svg: W(dots("hp") +
    P("M70 112L76 70L112 70L120 112Z", "#fff", 3.2) + P("M122 112L124 74L152 80L156 112Z", "#fef3c7", 3.2) + L("M118 118V58", 3.6) + P("M118 58L136 62L118 68Z", "#ef4444", 2.4) +
    P("M56 112H170L158 130H72Z", "#92400e", 3.4) + L("M64 119H164", 2, "#451a03") + C(100, 122, 2.4, "#fde047", 1.4) + C(120, 122, 2.4, "#fde047", 1.4) + C(140, 122, 2.4, "#fde047", 1.4) +
    P("M0 150V132Q20 124 40 132T80 132T120 132T160 132T200 132T240 132V150Z", "#0ea5e9", 3.2) + `<path d="M0 150V132Q20 124 40 132T80 132T120 132T160 132T200 132T240 132V150Z" fill="url(#hp)"/>` + P("M0 150V142Q20 134 40 142T80 142T120 142T160 142T200 142T240 142V150Z", "#0369a1", 3.2)) },
  { id: "castle", name: "Ritterburg", svg: W(dots("hc") +
    P("M0 150V126Q60 110 120 124T240 120V150Z", "#22a05a", 3.2) + `<path d="M0 150V126Q60 110 120 124T240 120V150Z" fill="url(#hc)"/>` +
    P("M70 128V86H88V78H100V86H112V78H124V86H136V78H148V86H166V128Z", "#cbd5e1", 3.2) + P("M104 128V104Q120 90 136 104V128Z", "#475569", 3) +
    P("M60 128V66H84V128Z", "#e2e8f0", 3.2) + P("M54 66L72 36L90 66Z", "#dc2626", 3.2) + P("M150 128V66H174V128Z", "#e2e8f0", 3.2) + P("M144 66L162 36L180 66Z", "#dc2626", 3.2) +
    L("M72 36V22", 3) + P("M72 22L86 27L72 32Z", "#fde047", 2.4) + L("M162 36V24", 3) + P("M162 24L148 29L162 34Z", "#fde047", 2.4) + R(68, 80, 8, 12, 4, "#1f2937", 2) + R(158, 80, 8, 12, 4, "#1f2937", 2) + L("M80 100H166M104 112H136", 0)) },
  { id: "city", name: "Großstadt bei Nacht", svg: W(dots("hk") +
    P("M176 22A18 18 0 1 0 200 46A14 14 0 1 1 176 22Z", "#fde68a", 3) +
    P("M0 150V96H26V72H52V104H74V60H104V90H128V80H156V108H182V66H212V100H240V150Z", "#312e81", 3.4) + `<path d="M0 150V96H26V72H52V104H74V60H104V90H128V80H156V108H182V66H212V100H240V150Z" fill="url(#hk)"/>` +
    [[8, 106], [14, 118], [34, 82], [40, 92], [34, 106], [82, 72], [92, 72], [82, 88], [92, 88], [82, 104], [136, 92], [146, 92], [136, 106], [190, 78], [200, 78], [190, 94], [200, 94], [190, 110], [222, 112], [226, 124]].map(([x, y]) => R(x, y, 5, 6, 1, "#fde047", 0)).join("") +
    P("M0 150V132H240V150Z", "#1e1b4b", 3.4)) },
  { id: "jungle", name: "Dschungel", svg: W(dots("hj") +
    P("M0 150V120Q50 100 100 118T200 112T240 116V150Z", "#16a34a", 3.2) + `<path d="M0 150V120Q50 100 100 118T200 112T240 116V150Z" fill="url(#hj)"/>` +
    P("M32 150Q36 110 28 84L36 84Q46 112 44 150Z", "#a16207", 3) + [[-50, 30, 70], [-10, 28, 62], [30, 24, 62], [70, 30, 70], [-80, 36, 80]].map(([a, x0, y0]) => "").join("") +
    P("M32 84Q10 72 4 88Q20 78 32 88Z", "#22c55e", 3) + P("M32 84Q50 66 70 74Q50 76 36 90Z", "#22c55e", 3) + P("M32 84Q30 62 18 54Q38 58 34 84Z", "#4ade80", 3) + P("M32 84Q44 60 60 56Q46 70 36 86Z", "#4ade80", 3) +
    P("M196 150Q192 120 202 96L210 96Q202 124 206 150Z", "#a16207", 3) + P("M206 96Q226 82 238 94Q222 88 208 100Z", "#22c55e", 3) + P("M206 96Q190 78 172 84Q190 86 204 100Z", "#22c55e", 3) + P("M206 96Q204 74 216 64Q214 82 208 98Z", "#4ade80", 3) +
    C(116, 132, 6, "#f43f5e", 2.4) + P("M110 132Q116 124 122 132", "none", 0) + L("M100 138Q108 130 112 138M122 140Q128 132 134 140", 2, "#14532d")) },
];

// ---------- Rahmen (border-image, 120x120, Ecke = 36) ----------
const FR = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${inner}</svg>`;
const rr = (x, w, rx, o) => `<rect x="${x}" y="${x}" width="${w}" height="${w}" rx="${rx}" fill="none" ${o}/>`;
const band = (fill, bw, o = {}) => { // Band mit Tusche außen und innen
  const half = bw / 2, c = 3 + half;
  return rr(3, 114, 34, `stroke="${INK}" stroke-width="${o.ow || 3.4}"`) + rr(c, 120 - 2 * c, Math.max(4, 34 - half), `stroke="${fill}" stroke-width="${bw}" ${o.dash ? `stroke-dasharray="${o.dash}"` : ""}`) + rr(3 + bw, 114 - 2 * bw, Math.max(2, 34 - bw), `stroke="${INK}" stroke-width="${o.iw || 2.6}"`);
};
const FRAMES = [
  { id: "ink", name: "Comic-Rahmen", svg: FR(rr(4, 112, 34, `stroke="${INK}" stroke-width="6"`) + rr(10.5, 99, 28, `stroke="#fff" stroke-width="2.6"`) + rr(13.5, 93, 25, `stroke="${INK}" stroke-width="1.8"`)) },
  { id: "dots", name: "Raster-Rahmen", svg: FR(band("#f97316", 11) + `<defs><pattern id="fd" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="2.6" fill="#fff" opacity=".85"/></pattern></defs>` + rr(8.5, 103, 29, `stroke="url(#fd)" stroke-width="11"`)) },
  { id: "gold", name: "Goldrahmen", svg: FR(band("#fbbf24", 11) + rr(8.5, 103, 29, `stroke="#fff7c2" stroke-width="2.4" stroke-dasharray="40 200"`) + [[17, 17], [103, 17], [17, 103], [103, 103]].map(([x, y]) => C(x, y, 7.4, "#f59e0b", 2.6) + C(x - 1.8, y - 2, 2, "#fff", 0)).join("")) },
  { id: "steel", name: "P.I.X.A.L.-Stahl", svg: FR(rr(4, 112, 18, `stroke="${INK}" stroke-width="3.6"`) + rr(10, 100, 14, `stroke="#64748b" stroke-width="10"`) + rr(15.2, 89.6, 10, `stroke="#cbd5e1" stroke-width="1.8" stroke-dasharray="2 6"`) + rr(15, 90, 8, `stroke="${INK}" stroke-width="2.4"`) + [[14, 14], [106, 14], [14, 106], [106, 106]].map(([x, y]) => `<rect x="${x - 6}" y="${y - 6}" width="12" height="12" fill="#22d3ee" stroke="${INK}" stroke-width="2.4"/><rect x="${x - 2.4}" y="${y - 2.4}" width="4.8" height="4.8" fill="#fff"/>`).join("")) },
  { id: "rope", name: "Seil-Rahmen", svg: FR(band("#d6a35c", 11) + rr(8.5, 103, 29, `stroke="#8a5a1e" stroke-width="11" stroke-dasharray="5 7"`) + rr(8.5, 103, 29, `stroke="${INK}" stroke-width="1" stroke-dasharray="1 11" stroke-dashoffset="3"`)) },
  { id: "laurel", name: "Lorbeer-Rahmen", svg: FR(band("#22a05a", 10) + [[18, 30, 60], [30, 17, 20], [102, 30, 120], [90, 17, 160], [18, 90, -60], [30, 103, -20], [102, 90, -120], [90, 103, -160]].map(([x, y, a]) => E(x, y, 9, 4.2, "#4ade80", 2.2, `transform="rotate(${a} ${x} ${y})"`)).join("") + star5(60, 6.5, 0, "#fde047", 0)) },
];

// ---------- Banner-Embleme (64x64) ----------
const EM = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${inner}</svg>`;
const EMBLEMS = [
  { id: "sun", name: "Sonne", svg: EM(rays(32, 32, 12, "#fde047", 1, 30).replace("<path", `<path stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`) + C(32, 32, 14, "#fbbf24", 3) + C(27, 28, 3, "#fff", 0, 'opacity=".7"') + L("M26 36Q32 41 38 36", 2.4)) },
  { id: "ocean", name: "Welle", svg: EM(P("M6 44Q8 20 30 18Q46 18 50 30Q40 26 36 34Q42 44 30 46Q22 38 16 44Q14 50 6 44Z", "#38bdf8", 3) + P("M6 50Q20 44 32 50T58 48V56H6Z", "#0284c7", 3) + C(44, 26, 2.2, "#fff", 0)) },
  { id: "galaxy", name: "Planet", svg: EM(C(32, 32, 14, "#a78bfa", 3) + L("M6 40Q32 22 58 24", 6.4) + L("M6 40Q32 22 58 24", 3, "#fde68a") + P("M20 24Q26 20 32 22", "none", 0) + C(26, 26, 2.4, "#7c3aed", 1.4) + star4(52, 10, 6, "#fff") + star4(10, 14, 4, "#fde68a")) },
  { id: "neon", name: "Blitz", svg: EM(P("M36 4L14 36H28L24 60L50 26H34Z", "#22d3ee", 3.2) + P("M34 10L22 32H32L30 48", "none", 0) + L("M33 12L21 32", 2.2, "#fff")) },
  { id: "gold", name: "Krone", svg: EM(P("M8 46L6 18L20 30L32 12L44 30L58 18L56 46Z", "#fbbf24", 3.2) + R(8, 46, 48, 8, 2, "#f59e0b", 3) + C(6, 17, 3.4, "#ef4444", 2) + C(58, 17, 3.4, "#ef4444", 2) + C(32, 12, 3.6, "#38bdf8", 2) + L("M14 38l3 -4", 2, "#fff")) },
  { id: "rainbow", name: "Regenbogen", svg: EM(["#ef4444", "#f59e0b", "#fde047", "#22c55e", "#3b82f6"].map((c, i) => L(`M${6 + i * 5} 50A${26 - i * 5} ${26 - i * 5} 0 0 1 ${58 - i * 5} 50`, 5.4, c)).join("") + P("M4 52Q8 44 14 48Q18 40 26 48Q30 52 22 54H8Z", "#fff", 2.4) + P("M38 54Q38 48 44 48Q48 42 54 48Q60 48 58 54Z", "#fff", 2.4)) },
  { id: "fire", name: "Flamme", svg: EM(P("M32 4Q40 18 48 28Q56 40 48 52Q40 62 28 60Q12 56 12 40Q12 30 22 22Q22 32 28 32Q26 18 32 4Z", "#f97316", 3.2) + P("M32 30Q38 38 40 44Q42 54 32 56Q22 54 24 44Q26 38 32 30Z", "#fde047", 2.4)) },
  { id: "ice", name: "Schneeflocke", svg: EM([0, 60, 120].map((a) => `<g transform="rotate(${a} 32 32)">` + L("M32 6V58", 6, INK) + L("M32 6V58", 2.6, "#e0f2fe") + L("M24 14L32 20L40 14M24 50L32 44L40 50", 5.4, INK) + L("M24 14L32 20L40 14M24 50L32 44L40 50", 2.2, "#e0f2fe") + "</g>").join("") + C(32, 32, 5, "#7dd3fc", 2.4)) },
];
module.exports = { CARDS, FRAMES, EMBLEMS };
