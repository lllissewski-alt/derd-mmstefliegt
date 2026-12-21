// Figuren-Baukasten: setzt eine Figur aus Teilen zusammen (kein Hintergrund, nur die Figur).
// Eine Figur ist ein Text wie "b.0.1.2.0.0.0.1.3" = Haut.Frisur.Haarfarbe.Augen.Mund.Zubehör.Kleidung.Kleidungsfarbe
// Läuft im Browser (window.AVATAR) und auf dem Server (require) - der Server prüft damit nur, was erlaubt ist.
(function (root, f) { if (typeof module === "object" && module.exports) module.exports = f(); else root.AVATAR = f(); })(typeof self !== "undefined" ? self : this, function () {
  const INK = "#1a1523";
  const SKIN = ["#fde2c4", "#f6cfa6", "#e8b484", "#cf9560", "#a06a3c", "#6b4426", "#86d98a", "#93c5fd", "#f9a8d4", "#b6c3d4", "#e9edf5"];
  const HAIRC = ["#2b1b12", "#5a3825", "#8b5a2b", "#c9a15a", "#f2d27a", "#d9481c", "#e5e7eb", "#1a1523", "#7c3aed", "#0ea5e9", "#ec4899"];
  const TOPC = ["#ef4444", "#f97316", "#facc15", "#22c55e", "#14b8a6", "#3b82f6", "#7c3aed", "#ec4899", "#f1f5f9", "#334155", "#92400e", "#94a3b8"];
  const NAMES = {
    s: ["Hell", "Hell 2", "Mittel", "Braun", "Dunkel", "Sehr dunkel", "Grün", "Blau", "Rosa"],
    h: ["Kahl", "Kurz", "Lang", "Dutt", "Stachel", "Afro", "Irokese", "Bob", "Locken", "Zöpfe", "Scheitel"],
    e: ["Punkte", "Groß", "Fröhlich", "Müde", "Zwinkern", "Sterne", "LED"],
    m: ["Lächeln", "Grinsen", "Offen", "Schief", "Neutral", "Zunge", "Gitter", "Vampir"],
    a: ["Nichts", "Brille", "Sonnenbrille", "Stirnband", "Kappe", "Krone", "Partyhut", "Augenklappe", "Schnurrbart", "Kopfhörer", "Zylinder", "Kopftuch", "Cowboyhut", "Zaubererhut", "Kochmütze", "Ritterhelm", "Piratenhut", "Wikingerhelm", "Astronautenhelm", "Ninjamaske", "Detektivhut", "Clownsnase", "Roboterantenne", "Alienfühler", "Heldenmaske"],
    t: ["T-Shirt", "Kapuzenpulli", "Anzug", "Streifen", "Rüstung", "Heldenumhang", "Latzhose", "Piratenhemd", "Sheriffweste", "Zaubermantel", "Astronautenanzug", "Ninja-Anzug", "Kochjacke", "Piratenmantel", "Königsmantel", "Detektivmantel", "Wikingerfell", "Roboterkörper", "Vampirumhang", "Clownskragen"]
  };
  // Reihenfolge der Zahlen in der Figur
  const KEYS = ["s", "h", "c", "e", "m", "a", "t", "k"];
  const COUNT = { s: SKIN.length, h: NAMES.h.length, c: HAIRC.length, e: NAMES.e.length, m: NAMES.m.length, a: NAMES.a.length, t: NAMES.t.length, k: TOPC.length };
  const lvl = (s) => 1 + Math.floor(Math.sqrt((s.xp || 0) / 40));
  // Fertige Figuren (ohne Hintergrund). cfg = Haut.Frisur.Haarfarbe.Augen.Mund.Zubehör.Kleidung.Kleidungsfarbe
  const PRESETS = [
    { id: "cowboy", name: "Cowboy", cfg: [2, 1, 1, 0, 3, 12, 8, 10] },
    { id: "ninja", name: "Ninja", cfg: [2, 0, 7, 0, 0, 19, 11, 9] },
    { id: "koch", name: "Koch", cfg: [1, 1, 0, 2, 1, 14, 12, 8] },
    { id: "clown", name: "Clown", cfg: [0, 8, 10, 1, 1, 21, 19, 5] },
    { id: "zauberer", name: "Zauberer", cfg: [1, 2, 6, 1, 0, 13, 9, 6], lock: ["Level 3", (s) => lvl(s) >= 3] },
    { id: "detektiv", name: "Detektiv", cfg: [2, 10, 1, 1, 4, 20, 15, 0], lock: ["Level 4", (s) => lvl(s) >= 4] },
    { id: "ritter", name: "Ritter", cfg: [1, 0, 0, 0, 0, 15, 4, 0], lock: ["Level 5", (s) => lvl(s) >= 5] },
    { id: "vampir", name: "Vampir", cfg: [10, 10, 7, 3, 7, 0, 18, 0], lock: ["Level 6", (s) => lvl(s) >= 6] },
    { id: "astronaut", name: "Astronaut", cfg: [1, 0, 0, 1, 0, 18, 10, 8], lock: ["Level 7", (s) => lvl(s) >= 7] },
    { id: "pirat", name: "Pirat", cfg: [3, 0, 7, 4, 1, 16, 13, 0], lock: ["Erster Sieg", (s) => s.wins >= 1] },
    { id: "roboter", name: "Roboter", cfg: [9, 0, 0, 6, 6, 22, 17, 11], lock: ["Level 9", (s) => lvl(s) >= 9] },
    { id: "koenig", name: "König", cfg: [1, 7, 6, 0, 0, 5, 14, 0], lock: ["Level 10", (s) => lvl(s) >= 10] },
    { id: "wikinger", name: "Wikinger", cfg: [2, 2, 5, 0, 1, 17, 16, 0], lock: ["10 Siege", (s) => s.wins >= 10] },
    { id: "alien", name: "Alien", cfg: [6, 0, 0, 1, 2, 23, 0, 3], lock: ["Serie 5", (s) => s.best >= 5] },
    { id: "superheld", name: "Superheld", cfg: [2, 4, 7, 0, 0, 24, 5, 5], lock: ["Perfekte Runde", (s) => s.perfect >= 1] }
  ];
  const PRE = Object.fromEntries(PRESETS.map((p) => [p.id, p]));
  const isFig = (a) => typeof a === "string" && /^p\.[a-z]+$/.test(a) && !!PRE[a.slice(2)];
  const parse = (a) => { const v = isFig(a) ? PRE[a.slice(2)].cfg : [], o = {}; KEYS.forEach((k, i) => (o[k] = v[i] | 0)); return o; };
  const DEFAULT = "p.cowboy";
  const lockOf = (id) => (PRE[id] && PRE[id].lock) || null;
  const presetLock = (a, st) => { const l = isFig(a) && lockOf(a.slice(2)); return l && !(st && l[1](st)) ? l[0] : ""; };
  // Prüft eine Figur: unbekannte oder noch nicht freigeschaltete werden zum Standard
  function sanitize(a, st) { return isFig(a) && !presetLock(a, st) ? a : DEFAULT; }
  const shade = (hex, a) => { const n = parseInt(hex.slice(1), 16), f = (v) => Math.max(0, Math.min(255, Math.round(v * (1 - a)))); return "#" + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, "0")).join(""); };
  const ST = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
  const eye = (kind, x, side) => {
    switch (kind) {
      case 0: return `<circle cx="${x}" cy="43" r="2.7" fill="${INK}"/>`;
      case 1: return `<ellipse cx="${x}" cy="43" rx="5" ry="6" fill="#fff" ${ST} stroke-width="1.8"/><circle cx="${x + (side ? -1 : 1)}" cy="44" r="2.7" fill="${INK}"/><circle cx="${x + (side ? -2 : 0)}" cy="42" r="1" fill="#fff"/>`;
      case 2: return `<path d="M${x - 5} 45 Q${x} 38 ${x + 5} 45" fill="none" ${ST}/>`;
      case 3: return `<path d="M${x - 5} 43 H${x + 5}" fill="none" ${ST}/><path d="M${x - 4} 43 Q${x} 48 ${x + 4} 43Z" fill="#fff" ${ST} stroke-width="1.4"/>`;
      case 4: return side ? `<path d="M${x - 5} 45 Q${x} 38 ${x + 5} 45" fill="none" ${ST}/>` : `<circle cx="${x}" cy="43" r="2.7" fill="${INK}"/>`;
      case 6: return `<rect x="${x - 4.5}" y="39" width="9" height="8" rx="2" fill="#22d3ee" ${ST} stroke-width="1.8"/>`;
      default: return `<path d="M${x} 37 L${x + 1.9} 41.2 L${x + 6} 41.8 L${x + 3} 44.8 L${x + 3.7} 49 L${x} 46.9 L${x - 3.7} 49 L${x - 3} 44.8 L${x - 6} 41.8 L${x - 1.9} 41.2Z" fill="#facc15" ${ST} stroke-width="1.5"/>`;
    }
  };
  const mouth = (k) => [
    `<path d="M43 52 Q50 60 57 52" fill="none" ${ST}/>`,
    `<path d="M41 51 Q50 64 59 51Z" fill="#fff" ${ST}/><path d="M44 53.4 H56" stroke="${INK}" stroke-width="1.2"/>`,
    `<ellipse cx="50" cy="56" rx="5" ry="6" fill="#7f1d1d" ${ST}/><ellipse cx="50" cy="59" rx="3" ry="2" fill="#f87171"/>`,
    `<path d="M43 55 Q51 57 58 50" fill="none" ${ST}/>`,
    `<path d="M44 54 H56" fill="none" ${ST}/>`,
    `<path d="M43 52 Q50 60 57 52" fill="none" ${ST}/><path d="M47.5 57 Q50 66 53.5 57Z" fill="#f472b6" ${ST} stroke-width="1.6"/>`,
    `<rect x="42" y="51" width="16" height="8" rx="2" fill="#e2e8f0" ${ST} stroke-width="1.8"/><path d="M46 51 V59 M50 51 V59 M54 51 V59" stroke="${INK}" stroke-width="1.2"/>`,
    `<path d="M43 52 Q50 60 57 52" fill="none" ${ST}/><path d="M45 53.4 L46.6 59 L48.4 54.6Z M51.6 54.6 L53.4 59 L55 53.4Z" fill="#fff" ${ST} stroke-width="1.2"/>`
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
      case 8: return { back: "", body: b(body, "#f8fafc") + b("M22 100 Q24 74 40 68 L45 72 L45 100Z", col) + b("M78 100 Q76 74 60 68 L55 72 L55 100Z", col) + b("M33 80 L35 84 L39.5 84.5 L36 87.5 L37 92 L33 89.6 L29 92 L30 87.5 L26.5 84.5 L31 84Z", "#facc15") + `<path d="M42 66 L50 76 L58 66" fill="none" ${ST}/>` };
      case 9: return { back: "", body: b(body, col) + b("M36 66 Q50 76 64 66 Q64 60 50 60 Q36 60 36 66Z", dk) + [[30, 82], [66, 78], [44, 92], [58, 90], [26, 94]].map(([x, y]) => `<path d="M${x} ${y - 3} L${x + 1} ${y - 1} L${x + 3} ${y} L${x + 1} ${y + 1} L${x} ${y + 3} L${x - 1} ${y + 1} L${x - 3} ${y} L${x - 1} ${y - 1}Z" fill="#facc15"/>`).join("") };
      case 10: return { back: "", body: b(body, "#f8fafc") + `<ellipse cx="50" cy="68" rx="17" ry="5" fill="#cbd5e1" ${ST}/><rect x="40" y="80" width="20" height="12" rx="3" fill="#e2e8f0" ${ST} stroke-width="1.8"/><circle cx="45" cy="86" r="2" fill="#ef4444"/><circle cx="55" cy="86" r="2" fill="#22c55e"/><rect x="22" y="82" width="9" height="6" fill="#3b82f6"/><rect x="69" y="82" width="9" height="6" fill="#ef4444"/>` };
      case 11: return { back: "", body: b(body, "#111827") + `<path d="M22 84 H78" stroke="#ef4444" stroke-width="5"/><path d="M40 66 L60 92 M60 66 L40 92" stroke="#334155" stroke-width="2.4" fill="none"/>` };
      case 12: return { back: "", body: b(body, "#fff") + `<path d="M50 66 V100" stroke="${INK}" stroke-width="1.6"/>` + [[43, 78], [43, 88], [57, 78], [57, 88]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#94a3b8" ${ST} stroke-width="1"/>`).join("") + b("M42 66 L50 74 L58 66Z", "#ef4444") };
      case 13: return { back: "", body: b(body, col) + b("M42 66 L50 90 L58 66Z", "#f8fafc") + `<circle cx="36" cy="84" r="2.2" fill="#facc15"/><circle cx="64" cy="84" r="2.2" fill="#facc15"/><path d="M16 94 H84" stroke="#111827" stroke-width="4"/><rect x="45" y="90" width="10" height="8" rx="1" fill="#facc15" ${ST} stroke-width="1.6"/>` };
      case 14: return { back: b("M18 100 L22 60 L78 60 L82 100Z", dk), body: b(body, col) + b("M22 74 Q50 62 78 74 L74 84 Q50 74 26 84Z", "#f8fafc") + [[34, 77], [46, 74], [58, 74], [68, 78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="${INK}"/>`).join("") + `<path d="M34 86 Q50 98 66 86" fill="none" stroke="#facc15" stroke-width="3"/>` };
      case 15: return { back: "", body: b(body, "#d6c7a1") + b("M40 66 L50 84 L36 80Z", "#bda978") + b("M60 66 L50 84 L64 80Z", "#bda978") + `<path d="M16 90 H84" stroke="#78350f" stroke-width="4"/><circle cx="50" cy="92" r="1.8" fill="#78350f"/><circle cx="50" cy="98" r="1.8" fill="#78350f"/>` };
      case 16: return { back: "", body: b(body, "#92400e") + b("M22 70 Q36 62 50 66 Q64 62 78 70 L72 80 Q50 70 28 80Z", "#d1d5db") + `<path d="M16 92 H84" stroke="#451a03" stroke-width="4"/><rect x="44" y="88" width="12" height="8" rx="1" fill="#facc15" ${ST} stroke-width="1.6"/>` };
      case 17: return { back: "", body: b(body, "#94a3b8") + `<rect x="34" y="76" width="32" height="18" rx="4" fill="#e2e8f0" ${ST} stroke-width="1.8"/><circle cx="42" cy="85" r="2.8" fill="#ef4444"/><circle cx="50" cy="85" r="2.8" fill="#facc15"/><circle cx="58" cy="85" r="2.8" fill="#22c55e"/>` };
      case 18: return { back: b("M14 100 L20 54 L80 54 L86 100Z", "#111827") + b("M28 56 L50 72 L72 56 L72 66 L50 80 L28 66Z", "#b91c1c"), body: b(body, "#1e293b") + b("M42 66 L50 86 L58 66Z", "#f8fafc") + `<path d="M50 66 V100" stroke="${INK}" stroke-width="1.6"/>` };
      case 19: return { back: "", body: b(body, col) + [[30, 84], [44, 92], [62, 86], [72, 94], [38, 76]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3" fill="${["#facc15", "#22d3ee", "#fff", "#f472b6", "#22c55e"][i]}"/>`).join("") + [24, 36, 50, 64, 76].map((x, i) => `<circle cx="${x}" cy="68" r="6" fill="${["#ef4444", "#facc15", "#22c55e", "#3b82f6", "#ec4899"][i]}" ${ST} stroke-width="1.8"/>`).join("") };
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
      case 12: return { face: "", head: f("M14 34 Q50 46 86 34 Q76 27 50 28 Q24 27 14 34Z", "#a16207") + f("M31 30 C29 8 71 8 69 30 Q50 26 31 30Z", "#ca8a04") + `<path d="M31 27 Q50 31 69 27" stroke="#78350f" stroke-width="3" fill="none"/><path d="M42 12 Q50 17 58 12" fill="none" stroke="${INK}" stroke-width="1.6"/>` };
      case 13: return { face: "", head: `<ellipse cx="50" cy="31" rx="28" ry="5" fill="#5b21b6" ${ST}/>` + f("M29 30 Q44 20 51 4 Q56 20 71 30 Q50 34 29 30Z", "#6d28d9") + `<path d="M50 16 L51.6 20 L56 20.4 L52.6 23 L53.6 27 L50 24.8 L46.4 27 L47.4 23 L44 20.4 L48.4 20Z" fill="#facc15"/>` };
      case 14: return { face: "", head: f("M32 31 H68 V25 Q75 23 72 14 Q66 4 58 8 Q50 0 42 8 Q34 4 28 14 Q25 23 32 25Z", "#fff") + `<path d="M32 28 H68" stroke="${INK}" stroke-width="1.6"/>` };
      case 15: return { face: "", head: f("M50 14 Q57 0 72 4 Q64 9 58 16Z", "#ef4444") + f("M25 40 C23 8 77 8 75 40 L68 40 L68 30 Q50 22 32 30 L32 40Z", "#94a3b8") + `<path d="M50 14 V28" stroke="${INK}" stroke-width="2"/>` };
      case 16: return { face: "", head: f("M14 35 Q50 24 86 35 L78 20 Q50 8 22 20Z", "#111827") + `<circle cx="50" cy="22" r="3.6" fill="#fff"/><path d="M45 27 L55 31 M55 27 L45 31" stroke="#fff" stroke-width="1.6"/>` };
      case 17: return { head: f("M28 26 Q12 24 10 8 Q22 14 31 19Z", "#f1f5f9") + f("M72 26 Q88 24 90 8 Q78 14 69 19Z", "#f1f5f9") + f("M26 37 C26 12 74 12 74 37 Q50 30 26 37Z", "#94a3b8") + `<path d="M26 33 Q50 27 74 33" stroke="${INK}" stroke-width="2.4" fill="none"/>`, face: "" };
      case 18: return { face: "", head: `<circle cx="50" cy="42" r="31" fill="rgba(186,230,253,.22)" stroke="#e2e8f0" stroke-width="3.4"/><path d="M29 30 Q35 19 46 16" stroke="#fff" opacity=".85" stroke-width="3" fill="none" stroke-linecap="round"/>` };
      case 19: return { face: f("M28 49 Q50 43 72 49 L72 62 Q50 74 28 62Z", "#111827"), head: f("M26 31 H74 V38 H26Z", "#111827") + f("M74 33 L89 27 L85 38Z", "#111827") };
      case 20: return { face: "", head: f("M16 35 Q50 43 84 35 Q74 30 50 31 Q26 30 16 35Z", "#78716c") + f("M32 32 C30 14 70 14 68 32 Q50 28 32 32Z", "#a8a29e") + `<path d="M32 29 Q50 33 68 29" stroke="#44403c" stroke-width="3" fill="none"/>` };
      case 21: return { face: `<circle cx="50" cy="48" r="4.4" fill="#ef4444" ${ST} stroke-width="1.8"/>`, head: "" };
      case 22: return { face: "", head: `<path d="M50 20 V8" ${ST} fill="none"/><circle cx="50" cy="6" r="3.6" fill="#ef4444" ${ST} stroke-width="1.8"/><circle cx="29" cy="36" r="1.8" fill="#64748b"/><circle cx="71" cy="36" r="1.8" fill="#64748b"/>` };
      case 23: return { face: "", head: `<path d="M41 21 Q36 10 31 6 M59 21 Q64 10 69 6" ${ST} fill="none"/><circle cx="31" cy="6" r="3.4" fill="#a3e635" ${ST} stroke-width="1.8"/><circle cx="69" cy="6" r="3.4" fill="#a3e635" ${ST} stroke-width="1.8"/>` };
      case 24: return { face: f("M29 38 H71 Q74 48 64 49 Q56 49 50 45 Q44 49 36 49 Q26 48 29 38Z", "#1d4ed8") + `<ellipse cx="41" cy="43" rx="4.2" ry="3" fill="#fff"/><ellipse cx="59" cy="43" rx="4.2" ry="3" fill="#fff"/><circle cx="41.6" cy="43" r="1.8" fill="${INK}"/><circle cx="58.4" cy="43" r="1.8" fill="${INK}"/>`, head: "" };
      default: return { face: "", head: "" };
    }
  };
  // Zeichnet die Figur als SVG. 'a' ist ein Figurtext oder ein Teile-Objekt.
  function svg(a) {
    const o = typeof a === "string" ? parse(isFig(a) ? a : DEFAULT) : a; // a: Figur-Kennung oder Teile-Objekt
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
  return { SKIN, HAIRC, TOPC, NAMES, KEYS, COUNT, PRESETS, DEFAULT, isFig, parse, presetLock, sanitize, svg };
});
