// Mehr Kartenhintergründe (Orte, Länder, Regionen). Ergänzt window.SCENES aus scenes.js.
// Neue Szene: hier eintragen und in unlocks.js (CARDS) freischalten.
(function (root) {
  const SC = root.SCENES = root.SCENES || {};
  const INK = "#1a1523";
  const ink = (w) => `stroke="${INK}" stroke-width="${w || 2.2}" stroke-linejoin="round" stroke-linecap="round"`;
  const wrap = (defs, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax slice" width="100%" height="100%" aria-hidden="true"><defs>${defs}</defs>${inner}</svg>`;
  const grad = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const slide = (dx, dy, dur, begin) => `<animateTransform attributeName="transform" type="translate" from="0 0" to="${dx} ${dy}" dur="${dur}s" begin="${begin || 0}s" repeatCount="indefinite"/>`;
  const bob = (dy, dur, begin) => `<animateTransform attributeName="transform" type="translate" values="0 0;0 ${dy};0 0" dur="${dur}s" begin="${begin || 0}s" repeatCount="indefinite"/>`;
  const rock = (deg, cx, cy, dur) => `<animateTransform attributeName="transform" type="rotate" values="${-deg} ${cx} ${cy};${deg} ${cx} ${cy};${-deg} ${cx} ${cy}" dur="${dur}s" repeatCount="indefinite"/>`;
  const blink = (a, b, dur, begin) => `<animate attributeName="opacity" values="${a};${b};${a}" dur="${dur}s" begin="${begin || 0}s" repeatCount="indefinite"/>`;
  const cloud = (x, y, s, dur, begin, op) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op || .9}"><g>${slide(300, 0, dur, begin)}<path d="M0 8 Q0 0 8 1 Q10 -6 19 -3 Q26 -8 31 0 Q38 0 37 8Z" fill="#fff"/></g></g>`;
  const bird = (x, y, s, dur, begin) => `<g transform="translate(${x} ${y}) scale(${s})"><g>${slide(Math.round(300 / s), -8, dur, begin)}<path fill="none" stroke="${INK}" stroke-width="${(1.9 / s).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="d" dur=".62s" begin="${begin}s" repeatCount="indefinite" values="M0 0Q4 -6 8 0Q12 -6 16 0;M0 -3Q4 3 8 0Q12 3 16 -3;M0 0Q4 -6 8 0Q12 -6 16 0"/></path></g></g>`;
  const sky = (id, a, b, inner, defs) => wrap(grad(id, a, b) + (defs || ""), `<rect width="240" height="150" fill="url(#${id})"/>${inner}`);
  const sun = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c || "#fef08a"}" ${ink()}><animate attributeName="r" values="${r};${r + 1.5};${r}" dur="4s" repeatCount="indefinite"/></circle>`;
  const land = (y, c, amp) => `<path d="M0 ${y} Q60 ${y - (amp || 12)} 120 ${y} T240 ${y - 4} V150H0Z" fill="${c}" ${ink()}/>`;
  const tree = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-2" y="-14" width="4" height="14" fill="#7c4a1e" ${ink(1.4)}/><circle cy="-22" r="12" fill="${c}" ${ink(1.6)}/></g>`;
  const pine = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-2" y="-6" width="4" height="6" fill="#7c4a1e"/><path d="M0 -40 L-11 -6 H11Z" fill="${c || "#15803d"}" ${ink(1.6)}/><path d="M0 -40 L-6 -26 H6Z" fill="#fff" opacity=".5"/></g>`;
  const house = (x, y, w, h, wall, roof) => `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="${wall}" ${ink(1.6)}/><path d="M${-w / 2 - 3} ${-h} L0 ${-h - w * .45} L${w / 2 + 3} ${-h}Z" fill="${roof}" ${ink(1.6)}/><rect x="${-w * .14}" y="${-h * .55}" width="${w * .28}" height="${h * .55}" fill="#fde68a" ${ink(1.2)}/></g>`;
  const waveRow = (y, c, op, dur) => `<g opacity="${op || 1}"><animateTransform attributeName="transform" type="translate" values="0 0;-30 0;0 0" dur="${dur || 5}s" repeatCount="indefinite"/><path d="M-40 ${y} Q-30 ${y - 6} -20 ${y} T0 ${y} T20 ${y} T40 ${y} T60 ${y} T80 ${y} T100 ${y} T120 ${y} T140 ${y} T160 ${y} T180 ${y} T200 ${y} T220 ${y} T240 ${y} T260 ${y}" stroke="${c}" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
  const star = (x, y, r, c, d) => `<path d="M${x} ${y - r} L${x + r * .3} ${y - r * .3} L${x + r} ${y} L${x + r * .3} ${y + r * .3} L${x} ${y + r} L${x - r * .3} ${y + r * .3} L${x - r} ${y} L${x - r * .3} ${y - r * .3}Z" fill="${c || "#fff"}">${blink(.3, 1, d || 2)}</path>`;
  const dome = (x, y, r, c) => `<g transform="translate(${x} ${y})"><path d="M${-r} 0 A${r} ${r} 0 0 1 ${r} 0Z" fill="${c}" ${ink(1.6)}/><path d="M0 ${-r} V${-r - 5}" ${ink(1.4)}/></g>`;
  const rnd = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // ===== Orte =====
  SC.park = sky("pk", "#7dd3fc", "#d9f99d", `${sun(196, 30, 12)}${cloud(-40, 24, 1, 60, 0)}${cloud(-40, 46, .7, 80, -30, .8)}${bird(-30, 36, .7, 18, -3)}
${land(98, "#86efac", 10)}<ellipse cx="170" cy="118" rx="48" ry="14" fill="#38bdf8" ${ink()}/><g clip-path="url(#pkc)">${waveRow(118, "#e0f2fe", .9, 4)}</g>
<g transform="translate(150 118)"><g>${slide(36, 0, 8, 0)}<ellipse rx="7" ry="4.5" fill="#fff" ${ink(1.4)}/><circle cx="6" cy="-3" r="3" fill="#fff" ${ink(1.4)}/><path d="M8 -3 l4 1 -4 1z" fill="#f59e0b"/></g></g>
${tree(36, 112, 1.3, "#22c55e")}${tree(76, 104, 1, "#16a34a")}${tree(214, 100, .9, "#22c55e")}
<g transform="translate(112 134)"><rect x="-16" y="-8" width="32" height="4" rx="1" fill="#b45309" ${ink(1.4)}/><rect x="-16" y="-16" width="32" height="4" rx="1" fill="#b45309" ${ink(1.4)}/><path d="M-13 -4 V4 M13 -4 V4" ${ink(2)}/></g>
<path d="M0 148 Q90 128 240 142 V150H0Z" fill="#d6b98c" ${ink()}/>`, `<clipPath id="pkc"><ellipse cx="170" cy="118" rx="46" ry="12"/></clipPath>`);

  SC.boot = sky("bt", "#fdba74", "#7dd3fc", `${sun(60, 70, 16, "#fde047")}${cloud(-40, 24, 1, 70, 0, .8)}${bird(-30, 40, .8, 16, -5)}
<rect y="84" width="240" height="66" fill="#0ea5e9"/>${waveRow(96, "#bae6fd", .9, 6)}${waveRow(114, "#e0f2fe", .7, 4)}${waveRow(134, "#7dd3fc", .8, 5)}
<g transform="translate(140 92)"><g>${rock(3, 0, 10, 4)}<path d="M-30 4 H30 L22 16 H-22Z" fill="#fff" ${ink()}/><path d="M-30 4 H30" stroke="#ef4444" stroke-width="3"/><path d="M-2 0 V-52 L-28 -6Z" fill="#fef3c7" ${ink()}/><path d="M2 -48 L26 -6 H2Z" fill="#f87171" ${ink()}/><path d="M0 -54 L10 -58 L0 -62Z" fill="#facc15" ${ink(1.4)}/></g></g>`);

  SC.leuchtturm = sky("lt", "#1e3a8a", "#38bdf8", `${star(30, 22, 3)}${star(80, 14, 2.4, "#fde68a", 3)}${star(200, 24, 3, "#fff", 2.4)}<circle cx="190" cy="40" r="13" fill="#fef9c3" ${ink()}/>${cloud(-40, 52, .9, 70, 0, .6)}
<rect y="104" width="240" height="46" fill="#0369a1"/>${waveRow(112, "#7dd3fc", .9, 5)}${waveRow(130, "#bae6fd", .6, 4)}
<path d="M60 150 Q100 96 140 104 Q170 110 190 150Z" fill="#78716c" ${ink()}/>
<g transform="translate(106 104)"><path d="M-12 0 L-8 -52 H8 L12 0Z" fill="#fff" ${ink()}/><path d="M-10 -14 H10 M-9 -34 H9" stroke="#ef4444" stroke-width="7"/><rect x="-9" y="-62" width="18" height="10" fill="#fde047" ${ink(1.6)}>${blink(1, .5, 1.2)}</rect><path d="M-11 -62 L0 -72 L11 -62Z" fill="#ef4444" ${ink(1.6)}/><path d="M9 -57 L120 -90 V-30Z" fill="#fef9c3" opacity=".35">${blink(.1, .6, 3)}</path></g>
${bird(-30, 70, .7, 20, -6)}`);

  SC.flugzeug = sky("fz", "#38bdf8", "#e0f2fe", `${sun(40, 34, 14, "#fff7ae")}${cloud(-40, 100, 1.6, 40, 0, .95)}${cloud(-40, 124, 2, 55, -20, .9)}${cloud(-40, 80, 1, 30, -8, .8)}
<g transform="translate(70 60)"><g>${bob(-5, 3)}<g><animateTransform attributeName="transform" type="translate" values="0 0;60 -4;0 0" dur="9s" repeatCount="indefinite"/><path d="M-32 0 Q-34 -9 -22 -10 H18 Q34 -10 40 0 Q34 7 18 7 H-22 Q-34 7 -32 0Z" fill="#fff" ${ink()}/><path d="M-30 -2 L-40 -20 L-30 -20 L-20 -8Z" fill="#ef4444" ${ink(1.6)}/><path d="M-4 3 L-18 22 H-6 L14 5Z" fill="#e2e8f0" ${ink(1.6)}/><path d="M-4 -8 L-16 -22 H-6 L12 -9Z" fill="#cbd5e1" ${ink(1.6)}/><path d="M22 -6 h6 M10 -6 h6 M-2 -6 h6" stroke="#38bdf8" stroke-width="3"/></g></g></g>`);

  SC.bergsee = sky("bs", "#a5f3fc", "#fef3c7", `${sun(190, 30, 11)}${cloud(-40, 26, 1, 70, 0)}
<path d="M0 96 L50 34 L80 66 L110 24 L170 96Z" fill="#94a3b8" ${ink()}/><path d="M42 44 L50 34 L58 46 L50 42Z M100 36 L110 24 L122 40 L110 34Z" fill="#fff" ${ink(1.2)}/><path d="M100 96 L150 52 L190 96Z" fill="#64748b" ${ink()}/>
${land(96, "#4ade80", 6)}<path d="M0 112 Q60 100 120 112 T240 108 V150H0Z" fill="#38bdf8" ${ink()}/>${waveRow(126, "#e0f2fe", .8, 5)}${waveRow(138, "#bae6fd", .7, 6)}
${pine(24, 108, 1.2)}${pine(46, 104, .9)}${pine(216, 106, 1.1)}${house(190, 104, 22, 14, "#fcd34d", "#b91c1c")}
<g transform="translate(120 114)"><g>${slide(26, 0, 9, 0)}<path d="M-8 0 H8 L5 5 H-5Z" fill="#ef4444" ${ink(1.4)}/></g></g>`);

  SC.raumstation = wrap(grad("rs", "#020617", "#312e81"), `<rect width="240" height="150" fill="url(#rs)"/>${star(30, 24, 3)}${star(90, 40, 2.2, "#fde68a", 3)}${star(200, 22, 3, "#fff", 2.4)}${star(150, 60, 2, "#93c5fd", 1.6)}${star(20, 90, 2, "#fff", 2.8)}
<circle cx="120" cy="230" r="120" fill="#1d4ed8" ${ink()}/><path d="M60 140 Q90 122 120 128 T180 138 Q150 132 120 140 T60 150Z" fill="#22c55e" opacity=".85"/><circle cx="120" cy="230" r="124" fill="none" stroke="#93c5fd" stroke-width="3" opacity=".4"/>
<g transform="translate(120 66)"><g>${rock(4, 0, 0, 8)}<rect x="-70" y="-6" width="40" height="12" fill="#1e40af" ${ink(1.6)}/><rect x="30" y="-6" width="40" height="12" fill="#1e40af" ${ink(1.6)}/><path d="M-62 -6 V6 M-54 -6 V6 M-46 -6 V6 M-38 -6 V6 M38 -6 V6 M46 -6 V6 M54 -6 V6 M62 -6 V6" stroke="#93c5fd" stroke-width="1"/><rect x="-30" y="-9" width="60" height="18" rx="5" fill="#e2e8f0" ${ink()}/><circle cx="-10" cy="0" r="4" fill="#38bdf8" ${ink(1.4)}/><circle cx="6" cy="0" r="4" fill="#fde047" ${ink(1.4)}>${blink(1, .4, 1.2)}</circle><rect x="-3" y="-20" width="6" height="12" fill="#cbd5e1" ${ink(1.4)}/></g></g>`);

  SC.mond = wrap(grad("md", "#020617", "#1e1b4b"), `<rect width="240" height="150" fill="url(#md)"/>${star(20, 20, 2.5)}${star(70, 36, 2, "#fde68a", 3)}${star(210, 18, 3, "#fff", 2.2)}${star(150, 44, 2, "#fff", 1.8)}${star(100, 14, 2, "#93c5fd", 2.6)}
<g transform="translate(180 40)"><circle r="20" fill="#2563eb" ${ink()}/><path d="M-12 -10 Q-4 -16 4 -10 Q-2 -2 -10 -4Z M2 4 Q12 2 14 10 Q6 16 0 12Z" fill="#22c55e"/><circle r="20" fill="none" stroke="#bfdbfe" stroke-width="2" opacity=".5"/></g>
<path d="M0 104 Q60 92 120 104 T240 100 V150H0Z" fill="#cbd5e1" ${ink()}/><path d="M0 128 Q80 116 150 128 T240 126 V150H0Z" fill="#94a3b8" ${ink()}/>
<ellipse cx="46" cy="122" rx="20" ry="5" fill="#94a3b8" ${ink(1.6)}/><ellipse cx="190" cy="134" rx="16" ry="4" fill="#64748b" ${ink(1.6)}/><ellipse cx="130" cy="114" rx="9" ry="2.6" fill="#94a3b8" ${ink(1.4)}/>
<g transform="translate(40 116)"><g>${slide(150, 0, 16, 0)}<rect x="-10" y="-9" width="20" height="8" rx="2" fill="#fde047" ${ink(1.4)}/><circle cx="-6" cy="-1" r="4" fill="#475569" ${ink(1.4)}/><circle cx="6" cy="-1" r="4" fill="#475569" ${ink(1.4)}/><path d="M6 -9 L10 -16" ${ink(1.4)}/></g></g>`);

  // ===== Deutschland =====
  SC.alpen = sky("al", "#7dd3fc", "#fef9c3", `${sun(196, 28, 11)}${cloud(-40, 22, 1, 60, 0)}${bird(-30, 40, .7, 18, -3)}
<path d="M-10 100 L40 40 L66 68 L100 26 L150 90 L180 56 L250 100Z" fill="#94a3b8" ${ink()}/><path d="M92 38 L100 26 L110 42 L100 36Z M32 52 L40 40 L48 54 L40 48Z" fill="#fff" ${ink(1.2)}/>
${land(104, "#4ade80", 10)}
<g transform="translate(168 108)"><rect x="-10" y="-16" width="20" height="16" fill="#fff" ${ink(1.6)}/><path d="M-13 -16 L0 -28 L13 -16Z" fill="#b45309" ${ink(1.6)}/><rect x="-14" y="-42" width="10" height="26" fill="#fff" ${ink(1.6)}/><path d="M-15 -42 Q-9 -62 -3 -42 Q-9 -38 -15 -42Z" fill="#15803d" ${ink(1.6)}/><path d="M-9 -60 V-66" ${ink(1.6)}/></g>
${pine(30, 112, 1.2)}${pine(52, 116, .9)}${pine(210, 114, 1)}
<path d="M0 126 Q80 112 150 126 T240 120 V150H0Z" fill="#86efac" ${ink()}/>
<g transform="translate(60 130)"><g>${slide(60, 0, 20, 0)}<ellipse rx="8" ry="5" fill="#fff" ${ink(1.4)}/><circle cx="-8" cy="-2" r="3.4" fill="#fff" ${ink(1.4)}/><circle cx="-4" cy="-1" r="1.5" fill="${INK}"/><path d="M-6 4 V9 M5 4 V9" ${ink(1.6)}/></g></g>`);

  SC.fachwerk = sky("fw", "#bae6fd", "#fef3c7", `${cloud(-40, 22, 1, 60, 0)}${cloud(-40, 40, .7, 80, -30, .7)}${sun(32, 30, 11)}
${land(96, "#86efac", 8)}
${[[50, 28, "#fef3c7", "#b91c1c"], [110, 34, "#fde68a", "#7c2d12"], [176, 28, "#fff", "#b91c1c"]].map(([x, w, c, r]) => `<g transform="translate(${x} 122)"><rect x="${-w / 2}" y="-34" width="${w}" height="34" fill="${c}" ${ink(1.6)}/><path d="M${-w / 2} -34 L${w / 2} 0 M${w / 2} -34 L${-w / 2} 0 M0 -34 V0 M${-w / 2} -17 H${w / 2}" stroke="#7c2d12" stroke-width="2.2" fill="none"/><path d="M${-w / 2 - 4} -34 L0 -56 L${w / 2 + 4} -34Z" fill="${r}" ${ink(1.6)}/><rect x="${-5}" y="-14" width="10" height="14" fill="#92400e" ${ink(1.2)}/><rect x="${w / 2 - 12}" y="-28" width="7" height="8" fill="#7dd3fc" ${ink(1)}>${blink(1, .6, 3)}</rect></g>`).join("")}
<path d="M0 134 Q100 122 240 134 V150H0Z" fill="#d6b98c" ${ink()}/>
<g transform="translate(20 144)"><g>${slide(200, 0, 14, 0)}<circle r="4" fill="#f59e0b" ${ink(1.2)}/><path d="M0 4 V12 M-3 16 L0 12 L3 16" ${ink(1.4)}/></g></g>`);

  SC.weihnacht = sky("wn", "#1e1b4b", "#4c1d95", `${star(30, 20, 2.5)}${star(90, 34, 2)}${star(200, 24, 2.6, "#fde68a", 2.4)}${star(150, 12, 2)}
<path d="M0 104 Q80 92 160 104 T240 98 V150H0Z" fill="#f8fafc" ${ink()}/>
${[[44, 44, "#dc2626"], [110, 52, "#16a34a"], [176, 44, "#2563eb"]].map(([x, w, c]) => `<g transform="translate(${x} 124)"><rect x="${-w / 2}" y="-26" width="${w}" height="26" fill="#92400e" ${ink(1.6)}/><path d="M${-w / 2 - 4} -26 L0 -42 L${w / 2 + 4} -26Z" fill="${c}" ${ink(1.6)}/><path d="M${-w / 2 - 4} -26 L0 -42 L0 -38 L${-w / 2 + 2} -26Z" fill="#fff" opacity=".7"/><circle cx="${-w / 4}" cy="-12" r="3" fill="#fde047">${blink(1, .4, 1.1)}</circle><circle cx="${w / 4}" cy="-12" r="3" fill="#fde047">${blink(.4, 1, 1.3)}</circle></g>`).join("")}
<path d="M10 76 Q120 92 230 76" stroke="${INK}" stroke-width="1.6" fill="none"/>${[30, 60, 90, 120, 150, 180, 210].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? 84 : 82}" r="3.4" fill="${["#ef4444", "#fde047", "#22c55e", "#38bdf8"][i % 4]}">${blink(1, .3, 1 + i * .15)}</circle>`).join("")}
${Array.from({ length: 22 }, (_, i) => { const r = rnd(i + 3); return `<circle cx="${(r() * 240).toFixed(0)}" cy="0" r="${(1 + r() * 1.4).toFixed(1)}" fill="#fff"><animate attributeName="cy" from="-4" to="154" dur="${(5 + r() * 5).toFixed(1)}s" begin="-${(r() * 8).toFixed(1)}s" repeatCount="indefinite"/></circle>`; }).join("")}`);

  // ===== Italien =====
  SC.toskana = sky("ts", "#fdba74", "#fef9c3", `${sun(176, 40, 16, "#fef08a")}${cloud(-40, 24, 1, 70, 0, .8)}
