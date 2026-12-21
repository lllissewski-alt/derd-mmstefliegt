// Kartenhintergründe als kleine animierte Szenen (SVG mit eingebauter Bewegung).
// window.SCENES[id] ist der fertige SVG-Text. Neue Szene: hier eintragen und in unlocks.js (CARDS) freischalten.
(function (root, f) { root.SCENES = f(); })(typeof self !== "undefined" ? self : this, function () {
  const INK = "#1a1523";
  const rng = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const wrap = (defs, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax slice" width="100%" height="100%" aria-hidden="true"><defs>${defs}</defs>${inner}</svg>`;
  const grad = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const rad = (id, a, b) => `<radialGradient id="${id}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient>`;
  const slide = (dx, dy, dur, begin) => `<animateTransform attributeName="transform" type="translate" from="0 0" to="${dx} ${dy}" dur="${dur}s" begin="${begin || 0}s" repeatCount="indefinite"/>`;
  const sway = (deg, cx, cy, dur, begin) => `<animateTransform attributeName="transform" type="rotate" values="${-deg} ${cx} ${cy};${deg} ${cx} ${cy};${-deg} ${cx} ${cy}" dur="${dur}s" begin="${begin || 0}s" repeatCount="indefinite"/>`;
  const blink = (a, b, dur, begin) => `<animate attributeName="opacity" values="${a};${b};${a}" dur="${dur}s" begin="${begin || 0}s" repeatCount="indefinite"/>`;
  const ink = (extra) => `stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" ${extra || ""}`;
  // Vogel mit Flügelschlag; fliegt von links nach rechts durchs Bild
  const bird = (x, y, s, dur, begin, col) => `<g transform="translate(${x} ${y}) scale(${s})"><g>${slide(Math.round(300 / s), -8, dur, begin)}<path fill="none" stroke="${col || INK}" stroke-width="${(1.9 / s).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="d" dur=".62s" begin="${begin}s" repeatCount="indefinite" values="M0 0Q4 -6 8 0Q12 -6 16 0;M0 -3Q4 3 8 0Q12 3 16 -3;M0 0Q4 -6 8 0Q12 -6 16 0"/></path></g></g>`;
  const cloud = (x, y, s, dur, begin, op) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op || .85}"><g>${slide(300, 0, dur, begin)}<path d="M0 8 Q0 0 8 1 Q10 -6 19 -3 Q26 -8 31 0 Q38 0 37 8Z" fill="#fff"/></g></g>`;
  const cactus = (x, y, s, h) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V${-h}" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M0 -${h * .42} H-13 V-${h * .72} M0 -${h * .6} H13 V-${h * .86}" stroke="${INK}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M0 0 V${-h}" stroke="#2fae63" stroke-width="11" stroke-linecap="round"/><path d="M0 -${h * .42} H-13 V-${h * .72} M0 -${h * .6} H13 V-${h * .86}" stroke="#2fae63" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M-2 -${h * .2} V-${h * .9}" stroke="#7ee3a0" stroke-width="2" stroke-linecap="round" opacity=".7"/><circle cx="0" cy="${-h - 5}" r="3.6" fill="#f472b6" ${ink('stroke-width="1.6"')}/></g>`;
  const S = {};

  // ---------- Wüste: Dünen, Kaktus, Sonne, fliegende Vögel, rollender Steppenläufer ----------
  S.wueste = wrap(grad("wu-s", "#fb923c", "#fde68a") + rad("wu-g", "#fff7ae", "#fff7ae"),
    `<rect width="240" height="150" fill="url(#wu-s)"/>
<circle cx="168" cy="44" r="30" fill="url(#wu-g)" opacity=".7"><animate attributeName="r" values="30;34;30" dur="5s" repeatCount="indefinite"/></circle>
<circle cx="168" cy="44" r="15" fill="#fef08a" ${ink()}/>
${cloud(-40, 20, 1, 60, 0, .8)}${cloud(-40, 40, .7, 80, -30, .7)}
${bird(-30, 28, 1.1, 14, 0)}${bird(-30, 42, .8, 17, -6)}${bird(-30, 20, .7, 20, -12)}
<g transform="translate(120 44)"><g><animateMotion path="M62 0 a62 20 0 1 1 -124 0 a62 20 0 1 1 124 0" dur="14s" repeatCount="indefinite"/><path d="M-15 0 Q-7 -7 0 -2 Q7 -7 15 0 Q7 -1 0 4 Q-7 -1 -15 0Z" fill="#3b2a24" ${ink('stroke-width="1.2"')}><animate attributeName="d" dur="1.8s" repeatCount="indefinite" values="M-15 0 Q-7 -7 0 -2 Q7 -7 15 0 Q7 -1 0 4 Q-7 -1 -15 0Z;M-15 -4 Q-7 -4 0 -1 Q7 -4 15 -4 Q7 3 0 4 Q-7 3 -15 -4Z;M-15 0 Q-7 -7 0 -2 Q7 -7 15 0 Q7 -1 0 4 Q-7 -1 -15 0Z"/></path><circle cx="0" cy="4.5" r="2.4" fill="#f9a8d4" ${ink('stroke-width="1"')}/><path d="M-1.4 6.4 L0 8.6 L1.4 6.4Z" fill="#fbbf24"/></g></g>
<path d="M0 108 Q40 84 90 100 T240 94 V150H0Z" fill="#f4a950" ${ink()}/>
<path d="M0 124 Q60 104 120 120 T240 112 V150H0Z" fill="#e8913a" ${ink()}/>
${cactus(52, 128, 1, 44)}${cactus(196, 132, .7, 38)}
<ellipse cx="124" cy="140" rx="12" ry="5" fill="#b9732a" ${ink()}/>
<path d="M0 138 Q70 126 140 140 T240 136 V150H0Z" fill="#d97f2d" ${ink()}/>
<g transform="translate(0 130)"><g>${slide(280, 0, 9, 0)}<g transform="translate(-20 0)"><g><animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="1.6s" repeatCount="indefinite"/><circle r="7" fill="none" stroke="#8a5a1c" stroke-width="1.5"/><path d="M-7 0 Q0 -5 7 0 M0 -7 Q5 0 0 7 M-5 -5 L5 5 M5 -5 L-5 5" stroke="#8a5a1c" stroke-width="1.2" fill="none"/></g></g></g></g>`);

  // ---------- Comic-Strahlen ----------
  const wedges = Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2, b = a + Math.PI / 14; return `<path d="M120 150 L${(120 + 400 * Math.cos(a)).toFixed(0)} ${(150 + 400 * Math.sin(a)).toFixed(0)} L${(120 + 400 * Math.cos(b)).toFixed(0)} ${(150 + 400 * Math.sin(b)).toFixed(0)}Z" fill="#fff" opacity=".16"/>`; }).join("");
  S.rays = wrap(grad("ra-s", "#7c3aed", "#db2777") + `<pattern id="ra-d" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="3" cy="3" r="1.2" fill="${INK}" opacity=".2"/></pattern>`,
    `<rect width="240" height="150" fill="url(#ra-s)"/><g><animateTransform attributeName="transform" type="rotate" from="0 120 150" to="360 120 150" dur="60s" repeatCount="indefinite"/>${wedges}</g><rect width="240" height="150" fill="url(#ra-d)"/>
<path d="M30 30 l3 7 7 1 -5 5 1 7 -6 -4 -6 4 1 -7 -5 -5 7 -1z" fill="#fde047">${blink(1, .2, 1.8)}</path><path d="M205 56 l2 5 5 1 -4 3 1 5 -4 -3 -4 3 1 -5 -4 -3 5 -1z" fill="#fff">${blink(.2, 1, 2.2)}</path>`);

  // ---------- Wilder Westen: Felsen im Abendrot, Geier kreist ----------
  S.west = wrap(grad("we-s", "#f97316", "#fde68a"),
    `<rect width="240" height="150" fill="url(#we-s)"/><circle cx="120" cy="96" r="26" fill="#fde047" ${ink()}><animate attributeName="r" values="26;27.5;26" dur="4s" repeatCount="indefinite"/></circle>
<path d="M0 112 L18 112 L22 84 L54 84 L58 112 L100 112 L104 92 L128 92 L132 112 L240 112 V150H0Z" fill="#b45309" ${ink()}/>
<path d="M150 112 L156 70 L196 70 L202 112Z" fill="#c2410c" ${ink()}/><path d="M162 86 H190 M160 98 H192" stroke="${INK}" stroke-width="1.4" opacity=".5"/>
<path d="M0 126 Q60 112 120 126 T240 122 V150H0Z" fill="#d97706" ${ink()}/>
<g><animateMotion dur="11s" repeatCount="indefinite" path="M-50 0 A50 12 0 1 1 50 0 A50 12 0 1 1 -50 0"/><g transform="translate(120 30)"><path fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"><animate attributeName="d" dur="1.1s" repeatCount="indefinite" values="M-9 0Q-4 -5 0 0Q4 -5 9 0;M-9 -2Q-4 2 0 0Q4 2 9 -2;M-9 0Q-4 -5 0 0Q4 -5 9 0"/></path></g></g>
${bird(-30, 22, .8, 18, -4)}
<g opacity=".5">${[0, 1, 2, 3, 4].map((i) => `<circle r="1.6" fill="#fff" cx="${30 + i * 45}" cy="${118 + (i % 2) * 8}">${blink(.1, .7, 2 + i * .4, -i)}</circle>`).join("")}</g>`);

  // ---------- Weltraum ----------
  const R1 = rng(7);
  const stars = Array.from({ length: 26 }, (_, i) => `<circle cx="${(R1() * 240).toFixed(0)}" cy="${(R1() * 120).toFixed(0)}" r="${(0.7 + R1() * 1.1).toFixed(1)}" fill="${i % 4 ? "#fff" : "#fde68a"}">${blink(.15, 1, (1.6 + R1() * 2.4).toFixed(1), -(R1() * 3).toFixed(1))}</circle>`).join("");
  S.space = wrap(grad("sp-s", "#0b1026", "#3b2f8f"),
    `<rect width="240" height="150" fill="url(#sp-s)"/>${stars}
<g transform="translate(62 46)"><circle r="19" fill="#fb923c" ${ink()}/><path d="M-14 -8 Q0 -14 14 -8 M-18 2 Q0 -4 18 2 M-14 12 Q0 6 14 12" stroke="#c2410c" stroke-width="2.6" fill="none"/><g transform="rotate(-22)"><ellipse rx="32" ry="7" fill="none" stroke="${INK}" stroke-width="5"/><ellipse rx="32" ry="7" fill="none" stroke="#fde68a" stroke-width="2.6"/></g><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -2;0 0" dur="6s" repeatCount="indefinite"/></g></g>
<g transform="translate(0 10)"><g>${slide(-300, 70, 6, 0)}<path d="M290 0 L240 18" stroke="url(#sp-t)" stroke-width="2" stroke-linecap="round"><animate attributeName="opacity" values="0;1;0" dur="6s" repeatCount="indefinite"/></path></g></g>
<g transform="translate(-30 30)"><g>${slide(300, 10, 22, 0)}<ellipse cx="0" cy="3" rx="13" ry="4.5" fill="#94a3b8" ${ink('stroke-width="1.8"')}/><path d="M-6 1 Q0 -10 6 1Z" fill="#7dd3fc" ${ink('stroke-width="1.6"')}/><circle cx="-6" cy="3" r="1.1" fill="#facc15">${blink(1, .2, .8)}</circle><circle cx="0" cy="4.5" r="1.1" fill="#facc15">${blink(.2, 1, .8)}</circle><circle cx="6" cy="3" r="1.1" fill="#facc15">${blink(1, .2, .8)}</circle></g></g>
<path d="M0 136 Q60 118 120 132 T240 128 V150H0Z" fill="#6b7280" ${ink()}/><circle cx="48" cy="140" r="4" fill="#4b5563"/><circle cx="170" cy="138" r="5.5" fill="#4b5563"/><circle cx="196" cy="144" r="3" fill="#4b5563"/>`.replace("url(#sp-t)", "#fff"));

  // ---------- Piratenbucht ----------
  S.pirate = wrap(grad("pi-s", "#7dd3fc", "#fef3c7") + grad("pi-w", "#0ea5e9", "#0369a1"),
    `<rect width="240" height="150" fill="url(#pi-s)"/><circle cx="196" cy="34" r="13" fill="#fde047" ${ink()}/>
${cloud(-40, 18, 1, 70, 0)}${cloud(-40, 34, .7, 90, -40, .7)}${bird(-30, 36, .8, 15, 0, "#475569")}${bird(-30, 26, .6, 19, -8, "#475569")}
<rect y="92" width="240" height="60" fill="url(#pi-w)"/>
<g transform="translate(120 92)"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 3;0 0" dur="3.2s" repeatCount="indefinite"/><g><animateTransform attributeName="transform" additive="sum" type="rotate" values="-2.5 0 8;2.5 0 8;-2.5 0 8" dur="3.2s" repeatCount="indefinite"/>
<path d="M-26 0 H30 L22 14 H-18Z" fill="#92400e" ${ink()}/><path d="M2 0 V-52" stroke="${INK}" stroke-width="3"/><path d="M4 -48 Q28 -34 4 -12Z" fill="#fef3c7" ${ink()}/><path d="M0 -44 Q-22 -32 0 -12Z" fill="#fffbeb" ${ink()}/><path d="M2 -52 L16 -48 L2 -44Z" fill="#111827"><animate attributeName="d" values="M2 -52 L16 -48 L2 -44Z;M2 -52 L15 -50 L2 -44Z;M2 -52 L16 -48 L2 -44Z" dur="1s" repeatCount="indefinite"/></path></g></g></g>
<g><path d="M-30 104 Q-18 98 -6 104 T18 104 T42 104 T66 104 T90 104 T114 104 T138 104 T162 104 T186 104 T210 104 T234 104 T258 104 V150H-30Z" fill="#38bdf8" ${ink('stroke-width="1.8"')} opacity=".9"><animateTransform attributeName="transform" type="translate" from="0 0" to="-24 0" dur="2.6s" repeatCount="indefinite"/></path></g>
<g><path d="M-30 122 Q-18 116 -6 122 T18 122 T42 122 T66 122 T90 122 T114 122 T138 122 T162 122 T186 122 T210 122 T234 122 T258 122 V150H-30Z" fill="#0284c7" ${ink('stroke-width="1.8"')}><animateTransform attributeName="transform" type="translate" from="-24 0" to="0 0" dur="3.4s" repeatCount="indefinite"/></path></g>`);

  // ---------- Ritterburg ----------
  const flag = (x, y, c) => `<path d="M${x} ${y} V${y - 16}" stroke="${INK}" stroke-width="2"/><path fill="${c}" ${ink('stroke-width="1.6"')}><animate attributeName="d" dur="1.2s" repeatCount="indefinite" values="M${x} ${y - 16} L${x + 12} ${y - 13} L${x} ${y - 9}Z;M${x} ${y - 16} L${x + 12} ${y - 11} L${x} ${y - 9}Z;M${x} ${y - 16} L${x + 12} ${y - 13} L${x} ${y - 9}Z"/></path>`;
  S.castle = wrap(grad("ca-s", "#60a5fa", "#fde68a"),
    `<rect width="240" height="150" fill="url(#ca-s)"/>${cloud(-40, 16, 1, 75, 0)}${cloud(-40, 40, .8, 95, -45, .7)}${bird(-30, 44, .7, 16, -3, "#334155")}
<path d="M0 96 L40 70 L82 98 L130 64 L190 100 L240 80 V150H0Z" fill="#a5b4fc" ${ink('stroke-width="1.8"')} opacity=".75"/>
<rect x="84" y="66" width="72" height="58" fill="#e5e7eb" ${ink()}/><rect x="66" y="52" width="24" height="72" fill="#d1d5db" ${ink()}/><rect x="150" y="52" width="24" height="72" fill="#d1d5db" ${ink()}/>
<path d="M62 52 L78 30 L94 52Z" fill="#dc2626" ${ink()}/><path d="M146 52 L162 30 L178 52Z" fill="#dc2626" ${ink()}/>
<path d="M84 66 h6 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h2" fill="none" ${ink('stroke-width="1.8"')}/>
<path d="M108 124 V104 Q120 90 132 104 V124Z" fill="#78350f" ${ink()}/><rect x="73" y="70" width="8" height="12" rx="4" fill="#1e293b"/><rect x="157" y="70" width="8" height="12" rx="4" fill="#1e293b"/>
${flag(78, 30, "#facc15")}${flag(162, 30, "#ef4444")}
<path d="M0 124 Q60 110 120 124 T240 120 V150H0Z" fill="#4ade80" ${ink()}/><path d="M0 138 Q80 126 160 138 T240 134 V150H0Z" fill="#22a05a" ${ink()}/>
${[[30, 122], [200, 128], [58, 140]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fde047">${blink(.1, 1, 1.8 + i * .5, -i)}</circle>`).join("")}`);

  // ---------- Großstadt bei Nacht ----------
  const R2 = rng(11);
  const bld = [[0, 70, 26], [24, 52, 30], [52, 80, 22], [72, 40, 34], [104, 66, 26], [128, 48, 30], [156, 74, 24], [178, 38, 32], [208, 62, 32]];
  const wins = bld.map(([x, y, w]) => { let o = ""; for (let r = y + 8; r < 126; r += 10) for (let c = x + 5; c < x + w - 5; c += 8) if (R2() < .55) o += `<rect x="${c}" y="${r}" width="3.6" height="4.6" fill="#fde047">${blink(1, .05, (2 + R2() * 4).toFixed(1), -(R2() * 5).toFixed(1))}</rect>`; return o; }).join("");
  S.city = wrap(grad("ci-s", "#1e1b4b", "#6d28d9"),
    `<rect width="240" height="150" fill="url(#ci-s)"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${(R2() * 240).toFixed(0)}" cy="${(R2() * 50).toFixed(0)}" r="1" fill="#fff">${blink(.2, 1, (2 + R2() * 2).toFixed(1), -i * .3)}</circle>`).join("")}
