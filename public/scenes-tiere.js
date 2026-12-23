// Tiere und Windmühle für die Kartenszenen. window.TIERE.name(x, y, s, flip, begin) liefert eine SVG-Gruppe.
// Die Füße stehen immer bei y = 0; flip = -1 spiegelt die Figur (schaut dann nach links).
(function (root, f) { root.TIERE = f(); })(typeof self !== "undefined" ? self : this, function () {
  const INK = "#1a1523";
  const k = (w) => `stroke="${INK}" stroke-width="${w || 1.6}" stroke-linejoin="round" stroke-linecap="round"`;
  const G = (x, y, s, fl, inner) => `<g transform="translate(${x} ${y}) scale(${(fl || 1) * (s || 1)} ${s || 1})">${inner}</g>`;
  const rot = (vals, cx, cy, dur, begin) => `<animateTransform attributeName="transform" type="rotate" values="${vals.map((v) => `${v} ${cx} ${cy}`).join(";")}" dur="${dur}s" begin="${begin || 0}s" repeatCount="indefinite"/>`;
  const mov = (vals, dur, begin) => `<animateTransform attributeName="transform" type="translate" values="${vals.join(";")}" dur="${dur}s" begin="${begin || 0}s" repeatCount="indefinite"/>`;

  // Kuh: weiß mit schwarzen Flecken, Kopf senkt sich zum Grasen
  const cow = (x, y, s, fl, b) => G(x, y, s, fl, `
<path d="M-15 -9 V0 M-8 -9 V0 M8 -9 V0 M15 -9 V0" stroke="#e5e7eb" stroke-width="4.6" stroke-linecap="round"/><path d="M-15 -9 V0 M-8 -9 V0 M8 -9 V0 M15 -9 V0" fill="none" ${k(.7)} stroke-width=".7"/>
<path d="M-17.5 0 h5 M-10.5 0 h5 M5.5 0 h5 M12.5 0 h5" stroke="#374151" stroke-width="2.4" stroke-linecap="round"/>
<path d="M-20 -20 Q-26 -16 -24 -6" fill="none" ${k(1.6)}><animate attributeName="d" values="M-20 -20 Q-26 -16 -24 -6;M-20 -20 Q-29 -17 -28 -8;M-20 -20 Q-26 -16 -24 -6" dur="2.4s" begin="${b || 0}s" repeatCount="indefinite"/></path><circle cx="-24" cy="-5" r="2" fill="#1f2937"/>
<rect x="-21" y="-30" width="40" height="23" rx="10" fill="#fff" ${k()}/>
<path d="M-12 -30 q9 -1 8 7 q-2 7 -9 4 q-6 -5 1 -11Z M6 -22 q8 -2 10 4 q-1 6 -8 5 q-5 -4 -2 -9Z" fill="#1f2937"/>
<ellipse cx="-3" cy="-7" rx="4" ry="2.6" fill="#f9a8d4" ${k(1)}/>
<g>${rot([0, 14, 0], 15, -22, 3.2, b)}<path d="M12 -32 L21 -34 L25 -16 L15 -12Z" fill="#fff" ${k()}/><ellipse cx="26" cy="-17" rx="9" ry="7" fill="#fff" ${k()}/><ellipse cx="31" cy="-13.5" rx="5.6" ry="4.2" fill="#f9a8d4" ${k(1.2)}/><circle cx="29.5" cy="-13.6" r=".9" fill="${INK}"/><circle cx="33" cy="-13.6" r=".9" fill="${INK}"/><circle cx="25" cy="-20" r="1.3" fill="${INK}"/><path d="M19 -24 Q15 -29 11 -26 Q14 -22 19 -22Z" fill="#fff" ${k(1.2)}/><path d="M22 -24 L21 -29 M27 -24 L28 -29" ${k(1.8)} stroke="#fde68a"/></g>`);

  // Schaf: Wolle aus Kreisen, dunkles Gesicht
  const wool = [[-11, -16, 8], [-1, -21, 9], [10, -17, 8.4], [-5, -12, 8], [6, -11, 8]];
  const sheep = (x, y, s, fl, b) => G(x, y, s, fl, `
<path d="M-8 -8 V0 M-3 -8 V0 M6 -8 V0 M11 -8 V0" stroke="#374151" stroke-width="2.8" stroke-linecap="round"/>
${wool.map(([a, c, r]) => `<circle cx="${a}" cy="${c}" r="${r}" fill="#fff" ${k(1.4)}/>`).join("")}${wool.map(([a, c, r]) => `<circle cx="${a}" cy="${c}" r="${r - .7}" fill="#fff"/>`).join("")}
<g>${rot([0, 12, 0], 12, -15, 4, b)}<ellipse cx="19" cy="-14" rx="6.4" ry="5" fill="#4b5563" ${k(1.3)}/><ellipse cx="14.6" cy="-18" rx="3.2" ry="1.7" transform="rotate(-30 14.6 -18)" fill="#374151" ${k(1)}/><circle cx="20.4" cy="-15.6" r="1.2" fill="#fff"/><circle cx="20.8" cy="-15.6" r=".6" fill="${INK}"/><circle cx="15" cy="-20" r="3.6" fill="#fff" ${k(1)}/><circle cx="15" cy="-20" r="2.9" fill="#fff"/></g>`);

  // Maulwurf: schaut aus dem Erdhügel
  const mole = (x, y, s, fl, b) => G(x, y, s, fl, `
<g>${mov(["0 7", "0 -3", "0 -3", "0 7"], 5, b)}<ellipse cx="0" cy="-8" rx="8.4" ry="7.6" fill="#57534e" ${k(1.5)}/><ellipse cx="0" cy="-5" rx="4.4" ry="3.4" fill="#78716c"/><circle cx="0" cy="-3.6" r="2.3" fill="#f9a8d4" ${k(.9)}/><circle cx="-4" cy="-9" r="1" fill="${INK}"/><circle cx="4" cy="-9" r="1" fill="${INK}"/></g>
<path d="M-17 2 Q-14 -6 -7 -4 Q0 -8 7 -4 Q14 -6 17 2Z" fill="#92400e" ${k(1.6)}/><ellipse cx="-8" cy="-2" rx="3.6" ry="2.4" fill="#f9a8d4" ${k(1)}/><ellipse cx="8" cy="-2" rx="3.6" ry="2.4" fill="#f9a8d4" ${k(1)}/><path d="M-11 -2 l-2 -1.6 M-10 0 l-2.4 0 M11 -2 l2 -1.6 M10 0 l2.4 0" ${k(.9)}/>`);

  // Katze: sitzt, Schwanz wedelt
  const cat = (x, y, s, fl, b) => G(x, y, s, fl, `
<path d="M9 -2 Q22 -2 20 -14 Q19 -20 14 -18" fill="none" stroke="${INK}" stroke-width="5.6" stroke-linecap="round"/><path d="M9 -2 Q22 -2 20 -14 Q19 -20 14 -18" fill="none" stroke="#f97316" stroke-width="3.4" stroke-linecap="round"><animate attributeName="d" values="M9 -2 Q22 -2 20 -14 Q19 -20 14 -18;M9 -2 Q24 0 24 -10 Q24 -17 19 -17;M9 -2 Q22 -2 20 -14 Q19 -20 14 -18" dur="2.2s" begin="${b || 0}s" repeatCount="indefinite"/></path>
<path d="M-9 0 Q-12 -13 -4 -19 H5 Q12 -13 9 0Z" fill="#f97316" ${k()}/><path d="M-3 0 Q-5 -9 0 -13 Q5 -9 3 0Z" fill="#fed7aa"/><path d="M-8 -9 h4 M-8 -13 h3 M6 -10 h3" ${k(1)} stroke="#c2410c"/>
<circle cx="0" cy="-24" r="7.4" fill="#f97316" ${k()}/><path d="M-7 -26 L-8.6 -34 L-2 -29Z M7 -26 L8.6 -34 L2 -29Z" fill="#f97316" ${k(1.4)}/><path d="M-6.4 -28 L-7 -31 L-4 -29Z M6.4 -28 L7 -31 L4 -29Z" fill="#fbcfe8"/>
<ellipse cx="-3" cy="-24.6" rx="1.2" ry="1.8" fill="#16a34a"/><ellipse cx="3" cy="-24.6" rx="1.2" ry="1.8" fill="#16a34a"/><path d="M-3 -25.6 v2 M3 -25.6 v2" ${k(.7)}/><path d="M-1.2 -21.4 h2.4 l-1.2 1.4Z" fill="#f472b6"/><path d="M-8 -22 H-14 M-8 -20.6 L-13.6 -19 M8 -22 H14 M8 -20.6 L13.6 -19" ${k(.6)}/>
<ellipse cx="-5" cy="0" rx="4" ry="2.2" fill="#fed7aa" ${k(1.1)}/><ellipse cx="5" cy="0" rx="4" ry="2.2" fill="#fed7aa" ${k(1.1)}/>`);

  // Giraffe
  const spots = (arr) => arr.map(([a, c, r]) => `<ellipse cx="${a}" cy="${c}" rx="${r}" ry="${r * .8}" fill="#b45309"/>`).join("");
  const giraffe = (x, y, s, fl, b) => G(x, y, s, fl, `
<path d="M-12 -26 V0 M-6 -26 V0 M8 -26 V0 M14 -26 V0" stroke="#fbbf24" stroke-width="5" stroke-linecap="round"/><path d="M-12 -12 V0 M-6 -12 V0 M8 -12 V0 M14 -12 V0" stroke="#fde68a" stroke-width="5" stroke-linecap="round"/><path d="M-14.5 0 h5 M-8.5 0 h5 M5.5 0 h5 M11.5 0 h5" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
<path d="M-20 -34 Q-27 -28 -25 -16" fill="none" ${k(1.4)}/><path d="M-26.6 -20 l1.6 -5 l2.4 5 q-2 3 -4 0Z" fill="#78350f"/>
<ellipse cx="0" cy="-33" rx="18" ry="9.4" fill="#fbbf24" ${k()}/>${spots([[-8, -34, 3], [2, -30, 3.4], [9, -36, 2.6], [-1, -38, 2.2]])}
<g>${rot([-2, 3, -2], 10, -38, 4.4, b)}<path d="M5 -38 L13 -40 L24 -74 L17 -76Z" fill="#fbbf24" ${k()}/><path d="M17 -76 L24 -74 L26 -72 L19 -70Z" fill="#78350f"/>${spots([[14, -48, 2.6], [17, -58, 2.4], [20, -67, 2]])}<ellipse cx="25" cy="-76" rx="8.6" ry="5" transform="rotate(-18 25 -76)" fill="#fbbf24" ${k(1.4)}/><ellipse cx="31" cy="-74" rx="4.6" ry="3.4" transform="rotate(-18 31 -74)" fill="#fde68a" ${k(1.2)}/><circle cx="33" cy="-73.6" r=".8" fill="${INK}"/><circle cx="24" cy="-78" r="1.4" fill="${INK}"/><path d="M20 -81 l-1 -7 M26 -82 l1 -7" ${k(1.6)}/><circle cx="19" cy="-88" r="1.8" fill="#78350f"/><circle cx="27" cy="-89" r="1.8" fill="#78350f"/><path d="M17 -80 L11 -84 L13 -78Z" fill="#fbbf24" ${k(1.1)}/></g>`);

  // Känguru
  const kangaroo = (x, y, s, fl, b) => G(x, y, s, fl, `
<g>${mov(["0 0", "0 -9", "0 0"], 1.1, b)}
<path d="M-10 -12 Q-26 -8 -32 2 Q-16 2 -6 -4Z" fill="#c2873b" ${k()}/>
<path d="M-9 -20 Q-12 -38 0 -44 Q11 -46 13 -35 Q15 -22 9 -10 Q0 -6 -9 -20Z" fill="#d49a52" ${k()}/><ellipse cx="5" cy="-24" rx="5.6" ry="10" fill="#f3d9a8"/><path d="M0 -26 q4 -1 6 4 q-2 4 -6 3" fill="none" ${k(.9)}/>
<ellipse cx="-3" cy="-11" rx="9" ry="8.4" fill="#c2873b" ${k()}/><path d="M-5 -4 L15 -3 Q18 0 14 0 H-8Z" fill="#c2873b" ${k()}/>
<path d="M9 -35 q6 1 9 6" fill="none" stroke="${INK}" stroke-width="4.4" stroke-linecap="round"/><path d="M9 -35 q6 1 9 6" fill="none" stroke="#d49a52" stroke-width="2.6" stroke-linecap="round"/>
<ellipse cx="6" cy="-49" rx="6.6" ry="5.6" fill="#d49a52" ${k()}/><ellipse cx="13" cy="-47" rx="5.4" ry="3.8" fill="#e8c28a" ${k(1.2)}/><circle cx="17" cy="-48.4" r="1.5" fill="${INK}"/><circle cx="6" cy="-51" r="1.3" fill="${INK}"/>
<path d="M0 -53 L-3 -64 L4 -55Z M7 -54 L8 -65 L12 -54Z" fill="#d49a52" ${k(1.2)}/><path d="M-1.4 -56 L-2.4 -61 L1 -56Z M8 -56 L8.4 -61 L10 -56Z" fill="#f9a8d4"/></g>`);

  // Schwan auf dem Wasser
  const swan = (x, y, s, fl, b) => G(x, y, s, fl, `
<ellipse cx="0" cy="2" rx="22" ry="4" fill="none" stroke="#fff" stroke-width="1.4" opacity=".7"><animate attributeName="rx" values="20;26;20" dur="3s" begin="${b || 0}s" repeatCount="indefinite"/></ellipse>
<g>${mov(["0 0", "0 -1.6", "0 0"], 2.6, b)}
<path d="M-15 -4 Q-18 -11 -9 -9 Q4 -7 10 -10 Q14 -4 9 0 Q-4 3 -15 -4Z" fill="#fff" ${k(1.5)}/><path d="M-12 -8 Q-4 -15 4 -8" fill="#e2e8f0" ${k(1)}/>
<path d="M10 -9 Q20 -10 17 -20 Q15 -27 20 -29" fill="none" stroke="${INK}" stroke-width="6.4" stroke-linecap="round"/><path d="M10 -9 Q20 -10 17 -20 Q15 -27 20 -29" fill="none" stroke="#fff" stroke-width="4.2" stroke-linecap="round"/>
<circle cx="21" cy="-30" r="4.2" fill="#fff" ${k(1.4)}/><path d="M24.4 -30.6 L31 -28.6 L24.6 -27Z" fill="#f97316" ${k(1.1)}/><path d="M23 -32 q2 1 2 3" fill="none" stroke="${INK}" stroke-width="1.6"/><circle cx="21.4" cy="-31" r=".9" fill="${INK}"/></g>`);

  // Schwarzer Panther (Nacht): schleicht, gelbe Augen
  const panther = (x, y, s, fl, b) => G(x, y, s, fl, `
<path d="M-16 -12 Q-30 -12 -32 -2 Q-32 4 -26 3" fill="none" stroke="#334155" stroke-width="5.4" stroke-linecap="round"/><path d="M-16 -12 Q-30 -12 -32 -2 Q-32 4 -26 3" fill="none" stroke="#0b1220" stroke-width="3.6" stroke-linecap="round"><animate attributeName="d" values="M-16 -12 Q-30 -12 -32 -2 Q-32 4 -26 3;M-16 -12 Q-30 -16 -34 -8 Q-36 -2 -30 -2;M-16 -12 Q-30 -12 -32 -2 Q-32 4 -26 3" dur="3s" begin="${b || 0}s" repeatCount="indefinite"/></path>
<path d="M-12 -10 V0 M-6 -10 V0 M10 -10 V0 M16 -10 V0" stroke="#334155" stroke-width="5.6" stroke-linecap="round"/><path d="M-12 -10 V0 M-6 -10 V0 M10 -10 V0 M16 -10 V0" stroke="#0b1220" stroke-width="3.8" stroke-linecap="round"/>
<path d="M-20 -14 Q-20 -24 -6 -23 L12 -23 Q22 -22 20 -14 Q16 -8 0 -8 Q-16 -8 -20 -14Z" fill="#0b1220" stroke="#334155" stroke-width="1.4"/><path d="M-10 -21 Q0 -25 12 -22" fill="none" stroke="#475569" stroke-width="1.2" opacity=".7"/>
<path d="M16 -20 Q20 -22 22 -26" stroke="#0b1220" stroke-width="7" stroke-linecap="round"/>
<circle cx="25" cy="-27" r="7" fill="#0b1220" stroke="#334155" stroke-width="1.4"/><path d="M20 -31 L19 -37 L25 -33Z M30 -32 L32 -38 L26 -34Z" fill="#0b1220" stroke="#334155" stroke-width="1.2"/>
<g><animate attributeName="opacity" values="1;1;1;.1;1;1" dur="5s" begin="${b || 0}s" repeatCount="indefinite"/><ellipse cx="22.6" cy="-28" rx="2.2" ry="1.9" fill="#facc15"/><ellipse cx="28.4" cy="-28.4" rx="2.2" ry="1.9" fill="#facc15"/><path d="M22.6 -29.6 v3 M28.4 -30 v3" stroke="#111" stroke-width="1"/></g><path d="M24 -24 h3 l-1.5 1.8Z" fill="#fda4af"/>`);

  // Krabbe: läuft seitwärts, Scheren hoch
  const crab = (x, y, s, fl, b) => G(x, y, s, fl, `
<path d="M-8 -2 L-13 2 M-5 0 L-9 4 M5 0 L9 4 M8 -2 L13 2" ${k(1.4)} stroke="#dc2626"/>
<path d="M-8 -6 Q-14 -10 -13 -16" fill="none" ${k(2.2)} stroke="#dc2626"/><path d="M8 -6 Q14 -10 13 -16" fill="none" ${k(2.2)} stroke="#dc2626"/>
<g><animateTransform attributeName="transform" type="rotate" values="0 -13 -16;-14 -13 -16;0 -13 -16" dur=".9s" begin="${b || 0}s" repeatCount="indefinite"/><path d="M-13 -16 Q-19 -20 -15 -25 Q-12 -21 -10 -22 Q-8 -19 -13 -16Z" fill="#ef4444" ${k(1.3)}/></g>
<g><animateTransform attributeName="transform" type="rotate" values="0 13 -16;14 13 -16;0 13 -16" dur=".9s" begin="${(b || 0) - .4}s" repeatCount="indefinite"/><path d="M13 -16 Q19 -20 15 -25 Q12 -21 10 -22 Q8 -19 13 -16Z" fill="#ef4444" ${k(1.3)}/></g>
<ellipse cx="0" cy="-5" rx="9.4" ry="6" fill="#ef4444" ${k(1.5)}/><path d="M-3 -10 V-14 M3 -10 V-14" ${k(1.2)} stroke="#dc2626"/><circle cx="-3" cy="-15" r="2" fill="#fff" ${k(1)}/><circle cx="3" cy="-15" r="2" fill="#fff" ${k(1)}/><circle cx="-3" cy="-15" r=".8" fill="${INK}"/><circle cx="3" cy="-15" r=".8" fill="${INK}"/><path d="M-3 -3 Q0 -1 3 -3" fill="none" ${k(1)}/>`);

  // Kamel
  const camel = (x, y, s, fl, b) => G(x, y, s, fl, `
<path d="M-18 -22 Q-24 -18 -22 -8" fill="none" ${k(1.4)}/><path d="M-14 -12 V0 M-7 -12 V0 M10 -12 V0 M17 -12 V0" stroke="#c2873b" stroke-width="5" stroke-linecap="round"/><path d="M-16.5 0 h5 M-9.5 0 h5 M7.5 0 h5 M14.5 0 h5" stroke="#78350f" stroke-width="2.6" stroke-linecap="round"/>
<path d="M-20 -20 Q-20 -30 -12 -30 Q-8 -39 -2 -30 Q4 -30 6 -38 Q12 -40 16 -30 Q22 -28 22 -20 Q22 -12 8 -12 H-8 Q-20 -12 -20 -20Z" fill="#d49a52" ${k()}/>
<g>${rot([-2, 2, -2], 18, -26, 4, b)}<path d="M14 -28 Q24 -34 26 -46 L32 -46 Q28 -32 22 -22Z" fill="#d49a52" ${k()}/><ellipse cx="32" cy="-48" rx="6.4" ry="4.6" fill="#d49a52" ${k(1.4)}/><ellipse cx="37" cy="-46.4" rx="3.4" ry="2.6" fill="#e8c28a" ${k(1)}/><circle cx="31" cy="-50" r="1.1" fill="${INK}"/><path d="M28 -52 l-1 -3 l3 1" fill="#d49a52" ${k(1)}/></g>`);

  // Windmühle: Turm mit Dach, vier drehende Flügel mit Gitter
  const windmill = (x, y, s, dur, sail) => G(x, y, s, 1, `
<path d="M-13 0 L-8 -40 H8 L13 0Z" fill="#fef3c7" ${k()}/><path d="M-10.4 -16 H10.4 M-9.2 -28 H9.2" ${k(.8)} opacity=".5"/><path d="M-5 0 V-9 Q0 -15 5 -9 V0Z" fill="#92400e" ${k(1.2)}/><rect x="-3" y="-30" width="6" height="7" rx="3" fill="#7dd3fc" ${k(1)}/>
<path d="M-11 -40 Q0 -55 11 -40Z" fill="#b91c1c" ${k()}/>
<g transform="translate(0 -42)"><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${dur || 8}s" repeatCount="indefinite"/>${[0, 90, 180, 270].map((a) => `<g transform="rotate(${a})"><path d="M0 0 V-34" stroke="#92400e" stroke-width="2.4"/><path d="M2 -8 H11 V-33 H2Z" fill="${sail || "#fff"}" ${k(1.2)}/><path d="M2 -16 H11 M2 -24 H11 M6.5 -8 V-33" ${k(.7)} opacity=".7"/></g>`).join("")}</g><circle r="3.4" fill="#78350f" ${k(1.2)}/></g>`);

  return { cow, sheep, mole, cat, giraffe, kangaroo, swan, panther, crab, camel, windmill };
});