<path d="M0 90 Q50 66 110 88 T240 78 V150H0Z" fill="#bef264" ${ink()}/><path d="M0 112 Q70 90 140 110 T240 100 V150H0Z" fill="#a3e635" ${ink()}/><path d="M0 130 Q90 114 170 128 T240 124 V150H0Z" fill="#facc15" ${ink()}/>
<path d="M20 114 Q80 100 140 112" stroke="#b45309" stroke-width="1.4" fill="none" stroke-dasharray="3 3"/>
${[40, 62, 190, 214].map((x, i) => `<g transform="translate(${x} ${108 + (i % 2) * 6})"><path d="M0 0 Q-6 -20 0 -44 Q6 -20 0 0Z" fill="#166534" ${ink(1.6)}/></g>`).join("")}
${house(120, 100, 24, 16, "#fcd9a8", "#c2410c")}<g transform="translate(150 92)"><rect x="-4" y="-10" width="8" height="26" fill="#fcd9a8" ${ink(1.4)}/><path d="M-5 -10 L0 -17 L5 -10Z" fill="#c2410c" ${ink(1.4)}/></g>
${bird(-30, 44, .7, 18, -4)}`);

  SC.venedig = sky("vn", "#fda4af", "#fef3c7", `${sun(40, 52, 15, "#fde047")}${cloud(-40, 24, 1, 70, 0, .8)}${bird(-30, 36, .7, 20, -6)}