<circle cx="190" cy="28" r="13" fill="#fef9c3" ${ink()}/><circle cx="185" cy="25" r="2.4" fill="#e5e7eb"/><circle cx="194" cy="33" r="1.8" fill="#e5e7eb"/>
<g transform="translate(-30 22)"><g>${slide(300, 0, 18, 0)}<ellipse rx="10" ry="3.6" fill="#94a3b8" ${ink('stroke-width="1.6"')}/><circle cx="-8" cy="0" r="1.4" fill="#ef4444">${blink(1, 0, .9)}</circle></g></g>
${bld.map(([x, y, w]) => `<rect x="${x}" y="${y + 20}" width="${w}" height="${130 - y}" fill="#312e81" ${ink('stroke-width="1.8"')}/>`).join("")}${wins}
<rect y="126" width="240" height="24" fill="#1f2937" ${ink()}/><path d="M0 138 H240" stroke="#fde047" stroke-width="1.6" stroke-dasharray="8 8"/>
<g transform="translate(-40 131)"><g>${slide(320, 0, 6, 0)}<rect width="20" height="6" rx="3" fill="#ef4444" ${ink('stroke-width="1.4"')}/><rect x="20" y="1.4" width="14" height="3" fill="#fef08a" opacity=".8"/></g></g>`);

  // ---------- Dschungel ----------
  const palm = (x, y, s, dur, begin) => `<g transform="translate(${x} ${y}) scale(${s})"><g>${sway(2.2, 0, 0, dur, begin)}<path d="M0 0 Q6 -30 -2 -60" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M0 0 Q6 -30 -2 -60" stroke="#b45309" stroke-width="5.4" fill="none" stroke-linecap="round"/><g transform="translate(-2 -60)">${[-70, -35, 0, 35, 70].map((r) => `<path d="M0 0 Q14 -14 30 -4 Q14 -6 0 0Z" transform="rotate(${r - 90})" fill="#22a05a" ${ink('stroke-width="1.6"')}/>`).join("")}<circle cx="-3" cy="3" r="3" fill="#92400e"/><circle cx="3" cy="4" r="3" fill="#92400e"/></g></g></g>`;
  S.jungle = wrap(grad("ju-s", "#14532d", "#86efac"),
    `<rect width="240" height="150" fill="url(#ju-s)"/>
<path d="M60 -10 L96 -10 L130 150 L70 150Z" fill="#fef9c3" opacity=".25">${blink(.15, .5, 5)}</path><path d="M150 -10 L176 -10 L210 150 L170 150Z" fill="#fef9c3" opacity=".2">${blink(.45, .12, 6.5)}</path>
${palm(40, 128, 1, 5, 0)}${palm(204, 132, .85, 6, -2)}
${bird(-30, 30, .9, 12, -2, "#dc2626")}
<path d="M0 128 Q60 112 120 128 T240 122 V150H0Z" fill="#16a34a" ${ink()}/><path d="M0 142 Q80 130 160 142 T240 138 V150H0Z" fill="#15803d" ${ink()}/>
<path d="M-4 150 Q10 120 30 126 Q16 132 14 150Z" fill="#22c55e" ${ink('stroke-width="1.8"')}/><path d="M244 150 Q230 118 208 126 Q224 132 226 150Z" fill="#22c55e" ${ink('stroke-width="1.8"')}/>
${Array.from({ length: 8 }, (_, i) => `<circle cx="${20 + i * 28}" cy="${90 + (i % 3) * 14}" r="1.9" fill="#fef08a"><animate attributeName="opacity" values=".1;1;.1" dur="${2.2 + i * .3}s" begin="-${i * .5}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;${i % 2 ? 6 : -6} -8;0 0" dur="${4 + i * .4}s" repeatCount="indefinite"/></circle>`).join("")}`);

  // ---------- Schneeberge mit Nordlicht ----------
  const R3 = rng(5);
  const flakes = Array.from({ length: 26 }, () => `<circle cx="${(R3() * 240).toFixed(0)}" cy="-6" r="${(0.9 + R3() * 1.3).toFixed(1)}" fill="#fff"><animateTransform attributeName="transform" type="translate" values="0 0;${(R3() * 16 - 8).toFixed(0)} 160" dur="${(4 + R3() * 5).toFixed(1)}s" begin="-${(R3() * 8).toFixed(1)}s" repeatCount="indefinite"/></circle>`).join("");
  const pine = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-2" y="-4" width="4" height="8" fill="#78350f"/><path d="M0 -42 L12 -22 H5 L15 -8 H-15 L-5 -22 H-12Z" fill="#166534" ${ink('stroke-width="1.8"')}/><path d="M0 -42 L5 -33 H-5Z M-3 -22 L0 -26 L3 -22Z" fill="#f8fafc"/></g>`;
  S.schnee = wrap(grad("sn-s", "#0f172a", "#1e3a8a") + `<linearGradient id="sn-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34d399" stop-opacity="0"/><stop offset=".5" stop-color="#34d399" stop-opacity=".7"/><stop offset="1" stop-color="#a78bfa" stop-opacity="0"/></linearGradient>`,
    `<rect width="240" height="150" fill="url(#sn-s)"/>
<path d="M-10 60 Q40 10 90 44 T180 34 T260 52 V80 Q200 62 150 76 T40 70 T-10 80Z" fill="url(#sn-a)">${blink(.35, 1, 6)}</path><path d="M20 70 Q80 30 130 58 T240 40 V60 Q190 52 140 70 T20 86Z" fill="url(#sn-a)" opacity=".6">${blink(1, .3, 8, -3)}</path>
${Array.from({ length: 14 }, (_, i) => `<circle cx="${(R3() * 240).toFixed(0)}" cy="${(R3() * 60).toFixed(0)}" r="1" fill="#fff">${blink(.2, 1, 2.4, -i * .4)}</circle>`).join("")}
<circle cx="200" cy="24" r="10" fill="#f1f5f9" ${ink('stroke-width="1.8"')}/>
<path d="M0 108 L46 62 L72 88 L108 50 L158 104 L190 76 L240 108 V150H0Z" fill="#cbd5e1" ${ink()}/><path d="M46 62 L36 74 L44 72 L50 78 L56 72 L62 76Z M108 50 L98 64 L106 62 L112 68 L118 62 L124 64Z" fill="#fff"/>
<path d="M0 126 Q60 112 120 124 T240 120 V150H0Z" fill="#f1f5f9" ${ink()}/>${pine(34, 128, 1)}${pine(206, 130, .9)}${pine(224, 134, .65)}
<path d="M0 140 Q80 130 160 140 T240 136 V150H0Z" fill="#fff" ${ink()}/>${flakes}`);

  // ---------- Unterwasser ----------
  const R4 = rng(3);
  const bubbles = Array.from({ length: 12 }, () => `<circle cx="${(R4() * 240).toFixed(0)}" cy="150" r="${(1.2 + R4() * 2.4).toFixed(1)}" fill="none" stroke="#e0f2fe" stroke-width="1.2"><animateTransform attributeName="transform" type="translate" values="0 0;${(R4() * 10 - 5).toFixed(0)} -160" dur="${(5 + R4() * 5).toFixed(1)}s" begin="-${(R4() * 8).toFixed(1)}s" repeatCount="indefinite"/></circle>`).join("");
  const fish = (y, s, dur, begin, c1, c2, dir) => `<g transform="translate(${dir > 0 ? -30 : 270} ${y}) scale(${dir * s} ${s})"><g>${slide(dir * Math.round(300 / s), 0, dur, begin)}<path d="M0 0 Q8 -8 18 0 Q8 8 0 0Z" fill="${c1}" ${ink('stroke-width="1.6"')}/><path d="M18 0 L26 -6 L26 6Z" fill="${c2}" ${ink('stroke-width="1.4"')}><animateTransform attributeName="transform" type="rotate" values="-12 18 0;12 18 0;-12 18 0" dur=".5s" repeatCount="indefinite"/></path><circle cx="5" cy="-1.5" r="1.3" fill="${INK}"/></g></g>`;
  const weed = (x, h, begin) => `<g transform="translate(${x} 150)"><g>${sway(5, 0, 0, 3.4, begin)}<path d="M0 0 Q-6 ${-h * .4} 0 ${-h * .6} T0 ${-h}" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M0 0 Q-6 ${-h * .4} 0 ${-h * .6} T0 ${-h}" stroke="#22c55e" stroke-width="3.6" fill="none" stroke-linecap="round"/></g></g>`;
  S.unterwasser = wrap(grad("un-s", "#38bdf8", "#1e3a8a"),
    `<rect width="240" height="150" fill="url(#un-s)"/>
<path d="M40 0 L90 0 L60 150 L10 150Z" fill="#fff" opacity=".12">${blink(.06, .2, 5)}</path><path d="M130 0 L180 0 L170 150 L110 150Z" fill="#fff" opacity=".1">${blink(.2, .05, 6.5)}</path>
${bubbles}${fish(40, 1, 12, 0, "#f97316", "#fb923c", 1)}${fish(70, .8, 16, -6, "#facc15", "#eab308", -1)}${fish(100, .6, 20, -3, "#f472b6", "#ec4899", 1)}
<g transform="translate(190 52)"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" dur="4s" repeatCount="indefinite"/><path d="M-9 4 Q-9 -10 0 -10 Q9 -10 9 4Z" fill="#f0abfc" opacity=".85" ${ink('stroke-width="1.6"')}/><path d="M-5 4 Q-6 12 -4 16 M0 4 Q1 12 0 18 M5 4 Q6 12 4 16" stroke="#f0abfc" stroke-width="1.8" fill="none" stroke-linecap="round"/></g></g>
<path d="M0 134 Q60 122 120 134 T240 130 V150H0Z" fill="#fcd34d" ${ink()}/>
${weed(24, 42, 0)}${weed(34, 30, -1.2)}${weed(206, 46, -.6)}${weed(218, 30, -2)}
<path d="M150 150 Q160 124 170 136 Q176 120 184 150Z" fill="#fb7185" ${ink('stroke-width="1.8"')}/><path d="M78 148 Q86 138 96 148Z" fill="#fde68a" ${ink('stroke-width="1.6"')}/>`);
  const R7 = rng(77);
  const rain = (n, col, dur) => Array.from({ length: n }, () => `<g transform="translate(${(R7() * 260).toFixed(0)} ${(R7() * 20 - 20).toFixed(0)})"><g>${slide(-14, 160, dur + R7() * .4, -R7() * dur)}<path d="M0 0 L-2 8" stroke="${col}" stroke-width="1.2" stroke-linecap="round" opacity=".7"/></g></g>`).join("");
  const fall = (n, col, dur) => Array.from({ length: n }, () => `<g transform="translate(${(R7() * 240).toFixed(0)} -8)"><g>${slide((R7() * 40 - 10).toFixed(0), 165, dur + R7() * 4, -R7() * dur)}<ellipse rx="2.6" ry="1.5" fill="${col}"/></g></g>`).join("");
  const palm2 = (x, y, s, begin) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q6 -22 2 -44" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M0 0 Q6 -22 2 -44" stroke="#b45309" stroke-width="5" fill="none" stroke-linecap="round"/><g transform="translate(2 -44)"><g>${sway(4, 0, 0, 3.2, begin)}<path d="M0 0 Q-20 -14 -34 4 Q-18 -4 0 0Z M0 0 Q20 -14 34 4 Q18 -4 0 0Z M0 0 Q-8 -24 -22 -22 Q-6 -16 0 0Z M0 0 Q8 -24 22 -22 Q6 -16 0 0Z" fill="#22c55e" ${ink('stroke-width="1.6"')}/><circle cx="-3" cy="3" r="3.2" fill="#78350f"/><circle cx="4" cy="3" r="3.2" fill="#78350f"/></g></g></g>`;
  const cloudy = (x, y, s, dur, begin, col) => `<g transform="translate(${x} ${y}) scale(${s})"><g>${slide(300, 0, dur, begin)}<path d="M0 12 Q-2 2 9 3 Q12 -6 22 -2 Q30 -9 36 1 Q46 1 44 12Z" fill="${col}"/></g></g>`;

  S.strand = wrap(grad("sb-s", "#38bdf8", "#fde68a"),
    `<rect width="240" height="150" fill="url(#sb-s)"/>
