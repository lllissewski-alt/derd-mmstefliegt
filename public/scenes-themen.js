// Neue Themenwelten für die Karte: Weltraum, Park, Villa, Boot, Flugzeug, Dschungel (je 3 Szenen).
// Ergänzt window.SCENES. Neue Szene: hier eintragen und in unlocks.js (CARDS) freischalten.
// Wichtig: jede Farbverlauf-ID (grad/rad) braucht einen eigenen Namen, weil alle Szenen im selben Dokument stehen.
(function (root) {
  const SC = root.SCENES = root.SCENES || {};
  const INK = "#1a1523";
  const ink = (w) => `stroke="${INK}" stroke-width="${w || 2.2}" stroke-linejoin="round" stroke-linecap="round"`;
  const wrap = (defs, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 150" preserveAspectRatio="xMidYMax slice" width="100%" height="100%" aria-hidden="true"><defs>${defs}</defs>${inner}</svg>`;
  const grad = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const rad = (id, a, b, o) => `<radialGradient id="${id}"><stop offset="0" stop-color="${a}" stop-opacity="${o == null ? 1 : o}"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient>`;
  const slide = (dx, dy, dur, begin) => `<animateTransform attributeName="transform" type="translate" from="0 0" to="${dx} ${dy}" dur="${dur}s" begin="${begin || 0}s" repeatCount="indefinite"/>`;
  // Hin und her: läuft weich bis zum Ende, dreht sich um und kommt zurück (kein Sprung). dreh = false: ohne Umdrehen (Krabbe)
  const hin = (dx, dy, dur, dreh) => { const k = 'dur="' + dur + 's" repeatCount="indefinite" keyTimes="0;.46;.5;.96;1" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1;.4 0 .6 1;.4 0 .6 1"', v = dx < 0 ? -1 : 1; return `<animateTransform attributeName="transform" type="translate" values="0 0;${dx} ${dy};${dx} ${dy};0 0;0 0" ${k}/>` + (dreh === false ? "" : `<animateTransform attributeName="transform" type="scale" additive="sum" values="${v} 1;${v} 1;${-v} 1;${-v} 1;${v} 1" ${k}/>`); };
  // Fahrt durchs ganze Bild: Anfang und Ende liegen außerhalb
  const fahrt = (x0, y0, x1, y1, dur, begin) => `<animateTransform attributeName="transform" type="translate" from="${x0} ${y0}" to="${x1} ${y1}" dur="${dur}s" begin="${begin || 0}s" repeatCount="indefinite"/>`;
  const bob = (dy, dur, begin) => `<animateTransform attributeName="transform" type="translate" values="0 0;0 ${dy};0 0" dur="${dur}s" begin="${begin || 0}s" repeatCount="indefinite"/>`;
  const rock = (deg, cx, cy, dur) => `<animateTransform attributeName="transform" type="rotate" values="${-deg} ${cx} ${cy};${deg} ${cx} ${cy};${-deg} ${cx} ${cy}" dur="${dur}s" repeatCount="indefinite"/>`;
  const blink = (a, b, dur, begin) => `<animate attributeName="opacity" values="${a};${b};${a}" dur="${dur}s" begin="${begin || 0}s" repeatCount="indefinite"/>`;
  const rnd = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cloud = (x, y, s, dur, begin, op, c) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op || .9}"><g>${fahrt(((-4 - x) / s - 38).toFixed(1), 0, ((244 - x) / s).toFixed(1), 0, dur, begin || (-dur * (.3 + (y % 7) * .06)).toFixed(1))}<path d="M0 8 Q0 0 8 1 Q10 -6 19 -3 Q26 -8 31 0 Q38 0 37 8Z" fill="${c || "#fff"}"/></g></g>`;
  const bird = (x, y, s, dur, begin) => `<g transform="translate(${x} ${y}) scale(${s})"><g>${slide(Math.round(300 / s), -8, dur, begin)}<path fill="none" stroke="${INK}" stroke-width="${(1.9 / s).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="d" dur=".62s" begin="${begin}s" repeatCount="indefinite" values="M0 0Q4 -6 8 0Q12 -6 16 0;M0 -3Q4 3 8 0Q12 3 16 -3;M0 0Q4 -6 8 0Q12 -6 16 0"/></path></g></g>`;
  const sky = (id, a, b, inner, defs) => wrap(grad(id, a, b) + (defs || ""), `<rect width="240" height="150" fill="url(#${id})"/>${inner}`);
  const sun = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c || "#fef08a"}" ${ink()}><animate attributeName="r" values="${r};${r + 1.5};${r}" dur="4s" repeatCount="indefinite"/></circle>`;
  const moon = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fef9c3" ${ink()}/><circle cx="${x - r * .35}" cy="${y - r * .2}" r="${r * .2}" fill="#fde68a"/><circle cx="${x + r * .3}" cy="${y + r * .35}" r="${r * .14}" fill="#fde68a"/>`;
  const land = (y, c, amp) => `<path d="M0 ${y} Q60 ${y - (amp || 12)} 120 ${y} T240 ${y - 4} V150H0Z" fill="${c}" ${ink()}/>`;
  const tree = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-2" y="-14" width="4" height="14" fill="#7c4a1e" ${ink(1.4)}/><circle cy="-22" r="12" fill="${c}" ${ink(1.6)}/></g>`;
  const palm = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q3 -16 0 -32" stroke="#7c4a1e" stroke-width="4" fill="none" stroke-linecap="round"/><g><animateTransform attributeName="transform" type="rotate" values="-2 0 -32;2 0 -32;-2 0 -32" dur="5s" repeatCount="indefinite"/><path d="M0 -32 Q-16 -38 -24 -26 M0 -32 Q16 -38 24 -26 M0 -32 Q-8 -46 -16 -44 M0 -32 Q8 -46 16 -44" stroke="${c || "#15803d"}" stroke-width="4.5" fill="none" stroke-linecap="round"/></g></g>`;
  const star = (x, y, r, c, d) => `<path d="M${x} ${y - r} L${x + r * .3} ${y - r * .3} L${x + r} ${y} L${x + r * .3} ${y + r * .3} L${x} ${y + r} L${x - r * .3} ${y + r * .3} L${x - r} ${y} L${x - r * .3} ${y - r * .3}Z" fill="${c || "#fff"}">${blink(.3, 1, d || 2)}</path>`;
  const stars = (seed, n, h) => { const r = rnd(seed); return Array.from({ length: n }, () => `<circle cx="${(r() * 240).toFixed(0)}" cy="${(r() * h).toFixed(0)}" r="${(.5 + r() * 1).toFixed(1)}" fill="#fff">${blink(.2, 1, (1.5 + r() * 3).toFixed(1), -(r() * 3).toFixed(1))}</circle>`).join(""); };
  const flies = (seed, n, x0, x1, y0, y1, c) => { const r = rnd(seed); return Array.from({ length: n }, () => { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0); return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="1.5" fill="${c || "#fde047"}">${blink(0, 1, (1.6 + r() * 2).toFixed(1), -(r() * 3).toFixed(1))}<animate attributeName="cy" values="${y.toFixed(0)};${(y - 5).toFixed(0)};${y.toFixed(0)}" dur="${(3 + r() * 3).toFixed(1)}s" repeatCount="indefinite"/></circle>`; }).join(""); };
  const waves = (y, c, op, dur) => { let d = `M-40 ${y}`; for (let i = 0; i < 16; i++) d += ` Q${-30 + i * 20} ${y - 6} ${-20 + i * 20} ${y}`; return `<g opacity="${op || 1}"><animateTransform attributeName="transform" type="translate" values="0 0;-30 0;0 0" dur="${dur || 5}s" repeatCount="indefinite"/><path d="${d} V150H-40Z" fill="${c}"/></g>`; };
  const bush = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-8" cy="-6" r="8" fill="${c}" ${ink(1.5)}/><circle cx="6" cy="-7" r="9" fill="${c}" ${ink(1.5)}/><circle cx="0" cy="-4" r="7" fill="${c}"/></g>`;

  // ===================== WELTRAUM =====================
  SC.nebel = wrap(grad("nb-s", "#0f0a2e", "#4c1d95") + rad("nb-a", "#f472b6", "#f472b6", .75) + rad("nb-b", "#38bdf8", "#38bdf8", .7) + rad("nb-c", "#a78bfa", "#a78bfa", .8),
    `<rect width="240" height="150" fill="url(#nb-s)"/>
<ellipse cx="70" cy="60" rx="80" ry="46" fill="url(#nb-a)">${blink(.7, 1, 7)}</ellipse><ellipse cx="180" cy="40" rx="70" ry="38" fill="url(#nb-b)">${blink(1, .6, 9)}</ellipse><ellipse cx="130" cy="110" rx="90" ry="34" fill="url(#nb-c)">${blink(.6, 1, 8)}</ellipse>
${stars(7, 46, 140)}${star(40, 30, 4, "#fde68a", 2.2)}${star(196, 100, 3.4, "#fff", 3)}${star(112, 20, 3, "#bae6fd", 2.6)}
<g transform="translate(0 0)"><g>${slide(-320, 90, 5, 0)}<path d="M300 0 L262 14" stroke="#fff" stroke-width="2" stroke-linecap="round"><animate attributeName="opacity" values="0;1;0" dur="5s" repeatCount="indefinite"/></path></g></g>
<g transform="translate(0 50)"><g>${slide(-320, 60, 7, 2.5)}<path d="M300 0 L268 10" stroke="#fde68a" stroke-width="1.6" stroke-linecap="round"><animate attributeName="opacity" values="0;1;0" dur="7s" begin="2.5s" repeatCount="indefinite"/></path></g></g>
<g transform="translate(206 124)"><circle r="14" fill="#fcd34d" ${ink()}/><path d="M-10 -6 Q0 -10 10 -6 M-12 3 Q0 -1 12 3" stroke="#d97706" stroke-width="2.2" fill="none"/><g>${bob(-2, 5)}</g></g>
<g transform="translate(24 128)"><circle r="8" fill="#a5b4fc" ${ink(1.8)}/><circle cx="-2" cy="-2" r="2" fill="#818cf8"/></g>`);

  SC.raumschiff = wrap(grad("rs-s", "#020617", "#1e1b4b") + rad("rs-e", "#7dd3fc", "#0369a1", 1),
    `<rect width="240" height="150" fill="url(#rs-s)"/>${stars(21, 40, 120)}
<g transform="translate(176 140)"><circle r="62" fill="#1d4ed8" ${ink()}/><path d="M-40 -34 Q-28 -52 -8 -50 Q-4 -40 -16 -34 Q-24 -26 -40 -34Z M6 -46 Q24 -48 34 -34 Q26 -28 14 -34Z M-48 -6 Q-34 -12 -28 4 Q-36 14 -50 6Z" fill="#4ade80"/><path d="M-62 0 A62 62 0 0 1 62 0" fill="none" stroke="#7dd3fc" stroke-width="3" opacity=".6"/><g><animateTransform attributeName="transform" type="translate" values="0 0;2 0;0 0" dur="8s" repeatCount="indefinite"/></g></g>
<g transform="translate(0 0)"><g>${fahrt(-125, 84, 225, -150, 26, -10)}<g transform="translate(40 110) rotate(-35)"><path d="M-18 0 Q-6 -9 20 0 Q-6 9 -18 0Z" fill="#f8fafc" ${ink()}/><path d="M20 0 L30 0" ${ink(1.6)}/><circle cx="6" cy="0" r="3.2" fill="#38bdf8" ${ink(1.4)}/><path d="M-18 0 L-28 -8 L-22 0 L-28 8Z" fill="#ef4444" ${ink(1.5)}/><path d="M-18 0 Q-32 -4 -40 0 Q-32 4 -18 0Z" fill="#fb923c">${blink(1, .4, .35)}</path></g></g></g>
<g transform="translate(70 34)"><g>${rock(12, 0, 0, 6)}<rect x="-3" y="-3" width="6" height="6" fill="#cbd5e1" ${ink(1.2)}/><rect x="-13" y="-2" width="9" height="4" fill="#38bdf8" ${ink(1.1)}/><rect x="4" y="-2" width="9" height="4" fill="#38bdf8" ${ink(1.1)}/></g></g>
${star(30, 70, 3, "#fde68a", 2)}${star(120, 16, 2.6, "#fff", 3)}`);

  SC.astronaut = wrap(grad("as-s", "#030712", "#312e81") + rad("as-m", "#fef9c3", "#fef9c3", .5),
    `<rect width="240" height="150" fill="url(#as-s)"/>${stars(33, 50, 130)}
<circle cx="44" cy="40" r="24" fill="url(#as-m)"/><circle cx="44" cy="40" r="14" fill="#e2e8f0" ${ink()}/><circle cx="40" cy="36" r="3" fill="#cbd5e1"/><circle cx="50" cy="45" r="2.2" fill="#cbd5e1"/>
<path d="M0 138 Q70 120 130 134 T240 128 V150H0Z" fill="#475569" ${ink()}/><circle cx="188" cy="136" r="5" fill="#334155"/><circle cx="214" cy="142" r="3" fill="#334155"/>
<g transform="translate(150 66)"><g>${bob(-6, 5)}<g transform="rotate(14)">
<rect x="-17" y="-8" width="9" height="22" rx="3" fill="#cbd5e1" ${ink(1.6)}/>
<rect x="-10" y="-10" width="22" height="28" rx="7" fill="#f8fafc" ${ink()}/><rect x="-5" y="-2" width="12" height="8" rx="2" fill="#fb923c" ${ink(1.2)}/><circle cx="-1" cy="12" r="1.6" fill="#ef4444"/>
<circle cx="2" cy="-18" r="12" fill="#f8fafc" ${ink()}/><rect x="-6" y="-23" width="17" height="12" rx="6" fill="#38bdf8" ${ink(1.6)}/><path d="M-3 -20 Q0 -22 3 -20" stroke="#fff" stroke-width="1.6" fill="none"/>
<path d="M10 -4 L28 -14" stroke="#f8fafc" stroke-width="7" stroke-linecap="round" ${ink(0)}/><path d="M10 -4 L28 -14" stroke="${INK}" stroke-width="9" stroke-linecap="round" opacity=".0"/><circle cx="29" cy="-15" r="4.5" fill="#fb923c" ${ink(1.4)}/>
<path d="M-8 16 L-14 34" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/><path d="M6 16 L14 32" stroke="#f8fafc" stroke-width="7" stroke-linecap="round"/><rect x="-18" y="32" width="9" height="6" rx="3" fill="#475569" ${ink(1.3)}/><rect x="10" y="30" width="9" height="6" rx="3" fill="#475569" ${ink(1.3)}/>
</g></g></g>
<path d="M150 80 Q120 96 96 90 Q80 86 70 100" stroke="#fb923c" stroke-width="1.6" fill="none" stroke-dasharray="3 3"><animate attributeName="stroke-dashoffset" values="0;-12" dur="1.5s" repeatCount="indefinite"/></path>
<g transform="translate(200 40)"><circle r="9" fill="#f87171" ${ink(1.8)}/><circle cx="-3" cy="-2" r="2" fill="#fca5a5"/><ellipse rx="15" ry="3.4" fill="none" stroke="${INK}" stroke-width="3.4" transform="rotate(-18)"/><ellipse rx="15" ry="3.4" fill="none" stroke="#fde68a" stroke-width="1.6" transform="rotate(-18)"/></g>`);

  // ===================== PARK =====================
  SC.parkherbst = sky("ph", "#fdba74", "#fef3c7", `${sun(40, 34, 13, "#fde68a")}${cloud(-40, 24, 1, 70, 0, .8)}${bird(-30, 44, .7, 20, -3)}
${land(92, "#d9a441", 8)}
${[[40, 100, 1.5, "#ea580c"], [92, 96, 1.2, "#f59e0b"], [150, 102, 1.4, "#dc2626"], [206, 98, 1.2, "#d97706"]].map(([x, y, s, c]) => tree(x, y, s, c)).join("")}
<path d="M0 150 Q90 118 240 136 V150Z" fill="#e7c9a0" ${ink()}/>
<g transform="translate(120 130)"><rect x="-17" y="-10" width="34" height="4" rx="1" fill="#92400e" ${ink(1.4)}/><rect x="-17" y="-20" width="34" height="4" rx="1" fill="#92400e" ${ink(1.4)}/><path d="M-14 -6 V3 M14 -6 V3" ${ink(2)}/></g>
${Array.from({ length: 12 }, (_, i) => { const r = rnd((40 + i) * 7654321); const x = (r() * 240).toFixed(0), c = ["#ea580c", "#f59e0b", "#dc2626", "#ca8a04"][i % 4]; return `<g><animateTransform attributeName="transform" type="translate" values="${x} -8;${(+x + 24).toFixed(0)} 156" dur="${(5 + r() * 4).toFixed(1)}s" begin="-${(r() * 8).toFixed(1)}s" repeatCount="indefinite"/><path d="M0 0 Q3 -4 6 0 Q3 4 0 0Z" fill="${c}" ${ink(1)}><animateTransform attributeName="transform" type="rotate" values="0;360" dur="${(1.5 + r()).toFixed(1)}s" repeatCount="indefinite"/></path></g>`; }).join("")}`);

  SC.parknacht = sky("pn", "#1e1b4b", "#4338ca", `${stars(55, 26, 70)}${moon(194, 30, 13)}
${land(98, "#14532d", 8)}
${[[34, 102, 1.4], [86, 98, 1.1], [168, 100, 1.3]].map(([x, y, s]) => tree(x, y, s, "#166534")).join("")}
${[60, 128, 206].map((x, i) => `<g transform="translate(${x} 112)"><rect x="-1.6" y="-30" width="3.2" height="30" fill="#334155" ${ink(1.2)}/><circle cy="-32" r="14" fill="#fde047" opacity=".22">${blink(.22, .38, 3 + i)}</circle><rect x="-5" y="-38" width="10" height="9" rx="2" fill="#fde047" ${ink(1.4)}/></g>`).join("")}
<path d="M0 150 Q90 120 240 138 V150Z" fill="#475569" ${ink()}/>
<g transform="translate(110 134)"><rect x="-17" y="-10" width="34" height="4" rx="1" fill="#7c4a1e" ${ink(1.4)}/><rect x="-17" y="-20" width="34" height="4" rx="1" fill="#7c4a1e" ${ink(1.4)}/><path d="M-14 -6 V3 M14 -6 V3" ${ink(2)}/></g>
${flies(9, 16, 10, 230, 78, 128)}`);

  SC.picknick = sky("pi", "#7dd3fc", "#bbf7d0", `${sun(206, 28, 12)}${cloud(-40, 22, 1, 60, 0)}${cloud(-40, 44, .7, 82, -35, .8)}
${land(86, "#86efac", 10)}${tree(34, 98, 1.5, "#22c55e")}${tree(204, 92, 1.2, "#16a34a")}
<g transform="translate(46 98)"><g>${rock(3, 0, 24, 6)}<rect x="-2" y="-42" width="4" height="42" fill="#7c4a1e" ${ink(1.4)}/><circle cy="-46" r="14" fill="#f9a8d4" ${ink(1.6)}/><circle cx="-6" cy="-50" r="4" fill="#fbcfe8"/><circle cx="6" cy="-42" r="4" fill="#fbcfe8"/></g></g>
<path d="M0 150 L16 112 H226 L240 150Z" fill="#fff" ${ink()}/>${Array.from({ length: 6 }, (_, i) => `<path d="M${36 + i * 32} 112 L${28 + i * 36} 150" stroke="#ef4444" stroke-width="9" opacity=".85"/>`).join("")}<path d="M0 150 L16 112 H226 L240 150Z" fill="none" ${ink()}/>
<g transform="translate(96 124)"><path d="M-16 0 L-12 -14 H12 L16 0Z" fill="#b45309" ${ink(1.6)}/><path d="M-12 -14 Q0 -30 12 -14" fill="none" ${ink(1.8)}/><rect x="-16" y="-3" width="32" height="3" fill="#92400e"/></g>
<g transform="translate(150 128)"><circle r="7" fill="#fca5a5" ${ink(1.6)}/><path d="M-5 -2 L5 -2 M-4 2 H4" stroke="#fff" stroke-width="1.2"/></g><g transform="translate(176 128)"><path d="M-6 0 L-4 -10 H4 L6 0Z" fill="#fde68a" ${ink(1.5)}/><path d="M-5 -10 H5" stroke="#f59e0b" stroke-width="3"/></g>
${[[80, 70, "#fb923c"], [150, 60, "#a78bfa"], [120, 78, "#f472b6"]].map(([x, y, c], i) => `<g transform="translate(${x} ${y})"><g><animateTransform attributeName="transform" type="translate" values="0 0;14 -8;4 -14;-8 -4;0 0" dur="${7 + i * 2}s" repeatCount="indefinite"/><path d="M0 0 Q-6 -7 -3 -2Z M0 0 Q6 -7 3 -2Z" fill="${c}" ${ink(1.1)}>${blink(1, .45, .35 + i * .08)}</path></g></g>`).join("")}`);

  // ===================== VILLA =====================
  SC.villanacht = sky("vn", "#0f172a", "#312e81", `${stars(61, 34, 80)}${moon(32, 30, 12)}
<path d="M0 112 Q80 100 160 108 T240 106 V150H0Z" fill="#14532d" ${ink()}/>
<g transform="translate(112 112)"><rect x="-62" y="-30" width="124" height="30" fill="#e2e8f0" ${ink()}/><rect x="-42" y="-54" width="84" height="24" fill="#f1f5f9" ${ink()}/><rect x="-68" y="-34" width="136" height="5" fill="#334155" ${ink(1.6)}/><rect x="-48" y="-58" width="96" height="5" fill="#334155" ${ink(1.6)}/>
${[-50, -28, 6, 30].map((x, i) => `<rect x="${x}" y="-24" width="16" height="20" fill="#fde047" ${ink(1.3)}>${blink(1, .78, 3 + i)}</rect>`).join("")}${[-30, -6, 18].map((x, i) => `<rect x="${x}" y="-50" width="14" height="14" fill="#fcd34d" ${ink(1.3)}>${blink(.8, 1, 4 + i)}</rect>`).join("")}</g>
<rect x="0" y="126" width="240" height="24" fill="#cbd5e1" ${ink()}/><rect x="14" y="130" width="212" height="14" rx="4" fill="#22d3ee" ${ink()}/><g clip-path="url(#vn-c)">${waves(138, "#a5f3fc", .8, 4)}</g>
<circle cx="40" cy="137" r="14" fill="#67e8f9" opacity=".25">${blink(.15, .35, 3)}</circle>
${palm(16, 120, .9)}${palm(226, 120, .9)}${flies(3, 8, 20, 220, 90, 120)}`, `<clipPath id="vn-c"><rect x="16" y="132" width="208" height="10" rx="3"/></clipPath>`);

  SC.villaberg = sky("vb", "#fb923c", "#fde68a", `${sun(184, 76, 18, "#fef3c7")}${cloud(-40, 24, 1, 70, 0, .7, "#fff7ed")}${bird(-30, 38, .7, 20, -3)}
<rect y="84" width="240" height="66" fill="#0ea5e9"/>${waves(96, "#38bdf8", .9, 6)}${waves(118, "#7dd3fc", .6, 5)}
<path d="M-4 150 L-4 92 Q40 78 96 90 Q112 96 116 120 L128 150Z" fill="#a8a29e" ${ink()}/><path d="M10 100 Q40 92 80 98" stroke="#78716c" stroke-width="2" fill="none"/>
<g transform="translate(54 94)"><rect x="-38" y="-24" width="76" height="24" fill="#fff7ed" ${ink()}/><rect x="-30" y="-44" width="50" height="20" fill="#fff" ${ink()}/><path d="M-34 -44 H24 L18 -52 H-28Z" fill="#c2410c" ${ink(1.6)}/>${[-30, -12, 8, 24].map((x) => `<rect x="${x}" y="-18" width="10" height="14" fill="#7dd3fc" ${ink(1.2)}/>`).join("")}${[-24, -6].map((x) => `<rect x="${x}" y="-40" width="10" height="12" fill="#38bdf8" ${ink(1.2)}/>`).join("")}</g>
${palm(100, 98, .8)}${bush(24, 98, 1, "#16a34a")}<g transform="translate(200 120)"><g>${hin(-50, 0, 38)}<path d="M0 0 H20 L16 5 H4Z" fill="#fff" ${ink(1.4)}/><path d="M10 0 V-14 L18 -2Z" fill="#fef3c7" ${ink(1.2)}/></g></g>`);

  SC.villagarten = sky("vg", "#7dd3fc", "#fef9c3", `${sun(40, 30, 12)}${cloud(-40, 22, 1, 62, 0)}${bird(-30, 42, .7, 18, -4)}
${land(92, "#86efac", 8)}
<g transform="translate(120 112)"><rect x="-60" y="-40" width="120" height="40" fill="#fffbeb" ${ink()}/><path d="M-66 -40 L0 -72 L66 -40Z" fill="#b91c1c" ${ink()}/><rect x="-14" y="-24" width="28" height="24" fill="#92400e" ${ink(1.5)}/><circle cx="8" cy="-12" r="1.6" fill="#fde047"/>
${[-52, -38, 38, 52].map((x) => `<rect x="${x - 3}" y="-38" width="6" height="38" fill="#fff" ${ink(1.4)}/>`).join("")}${[-44, 32].map((x) => `<rect x="${x}" y="-32" width="12" height="16" fill="#7dd3fc" ${ink(1.3)}/>`).join("")}<circle cy="-52" r="6" fill="#fde68a" ${ink(1.4)}/></g>
<path d="M92 150 L110 112 H130 L148 150Z" fill="#e7c9a0" ${ink()}/>
${[[22, 120], [48, 128], [196, 128], [222, 120]].map(([x, y]) => bush(x, y, 1.2, "#16a34a")).join("")}
<g transform="translate(120 140)"><ellipse rx="14" ry="5" fill="#cbd5e1" ${ink(1.6)}/><rect x="-2" y="-12" width="4" height="12" fill="#94a3b8" ${ink(1.2)}/><ellipse cy="-12" rx="8" ry="2.6" fill="#cbd5e1" ${ink(1.2)}/>
${[-1, 0, 1].map((k) => `<path d="M0 -14 Q${k * 12} -30 ${k * 18} -6" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 4"><animate attributeName="stroke-dashoffset" values="0;-16" dur="1.1s" repeatCount="indefinite"/></path>`).join("")}</g>`);

  // ===================== BOOT =====================
  SC.yacht = sky("yc", "#f97316", "#fde68a", `${sun(168, 84, 22, "#fff7ed")}${cloud(-40, 22, 1, 70, 0, .7, "#ffedd5")}${bird(-30, 40, .8, 18, -3)}${bird(-30, 54, .6, 24, -9)}
<rect y="86" width="240" height="64" fill="#0c4a6e"/><path d="M130 86 H206 L214 150 H122Z" fill="#fbbf24" opacity=".35">${blink(.25, .45, 4)}</path>${waves(98, "#0369a1", .9, 6)}${waves(116, "#0ea5e9", .7, 5)}${waves(136, "#38bdf8", .6, 4)}
<g transform="translate(70 100)"><g>${bob(2, 4)}<path d="M-48 -4 H46 L38 10 H-38Z" fill="#fff" ${ink()}/><path d="M-48 -4 H46" stroke="#1d4ed8" stroke-width="3"/><path d="M-30 -4 L-24 -18 H26 L34 -4Z" fill="#f8fafc" ${ink()}/><rect x="-14" y="-32" width="30" height="14" rx="2" fill="#e2e8f0" ${ink()}/>${[-20, -4, 12].map((x) => `<rect x="${x + 2}" y="-14" width="9" height="6" fill="#7dd3fc" ${ink(1.1)}/>`).join("")}<rect x="-8" y="-27" width="18" height="6" fill="#38bdf8" ${ink(1.1)}/><path d="M2 -32 V-46" ${ink(1.6)}/><path d="M2 -46 L14 -42 L2 -38Z" fill="#ef4444" ${ink(1.1)}/></g></g>`);

  SC.ruderboot = sky("rb", "#e0f2fe", "#bae6fd", `${cloud(-40, 20, 1, 80, 0, .9)}
<path d="M0 74 L36 40 L62 62 L94 34 L128 66 L160 44 L200 68 L240 50 V90H0Z" fill="#94a3b8" ${ink()}/><path d="M0 84 L30 62 L70 80 L116 58 L160 80 L206 60 L240 78 V96H0Z" fill="#64748b" ${ink()}/>
<rect y="88" width="240" height="62" fill="#38bdf8"/><rect y="88" width="240" height="14" fill="#fff" opacity=".6">${blink(.35, .75, 7)}</rect>
${waves(112, "#7dd3fc", .8, 6)}${waves(132, "#0ea5e9", .6, 5)}
<g transform="translate(120 112)"><g>${bob(2, 4)}${rock(2, 0, 6, 5)}<path d="M-34 -2 Q0 14 34 -2 L28 -8 H-28Z" fill="#b45309" ${ink()}/><path d="M-28 -8 H28" stroke="#fde68a" stroke-width="2.4"/>
<circle cx="-4" cy="-24" r="6" fill="#fbbf24" ${ink(1.5)}/><path d="M-8 -30 Q-4 -36 2 -30Z" fill="#dc2626" ${ink(1.2)}/><path d="M-10 -8 L-8 -19 H0 L2 -8Z" fill="#2563eb" ${ink(1.5)}/><path d="M0 -16 L26 -34" stroke="#92400e" stroke-width="2" fill="none"/><path d="M26 -34 Q36 -20 34 -4" stroke="#fff" stroke-width=".9" fill="none"/>
<path d="M-4 -10 L-24 4" stroke="#92400e" stroke-width="2.4" stroke-linecap="round"/><path d="M-4 -10 L12 8" stroke="#92400e" stroke-width="2.4" stroke-linecap="round"/></g></g>
<g opacity=".8"><ellipse cx="120" cy="120" rx="40" ry="3" fill="none" stroke="#fff" stroke-width="1.2">${blink(.8, 0, 3)}</ellipse><ellipse cx="120" cy="120" rx="54" ry="5" fill="none" stroke="#fff" stroke-width="1">${blink(0, .6, 3)}</ellipse></g>`);

  SC.dampfer = sky("dp", "#7dd3fc", "#fef9c3", `${sun(200, 28, 12)}${cloud(-40, 24, 1, 60, 0)}${bird(-30, 38, .7, 20, -2)}
${land(76, "#4ade80", 8)}${[18, 54, 190, 224].map((x, i) => tree(x, 84, 1.1 + (i % 2) * .3, i % 2 ? "#16a34a" : "#22c55e")).join("")}
<rect y="90" width="240" height="60" fill="#0ea5e9"/>${waves(100, "#38bdf8", .9, 6)}${waves(122, "#7dd3fc", .7, 5)}${waves(140, "#0369a1", .5, 4)}
<g transform="translate(40 100)"><g>${fahrt(-130, 0, 214, 0, 64, -28)}<g>${bob(1.5, 3)}<path d="M0 0 H70 L62 14 H8Z" fill="#7f1d1d" ${ink()}/><rect x="6" y="-14" width="56" height="14" fill="#fff" ${ink()}/>${[10, 24, 38, 50].map((x) => `<rect x="${x}" y="-10" width="7" height="6" fill="#7dd3fc" ${ink(1.1)}/>`).join("")}<rect x="14" y="-26" width="34" height="12" fill="#f8fafc" ${ink()}/><rect x="40" y="-42" width="8" height="18" fill="#1f2937" ${ink(1.4)}/><rect x="40" y="-44" width="8" height="4" fill="#ef4444" ${ink(1.1)}/><circle cx="2" cy="4" r="10" fill="#b91c1c" ${ink(1.5)}><animateTransform attributeName="transform" type="rotate" values="0 2 4;360 2 4" dur="1.6s" repeatCount="indefinite"/></circle>
${Array.from({ length: 3 }, (_, i) => `<circle cx="44" cy="-46" r="5" fill="#f1f5f9" opacity=".85"><animate attributeName="cy" values="-46;-70" dur="3s" begin="${i}s" repeatCount="indefinite"/><animate attributeName="cx" values="44;28" dur="3s" begin="${i}s" repeatCount="indefinite"/><animate attributeName="r" values="3;9" dur="3s" begin="${i}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.9;0" dur="3s" begin="${i}s" repeatCount="indefinite"/></circle>`).join("")}</g></g></g>`);

  // ===================== FLUGZEUG =====================
  const jet = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0 Q-30 -7 -20 -8 H24 Q36 -8 42 0 Q36 6 24 6 H-20 Q-30 6 -30 0Z" fill="#fff" ${ink()}/><path d="M-30 0 L-36 -16 L-26 -8Z" fill="#2563eb" ${ink(1.6)}/><path d="M-6 2 L-24 18 H-12 L8 4Z" fill="#e2e8f0" ${ink(1.6)}/><path d="M-4 -6 L-18 -20 H-8 L8 -6Z" fill="#cbd5e1" ${ink(1.5)}/>${[-14, -6, 2, 10, 18].map((c) => `<circle cx="${c}" cy="-2" r="1.6" fill="#38bdf8"/>`).join("")}<path d="M30 -4 Q38 -3 40 0" stroke="#38bdf8" stroke-width="2.4" fill="none"/><ellipse cx="2" cy="10" rx="5" ry="2.6" fill="#94a3b8" ${ink(1.2)}/></g>`;
  SC.jetabend = sky("ja", "#7c3aed", "#fdba74", `${sun(60, 96, 22, "#fef3c7")}${star(180, 20, 2.4, "#fff", 2)}${star(120, 34, 2, "#fde68a", 3)}${cloud(-60, 40, 1.4, 90, 0, .55, "#fbcfe8")}
<g transform="translate(0 0)"><g>${slide(345, -25, 27, -10)}${jet(-60, 66, .9)}</g></g>
<path d="M0 112 Q30 96 60 108 Q90 90 126 106 Q160 92 196 106 Q222 98 240 108 V150H0Z" fill="#fde7ef" ${ink()}/><path d="M0 128 Q40 114 80 126 Q120 112 170 126 Q210 116 240 126 V150H0Z" fill="#fbcfe8" ${ink()}/><path d="M0 142 Q50 132 110 142 T240 140 V150H0Z" fill="#f9a8d4"/>`);

  SC.propeller = sky("pr", "#38bdf8", "#e0f2fe", `${sun(200, 28, 12)}${cloud(-40, 24, 1, 56, 0)}${cloud(-40, 52, 1.2, 74, -30, .85)}
<path d="M0 108 Q60 94 120 106 T240 100 V150H0Z" fill="#86efac" ${ink()}/><path d="M0 124 Q70 112 140 122 T240 120 V150H0Z" fill="#fde047" ${ink()}/><path d="M0 138 Q80 128 160 136 T240 134 V150H0Z" fill="#4ade80" ${ink()}/>
<path d="M30 150 L60 108 M120 150 L130 106 M200 150 L170 104" stroke="#16a34a" stroke-width="1.4" opacity=".6"/>
<g transform="translate(0 0)"><g>${slide(395, 0, 24, -9)}<g transform="translate(-70 62)"><g>${bob(4, 2.4)}
<path d="M-26 -10 H20 V-6 H-26Z M-24 6 H18 V10 H-24Z" fill="#ef4444" ${ink(1.5)}/><path d="M-14 -8 L-14 8 M8 -8 L8 8" ${ink(1.5)}/>
<path d="M-30 0 Q-30 -5 -20 -5 H20 Q30 -3 32 0 Q30 4 20 4 H-20 Q-30 4 -30 0Z" fill="#fde047" ${ink()}/><path d="M-30 0 L-38 -9 L-32 -2Z M-30 0 L-38 6 L-30 3Z" fill="#ef4444" ${ink(1.4)}/><circle cx="4" cy="-4" r="4" fill="#fbbf24" ${ink(1.3)}/><path d="M0 -8 H8" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
<rect x="31" y="-1.4" width="3" height="2.8" fill="#334155"/><ellipse cx="35" cy="0" rx="2" ry="10" fill="#475569" opacity=".5"><animate attributeName="ry" values="10;3;10" dur=".16s" repeatCount="indefinite"/></ellipse>
<path d="M-40 -2 Q-48 -6 -56 -2 Q-64 2 -72 -2" stroke="#f8fafc" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/></g></g></g></g>`);

  SC.nachtflug = sky("nf", "#020617", "#1e3a8a", `${stars(88, 36, 88)}${moon(40, 32, 12)}${cloud(-60, 66, 1.4, 100, 0, .2)}
<g transform="translate(0 0)"><g>${fahrt(-46, 2, 372, -17, 36, -14)}<g transform="translate(-60 54)"><path d="M-36 0 Q-36 -7 -26 -8 H18 Q30 -8 36 0 Q30 6 18 6 H-26 Q-36 6 -36 0Z" fill="#cbd5e1" ${ink()}/><path d="M-36 0 L-42 -14 L-30 -8Z" fill="#475569" ${ink(1.5)}/><path d="M-8 2 L-28 16 H-14 L6 4Z" fill="#94a3b8" ${ink(1.5)}/><path d="M-8 -6 L-24 -16 H-12 L4 -6Z" fill="#94a3b8" ${ink(1.5)}/><circle cx="-34" cy="12" r="2" fill="#ef4444">${blink(1, 0, 1)}</circle><circle cx="-22" cy="-15" r="2" fill="#4ade80">${blink(0, 1, 1)}</circle><circle cx="-40" cy="-13" r="1.6" fill="#fff">${blink(0, 1, .5)}</circle><path d="M36 0 L90 -14 V14Z" fill="#fde68a" opacity=".12"/></g></g></g>
<rect y="106" width="240" height="44" fill="#0b1226"/>${(() => { const r = rnd(5); return Array.from({ length: 70 }, () => `<circle cx="${(r() * 240).toFixed(0)}" cy="${(108 + r() * 40).toFixed(0)}" r="${(.7 + r() * .9).toFixed(1)}" fill="${["#fde047", "#fbbf24", "#fff", "#7dd3fc"][Math.floor(r() * 4)]}">${blink(.4, 1, (1 + r() * 3).toFixed(1), -(r() * 3).toFixed(1))}</circle>`).join(""); })()}
<path d="M0 118 Q80 108 140 122 T240 114" stroke="#fde68a" stroke-width="1.6" fill="none" opacity=".5"/><path d="M20 150 L120 112 L220 150" stroke="#fbbf24" stroke-width="1.2" fill="none" opacity=".4"/>`);

  // ===================== DSCHUNGEL =====================
  const fern = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><g>${rock(3, 0, 0, 5)}${[-60, -30, 0, 30, 60].map((a) => `<path d="M0 0 Q${Math.sin(a * Math.PI / 180) * 20} -22 ${Math.sin(a * Math.PI / 180) * 34} -${(26 - Math.abs(a) * .12).toFixed(0)}" stroke="${c || "#15803d"}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")}</g></g>`;
  SC.wasserfall = sky("wf", "#bbf7d0", "#14532d", `${cloud(-40, 16, 1, 70, 0, .6)}
<path d="M54 150 V48 Q122 36 190 46 V150Z" fill="#78716c" ${ink()}/><path d="M54 48 Q122 36 190 46 V57 Q122 47 54 59Z" fill="#15803d" ${ink(1.5)}/>
<path d="M66 82 q8 6 6 16 M176 78 q-6 8 -4 18 M70 120 q6 -3 12 0 M164 112 q6 -4 12 0" stroke="#57534e" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<path d="M0 150 V50 Q30 30 60 48 L72 150Z" fill="#57534e" ${ink()}/><path d="M240 150 V44 Q210 28 184 46 L172 150Z" fill="#57534e" ${ink()}/>
<path d="M0 50 Q30 30 60 48 V60 Q30 50 0 64Z M240 44 Q210 28 184 46 V58 Q210 46 240 60Z" fill="#15803d" ${ink(1.5)}/>
<path d="M84 49 Q122 41 160 49 V60 H84Z" fill="#7dd3fc" ${ink(1.5)}/><path d="M92 52 H112 M126 50 H148" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"><animate attributeName="opacity" values=".8;.3;.8" dur="2s" repeatCount="indefinite"/></path>
<rect x="88" y="58" width="68" height="76" fill="#bae6fd"/><path d="M88 58 V134 M156 58 V134" stroke="#0369a1" stroke-width="2" opacity=".5"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${93 + i * 7.4} 60 V130" stroke="#fff" stroke-width="3.2" stroke-dasharray="10 8" opacity=".85"><animate attributeName="stroke-dashoffset" values="0;-36" dur="${(.9 + (i % 3) * .2).toFixed(1)}s" repeatCount="indefinite"/></path>`).join("")}
<path d="M80 136 q4 -10 14 -8 q5 4 2 10Z M150 136 q4 -9 14 -8 q6 3 4 10Z" fill="#a8a29e" ${ink(1.4)}/>
<ellipse cx="122" cy="136" rx="62" ry="12" fill="#38bdf8" ${ink()}/><g clip-path="url(#wf-c)">${waves(138, "#e0f2fe", .9, 3)}</g><circle cx="122" cy="128" r="14" fill="#fff" opacity=".5">${blink(.5, .1, 2)}</circle>
${fern(16, 140, 1.1)}${fern(228, 140, 1.2, "#16a34a")}${fern(62, 144, .9, "#22c55e")}${fern(184, 146, .8)}${tree(34, 92, 1, "#166534")}${tree(212, 90, 1, "#15803d")}
<g transform="translate(0 0)"><g>${slide(290, -7, 22, 0)}<g transform="translate(-30 58)"><path d="M0 0 Q-6 -8 -2 -3Z M0 0 Q6 -8 2 -3Z" fill="#f97316" ${ink(1.1)}>${blink(1, .4, .3)}</path></g></g></g>`, `<clipPath id="wf-c"><ellipse cx="122" cy="136" rx="60" ry="10"/></clipPath>`);

  SC.dschungeltempel = sky("tm", "#fef9c3", "#4ade80", `${sun(190, 28, 13, "#fffbeb")}${cloud(-40, 20, 1, 80, 0, .7)}
<path d="M0 112 Q40 70 80 104 Q110 76 150 100 Q190 70 240 106 V150H0Z" fill="#166534" ${ink()}/>
<g transform="translate(120 128)"><path d="M-58 0 H58 V-12 H46 V-24 H34 V-36 H22 V-48 H-22 V-36 H-34 V-24 H-46 V-12 H-58Z" fill="#a8a29e" ${ink()}/><rect x="-14" y="-72" width="28" height="24" fill="#d6d3d1" ${ink()}/><path d="M-18 -72 H18 L10 -84 H-10Z" fill="#78716c" ${ink(1.6)}/><rect x="-6" y="-66" width="12" height="18" fill="#292524" ${ink(1.2)}/><path d="M-10 -12 H10 V0 H-10Z" fill="#292524"/>
<path d="M-50 -12 Q-44 -2 -40 -12 M30 -24 Q36 -12 42 -24 M-26 -36 Q-20 -28 -16 -36" stroke="#22c55e" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>
<path d="M0 150 Q60 128 120 136 T240 130 V150Z" fill="#15803d" ${ink()}/>
${[[22, 132, 1.5, "#166534"], [220, 128, 1.6, "#15803d"]].map(([x, y, s, c]) => palm(x, y, s, c)).join("")}${fern(60, 146, .9, "#22c55e")}${fern(180, 148, .9)}
<g transform="translate(0 0)"><g>${slide(298, -11, 17, 0)}<g transform="translate(-30 40)"><path d="M0 0 Q8 -4 14 0 Q8 4 0 0Z" fill="#ef4444" ${ink(1.2)}/><circle cx="14" cy="-1" r="2.6" fill="#ef4444" ${ink(1.1)}/><path d="M16 -1 l4 1.4 -4 1Z" fill="#f59e0b"/><path d="M0 0 Q-10 -6 -14 -2 Q-8 2 0 0Z" fill="#2563eb" ${ink(1.1)}><animate attributeName="d" values="M0 0 Q-10 -6 -14 -2 Q-8 2 0 0Z;M0 0 Q-10 6 -14 3 Q-8 -1 0 0Z;M0 0 Q-10 -6 -14 -2 Q-8 2 0 0Z" dur=".5s" repeatCount="indefinite"/></path></g></g></g>`);

  SC.dschungelnacht = sky("dn", "#052e16", "#0f3d2e", `${stars(71, 22, 56)}<circle cx="176" cy="36" r="30" fill="#fef9c3" opacity=".14">${blink(.1, .22, 6)}</circle>${moon(176, 36, 17)}
<path d="M0 150 V70 Q30 58 56 86 Q84 60 116 90 Q150 64 190 90 Q220 66 240 84 V150Z" fill="#052e16" ${ink()}/>
${[[24, 146, 1.6], [214, 146, 1.7], [120, 150, 1.4]].map(([x, y, s]) => palm(x, y, s, "#14532d")).join("")}${fern(60, 148, 1.3, "#14532d")}${fern(168, 148, 1.3, "#166534")}${fern(96, 150, 1, "#14532d")}${fern(144, 150, 1.1, "#166534")}
${TIERE.panther(112, 141, .8, 1, 0)}
${flies(17, 26, 6, 234, 84, 142)}${flies(18, 8, 6, 234, 84, 142, "#86efac")}`);
})(typeof self !== "undefined" ? self : this);