${[[30, 40, "#fcd9a8", "#c2410c"], [78, 34, "#fecaca", "#9a3412"], [150, 40, "#fde68a", "#b91c1c"], [206, 36, "#fed7aa", "#9a3412"]].map(([x, w, c, r]) => `<g transform="translate(${x} 100)"><rect x="${-w / 2}" y="-44" width="${w}" height="44" fill="${c}" ${ink(1.6)}/><path d="M${-w / 2 - 2} -44 H${w / 2 + 2} V-50 H${-w / 2 - 2}Z" fill="${r}" ${ink(1.4)}/><path d="M-8 -30 v10 M8 -30 v10 M-8 -12 v8 M8 -12 v8" stroke="#475569" stroke-width="5" stroke-linecap="round"/></g>`).join("")}
<g transform="translate(112 100)"><rect x="-6" y="-70" width="12" height="70" fill="#dc2626" ${ink(1.6)}/><path d="M-8 -70 L0 -86 L8 -70Z" fill="#15803d" ${ink(1.6)}/></g>
<rect y="100" width="240" height="50" fill="#22d3ee" ${ink()}/>${waveRow(112, "#cffafe", .8, 5)}${waveRow(130, "#a5f3fc", .7, 6)}
<g transform="translate(40 120)"><g>${slide(150, 0, 16, 0)}<g>${bob(2, 2)}<path d="M-18 0 Q-8 8 18 0 Q24 -8 30 -10 Q22 4 8 8 Q-8 10 -18 0Z" fill="#1f2937" ${ink(1.6)}/><circle cx="-2" cy="-8" r="3" fill="#fecaca" ${ink(1.2)}/><path d="M-2 -5 V0" ${ink(1.6)}/><path d="M2 -2 L20 -22" stroke="#92400e" stroke-width="2"/></g></g></g>`);

  // ===== Frankreich =====
  SC.lavendel = sky("lv", "#fbcfe8", "#fef3c7", `${sun(188, 34, 14, "#fde68a")}${cloud(-40, 24, 1, 70, 0, .8)}