<circle cx="190" cy="34" r="14" fill="#fef08a" ${ink()}><animate attributeName="r" values="14;15.5;14" dur="4s" repeatCount="indefinite"/></circle>
${cloud(-40, 22, 1, 55, 0, .9)}${bird(-30, 36, .8, 16, -4)}${bird(-30, 52, .6, 20, -11)}
<rect y="84" width="240" height="40" fill="#0ea5e9"/><g><animateTransform attributeName="transform" type="translate" values="0 0;-30 0;0 0" dur="5s" repeatCount="indefinite"/><path d="M-40 92 Q-30 86 -20 92 T0 92 T20 92 T40 92 T60 92 T80 92 T100 92 T120 92 T140 92 T160 92 T180 92 T200 92 T220 92 T240 92 T260 92" stroke="#e0f2fe" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-40 106 Q-30 100 -20 106 T0 106 T20 106 T40 106 T60 106 T80 106 T100 106 T120 106 T140 106 T160 106 T180 106 T200 106 T220 106 T240 106 T260 106" stroke="#bae6fd" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/></g>
<g transform="translate(150 86)"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -2;0 0" dur="2.6s" repeatCount="indefinite"/><path d="M-12 0 H12 L8 6 H-8Z" fill="#ef4444" ${ink('stroke-width="1.6"')}/><path d="M0 0 V-20 L12 -4 H0Z" fill="#fff" ${ink('stroke-width="1.6"')}/></g></g>
<path d="M0 120 Q60 108 120 120 T240 116 V150H0Z" fill="#fcd34d" ${ink()}/>
${palm2(36, 132, 1, 0)}${palm2(214, 136, .8, -1.6)}
<g transform="translate(40 142)"><g>${slide(150, 0, 14, 0)}<ellipse rx="6" ry="4" fill="#ef4444" ${ink('stroke-width="1.4"')}/><circle cx="-3" cy="-5" r="1.3" fill="${INK}"/><circle cx="3" cy="-5" r="1.3" fill="${INK}"/><path d="M-6 -1 L-10 -5 M6 -1 L10 -5" stroke="#ef4444" stroke-width="2" stroke-linecap="round"/></g></g>`);

  S.japan = wrap(grad("jp-s", "#fbcfe8", "#fde68a") + rad("jp-m", "#fff", "#fff"),
    `<rect width="240" height="150" fill="url(#jp-s)"/>
