// Figuren-Baukasten: setzt eine Figur aus Teilen zusammen (kein Hintergrund, nur die Figur).
// Eine Figur ist ein Text wie "b.0.1.2.0.0.0.1.3" = Haut.Frisur.Haarfarbe.Augen.Mund.Zubehör.Kleidung.Kleidungsfarbe
// Läuft im Browser (window.AVATAR) und auf dem Server (require) - der Server prüft damit nur, was erlaubt ist.
(function (root, f) { if (typeof module === "object" && module.exports) module.exports = f(); else root.AVATAR = f(); })(typeof self !== "undefined" ? self : this, function () {
  const INK = "#1a1523";
  const SKIN = ["#fde2c4", "#f6cfa6", "#e8b484", "#cf9560", "#a06a3c", "#6b4426", "#86d98a", "#93c5fd", "#f9a8d4"];
  const HAIRC = ["#2b1b12", "#5a3825", "#8b5a2b", "#c9a15a", "#f2d27a", "#d9481c", "#e5e7eb", "#1a1523", "#7c3aed", "#0ea5e9", "#ec4899"];
  const TOPC = ["#ef4444", "#f97316", "#facc15", "#22c55e", "#14b8a6", "#3b82f6", "#7c3aed", "#ec4899", "#f1f5f9", "#334155"];
  const NAMES = {
    s: ["Hell", "Hell 2", "Mittel", "Braun", "Dunkel", "Sehr dunkel", "Grün", "Blau", "Rosa"],
    h: ["Kahl", "Kurz", "Lang", "Dutt", "Stachel", "Afro", "Irokese", "Bob", "Locken", "Zöpfe", "Scheitel"],
    e: ["Punkte", "Groß", "Fröhlich", "Müde", "Zwinkern", "Sterne"],
    m: ["Lächeln", "Grinsen", "Offen", "Schief", "Neutral", "Zunge"],
    a: ["Nichts", "Brille", "Sonnenbrille", "Stirnband", "Kappe", "Krone", "Partyhut", "Augenklappe", "Schnurrbart", "Kopfhörer", "Zylinder", "Kopftuch"],
    t: ["T-Shirt", "Kapuzenpulli", "Anzug", "Streifen", "Rüstung", "Heldenumhang", "Latzhose", "Piratenhemd"]
  };
  // Reihenfolge der Zahlen in der Figur
  const KEYS = ["s", "h", "c", "e", "m", "a", "t", "k"];
  const COUNT = { s: SKIN.length, h: NAMES.h.length, c: HAIRC.length, e: NAMES.e.length, m: NAMES.m.length, a: NAMES.a.length, t: NAMES.t.length, k: TOPC.length };
  // Gesperrte Teile: Teil -> Nummer -> [Text, Bedingung]
  const lvl = (s) => 1 + Math.floor(Math.sqrt((s.xp || 0) / 40));
  const LOCK = {
    s: { 6: ["Level 5", (s) => lvl(s) >= 5], 7: ["Level 8", (s) => lvl(s) >= 8], 8: ["10 Siege", (s) => s.wins >= 10] },
    h: { 5: ["Level 3", (s) => lvl(s) >= 3], 6: ["Level 4", (s) => lvl(s) >= 4] },
    c: { 8: ["Level 3", (s) => lvl(s) >= 3], 9: ["Level 6", (s) => lvl(s) >= 6], 10: ["Erster Sieg", (s) => s.wins >= 1] },
    a: { 5: ["Level 10", (s) => lvl(s) >= 10], 7: ["Erster Sieg", (s) => s.wins >= 1], 9: ["Level 4", (s) => lvl(s) >= 4], 10: ["Level 6", (s) => lvl(s) >= 6], 11: ["Serie 5", (s) => s.best >= 5] },
    t: { 4: ["Level 7", (s) => lvl(s) >= 7], 5: ["Serie 5", (s) => s.best >= 5], 7: ["10 Siege", (s) => s.wins >= 10] }
  };
  const RE = /^b(\.\d{1,2}){8}$/;
  const isFig = (a) => typeof a === "string" && RE.test(a);
  const parse = (a) => { const v = String(a).split(".").slice(1).map(Number), o = {}; KEYS.forEach((k, i) => (o[k] = v[i])); return o; };
  const make = (o) => "b." + KEYS.map((k) => o[k] | 0).join(".");
  const DEFAULT = "b.1.1.1.0.0.0.0.5";
  // Prüft eine Figur: unbekannte Zahlen und noch nicht freigeschaltete Teile werden durch 0 ersetzt
  function sanitize(a, st) {
    if (!isFig(a)) return null;
    const o = parse(a);
    for (const k of KEYS) {
      if (!(o[k] >= 0 && o[k] < COUNT[k])) o[k] = 0;
      const l = LOCK[k] && LOCK[k][o[k]];
      if (l && !(st && l[1](st))) o[k] = k === "s" || k === "c" ? 0 : 0;
    }
    return make(o);
  }
  const random = () => make(Object.fromEntries(KEYS.map((k) => [k, k === "s" ? Math.floor(Math.random() * 6) : k === "h" ? Math.floor(Math.random() * 5) + (Math.random() < .5 ? 1 : 0) : k === "c" ? Math.floor(Math.random() * 8) : k === "a" ? [0, 0, 1, 2, 3, 4, 6, 8][Math.floor(Math.random() * 8)] : k === "t" ? [0, 1, 2, 3, 6][Math.floor(Math.random() * 5)] : Math.floor(Math.random() * COUNT[k])])));

  const shade = (hex, a) => { const n = parseInt(hex.slice(1), 16), f = (v) => Math.max(0, Math.min(255, Math.round(v * (1 - a)))); return "#" + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, "0")).join(""); };
  const ST = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
  const eye = (kind, x, side) => {
    switch (kind) {
      case 0: return `<circle cx="${x}" cy="43" r="2.7" fill="${INK}"/>`;
      case 1: return `<ellipse cx="${x}" cy="43" rx="5" ry="6" fill="#fff" ${ST} stroke-width="1.8"/><circle cx="${x + (side ? -1 : 1)}" cy="44" r="2.7" fill="${INK}"/><circle cx="${x + (side ? -2 : 0)}" cy="42" r="1" fill="#fff"/>`;
      case 2: return `<path d="M${x - 5} 45 Q${x} 38 ${x + 5} 45" fill="none" ${ST}/>`;
      case 3: return `<path d="M${x - 5} 43 H${x + 5}" fill="none" ${ST}/><path d="M${x - 4} 43 Q${x} 48 ${x + 4} 43Z" fill="#fff" ${ST} stroke-width="1.4"/>`;
      case 4: return side ? `<path d="M${x - 5} 45 Q${x} 38 ${x + 5} 45" fill="none" ${ST}/>` : `<circle cx="${x}" cy="43" r="2.7" fill="${INK}"/>`;
      default: return `<path d="M${x} 37 L${x + 1.9} 41.2 L${x + 6} 41.8 L${x + 3} 44.8 L${x + 3.7} 49 L${x} 46.9 L${x - 3.7} 49 L${x - 3} 44.8 L${x - 6} 41.8 L${x - 1.9} 41.2Z" fill="#facc15" ${ST} stroke-width="1.5"/>`;
    }
  };
  const mouth = (k) => [
    `<path d="M43 52 Q50 60 57 52" fill="none" ${ST}/>`,
    `<path d="M41 51 Q50 64 59 51Z" fill="#fff" ${ST}/><path d="M44 53.4 H56" stroke="${INK}" stroke-width="1.2"/>`,
    `<ellipse cx="50" cy="56" rx="5" ry="6" fill="#7f1d1d" ${ST}/><ellipse cx="50" cy="59" rx="3" ry="2" fill="#f87171"/>`,
    `<path d="M43 55 Q51 57 58 50" fill="none" ${ST}/>`,
    `<path d="M44 54 H56" fill="none" ${ST}/>`,
    `<path d="M43 52 Q50 60 57 52" fill="none" ${ST}/><path d="M47.5 57 Q50 66 53.5 57Z" fill="#f472b6" ${ST} stroke-width="1.6"/>`
  ][k];
  // Haare: {back: hinter dem Kopf, front: vor dem Kopf}
  const hair = (k, c) => {
    const f = (d) => `<path d="${d}" fill="${c}" ${ST}/>`, o = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${ST}/>`;
    const short = "M25 42 C22 12 78 12 75 42 C70 30 62 26 50 26 C38 26 30 30 25 42Z";
    switch (k) {
      case 0: return { back: "", front: "" };
      case 1: return { back: "", front: f(short) };
      case 2: return { back: f("M24 40 C18 8 82 8 76 40 L82 82 Q50 90 18 82Z"), front: f("M25 40 C24 13 76 13 75 40 C66 27 40 24 25 40Z") };
      case 3: return { back: o(50, 13, 9), front: f(short) };
      case 4: return { back: "", front: f("M24 40 L22 20 L33 27 L36 8 L46 23 L55 6 L62 23 L73 12 L76 40 C70 29 60 26 50 26 C40 26 30 29 24 40Z") };
      case 5: return { back: o(50, 32, 31), front: "" };
      case 6: return { back: "", front: f("M42 25 L38 8 L46 14 L50 1 L54 14 L62 8 L58 25Z") };
      case 7: return { back: f("M22 46 C18 6 82 6 78 46 L79 66 Q50 71 21 66Z"), front: f("M25 38 C26 14 74 14 75 38 C60 28 40 28 25 38Z") };
      case 8: return { back: [[30, 30, 9], [41, 20, 9], [52, 16, 9], [63, 20, 9], [72, 30, 9], [24, 42, 8], [77, 42, 8], [35, 28, 8], [66, 28, 8]].map((v) => o(...v)).join(""), front: "" };
      case 9: return { back: o(20, 54, 8) + o(80, 54, 8), front: f(short) };
      default: return { back: "", front: f("M24 42 C19 10 81 8 76 40 C73 27 61 21 45 24 C36 26 29 33 24 42Z") };
    }
  };
  const top = (k, col) => {
    const dk = shade(col, .22), body = "M14 100 Q16 70 38 66 L62 66 Q84 70 86 100Z";
    const b = (d, fill) => `<path d="${d}" fill="${fill || col}" ${ST}/>`;
    switch (k) {
      case 0: return { back: "", body: b(body) + `<path d="M40 66 Q50 76 60 66" fill="none" ${ST}/>` };
      case 1: return { back: "", body: b(body) + b("M34 66 Q50 82 66 66 Q66 60 50 60 Q34 60 34 66Z", dk) + `<path d="M50 78 V92" stroke="${INK}" stroke-width="2"/><path d="M30 92 H44 M56 92 H70" stroke="${INK}" stroke-width="2" fill="none"/>` };
      case 2: return { back: "", body: b(body, "#1e293b") + b("M42 66 L50 90 L58 66Z", "#f8fafc") + b("M47 70 L50 90 L53 70Z", col) + b("M42 66 L50 74 L58 66", "none") };
      case 3: return { back: "", body: b(body) + `<clipPath id="stc"><path d="${body}"/></clipPath><g clip-path="url(#stc)"><rect x="0" y="76" width="100" height="5" fill="${dk}"/><rect x="0" y="86" width="100" height="5" fill="${dk}"/><rect x="0" y="96" width="100" height="5" fill="${dk}"/></g>` + b(body, "none") + `<path d="M40 66 Q50 74 60 66" fill="none" ${ST}/>` };
      case 4: return { back: "", body: b(body, "#94a3b8") + b("M30 72 Q50 66 70 72 L66 88 Q50 92 34 88Z", "#cbd5e1") + `<circle cx="34" cy="80" r="1.8" fill="${INK}"/><circle cx="66" cy="80" r="1.8" fill="${INK}"/><circle cx="50" cy="84" r="1.8" fill="${INK}"/>` };
      case 5: return { back: b("M20 100 L26 68 L74 68 L80 100Z", "#dc2626"), body: b(body, col) + b("M50 76 L53 83 L61 84 L55 89 L57 97 L50 93 L43 97 L45 89 L39 84 L47 83Z", "#facc15") };
      case 6: return { back: "", body: b(body, "#f8fafc") + b("M32 100 L34 76 L66 76 L68 100Z", col) + b("M34 76 L36 66 M66 76 L64 66", "none") + `<circle cx="38" cy="82" r="1.8" fill="#facc15"/><circle cx="62" cy="82" r="1.8" fill="#facc15"/>` };
      default: return { back: "", body: b(body, "#f8fafc") + b("M42 66 L50 86 L58 66Z", "#e2e8f0") + `<path d="M47 70 L53 74 M47 75 L53 79 M47 80 L53 84" stroke="${INK}" stroke-width="1.6" fill="none"/><path d="M14 100 Q16 70 38 66" fill="none" stroke="${col}" stroke-width="0"/>` };
    }
  };
  const acc = (k, hc) => {
    const f = (d, fill, extra) => `<path d="${d}" fill="${fill}" ${ST} ${extra || ""}/>`;
    switch (k) {
      case 1: return { face: `<circle cx="41" cy="43" r="7" fill="rgba(186,230,253,.35)" ${ST} stroke-width="2"/><circle cx="59" cy="43" r="7" fill="rgba(186,230,253,.35)" ${ST} stroke-width="2"/><path d="M48 43 H52" ${ST} fill="none"/>`, head: "" };
      case 2: return { face: `<path d="M33 38 H48 V47 Q41 51 33 47Z M52 38 H67 V47 Q59 51 52 47Z" fill="#111827" ${ST} stroke-width="2"/><path d="M48 40 H52" ${ST} fill="none"/>`, head: "" };
      case 3: return { face: "", head: f("M27 32 Q50 24 73 32 L73 38 Q50 30 27 38Z", "#ef4444") };
      case 4: return { face: "", head: f("M25 34 C24 12 76 12 75 34Z", "#3b82f6") + f("M45 33 H86 Q86 38 78 38 H45Z", "#1d4ed8") };
      case 5: return { face: "", head: f("M30 24 L28 8 L39 16 L50 4 L61 16 L72 8 L70 24Z", "#facc15") + `<circle cx="50" cy="12" r="2.2" fill="#ef4444"/>` };
      case 6: return { face: "", head: f("M36 22 L50 5 L64 22Z", "#ec4899") + `<circle cx="50" cy="5" r="3.2" fill="#facc15" ${ST} stroke-width="1.5"/><path d="M40 14 L60 14" stroke="#facc15" stroke-width="3"/>` };
      case 7: return { face: f("M60 38 H68 L66 48 H60Z", "#111827") + `<path d="M26 34 L60 40" stroke="${INK}" stroke-width="2" fill="none"/>`, head: "" };
      case 8: return { face: f("M38 50 Q44 46 50 49 Q56 46 62 50 Q56 56 50 52 Q44 56 38 50Z", hc), head: "" };
      case 9: return { face: "", head: `<path d="M26 42 C24 12 76 12 74 42" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M26 42 C24 12 76 12 74 42" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/><rect x="19" y="38" width="9" height="16" rx="4" fill="#ef4444" ${ST}/><rect x="72" y="38" width="9" height="16" rx="4" fill="#ef4444" ${ST}/>` };
      case 10: return { face: "", head: f("M30 26 H70 V30 Q50 34 30 30Z", "#1e293b") + f("M36 26 V6 H64 V26Z", "#1e293b") + `<path d="M36 22 H64" stroke="#ef4444" stroke-width="3"/>` };
      case 11: return { face: "", head: f("M25 34 C24 12 76 12 75 34 Q50 26 25 34Z", "#dc2626") + `<circle cx="38" cy="26" r="2" fill="#fff"/><circle cx="52" cy="22" r="2" fill="#fff"/><circle cx="64" cy="28" r="2" fill="#fff"/>` + f("M72 32 L84 40 L74 42Z", "#dc2626") };
      default: return { face: "", head: "" };
    }
  };
  // Zeichnet die Figur als SVG. 'a' ist ein Figurtext oder ein Teile-Objekt.
  function svg(a) {
    const o = typeof a === "string" ? parse(isFig(a) ? a : DEFAULT) : a;
    const skin = SKIN[o.s] || SKIN[0], hc = HAIRC[o.c] || HAIRC[0], tc = TOPC[o.k] || TOPC[0];
    const hs = hair(o.h, hc), tp = top(o.t, tc), ac = acc(o.a, hc), dk = shade(skin, .16);
    const ears = `<ellipse cx="28" cy="46" rx="4" ry="5" fill="${skin}" ${ST} stroke-width="2"/><ellipse cx="72" cy="46" rx="4" ry="5" fill="${skin}" ${ST} stroke-width="2"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" aria-hidden="true">` +
      tp.back + hs.back +
      `<path d="M43 56 H57 V70 H43Z" fill="${dk}" ${ST}/>` + tp.body +
      ears + `<ellipse cx="50" cy="42" rx="22" ry="23" fill="${skin}" ${ST}/>` +
      `<ellipse cx="35" cy="52" rx="4" ry="2.6" fill="#f472b6" opacity=".35"/><ellipse cx="65" cy="52" rx="4" ry="2.6" fill="#f472b6" opacity=".35"/>` +
      eye(o.e, 41, 1) + eye(o.e, 59, 0) + mouth(o.m) + ac.face + hs.front + ac.head + `</svg>`;
  }
  return { SKIN, HAIRC, TOPC, NAMES, KEYS, COUNT, LOCK, DEFAULT, isFig, parse, make, sanitize, random, svg };
});