<path d="M0 84 Q70 64 140 82 T240 76 V150H0Z" fill="#c4b5fd" ${ink()}/>
${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${-20 + i * 14} ${150} L${100 + i * 14} ${96 + i * 4}" stroke="#7c3aed" stroke-width="${10 - i}" opacity="${.9 - i * .08}"/>`).join("")}
${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M0 ${150 - i * 8} Q80 ${132 - i * 8} 240 ${146 - i * 8}" stroke="${i % 2 ? "#a78bfa" : "#8b5cf6"}" stroke-width="7" fill="none" opacity=".9"/>`).join("")}
${house(176, 100, 22, 16, "#fcd9a8", "#c2410c")}
<g transform="translate(60 96)"><path d="M0 0 L-6 -22 H6Z" fill="#e2e8f0" ${ink(1.6)}/><g transform="translate(0 -20)"><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="6s" repeatCount="indefinite"/><path d="M0 0 L-14 -4 M0 0 L14 4 M0 0 L4 -14 M0 0 L-4 14" stroke="#fff" stroke-width="3.4" ${ink(1)}/></g></g></g>
${bird(-30, 46, .7, 20, -6)}`);

  SC.paris = sky("pa", "#fda4af", "#e0e7ff", `${sun(190, 40, 14, "#fef3c7")}${cloud(-40, 26, 1, 70, 0, .8)}${cloud(-40, 50, .7, 90, -35, .6)}
${[[24, 36], [64, 44], [160, 40], [206, 34]].map(([x, h], i) => `<g transform="translate(${x} 112)"><rect x="-18" y="${-h}" width="36" height="${h}" fill="${["#fde68a", "#fecaca", "#e5e7eb", "#fed7aa"][i]}" ${ink(1.6)}/><path d="M-20 ${-h} L-14 ${-h - 12} H14 L20 ${-h}Z" fill="#475569" ${ink(1.6)}/><path d="M-8 ${-h + 8} v8 M8 ${-h + 8} v8 M-8 ${-h + 22} v8 M8 ${-h + 22} v8" stroke="#1e3a8a" stroke-width="4" stroke-linecap="round"/></g>`).join("")}
<g transform="translate(112 112)"><path d="M-24 0 L-6 -78 H6 L24 0Z" fill="#78350f" ${ink()}/><path d="M-18 -22 H18 M-12 -48 H12" stroke="#fde68a" stroke-width="3" opacity=".8"/><path d="M-3 -78 L0 -96 L3 -78Z" fill="#78350f" ${ink(1.6)}/><path d="M-14 0 Q0 -26 14 0" fill="#fef3c7" ${ink(1.6)}/></g>
<rect y="112" width="240" height="38" fill="#94a3b8" ${ink()}/><path d="M0 128 H240" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="8 6"/>
<g transform="translate(20 138)"><g>${slide(220, 0, 12, 0)}<rect x="-12" y="-10" width="24" height="8" rx="3" fill="#38bdf8" ${ink(1.4)}/><circle cx="-6" cy="-1" r="3" fill="${INK}"/><circle cx="6" cy="-1" r="3" fill="${INK}"/></g></g>`);

  // ===== Niederlande =====
  SC.tulpen = sky("tp", "#7dd3fc", "#fef9c3", `${sun(30, 32, 11)}${cloud(-40, 26, 1, 60, 0)}${cloud(-40, 48, .8, 80, -30, .8)}
${land(92, "#86efac", 6)}
${[0, 1, 2, 3, 4].map((i) => `<path d="M0 ${150 - i * 10} Q80 ${138 - i * 10} 240 ${148 - i * 10}" stroke="${["#ef4444", "#facc15", "#ec4899", "#f97316", "#ef4444"][i]}" stroke-width="8" fill="none" stroke-dasharray="1 5" stroke-linecap="round"/>`).join("")}
<g transform="translate(176 100)"><path d="M-14 0 L-9 -34 H9 L14 0Z" fill="#fef3c7" ${ink()}/><path d="M-12 -34 L0 -44 L12 -34Z" fill="#b91c1c" ${ink(1.6)}/><g transform="translate(0 -26)"><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="8s" repeatCount="indefinite"/><path d="M0 0 L-30 -4 M0 0 L30 4 M0 0 L4 -30 M0 0 L-4 30" stroke="#92400e" stroke-width="3"/><path d="M-30 -4 L-30 -12 L-18 -10Z M30 4 L30 12 L18 10Z M4 -30 L12 -30 L10 -18Z M-4 30 L-12 30 L-10 18Z" fill="#fff" ${ink(1.2)}/></g></g></g>
${bird(-30, 62, .7, 18, -5)}`);

  // ===== Spanien =====
  SC.andalusien = sky("an", "#fcd34d", "#fff7ed", `${sun(190, 38, 16, "#fff7ae")}${cloud(-40, 22, 1, 80, 0, .6)}
<path d="M0 96 Q60 70 120 90 T240 82 V150H0Z" fill="#fdba74" ${ink()}/>
${[[40, 30, 26], [84, 38, 34], [138, 28, 22], [190, 36, 30]].map(([x, w, h], i) => `<g transform="translate(${x} ${118 - (i % 2) * 6})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="#fff" ${ink(1.6)}/><rect x="${-w / 2}" y="${-h}" width="${w}" height="4" fill="#e2e8f0"/><rect x="-5" y="-12" width="10" height="12" rx="5" fill="#1d4ed8" ${ink(1.2)}/><rect x="${w / 2 - 12}" y="${-h + 8}" width="6" height="8" fill="#1d4ed8" ${ink(1)}/><circle cx="${-w / 2 + 6}" cy="-6" r="3" fill="#ef4444"/></g>`).join("")}
<g transform="translate(224 112)"><rect x="-2" y="-16" width="4" height="16" fill="#7c4a1e"/><circle cy="-22" r="10" fill="#16a34a" ${ink(1.6)}/><circle cx="-4" cy="-24" r="2.6" fill="#fb923c"/><circle cx="4" cy="-20" r="2.6" fill="#fb923c"/></g>
<path d="M0 136 Q100 124 240 134 V150H0Z" fill="#fcd34d" ${ink()}/>${bird(-30, 52, .8, 17, -4)}`);

  // ===== Griechenland =====
  SC.santorin = sky("sa", "#38bdf8", "#e0f2fe", `${sun(200, 32, 12, "#fff7ae")}${cloud(-40, 24, 1, 70, 0)}${bird(-30, 44, .7, 18, -5)}
<rect y="94" width="240" height="56" fill="#1d4ed8"/>${waveRow(104, "#93c5fd", .9, 5)}${waveRow(126, "#60a5fa", .8, 6)}
<path d="M0 150 V84 Q40 70 80 84 Q120 92 150 110 L170 150Z" fill="#f1f5f9" ${ink()}/>
${[[26, 80, 10, "#2563eb"], [58, 86, 9, "#2563eb"], [96, 98, 8, "#1d4ed8"]].map(([x, y, r, c]) => `<g><rect x="${x - r}" y="${y}" width="${r * 2}" height="${r + 6}" fill="#fff" ${ink(1.6)}/>${dome(x, y, r, c)}</g>`).join("")}
<g transform="translate(120 108)"><rect x="-8" y="-6" width="16" height="22" fill="#fff" ${ink(1.6)}/><path d="M-10 -6 L0 -22 L10 -6Z" fill="#2563eb" ${ink(1.6)}/></g>
<path d="M10 118 H70 M20 130 H90" stroke="#cbd5e1" stroke-width="2"/><circle cx="40" cy="132" r="4" fill="#ec4899" ${ink(1.2)}/><circle cx="52" cy="134" r="3.4" fill="#f472b6" ${ink(1.2)}/>
<g transform="translate(180 106)"><g>${bob(2, 3)}<path d="M-14 0 H14 L9 7 H-9Z" fill="#fff" ${ink(1.4)}/><path d="M0 -2 V-16 L8 -4Z" fill="#facc15" ${ink(1.2)}/></g></g>`);

  SC.tempel = sky("tm", "#fdba74", "#7dd3fc", `${sun(190, 62, 18, "#fde047")}${cloud(-40, 24, 1, 70, 0, .8)}
<rect y="108" width="240" height="42" fill="#0ea5e9"/>${waveRow(118, "#bae6fd", .9, 5)}${waveRow(136, "#7dd3fc", .8, 6)}
<path d="M30 108 Q60 92 100 100 Q150 92 200 108Z" fill="#a3e635" ${ink()}/>
<g transform="translate(120 100)"><rect x="-56" y="-4" width="112" height="6" fill="#e7e5e4" ${ink(1.6)}/>${[-48, -30, -12, 6, 24, 42].map((x) => `<rect x="${x}" y="-44" width="8" height="40" fill="#f5f5f4" ${ink(1.4)}/>`).join("")}<path d="M-60 -44 L0 -64 L60 -44Z" fill="#e7e5e4" ${ink(1.6)}/><rect x="-60" y="-48" width="120" height="5" fill="#d6d3d1" ${ink(1.4)}/></g>
${bird(-30, 40, .8, 18, -4)}`);

  // ===== Ägypten / Orient =====
  SC.pyramiden = sky("py", "#fb923c", "#fef3c7", `${sun(60, 50, 20, "#fef08a")}${cloud(-40, 26, 1, 90, 0, .6)}
<path d="M0 104 Q60 90 120 102 T240 98 V150H0Z" fill="#fcd34d" ${ink()}/>
<path d="M70 108 L130 42 L190 108Z" fill="#f59e0b" ${ink()}/><path d="M130 42 L190 108 H150Z" fill="#d97706" opacity=".6"/><path d="M20 112 L62 66 L104 112Z" fill="#fbbf24" ${ink()}/><path d="M62 66 L104 112 H80Z" fill="#d97706" opacity=".5"/>
<path d="M0 124 Q80 108 160 122 T240 118 V150H0Z" fill="#fbbf24" ${ink()}/><path d="M0 142 Q100 130 240 140 V150H0Z" fill="#f59e0b" ${ink()}/>
<g transform="translate(30 130)"><g>${slide(190, 0, 22, 0)}<path d="M-12 0 Q-12 -12 -4 -10 Q0 -22 6 -10 Q14 -12 14 0 V8 H10 V0 H4 V8 H0 V0 H-6 V8 H-10 V0Z" fill="#c2873b" ${ink(1.4)}/><path d="M10 -10 Q16 -20 22 -16" ${ink(1.6)} fill="none"/></g></g>
${bird(-30, 38, .7, 20, -4)}`);

  SC.kappadokien = sky("kp", "#c4b5fd", "#fed7aa", `${sun(50, 70, 16, "#fff7ae")}
${[[120, 40, "#ef4444"], [170, 56, "#facc15"], [70, 30, "#3b82f6"], [210, 28, "#22c55e"]].map(([x, y, c], i) => `<g transform="translate(${x} ${y})"><g>${bob(-6, 4 + i, -i)}<path d="M0 0 Q-13 -3 -12 -14 Q-10 -24 0 -26 Q10 -24 12 -14 Q13 -3 0 0Z" fill="${c}" ${ink(1.6)}/><path d="M-7 -4 Q0 -22 7 -4" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/><rect x="-4" y="3" width="8" height="5" fill="#92400e" ${ink(1.2)}/><path d="M-4 3 L-6 -2 M4 3 L6 -2" ${ink(1)}/></g></g>`).join("")}
<path d="M0 150 V106 Q20 100 24 112 Q30 80 40 78 Q52 80 52 112 Q70 96 84 112 Q96 70 110 66 Q124 70 126 112 Q150 98 166 112 Q176 86 188 84 Q200 88 204 112 Q222 100 240 108 V150Z" fill="#fb923c" ${ink()}/><path d="M30 120 V136 M104 118 V140 M184 118 V138" stroke="#9a3412" stroke-width="3"/>
<path d="M0 138 Q100 124 240 136 V150H0Z" fill="#fdba74" ${ink()}/>`);

  SC.orient = sky("or", "#818cf8", "#fde68a", `${star(30, 20, 2.4)}${star(90, 14, 2)}<circle cx="190" cy="36" r="13" fill="#fef9c3" ${ink()}/><circle cx="195" cy="33" r="11" fill="#818cf8"/>
${[[40, 28, "#0ea5e9"], [100, 36, "#f59e0b"], [170, 30, "#ec4899"]].map(([x, w, c]) => `<g transform="translate(${x} 118)"><rect x="${-w / 2}" y="-30" width="${w}" height="30" fill="#fef3c7" ${ink(1.6)}/>${dome(0, -30, w / 2, c)}<path d="M-6 -16 q6 -10 12 0 v16 h-12z" fill="#1e3a8a" ${ink(1.2)}/></g>`).join("")}
<g transform="translate(66 118)"><rect x="-4" y="-66" width="8" height="66" fill="#fef3c7" ${ink(1.6)}/><path d="M-6 -66 L0 -84 L6 -66Z" fill="#0ea5e9" ${ink(1.6)}/><rect x="-6" y="-50" width="12" height="4" fill="#cbd5e1"/></g>
<g transform="translate(206 118)"><rect x="-4" y="-56" width="8" height="56" fill="#fef3c7" ${ink(1.6)}/><path d="M-6 -56 L0 -72 L6 -56Z" fill="#f59e0b" ${ink(1.6)}/></g>
<path d="M0 118 Q100 108 240 118 V150H0Z" fill="#fcd34d" ${ink()}/><circle cx="130" cy="100" r="2" fill="#fde047">${blink(1, .2, 1.4)}</circle><circle cx="20" cy="104" r="2" fill="#fde047">${blink(.2, 1, 1.8)}</circle>`);
  SC.villa = sky("vl", "#38bdf8", "#fef9c3", `${sun(204, 30, 13)}${cloud(-40, 22, 1, 70, 0)}${bird(-30, 42, .7, 18, -4)}
${land(100, "#86efac", 6)}
<g transform="translate(96 112)"><rect x="-64" y="-34" width="128" height="34" fill="#fff" ${ink()}/><rect x="-44" y="-58" width="88" height="24" fill="#f8fafc" ${ink()}/><rect x="-70" y="-38" width="140" height="5" fill="#475569" ${ink(1.6)}/><rect x="-50" y="-62" width="100" height="5" fill="#475569" ${ink(1.6)}/>
${[-52, -30, 8, 30].map((x) => `<rect x="${x}" y="-27" width="16" height="22" fill="#7dd3fc" ${ink(1.4)}/>`).join("")}${[-30, -8, 14].map((x) => `<rect x="${x}" y="-54" width="16" height="16" fill="#38bdf8" ${ink(1.4)}/>`).join("")}</g>
<path d="M0 118 H240 V150H0Z" fill="#e2e8f0" ${ink()}/><rect x="120" y="124" width="104" height="20" rx="4" fill="#22d3ee" ${ink()}/><g clip-path="url(#vlc)">${waveRow(134, "#cffafe", .9, 4)}</g>
<g transform="translate(26 112)"><rect x="-2" y="-30" width="4" height="30" fill="#7c4a1e" ${ink(1.4)}/><path d="M0 -30 Q-16 -36 -22 -26 M0 -30 Q16 -36 22 -26 M0 -30 Q-8 -44 -14 -42 M0 -30 Q8 -44 14 -42" stroke="#15803d" stroke-width="4" fill="none" stroke-linecap="round"/></g>`, `<clipPath id="vlc"><rect x="122" y="126" width="100" height="16" rx="3"/></clipPath>`);

  // ===== Asien =====
  SC.indien = sky("in", "#fdba74", "#fef3c7", `${sun(40, 44, 16, "#fde68a")}${cloud(-40, 24, 1, 80, 0, .7)}
<g transform="translate(120 112)"><rect x="-46" y="-26" width="92" height="26" fill="#fff" ${ink()}/><path d="M-30 -26 Q0 -78 30 -26Z" fill="#fff" ${ink()}/><path d="M0 -62 V-72 M-3 -68 H3" ${ink(1.6)}/>
<path d="M-16 -26 Q0 -48 16 -26" fill="none" stroke="#cbd5e1" stroke-width="2"/><path d="M-8 0 V-16 Q0 -26 8 -16 V0Z" fill="#a5b4fc" ${ink(1.4)}/>
${[-58, 58].map((x) => `<g transform="translate(${x} 0)"><rect x="-5" y="-52" width="10" height="52" fill="#fff" ${ink(1.6)}/>${dome(0, -52, 7, "#fff")}</g>`).join("")}</g>
<rect y="112" width="240" height="38" fill="#38bdf8" ${ink()}/>${waveRow(126, "#e0f2fe", .8, 5)}
<g transform="translate(120 138)" opacity=".5"><rect x="-46" y="0" width="92" height="8" fill="#fff"/></g>${bird(-30, 34, .7, 18, -4)}`);

  SC.china = sky("cn", "#fecaca", "#fef9c3", `${sun(190, 36, 15, "#fca5a5")}${cloud(-40, 28, 1, 80, 0, .7)}
<path d="M0 100 L40 46 L70 80 L110 36 L150 84 L190 56 L240 100Z" fill="#6ee7b7" ${ink()} opacity=".9"/><path d="M0 108 L56 62 L96 96 L140 58 L190 100 L240 80V150H0Z" fill="#34d399" ${ink()}/>
<path d="M0 100 Q60 90 120 100 T240 96 V112H0Z" fill="#fff" opacity=".55">${blink(.4, .75, 6)}</path>
<g transform="translate(120 128)">${[0, 1, 2, 3].map((i) => `<g transform="translate(0 ${-i * 17})"><rect x="${-18 + i * 3}" y="-12" width="${36 - i * 6}" height="12" fill="#fde68a" ${ink(1.4)}/><path d="M${-26 + i * 4} -12 Q0 -20 ${26 - i * 4} -12 L${22 - i * 4} -6 H${-22 + i * 4}Z" fill="#dc2626" ${ink(1.6)}/></g>`).join("")}<path d="M0 -70 V-82" ${ink(1.6)}/></g>
${[20, 60, 188, 220].map((x, i) => `<g transform="translate(${x} ${60 + (i % 2) * 8})"><g>${rock(6, 0, -6, 2 + i * .4)}<path d="M0 -8 V0" ${ink(1.2)}/><ellipse cy="6" rx="6" ry="8" fill="#ef4444" ${ink(1.4)}/><path d="M-3 14 V20 M0 14 V20 M3 14 V20" stroke="#fde047" stroke-width="1.4"/></g></g>`).join("")}
<path d="M0 138 Q100 126 240 136 V150H0Z" fill="#a3e635" ${ink()}/>`);

  SC.fjord = sky("fj", "#bae6fd", "#f0f9ff", `${sun(200, 30, 10, "#fff7ae")}${cloud(-40, 22, 1, 60, 0)}${cloud(-40, 46, .8, 80, -30, .8)}
<path d="M-10 100 L30 30 L50 56 L70 22 L100 100Z" fill="#94a3b8" ${ink()}/><path d="M140 100 L180 34 L200 60 L224 28 L256 100Z" fill="#78909c" ${ink()}/><path d="M26 40 L30 30 L38 44 L30 40Z M66 32 L70 22 L78 36 L70 32Z M176 44 L180 34 L190 48 L182 44Z M220 38 L224 28 L232 40 L224 36Z" fill="#fff" ${ink(1.2)}/>
<path d="M60 100 L100 100 L150 100 L190 100 L150 150 H100Z" fill="#0ea5e9" ${ink()}/><rect y="100" width="240" height="50" fill="#38bdf8"/>${waveRow(112, "#e0f2fe", .9, 5)}${waveRow(130, "#bae6fd", .8, 6)}
<path d="M0 108 Q40 96 70 108 V150H0Z" fill="#4ade80" ${ink()}/><path d="M170 110 Q210 94 240 106 V150H170Z" fill="#4ade80" ${ink()}/>
${house(24, 122, 16, 12, "#dc2626", "#7c2d12")}${house(46, 126, 14, 10, "#fbbf24", "#7c2d12")}${house(200, 124, 16, 12, "#dc2626", "#7c2d12")}${pine(8, 116, .8)}${pine(224, 118, .9)}
<g transform="translate(110 128)"><g>${slide(60, 0, 18, 0)}<path d="M-12 0 H12 L8 6 H-8Z" fill="#7c2d12" ${ink(1.4)}/><path d="M0 0 V-12 L8 0Z" fill="#fff" ${ink(1.2)}/></g></g>`);

  // ===== Amerika =====
  SC.canyon = sky("cy", "#fdba74", "#fef9c3", `${sun(190, 34, 16, "#fff7ae")}${cloud(-40, 24, 1, 80, 0, .7)}${bird(-30, 44, .8, 17, -4)}
<path d="M0 78 H50 L60 70 H110 L120 78 H170 L180 66 H240 V150H0Z" fill="#ea580c" ${ink()}/>
<path d="M0 96 H44 L56 88 H104 L116 96 H164 L176 84 H240 V150H0Z" fill="#c2410c" ${ink()}/>
<path d="M0 116 H40 L52 108 H96 L108 116 H156 L170 102 H240 V150H0Z" fill="#9a3412" ${ink()}/>
<path d="M60 150 Q110 120 150 150Z" fill="#38bdf8" ${ink()}/><path d="M0 134 H70 M170 128 H240" stroke="#fdba74" stroke-width="2" opacity=".6"/>
<g transform="translate(34 78)"><path d="M0 0 V-22 M0 -12 H-8 V-18 M0 -16 H7 V-24" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M0 0 V-22 M0 -12 H-8 V-18 M0 -16 H7 V-24" stroke="#16a34a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>`);

  SC.rio = sky("ri", "#fb923c", "#7dd3fc", `${sun(190, 40, 18, "#fde047")}${cloud(-40, 24, 1, 70, 0, .8)}${bird(-30, 54, .7, 16, -4)}
<path d="M-10 100 Q30 40 74 54 Q100 60 112 100Z" fill="#4ade80" ${ink()}/><path d="M120 100 Q130 28 150 28 Q176 30 184 100Z" fill="#78716c" ${ink()}/><path d="M138 34 Q150 24 166 36" stroke="#a3e635" stroke-width="4" fill="none"/>
<rect y="100" width="240" height="50" fill="#06b6d4"/>${waveRow(112, "#cffafe", .9, 5)}${waveRow(132, "#a5f3fc", .8, 6)}
<path d="M0 124 Q40 108 90 120 T240 116 V150H0Z" fill="#fde68a" ${ink()}/>
${[[24, 126], [62, 132], [206, 130]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><rect x="-2" y="-30" width="4" height="30" fill="#7c4a1e" ${ink(1.4)}/><path d="M0 -30 Q-16 -36 -22 -26 M0 -30 Q16 -36 22 -26 M0 -30 Q-8 -44 -14 -42 M0 -30 Q8 -44 14 -42" stroke="#15803d" stroke-width="4" fill="none" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="-2 0 -30;2 0 -30;-2 0 -30" dur="${3 + i}s" repeatCount="indefinite"/></path></g>`).join("")}`);

  SC.maya = sky("mj", "#fdba74", "#bbf7d0", `${sun(190, 40, 16, "#fef08a")}${cloud(-40, 24, 1, 80, 0, .7)}${bird(-30, 36, .7, 18, -4)}
<path d="M0 110 Q60 80 120 100 T240 92 V150H0Z" fill="#22c55e" ${ink()}/><g transform="translate(120 112)">${[0, 1, 2, 3, 4].map((i) => `<rect x="${-50 + i * 8}" y="${-i * 12 - 12}" width="${100 - i * 16}" height="12" fill="${i % 2 ? "#a8a29e" : "#d6d3d1"}" ${ink(1.6)}/>`).join("")}<rect x="-14" y="-72" width="28" height="14" fill="#a8a29e" ${ink(1.6)}/><rect x="-5" y="-68" width="10" height="10" fill="${INK}"/><path d="M-6 0 H6 V-50 H-6Z" fill="#78716c" opacity=".6"/></g>
${tree(26, 120, 1.4, "#15803d")}${tree(60, 126, 1.1, "#16a34a")}${tree(200, 122, 1.4, "#15803d")}${tree(226, 130, 1, "#166534")}
<path d="M0 136 Q100 124 240 134 V150H0Z" fill="#16a34a" ${ink()}/>
<g transform="translate(160 138)"><g>${slide(40, -10, 6, 0)}<path d="M0 0 Q4 -4 8 0 Q4 4 0 0Z" fill="#38bdf8" ${ink(1)}>${blink(1, .3, .6)}</path></g></g>`);

  // ===== Afrika / Australien =====
  SC.savanne = sky("sv", "#fb923c", "#fde68a", `${sun(120, 80, 30, "#fcd34d")}${cloud(-40, 24, 1, 90, 0, .6)}${bird(-30, 36, .8, 17, -4)}${bird(-30, 52, .6, 22, -9)}
<path d="M0 108 Q60 96 120 106 T240 100 V150H0Z" fill="#d4a24c" ${ink()}/><path d="M0 130 Q80 118 160 128 T240 126 V150H0Z" fill="#b9822e" ${ink()}/>
<g transform="translate(46 106)"><path d="M0 0 V-34" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M0 0 V-34" stroke="#92400e" stroke-width="3" stroke-linecap="round"/><path d="M-24 -34 Q0 -50 24 -34 Q0 -40 -24 -34Z" fill="#4d7c0f" ${ink(1.6)}/><path d="M-16 -38 Q0 -52 16 -38" fill="#65a30d" ${ink(1.4)}/></g>
<g transform="translate(180 108)"><path d="M0 0 V-24" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M-18 -24 Q0 -38 18 -24 Q0 -30 -18 -24Z" fill="#4d7c0f" ${ink(1.6)}/></g>
<g transform="translate(110 128)"><g>${slide(60, 0, 26, 0)}<g>${bob(-1.5, 1.4)}<rect x="-6" y="-14" width="14" height="9" rx="3" fill="#fbbf24" ${ink(1.4)}/><path d="M-4 -5 V4 M4 -5 V4" ${ink(1.6)}/><path d="M-3 -14 L-5 -34 H-1 L1 -14Z" fill="#fbbf24" ${ink(1.4)}/><circle cx="-2" cy="-36" r="3.6" fill="#fbbf24" ${ink(1.4)}/><circle cx="-3" cy="-37" r=".9" fill="${INK}"/><circle cx="-5" cy="-33" r="1.2" fill="#92400e"/><circle cx="2" cy="-10" r="1.2" fill="#92400e"/><circle cx="-8" cy="-9" r="1.2" fill="#92400e"/></g></g></g>`);

  SC.outback = sky("ob", "#fb923c", "#fef08a", `${sun(190, 50, 20, "#fff7ae")}${cloud(-40, 26, 1, 90, 0, .6)}${bird(-30, 36, .7, 18, -4)}
<path d="M0 112 Q60 100 120 110 T240 104 V150H0Z" fill="#ea580c" ${ink()}/>
<g transform="translate(70 108)"><path d="M-30 0 Q-30 -30 -14 -34 Q-6 -46 14 -40 Q30 -36 32 0Z" fill="#c2410c" ${ink()}/><path d="M-14 -34 Q-8 -20 -10 0 M14 -40 Q10 -20 14 0" stroke="#7c2d12" stroke-width="2" fill="none"/></g>
<path d="M0 128 Q80 116 160 126 T240 122 V150H0Z" fill="#d97706" ${ink()}/><path d="M0 142 Q100 134 240 140 V150H0Z" fill="#b45309" ${ink()}/>
${[40, 150, 214].map((x, i) => `<path d="M${x} 126 q4 -10 8 0 q4 -10 8 0" fill="none" stroke="#65a30d" stroke-width="2"/>`).join("")}
<g transform="translate(40 136)"><g>${slide(170, 0, 12, 0)}<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -14;0 0" dur=".9s" repeatCount="indefinite"/><ellipse rx="9" ry="6" fill="#c2873b" ${ink(1.4)}/><circle cx="9" cy="-7" r="3.4" fill="#c2873b" ${ink(1.4)}/><path d="M8 -10 l-1 -4 M11 -10 l2 -4" ${ink(1.2)}/><path d="M-9 2 Q-20 6 -22 -2" fill="none" ${ink(2)}/><path d="M2 6 L8 8 L12 6" ${ink(1.4)} fill="none"/></g></g></g>`);

  // ===== Europa weiter =====
  SC.irland = sky("ir", "#94a3b8", "#d9f99d", `${cloud(-40, 20, 1.3, 70, 0, .9)}${cloud(-40, 40, 1, 90, -25, .85)}
<rect y="90" width="240" height="60" fill="#0e7490"/>${waveRow(100, "#a5f3fc", .8, 5)}
<path d="M0 150 V80 Q40 66 90 74 Q120 78 130 96 V150Z" fill="#65a30d" ${ink()}/><path d="M130 150 Q140 100 180 96 Q220 90 240 100 V150Z" fill="#4d7c0f" ${ink()}/>
<path d="M0 80 Q20 84 40 80 Q50 100 62 150 M0 94 Q30 100 56 150" stroke="#78716c" stroke-width="2" fill="none" opacity=".7"/>
<g transform="translate(110 150)"><path d="M-30 0 L-22 -34 H22 L30 0Z" fill="#9ca3af" ${ink()}/><path d="M-4 -34 V-46 H4 V-34" fill="#9ca3af" ${ink(1.6)}/></g>
${[[40, 110], [70, 118], [180, 124]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><g>${bob(1, 3 + i, -i)}<ellipse rx="8" ry="5.5" fill="#f5f5f4" ${ink(1.4)}/><circle cx="-8" cy="-1" r="3.6" fill="#44403c" ${ink(1.2)}/><path d="M-4 5 V9 M4 5 V9" ${ink(1.6)}/></g></g>`).join("")}
${bird(-30, 62, .7, 16, -4)}`);

  SC.russland = sky("ru", "#bfdbfe", "#f8fafc", `${sun(200, 30, 12, "#fff")}${cloud(-40, 22, 1, 70, 0, .9)}