<circle cx="170" cy="40" r="24" fill="#fff" opacity=".5"/><circle cx="170" cy="40" r="16" fill="#fef2f2" ${ink()}/>
${cloud(-40, 30, .9, 70, 0, .8)}
<path d="M10 112 L72 46 L84 58 L96 50 L156 112Z" fill="#818cf8" ${ink()}/><path d="M60 58 L72 46 L84 58 L96 50 L102 56 L90 62 L80 58 L70 66Z" fill="#fff" ${ink('stroke-width="1.4"')}/>
<path d="M0 118 Q60 104 120 118 T240 112 V150H0Z" fill="#86efac" ${ink()}/>
<g transform="translate(176 118)"><rect x="-14" y="-6" width="28" height="12" fill="#fecaca" ${ink('stroke-width="1.6"')}/><path d="M-20 -6 L0 -20 L20 -6Z" fill="#b91c1c" ${ink('stroke-width="1.6"')}/><rect x="-10" y="-22" width="20" height="8" fill="#fecaca" ${ink('stroke-width="1.6"')}/><path d="M-15 -22 L0 -34 L15 -22Z" fill="#b91c1c" ${ink('stroke-width="1.6"')}/></g>
<g transform="translate(46 128)"><path d="M0 0 V-34" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M0 0 V-34" stroke="#92400e" stroke-width="4" stroke-linecap="round"/><g><animateTransform attributeName="transform" type="scale" values="1;1.03;1" dur="4s" repeatCount="indefinite"/><circle cx="0" cy="-42" r="22" fill="#f9a8d4" ${ink()}/><circle cx="-14" cy="-34" r="12" fill="#f472b6" ${ink('stroke-width="1.6"')}/><circle cx="14" cy="-36" r="12" fill="#fbcfe8" ${ink('stroke-width="1.6"')}/></g></g>
${fall(16, "#f9a8d4", 8)}`);

  S.mars = wrap(grad("ma-s", "#7c2d12", "#fb923c"),
    `<rect width="240" height="150" fill="url(#ma-s)"/>
${Array.from({ length: 18 }, () => `<circle cx="${(R7() * 240).toFixed(0)}" cy="${(R7() * 60).toFixed(0)}" r="${(.6 + R7()).toFixed(1)}" fill="#fff">${blink(.2, 1, 1.5 + R7() * 2, -R7() * 3)}</circle>`).join("")}
<circle cx="60" cy="34" r="12" fill="#fed7aa" ${ink()}/><circle cx="56" cy="31" r="2.4" fill="#fdba74"/><circle cx="62" cy="38" r="3" fill="#fdba74"/><circle cx="172" cy="22" r="6" fill="#e7e5e4" ${ink('stroke-width="1.6"')}/>
<path d="M0 100 L30 80 L50 96 L90 72 L130 98 L170 78 L240 104 V150H0Z" fill="#9a3412" ${ink()}/>
<path d="M0 118 Q60 104 120 118 T240 112 V150H0Z" fill="#c2410c" ${ink()}/>
<g transform="translate(-30 128)"><g>${slide(300, 0, 26, 0)}<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -1.6;0 0" dur=".6s" repeatCount="indefinite"/><rect x="-14" y="-10" width="28" height="9" rx="2" fill="#e2e8f0" ${ink('stroke-width="1.6"')}/><path d="M6 -10 L12 -20" stroke="${INK}" stroke-width="2"/><circle cx="12" cy="-21" r="3" fill="#38bdf8" ${ink('stroke-width="1.4"')}/><circle cx="-9" cy="0" r="4" fill="#475569" ${ink('stroke-width="1.6"')}/><circle cx="0" cy="0" r="4" fill="#475569" ${ink('stroke-width="1.6"')}/><circle cx="9" cy="0" r="4" fill="#475569" ${ink('stroke-width="1.6"')}/></g></g></g>
<path d="M0 138 Q70 128 140 138 T240 134 V150H0Z" fill="#9a3412" ${ink()}/><ellipse cx="190" cy="140" rx="12" ry="3.6" fill="#7c2d12"/><ellipse cx="60" cy="143" rx="8" ry="2.6" fill="#7c2d12"/>`);

  S.vulkan = wrap(grad("vu-s", "#1e1b4b", "#be123c"),
    `<rect width="240" height="150" fill="url(#vu-s)"/>