<path d="M0 108 Q80 96 160 108 T240 104 V150H0Z" fill="#f8fafc" ${ink()}/>
<g transform="translate(120 110)"><rect x="-22" y="-34" width="44" height="34" fill="#dc2626" ${ink(1.6)}/><path d="M-22 -34 H22" stroke="#fde047" stroke-width="3"/>${[[-14, "#16a34a"], [0, "#2563eb"], [14, "#f59e0b"]].map(([x, c], i) => `<g transform="translate(${x} ${i === 1 ? -34 : -34})"><rect x="-4" y="${i === 1 ? -26 : -18}" width="8" height="${i === 1 ? 26 : 18}" fill="#fef3c7" ${ink(1.4)}/><path d="M-8 ${i === 1 ? -26 : -18} Q-9 ${i === 1 ? -40 : -32} 0 ${i === 1 ? -50 : -42} Q9 ${i === 1 ? -40 : -32} 8 ${i === 1 ? -26 : -18}Z" fill="${c}" ${ink(1.6)}/><path d="M-4 ${i === 1 ? -34 : -26} L4 ${i === 1 ? -30 : -22} M-5 ${i === 1 ? -40 : -32} L5 ${i === 1 ? -36 : -28}" stroke="#fff" stroke-width="1.6" opacity=".8"/><path d="M0 ${i === 1 ? -50 : -42} V${i === 1 ? -56 : -48}" ${ink(1.4)}/></g>`).join("")}<path d="M-6 0 V-14 Q0 -22 6 -14 V0Z" fill="#fde68a" ${ink(1.2)}/></g>
${pine(30, 116, 1.3, "#166534")}${pine(60, 122, 1, "#15803d")}${pine(206, 118, 1.2, "#166534")}${pine(228, 124, .9, "#15803d")}
${Array.from({ length: 26 }, (_, i) => { const r = rnd(i + 11); return `<circle cx="${(r() * 240).toFixed(0)}" cy="0" r="${(1 + r() * 1.3).toFixed(1)}" fill="#fff" stroke="#bfdbfe" stroke-width=".4"><animate attributeName="cy" from="-4" to="154" dur="${(5 + r() * 5).toFixed(1)}s" begin="-${(r() * 8).toFixed(1)}s" repeatCount="indefinite"/></circle>`; }).join("")}`);

  SC.island = sky("is", "#a5f3fc", "#e0f2fe", `${sun(40, 30, 10, "#fff")}${cloud(-40, 24, 1, 70, 0)}