<circle cx="120" cy="52" r="46" fill="#fb923c" opacity=".35">${blink(.2, .45, 2.6)}</circle>
${cloudy(-60, 18, 1.2, 50, 0, "#4c1d3a")}${cloudy(-60, 40, .9, 70, -30, "#6b2142")}
<path d="M40 112 L100 52 L112 60 L128 60 L140 52 L200 112Z" fill="#44403c" ${ink()}/><path d="M100 52 L112 60 L128 60 L140 52 L128 48 Q120 42 112 48Z" fill="#ef4444" ${ink('stroke-width="1.6"')}/>
<path d="M114 60 Q112 80 108 100 M126 60 Q130 82 134 104" stroke="#fb923c" stroke-width="3.2" fill="none" stroke-linecap="round">${blink(.6, 1, 1.4)}</path>
${Array.from({ length: 10 }, () => `<circle cx="${(112 + R7() * 16).toFixed(0)}" cy="52" r="1.8" fill="#fde047"><animateTransform attributeName="transform" type="translate" values="0 0;${(R7() * 60 - 30).toFixed(0)} ${(-30 - R7() * 30).toFixed(0)};${(R7() * 80 - 40).toFixed(0)} 40" dur="${(2 + R7() * 2).toFixed(1)}s" begin="${(-R7() * 4).toFixed(1)}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0" dur="3s" begin="${(-R7() * 3).toFixed(1)}s" repeatCount="indefinite"/></circle>`).join("")}
<rect y="108" width="240" height="42" fill="#0c4a6e"/><g><animateTransform attributeName="transform" type="translate" values="0 0;-24 0;0 0" dur="4s" repeatCount="indefinite"/><path d="M-30 118 Q-20 112 -10 118 T10 118 T30 118 T50 118 T70 118 T90 118 T110 118 T130 118 T150 118 T170 118 T190 118 T210 118 T230 118 T250 118" stroke="#38bdf8" stroke-width="2" fill="none" opacity=".7"/></g>
<path d="M20 120 Q60 100 120 114 T220 112 V126 Q160 132 100 128 T20 126Z" fill="#a16207" ${ink()}/>`);

  S.gewitter = wrap(grad("ge-s", "#0f172a", "#334155"),
    `<rect width="240" height="150" fill="url(#ge-s)"/>
<rect width="240" height="150" fill="#e0f2fe" opacity="0"><animate attributeName="opacity" values="0;0;.85;0;.5;0;0;0" keyTimes="0;.4;.42;.46;.48;.52;.6;1" dur="6s" repeatCount="indefinite"/></rect>
${cloudy(-60, 8, 1.4, 60, 0, "#1e293b")}${cloudy(-60, 26, 1.2, 45, -20, "#273449")}${cloudy(-60, 0, 1.1, 80, -50, "#111827")}
<path d="M120 30 L108 62 L122 62 L112 96 L136 54 L122 54 L132 30Z" fill="#fde047" ${ink('stroke-width="1.4"')} opacity="0"><animate attributeName="opacity" values="0;0;1;0;1;0;0" keyTimes="0;.4;.42;.46;.48;.52;1" dur="6s" repeatCount="indefinite"/></path>
${rain(34, "#bae6fd", 1)}
<path d="M0 118 Q60 108 120 118 T240 114 V150H0Z" fill="#0f2a1d" ${ink()}/>
<g transform="translate(190 116)"><path d="M-8 0 L-5 -34 H5 L8 0Z" fill="#f8fafc" ${ink('stroke-width="1.6"')}/><rect x="-6" y="-44" width="12" height="10" fill="#fde047" ${ink('stroke-width="1.6"')}>${blink(1, .5, 1.2)}</rect><path d="M-8 -44 L0 -52 L8 -44Z" fill="#ef4444" ${ink('stroke-width="1.6"')}/><path d="M0 -39 L-60 -48 L-60 -30Z" fill="#fde047" opacity=".3">${blink(.1, .5, 1.2)}</path></g>
<path d="M0 138 Q70 128 140 138 T240 134 V150H0Z" fill="#14532d" ${ink()}/>`);

  S.farm = wrap(grad("fa-s", "#7dd3fc", "#e0f2fe"),
    `<rect width="240" height="150" fill="url(#fa-s)"/>
<circle cx="40" cy="30" r="13" fill="#fef08a" ${ink()}/>
${cloud(-40, 24, 1, 50, 0, .9)}${cloud(-40, 46, .7, 70, -25, .8)}${bird(-30, 62, .6, 18, -5)}
<path d="M0 98 Q60 80 120 98 T240 92 V150H0Z" fill="#86efac" ${ink()}/>
<g transform="translate(176 104)"><rect x="-26" y="-26" width="52" height="30" fill="#dc2626" ${ink()}/><path d="M-30 -26 L0 -48 L30 -26Z" fill="#b91c1c" ${ink()}/><rect x="-8" y="-14" width="16" height="18" fill="#fecaca" ${ink('stroke-width="1.6"')}/><path d="M-8 -14 L8 4 M8 -14 L-8 4" stroke="${INK}" stroke-width="1.4"/></g>
<g transform="translate(86 100)"><path d="M-6 0 L-3 -34 H3 L6 0Z" fill="#f8fafc" ${ink('stroke-width="1.6"')}/><g transform="translate(0 -34)"><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="5s" repeatCount="indefinite"/><path d="M0 0 L-5 -22 L5 -22Z M0 0 L22 -5 L22 5Z M0 0 L5 22 L-5 22Z M0 0 L-22 5 L-22 -5Z" fill="#e2e8f0" ${ink('stroke-width="1.4"')}/></g><circle r="3" fill="#ef4444"/></g></g>
<path d="M0 124 Q60 112 120 124 T240 120 V150H0Z" fill="#4ade80" ${ink()}/>
<path d="M0 132 H240 M0 142 H240" stroke="#92400e" stroke-width="2.4" opacity=".0"/>
<g transform="translate(-40 134)"><g>${slide(320, 0, 16, 0)}<rect x="-16" y="-10" width="22" height="10" rx="2" fill="#16a34a" ${ink('stroke-width="1.6"')}/><rect x="2" y="-18" width="8" height="8" fill="#16a34a" ${ink('stroke-width="1.6"')}/><circle cx="-10" cy="0" r="6" fill="#1f2937" ${ink('stroke-width="1.6"')}/><circle cx="8" cy="0" r="4" fill="#1f2937" ${ink('stroke-width="1.6"')}/></g></g>
<g transform="translate(40 130)"><g>${sway(2, 0, 10, 2.4, 0)}<ellipse cx="0" cy="0" rx="12" ry="8" fill="#fff" ${ink('stroke-width="1.6"')}/><circle cx="-4" cy="-2" r="3" fill="${INK}"/><circle cx="5" cy="2" r="2.4" fill="${INK}"/><ellipse cx="-14" cy="-4" rx="6" ry="5" fill="#fff" ${ink('stroke-width="1.6"')}/><circle cx="-16" cy="-5" r="1" fill="${INK}"/><path d="M-9 8 V14 M7 8 V14" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/></g></g>`);
  const stars2 = (n, h) => Array.from({ length: n }, () => `<circle cx="${(R7() * 240).toFixed(0)}" cy="${(R7() * h).toFixed(0)}" r="${(.6 + R7() * .9).toFixed(1)}" fill="#fff">${blink(.2, 1, 1.4 + R7() * 2.4, -R7() * 3)}</circle>`).join("");
  const flower = (x, y, c, h, begin) => `<g transform="translate(${x} ${y})"><g>${sway(4, 0, 0, 2.6, begin)}<path d="M0 0 V${-h}" stroke="#15803d" stroke-width="2.4" stroke-linecap="round"/><g transform="translate(0 ${-h})"><circle r="5" fill="${c}" ${ink('stroke-width="1.4"')}/><circle r="2.2" fill="#fde047"/></g></g></g>`;
  const fly = (y, dur, begin, c) => `<g transform="translate(-20 ${y})"><g>${slide(280, -12, dur, begin)}<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur=".9s" repeatCount="indefinite"/><path d="M0 0 Q-6 -8 -9 -2 Q-6 4 0 0 Q6 -8 9 -2 Q6 4 0 0Z" fill="${c}" ${ink('stroke-width="1.2"')}><animate attributeName="d" dur=".5s" repeatCount="indefinite" values="M0 0 Q-6 -8 -9 -2 Q-6 4 0 0 Q6 -8 9 -2 Q6 4 0 0Z;M0 0 Q-2 -8 -3 -2 Q-2 4 0 0 Q2 -8 3 -2 Q2 4 0 0Z;M0 0 Q-6 -8 -9 -2 Q-6 4 0 0 Q6 -8 9 -2 Q6 4 0 0Z"/></path></g></g></g>`;

  S.werkstatt = wrap(grad("we-s", "#7dd3fc", "#fef9c3"),
    `<rect width="240" height="150" fill="url(#we-s)"/>
<circle cx="200" cy="26" r="12" fill="#fde047" ${ink()}/>${cloud(-40, 22, 1, 60, 0, .9)}${fly(60, 20, 0, "#f472b6")}${fly(80, 26, -9, "#fb923c")}
<path d="M0 100 Q60 84 120 100 T240 94 V150H0Z" fill="#86efac" ${ink()}/>
<g transform="translate(60 112)"><rect x="-34" y="-34" width="68" height="40" fill="#fbbf24" ${ink()}/><path d="M-40 -34 L0 -62 L40 -34Z" fill="#b45309" ${ink()}/><rect x="-8" y="-20" width="18" height="26" fill="#92400e" ${ink('stroke-width="1.6"')}/><rect x="-28" y="-26" width="14" height="14" fill="#bae6fd" ${ink('stroke-width="1.6"')}/><rect x="16" y="-26" width="14" height="14" fill="#bae6fd" ${ink('stroke-width="1.6"')}/><g transform="translate(26 -50)"><rect x="-4" y="-14" width="8" height="14" fill="#a16207" ${ink('stroke-width="1.6"')}/><circle cx="0" cy="-20" r="5" fill="#e2e8f0" opacity=".8"><animate attributeName="cy" values="-18;-40" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" values=".8;0" dur="3s" repeatCount="indefinite"/></circle></g></g>
<g transform="translate(150 106)"><g>${sway(10, 0, 0, 2.4, 0)}<g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="6s" repeatCount="indefinite"/><circle r="12" fill="#94a3b8" ${ink()}/><circle r="5" fill="#475569"/><path d="M0 -12 V-16 M0 12 V16 M-12 0 H-16 M12 0 H16" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/></g></g></g>
<path d="M0 124 Q60 112 120 124 T240 120 V150H0Z" fill="#4ade80" ${ink()}/>
${flower(120, 140, "#f472b6", 22, 0)}${flower(134, 142, "#fbbf24", 28, -1)}${flower(206, 140, "#ef4444", 24, -2)}${flower(222, 144, "#38bdf8", 18, -.6)}`);

  S.dachboden = wrap(grad("da-s", "#312e81", "#0f172a"),
    `<rect width="240" height="150" fill="url(#da-s)"/>
<rect x="0" y="0" width="240" height="150" fill="#3b2a20" opacity=".55"/>
<path d="M0 0 H240 M0 22 H240" stroke="#1c1210" stroke-width="3"/><path d="M60 0 L0 40 M180 0 L240 40" stroke="#1c1210" stroke-width="5"/>
<g transform="translate(120 30)"><rect x="-30" y="-24" width="60" height="64" rx="3" fill="#0f172a" ${ink()}/><circle cx="8" cy="-4" r="13" fill="#fef9c3">${blink(.9, 1, 4)}</circle><circle cx="12" cy="-8" r="13" fill="#0f172a"/>${stars2(8, 1).replace(/cx="\d+" cy="\d+"/g, () => `cx="${(R7() * 50 - 25).toFixed(0)}" cy="${(R7() * 50 - 20).toFixed(0)}"`)}<path d="M0 -24 V40 M-30 8 H30" stroke="#1c1210" stroke-width="3"/><path d="M-30 -24 L30 40" stroke="#fef9c3" stroke-width="10" opacity=".0"/></g>
<path d="M120 54 L90 150 H150Z" fill="#fef9c3" opacity=".08">${blink(.05, .14, 5)}</path>
<g transform="translate(24 24)"><path d="M0 0 L26 0 L0 26Z" fill="#e2e8f0" opacity=".35"/><path d="M0 0 Q10 10 16 16 M0 0 Q14 4 22 4 M0 0 Q4 14 4 22" stroke="#e2e8f0" stroke-width="1" fill="none"/><g><animateTransform attributeName="transform" type="translate" values="0 0;0 6;0 0" dur="3s" repeatCount="indefinite"/><path d="M14 14 V26" stroke="#e2e8f0" stroke-width="1"/><circle cx="14" cy="28" r="3" fill="#111827"/></g></g>
<g transform="translate(200 94)"><rect x="-24" y="0" width="48" height="36" fill="#92400e" ${ink()}/><rect x="-24" y="-8" width="48" height="10" fill="#b45309" ${ink()}/><rect x="-5" y="-10" width="10" height="9" rx="2" fill="#facc15" ${ink('stroke-width="1.4"')}/></g>
<g transform="translate(40 104)"><path d="M-6 36 L0 0 L6 36Z" fill="#64748b" ${ink()}/><circle cx="0" cy="-2" r="14" fill="#fecaca" ${ink()}/><path d="M-14 -2 Q0 -14 14 -2" fill="#dc2626"/></g>
<rect y="132" width="240" height="18" fill="#1c1210"/><path d="M0 132 H240" stroke="#78350f" stroke-width="3"/>
${Array.from({ length: 9 }, () => `<circle cx="${(R7() * 240).toFixed(0)}" cy="${(70 + R7() * 60).toFixed(0)}" r="1.8" fill="#bef264"><animateTransform attributeName="transform" type="translate" values="0 0;${(R7() * 24 - 12).toFixed(0)} ${(R7() * 20 - 10).toFixed(0)};0 0" dur="${(4 + R7() * 3).toFixed(1)}s" repeatCount="indefinite"/>${blink(.2, 1, 1.6 + R7(), -R7() * 2)}</circle>`).join("")}`);

  S.wiese = wrap(grad("wi-s", "#7dd3fc", "#dcfce7"),
    `<rect width="240" height="150" fill="url(#wi-s)"/>