<path d="M0 96 L60 40 L90 64 L126 30 L170 90 L200 60 L240 96V150H0Z" fill="#78909c" ${ink()}/><path d="M52 48 L60 40 L70 54 L60 50Z M118 38 L126 30 L136 44 L126 40Z" fill="#fff" ${ink(1.2)}/>
<path d="M0 110 Q60 98 120 108 T240 104 V150H0Z" fill="#6b7280" ${ink()}/><path d="M0 128 Q80 116 160 126 T240 122 V150H0Z" fill="#4b5563" ${ink()}/>
<ellipse cx="120" cy="124" rx="24" ry="6" fill="#22d3ee" ${ink(1.6)}/>
<g transform="translate(120 122)"><path d="M-6 0 Q-6 -20 0 -44 Q6 -20 6 0Z" fill="#e0f2fe" ${ink(1.4)} opacity=".9"><animate attributeName="d" values="M-6 0 Q-6 -10 0 -16 Q6 -10 6 0Z;M-6 0 Q-6 -24 0 -52 Q6 -24 6 0Z;M-6 0 Q-6 -10 0 -16 Q6 -10 6 0Z" dur="4s" repeatCount="indefinite"/></path></g>
<g opacity=".7"><circle cx="112" cy="104" r="5" fill="#fff">${blink(0, .8, 4)}</circle><circle cx="130" cy="98" r="7" fill="#fff">${blink(.8, 0, 4)}</circle></g>${bird(-30, 54, .7, 18, -4)}`);
})(typeof self !== "undefined" ? self : this);