<circle cx="190" cy="28" r="13" fill="#fef08a" ${ink()}/>${cloud(-40, 20, 1, 60, 0, .9)}${cloud(-40, 44, .6, 80, -35, .8)}${fly(50, 18, 0, "#fde047")}${fly(76, 24, -8, "#c084fc")}
<path d="M0 92 Q70 70 140 92 T240 86 V150H0Z" fill="#a3e635" ${ink()}/>
<path d="M0 114 Q60 100 120 114 T240 108 V150H0Z" fill="#4ade80" ${ink()}/>
${[[40, 122], [110, 118], [184, 124]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="15" ry="6" fill="#92400e" ${ink()}/><g><animateTransform attributeName="transform" type="translate" values="0 6;0 -8;0 -8;0 6" dur="5s" begin="${-i * 1.7}s" repeatCount="indefinite"/><circle cx="0" cy="-6" r="6.5" fill="#64748b" ${ink('stroke-width="1.6"')}/><ellipse cx="0" cy="-3" rx="2.6" ry="2" fill="#f9a8d4"/><circle cx="-3.4" cy="-8" r="1" fill="${INK}"/><circle cx="3.4" cy="-8" r="1" fill="${INK}"/></g><ellipse cx="0" cy="2" rx="15" ry="4" fill="#92400e" ${ink()}/></g>`).join("")}
${flower(20, 142, "#f472b6", 20, 0)}${flower(80, 140, "#fff", 24, -1)}${flower(150, 144, "#ef4444", 18, -2)}${flower(214, 140, "#a78bfa", 26, -.6)}`);

  S.daecher = wrap(grad("dc-s", "#0f172a", "#4338ca"),
    `<rect width="240" height="150" fill="url(#dc-s)"/>${stars2(26, 70)}
<circle cx="52" cy="34" r="16" fill="#fef9c3" ${ink()}/><circle cx="58" cy="30" r="14" fill="#1e1b4b" opacity=".0"/>
<g transform="translate(-20 10)"><g>${slide(280, 60, 7, 0)}<path d="M0 0 L-26 -10" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"/><circle r="2" fill="#fff"/><animate attributeName="opacity" values="0;1;1;0" dur="7s" repeatCount="indefinite"/></g></g>
<path d="M0 104 L30 84 L60 104 V150H0Z" fill="#1e293b" ${ink()}/><path d="M50 110 L90 80 L130 110 V150H50Z" fill="#334155" ${ink()}/><path d="M120 100 L160 72 L200 100 V150H120Z" fill="#1e293b" ${ink()}/><path d="M190 108 L220 88 L250 108 V150H190Z" fill="#334155" ${ink()}/>
<rect x="76" y="62" width="9" height="20" fill="#475569" ${ink('stroke-width="1.6"')}/><rect x="150" y="50" width="9" height="20" fill="#475569" ${ink('stroke-width="1.6"')}/><circle cx="80" cy="54" r="5" fill="#e2e8f0" opacity=".6"><animate attributeName="cy" values="58;34" dur="3.4s" repeatCount="indefinite"/><animate attributeName="opacity" values=".6;0" dur="3.4s" repeatCount="indefinite"/></circle>
${[[70, 96], [100, 100], [138, 92], [170, 90], [30, 112], [210, 114]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="8" height="9" fill="#fde047">${blink(1, .3, 3 + i * .7, -i)}</rect>`).join("")}
<g transform="translate(104 79)"><g>${sway(0, 0, 0, 1, 0)}<ellipse cx="0" cy="-4" rx="8" ry="5" fill="#f97316" ${ink('stroke-width="1.4"')}/><circle cx="8" cy="-8" r="4" fill="#f97316" ${ink('stroke-width="1.4"')}/><path d="M6 -12 L7 -16 L10 -12Z" fill="#f97316"/><path d="M-8 -4 Q-14 -10 -10 -16" stroke="#f97316" stroke-width="2.4" fill="none" stroke-linecap="round"><animate attributeName="d" values="M-8 -4 Q-14 -10 -10 -16;M-8 -4 Q-16 -6 -14 -14;M-8 -4 Q-14 -10 -10 -16" dur="2s" repeatCount="indefinite"/></path></g></g>`);

  S.drachenberg = wrap(grad("dr-s", "#fb923c", "#7c2d12"),
    `<rect width="240" height="150" fill="url(#dr-s)"/>${stars2(8, 40)}
<circle cx="190" cy="36" r="14" fill="#fde68a" ${ink()}/>${cloudy(-60, 24, 1.2, 60, 0, "#9a3412")}
<g transform="translate(-30 40)"><g>${slide(300, 10, 16, 0)}<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="1.2s" repeatCount="indefinite"/><ellipse cx="0" cy="0" rx="9" ry="4.4" fill="#22c55e" ${ink('stroke-width="1.4"')}/><circle cx="10" cy="-1" r="3.6" fill="#22c55e" ${ink('stroke-width="1.4"')}/><path d="M-9 0 Q-18 4 -22 -2" stroke="#22c55e" stroke-width="2.6" fill="none"/><path d="M-2 -2 Q-6 -14 -12 -10 Q-8 -2 -2 -2Z" fill="#16a34a" ${ink('stroke-width="1.2"')}><animate attributeName="d" dur=".9s" repeatCount="indefinite" values="M-2 -2 Q-6 -14 -12 -10 Q-8 -2 -2 -2Z;M-2 2 Q-8 10 -14 6 Q-8 0 -2 2Z;M-2 -2 Q-6 -14 -12 -10 Q-8 -2 -2 -2Z"/></path></g></g></g>
<path d="M0 120 L40 80 L70 100 L120 40 L170 100 L200 76 L240 110 V150H0Z" fill="#57534e" ${ink()}/><path d="M104 56 L120 40 L136 58 L120 52Z" fill="#fef3c7" ${ink('stroke-width="1.4"')}/>
<path d="M86 150 Q86 112 112 110 Q136 112 136 150Z" fill="#1c1917" ${ink()}/><g transform="translate(112 130)"><path d="M0 0 Q-10 -10 -4 -20 Q0 -12 4 -22 Q12 -10 0 0Z" fill="#f97316"><animate attributeName="d" dur=".7s" repeatCount="indefinite" values="M0 0 Q-10 -10 -4 -20 Q0 -12 4 -22 Q12 -10 0 0Z;M0 0 Q-12 -8 -2 -24 Q2 -12 6 -20 Q10 -8 0 0Z;M0 0 Q-10 -10 -4 -20 Q0 -12 4 -22 Q12 -10 0 0Z"/></path><path d="M0 0 Q-5 -5 0 -12 Q5 -5 0 0Z" fill="#fde047"/></g>
<path d="M0 138 Q70 128 140 138 T240 134 V150H0Z" fill="#44403c" ${ink()}/><g fill="#fbbf24"><circle cx="30" cy="140" r="3"/><circle cx="40" cy="144" r="2.6"/><circle cx="210" cy="140" r="3"/></g>`);

  S.planet = wrap(grad("pl-s", "#1e1b4b", "#581c87"),
    `<rect width="240" height="150" fill="url(#pl-s)"/>${stars2(30, 100)}
<g transform="translate(-30 20)"><g>${slide(300, 20, 5, 0)}<path d="M0 0 L-24 -8" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle r="2" fill="#fde047"/></g></g>
<g transform="translate(120 128)"><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="40s" repeatCount="indefinite"/><circle r="64" fill="#86efac" ${ink()}/><path d="M-30 -44 Q-10 -58 10 -46 Q-4 -34 -20 -36Z M30 -20 Q48 -30 54 -14 Q42 -6 30 -8Z" fill="#4ade80"/><g transform="translate(0 -64)"><path d="M0 0 V-18" stroke="#15803d" stroke-width="2.4"/><circle cy="-22" r="6" fill="#ef4444" ${ink('stroke-width="1.4"')}/><circle cy="-22" r="2.4" fill="#fca5a5"/><path d="M0 -8 Q-8 -10 -8 -4 Q-2 -4 0 -8Z" fill="#22c55e"/></g><g transform="rotate(60) translate(0 -64)"><rect x="-8" y="-12" width="16" height="12" fill="#7c3aed" ${ink('stroke-width="1.4"')}/><path d="M-10 -12 L0 -22 L10 -12Z" fill="#facc15" ${ink('stroke-width="1.4"')}/></g><g transform="rotate(-70) translate(0 -64)"><path d="M0 0 V-10 M0 -4 L-4 -8 M0 -6 L4 -10" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/><circle cy="-12" r="3" fill="#38bdf8"/></g></g></g>
<g transform="translate(50 40)">${blink(.5, 1, 2)}<circle r="6" fill="#fde047" ${ink('stroke-width="1.4"')}/></g>
<g transform="translate(190 50)"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -5;0 0" dur="3.6s" repeatCount="indefinite"/><circle r="7" fill="#fbcfe8" ${ink('stroke-width="1.4"')}/><circle cx="-2" cy="-1" r="1.2" fill="${INK}"/><circle cx="2" cy="-1" r="1.2" fill="${INK}"/></g></g>`);
  return S;
});
