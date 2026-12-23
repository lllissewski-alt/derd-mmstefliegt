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
    { id: "cowboy", name: "Cowboy", cfg: [0, 0, 0, 0, 0, 0, 0, 0] },
    { id: "ninja", name: "Ninja", cfg: [0, 0, 0, 0, 0, 0, 0, 0] },
    { id: "koch", name: "Koch", cfg: [0, 0, 0, 0, 0, 0, 0, 0] },
    { id: "clown", name: "Clown", cfg: [0, 0, 0, 0, 0, 0, 0, 0] },
    { id: "tueftler", name: "Tüftler", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["Level 3", (s) => lvl(s) >= 3] },
    { id: "zauberer", name: "Zauberer", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["Level 4", (s) => lvl(s) >= 4] },
    { id: "detektiv", name: "Detektiv", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["Level 5", (s) => lvl(s) >= 5] },
    { id: "kobold", name: "Waldkobold", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["Level 6", (s) => lvl(s) >= 6] },
    { id: "ritter", name: "Ritter", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["Level 7", (s) => lvl(s) >= 7] },
    { id: "maulwurf", name: "Maulwurf", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["Level 8", (s) => lvl(s) >= 8] },
    { id: "vampir", name: "Vampir", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["Level 9", (s) => lvl(s) >= 9] },
    { id: "astronaut", name: "Astronaut", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["Level 10", (s) => lvl(s) >= 10] },
    { id: "nachtwandler", name: "Nachtwandler", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["Level 11", (s) => lvl(s) >= 11] },
    { id: "pirat", name: "Pirat", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["Erster Sieg", (s) => s.wins >= 1] },
    { id: "roboter", name: "Roboter", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["Level 13", (s) => lvl(s) >= 13] },
    { id: "koenig", name: "König", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["Level 14", (s) => lvl(s) >= 14] },
    { id: "drache", name: "Drache", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["Level 15", (s) => lvl(s) >= 15] },
    { id: "wikinger", name: "Wikinger", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["10 Siege", (s) => s.wins >= 10] },
    { id: "fuchs", name: "Schal-Fuchs", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["5 Siege", (s) => s.wins >= 5] },
    { id: "alien", name: "Alien", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["Serie 5", (s) => s.best >= 5] },
    { id: "superheld", name: "Superheld", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["Perfekte Runde", (s) => s.perfect >= 1] },
    { id: "eule", name: "Eule", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["Serie 8", (s) => s.best >= 8] },
    { id: "quarz", name: "Quarz-Krieger", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["Level 10", (s) => lvl(s) >= 10] },
    { id: "silber", name: "Silber-Krieger", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["Level 50", (s) => lvl(s) >= 50] },
    { id: "gold", name: "Gold-Krieger", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["Level 100", (s) => lvl(s) >= 100] },
    { id: "krieger", name: "Schwarzer Krieger", cfg: [0, 0, 0, 0, 0, 0, 0, 0], lock: ["Level 150", (s) => lvl(s) >= 150] }
  ];


  // ---- Handgezeichnete Figuren im flachen Stil (große Köpfe, Punktaugen, keine dicke Umrandung) ----
  const K = "#1a1523", SK = "#f6c9a0";
  const eyes = (y = 44, dx = 8, r = 2.3) => `<circle cx="${50 - dx}" cy="${y}" r="${r}" fill="${K}"/><circle cx="${50 + dx}" cy="${y}" r="${r}" fill="${K}"/>`;
  const smile = (y = 53, w = 5) => `<path d="M${50 - w} ${y} Q50 ${y + 5} ${50 + w} ${y}" fill="none" stroke="${K}" stroke-width="1.8" stroke-linecap="round"/>`;
  const blush = (y = 51) => `<circle cx="35" cy="${y}" r="3.4" fill="#f472b6" opacity=".35"/><circle cx="65" cy="${y}" r="3.4" fill="#f472b6" opacity=".35"/>`;
  const body = (c, c2) => `<path d="M20 100 Q22 68 50 65 Q78 68 80 100Z" fill="${c}"/>` + (c2 ? `<path d="M42 66 L50 80 L58 66Z" fill="${c2}"/>` : "");
  const head = (sk = SK) => `<circle cx="29" cy="46" r="4.5" fill="${sk}"/><circle cx="71" cy="46" r="4.5" fill="${sk}"/><circle cx="50" cy="42" r="21" fill="${sk}"/>`;
  const face = (m) => eyes() + (m || smile()) + blush();
  const W = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${inner}</svg>`;
  // Krieger-Götter (ohne Helm): Locken, markantes Gesicht, Speer und Schild in Gold. p = Farben.
  const WAR = (p) => {
    const f = (n) => Math.round(n * 10) / 10, G = "#e0aa2a", G2 = "#8a5d0c", GL = "#fff0a8";
    const K = p.k || "w", sd = (a, b) => `<stop offset="${a}" stop-color="${b}"/>`;
    const defs = `<defs><radialGradient id="wf${K}" cx=".42" cy=".3" r=".9">${sd(0, p.hl)}${sd(.3, p.s)}${sd(1, p.s2)}</radialGradient><linearGradient id="wt${K}" x1="0" y1="0" x2="1" y2="1">${sd(0, p.hl)}${sd(.4, p.s)}${sd(1, p.s2)}</linearGradient><linearGradient id="wh${K}" x1="0" y1="0" x2="1" y2="1">${sd(0, p.h3)}${sd(.5, p.h)}${sd(1, p.h2)}</linearGradient><filter id="wb${K}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.4"/></filter></defs>`;
    // Locken: Kreise mit Umriss und Spirale
    const cu = [[28, 40, 6], [27, 31, 6.4], [31, 23, 6.8], [38, 17, 7], [47, 14, 7.2], [56, 14, 7.2], [64, 17, 7], [70, 23, 6.8], [73, 31, 6.4], [72, 40, 6], [36, 27, 6], [46, 23, 6.4], [56, 23, 6.4], [65, 27, 6], [41, 31, 5], [51, 29, 5], [60, 31, 5]];
    const curls = cu.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 3 === 1 ? p.h3 : `url(#wh${K})`}" stroke="${p.h2}" stroke-width="1"/>`);
    const front = [[33, 33], [42, 31], [51, 30], [60, 31], [67, 33]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4.6" fill="${i % 2 ? p.h3 : p.h}" stroke="${p.h2}" stroke-width="1"/>`).join("");
    const jaw = "M29.5 38 Q29 19 50 19 Q71 19 70.5 38 L70 49 Q69.5 57 63 61.5 Q57 65.5 50 65.8 Q43 65.5 37 61.5 Q30.5 57 30 49Z";
    return defs + `<g transform="translate(50 100) scale(.86) translate(-50 -100)">`
      + `<path d="M6 100 Q4 86 9 79 Q15 73 28 70 L42 66 Q50 71 58 66 L72 70 Q85 73 91 79 Q96 86 94 100Z" fill="url(#wt${K})"/>`
      + `<path d="M6 100 Q4 86 9 79 Q15 73 28 70 L42 66 L40 100Z" fill="${p.s2}" opacity=".22"/>`
      + `<path d="M38 68 Q26 70 14 77 M62 68 Q74 70 86 77" fill="none" stroke="${p.hl}" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>`
      + `<ellipse cx="13" cy="91" rx="3.6" ry="7.4" fill="${p.hl}" opacity=".3"/><ellipse cx="87" cy="91" rx="3.6" ry="7.4" fill="${p.hl}" opacity=".22"/><path d="M8 90 Q13 94 18 90" fill="none" stroke="${p.s2}" stroke-width="1.1" stroke-linecap="round" opacity=".5"/>`
      + `<path d="M22 75 Q27 87 23 100 M78 75 Q73 87 77 100" fill="none" stroke="${p.s2}" stroke-width="1.6" stroke-linecap="round" opacity=".85"/><path d="M7 81 Q13 73 22 76 M93 81 Q87 73 78 76" fill="none" stroke="${p.s2}" stroke-width="1.3" stroke-linecap="round" opacity=".6"/><path d="M9 98 Q8 92 10 89 M91 98 Q92 92 90 89" fill="none" stroke="${p.s2}" stroke-width="1.1" stroke-linecap="round" opacity=".5"/>`
      + `<path d="M31 78 Q33 93 49 88 M69 78 Q67 93 51 88" fill="none" stroke="${p.s2}" stroke-width="1.7" stroke-linecap="round" opacity=".9"/><path d="M30 76 Q40 81 49 77 M70 76 Q60 81 51 77" fill="none" stroke="${p.s2}" stroke-width="1.1" stroke-linecap="round" opacity=".5"/><ellipse cx="38" cy="82" rx="8" ry="4" fill="${p.hl}" opacity=".25"/><ellipse cx="62" cy="82" rx="8" ry="4" fill="${p.hl}" opacity=".18"/>`
      + `<path d="M50 77 V100" stroke="${p.s2}" stroke-width="1.2" opacity=".6"/><path d="M42 93 H58 M43 98.5 H57" stroke="${p.s2}" stroke-width="1.2" stroke-linecap="round" opacity=".6"/><path d="M31 92 Q35 96 33 100 M69 92 Q65 96 67 100" fill="none" stroke="${p.s2}" stroke-width="1" stroke-linecap="round" opacity=".45"/>`
      + `<path d="M42 56 L40 69 Q50 74 60 69 L58 56Z" fill="${p.s2}"/><path d="M44 62 Q48 69 50 72 M56 62 Q52 69 50 72" fill="none" stroke="${p.s2}" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>`
      + `<ellipse cx="30" cy="46" rx="3.4" ry="5.4" fill="${p.s}" stroke="${p.s2}" stroke-width=".8"/><ellipse cx="70" cy="46" rx="3.4" ry="5.4" fill="${p.s}" stroke="${p.s2}" stroke-width=".8"/>`
      + curls.slice(0, 10).join("") + `<path d="${jaw}" fill="url(#wf${K})"/>` + `<path d="M31 42 Q31 54 38 61 L42 63 Q35 56 34 44Z M69 42 Q69 54 62 61 L58 63 Q65 56 66 44Z" fill="${p.s2}" opacity=".5"/><path d="M42 65 Q50 68 58 65 L56.6 66.4 Q50 68.4 43.4 66.4Z" fill="${p.s2}" opacity=".7"/>`
      + curls.slice(10).join("") + front
      + `<path d="M34.6 39.4 Q41 34.6 48.4 38 L48 40.6 Q41 37.6 35 41.2Z M65.4 39.4 Q59 34.6 51.6 38 L52 40.6 Q59 37.6 65 41.2Z" fill="${p.h2}"/>`
      + `<ellipse cx="41" cy="44.4" rx="4.3" ry="2.9" fill="#f7f1e6"/><ellipse cx="59" cy="44.4" rx="4.3" ry="2.9" fill="#f7f1e6"/><circle cx="41.4" cy="44.4" r="2.1" fill="#25190f"/><circle cx="58.6" cy="44.4" r="2.1" fill="#25190f"/><circle cx="40.7" cy="43.6" r=".7" fill="#fff"/><circle cx="57.9" cy="43.6" r=".7" fill="#fff"/><path d="M36 42.2 Q41 40.2 46 42.2 M54 42.2 Q59 40.2 64 42.2" fill="none" stroke="${p.s2}" stroke-width="1.1" stroke-linecap="round"/>`
      + `<path d="M48.6 42 L47.6 52 Q46 54.4 48.2 55.6 Q50 56.4 51.8 55.6 Q54 54.4 52.4 52 L51.4 42" fill="none" stroke="${p.s2}" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>`
      + `<path d="M50 42 L53.6 53 Q52.4 56.4 50.2 56.6Z" fill="${p.s2}" opacity=".3"/>`
      + `<path d="M43.6 59.4 Q50 61.2 56.4 59.4" fill="none" stroke="${p.m}" stroke-width="1.9" stroke-linecap="round"/>`
      + `<path d="M13 100 V9" stroke="${G2}" stroke-width="3.2" stroke-linecap="round"/><path d="M13 100 V9" stroke="${G}" stroke-width="1.6" stroke-linecap="round"/><path d="M13 -2 L17.6 11 H8.4Z" fill="${G}" stroke="${G2}" stroke-width="1"/><path d="M13 -1 V9" stroke="${GL}" stroke-width=".9"/><rect x="10.4" y="11" width="5.2" height="3.4" rx="1" fill="${G2}"/>`
      + `<circle cx="86" cy="86" r="19" fill="${p.sh}" stroke="${G2}" stroke-width="1.6"/><circle cx="86" cy="86" r="17.2" fill="none" stroke="${G}" stroke-width="2.6"/><circle cx="86" cy="86" r="12.6" fill="none" stroke="${G}" stroke-width="1" stroke-dasharray="2.4 2"/><circle cx="86" cy="86" r="4.6" fill="${G}" stroke="${G2}" stroke-width=".8"/><path d="M72 80 Q76 70 86 68" fill="none" stroke="${GL}" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>`
      + `<rect x="8.2" y="87" width="9.6" height="8.6" rx="4" fill="${p.s}" stroke="${p.s2}" stroke-width="1"/><path d="M10 90.2 H16 M10 92.8 H16" stroke="${p.s2}" stroke-width=".8" opacity=".7"/>`
      + (p.gloss || "") + `</g>`;
  };
  const WARP = {
    quarz: { k: "q", s: "#f6e9ef", s2: "#d3b6c4", hl: "#ffffff", h: "#ecd6e1", h2: "#b995aa", h3: "#fbf0f5", c: "#b894a8", c2: "#8f6d84", m: "#9b6a82", sh: "#d9bfcc" },
    silber: { k: "s", s: "#dde3ea", s2: "#98a3b3", hl: "#ffffff", h: "#c3ccd7", h2: "#7a8697", h3: "#eef2f6", c: "#6f7b8d", c2: "#4a5566", m: "#4a5566", sh: "#aab4c1" },
    gold: { k: "g", s: "#f6d56a", s2: "#c18c14", hl: "#fff6cf", h: "#e8b523", h2: "#9a6808", h3: "#ffe58a", c: "#a8700c", c2: "#7a4d05", m: "#7a4a05", sh: "#d9a521" },
    krieger: { k: "k", s: "#2e2b30", s2: "#141216", hl: "#7d7a86", h: "#1c191d", h2: "#070608", h3: "#3d3a43", c: "#1c181f", c2: "#000", m: "#0a0809", sh: "#1c191d",
      gloss: `<ellipse cx="42" cy="22" rx="3.6" ry="1.8" fill="#fff" opacity=".55" transform="rotate(-20 42 22)"/><ellipse cx="58" cy="21" rx="2.6" ry="1.4" fill="#fff" opacity=".4" transform="rotate(20 58 21)"/><path d="M49.4 43 L49 51" stroke="#dfe6f5" stroke-width="1.4" stroke-linecap="round" opacity=".5"/><ellipse cx="37" cy="51" rx="2.4" ry="4" fill="#fff" opacity=".22" transform="rotate(-12 37 51)"/><path d="M30 80 Q38 71 46 74" fill="none" stroke="#e6ecf8" stroke-width="1.8" stroke-linecap="round" opacity=".4"/><ellipse cx="41" cy="80" rx="5" ry="2.4" fill="#fff" opacity=".2"/>` }
  };
  const HAND = {
    cowboy: () => body("#92400e", "#fff") + `<path d="M40 64 L50 74 L60 64Z" fill="#dc2626"/><path d="M62 84 l2.2 4.6 5 .6 -3.7 3.4 1 5 -4.5 -2.5 -4.5 2.5 1 -5 -3.7 -3.4 5 -.6z" fill="#facc15"/>` + head() + face() + `<ellipse cx="50" cy="27" rx="31" ry="6" fill="#b45309"/><path d="M34 27 Q35 8 50 8 Q65 8 66 27Z" fill="#c98a3d"/><path d="M34 24 H66" stroke="#7c2d12" stroke-width="4"/>`,
    ninja: () => body("#1f2937") + `<rect x="20" y="86" width="60" height="5" fill="#dc2626"/><circle cx="50" cy="42" r="22" fill="#1f2937"/><rect x="31" y="35" width="38" height="14" rx="7" fill="${SK}"/>` + eyes(42, 8, 2.4) + `<rect x="28" y="25" width="44" height="6" fill="#dc2626"/><path d="M72 26 L88 20 L84 32Z" fill="#dc2626"/>`,
    koch: () => body("#f8fafc", "#e2e8f0") + `<circle cx="50" cy="78" r="1.8" fill="#94a3b8"/><circle cx="50" cy="88" r="1.8" fill="#94a3b8"/>` + head() + `<circle cx="35" cy="17" r="10" fill="#fff"/><circle cx="50" cy="12" r="11" fill="#fff"/><circle cx="65" cy="17" r="10" fill="#fff"/><rect x="34" y="18" width="32" height="12" fill="#fff"/><rect x="34" y="26" width="32" height="4" fill="#e2e8f0"/>` + eyes() + `<path d="M40 53 Q50 48 60 53 Q50 56 40 53Z" fill="#78350f"/>` + blush(50),
    clown: () => body("#7c3aed") + `<circle cx="34" cy="80" r="3.4" fill="#facc15"/><circle cx="66" cy="86" r="3.4" fill="#22d3ee"/><circle cx="48" cy="92" r="3.4" fill="#f472b6"/><path d="M30 68 L38 76 L50 68 L62 76 L70 68 L66 64 H34Z" fill="#facc15"/><circle cx="26" cy="34" r="11" fill="#ec4899"/><circle cx="74" cy="34" r="11" fill="#ec4899"/><circle cx="50" cy="22" r="12" fill="#f472b6"/>` + head("#fde7d6") + eyes() + `<circle cx="50" cy="50" r="4.4" fill="#ef4444"/><path d="M40 56 Q50 64 60 56" fill="none" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round"/><circle cx="41" cy="44" r="5" fill="none" stroke="#38bdf8" stroke-width="1.6"/>`,
    tueftler: () => body("#dc2626") + `<path d="M26 100 L28 74 H72 L74 100Z" fill="#2563eb"/><rect x="34" y="68" width="5" height="10" fill="#2563eb"/><rect x="61" y="68" width="5" height="10" fill="#2563eb"/><circle cx="50" cy="86" r="3" fill="#facc15"/>` + head() + `<path d="M31 32 Q50 6 69 32 Q50 24 31 32Z" fill="#94a3b8"/><circle cx="40" cy="25" r="7" fill="#94a3b8"/><circle cx="40" cy="25" r="5" fill="#38bdf8"/><circle cx="60" cy="25" r="7" fill="#94a3b8"/><circle cx="60" cy="25" r="5" fill="#38bdf8"/><rect x="38" y="22" width="24" height="4" fill="#475569" opacity=".0"/>` + face(),
    zauberer: () => body("#7c3aed", "#a78bfa") + `<path d="M20 100 L26 80 M80 100 L74 80" stroke="#facc15" stroke-width="2"/>` + head() + `<path d="M28 31 L50 -2 L72 31Q50 24 28 31Z" fill="#6d28d9"/><path d="M26 32 Q50 24 74 32 L74 36 Q50 29 26 36Z" fill="#4c1d95"/><path d="M50 8 l1.6 3.4 3.6 .5 -2.6 2.5 .6 3.6 -3.2 -1.7 -3.2 1.7 .6 -3.6 -2.6 -2.5 3.6 -.5z" fill="#facc15"/>` + eyes() + `<path d="M32 54 Q50 82 68 54 Q60 60 50 58 Q40 60 32 54Z" fill="#f1f5f9"/><circle cx="50" cy="55" r="1.4" fill="#e11d48" opacity=".0"/>`,
    detektiv: () => body("#c8a874", "#f1e5c4") + `<path d="M50 66 V100" stroke="#a8864f" stroke-width="2"/>` + head() + face() + `<ellipse cx="50" cy="29" rx="30" ry="5.4" fill="#6b7280"/><path d="M35 29 Q36 10 50 10 Q64 10 65 29Z" fill="#9ca3af"/><path d="M35 25 H65" stroke="#374151" stroke-width="3.4"/><circle cx="76" cy="82" r="8" fill="rgba(186,230,253,.5)" stroke="#92400e" stroke-width="2.6"/><path d="M82 88 L90 96" stroke="#92400e" stroke-width="3.4" stroke-linecap="round"/>`,
    kobold: () => body("#854d0e", "#65a30d") + `<path d="M20 100 Q22 76 34 72 L36 82 L44 74 L50 84 L56 74 L64 82 L66 72 Q78 76 80 100Z" fill="#65a30d" opacity=".0"/><path d="M14 40 L30 36 L30 50Z M86 40 L70 36 L70 50Z" fill="${SK}"/>` + head() + `<path d="M26 32 Q40 6 74 -2 Q66 10 62 18 Q74 22 74 32Q50 24 26 32Z" fill="#16a34a"/><path d="M74 -2 Q86 -6 84 8" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/><path d="M26 33 Q50 26 74 33 L74 37 Q50 30 26 37Z" fill="#14532d"/>` + eyes() + `<path d="M36 54 Q50 66 64 54 Q60 60 50 60 Q40 60 36 54Z" fill="#ea580c"/>` + smile(53, 4) + blush(49),
    ritter: () => body("#94a3b8", "#cbd5e1") + `<rect x="46" y="74" width="8" height="22" fill="#dc2626"/><rect x="40" y="80" width="20" height="7" fill="#dc2626"/><circle cx="50" cy="40" r="23" fill="#94a3b8"/><rect x="30" y="34" width="40" height="10" rx="4" fill="#1f2937"/><rect x="48" y="44" width="4" height="14" fill="#64748b"/><path d="M50 18 Q60 -2 78 6 Q66 10 60 20Z" fill="#dc2626"/><path d="M34 26 Q50 16 66 26" stroke="#cbd5e1" stroke-width="3" fill="none"/>`,
    maulwurf: () => body("#f97316", "#fdba74") + `<circle cx="22" cy="92" r="6" fill="#475569"/><circle cx="78" cy="92" r="6" fill="#475569"/><path d="M16 88 l-3 -5 M22 86 l-1 -6 M28 88 l2 -5" stroke="#fde68a" stroke-width="2" stroke-linecap="round"/><ellipse cx="50" cy="44" rx="24" ry="22" fill="#64748b"/><circle cx="30" cy="30" r="6" fill="#64748b"/><circle cx="70" cy="30" r="6" fill="#64748b"/><ellipse cx="50" cy="55" rx="12" ry="9" fill="#94a3b8"/><ellipse cx="50" cy="50" rx="5" ry="4" fill="#f9a8d4"/>` + eyes(40, 10, 2) + `<path d="M36 52 H20 M36 56 L21 61 M64 52 H80 M64 56 L79 61" stroke="#e2e8f0" stroke-width="1.2"/><path d="M26 28 Q50 4 74 28Z" fill="#facc15"/><rect x="24" y="26" width="52" height="5" rx="2.5" fill="#eab308"/><circle cx="50" cy="19" r="5" fill="#fff" stroke="#eab308" stroke-width="2"/>`,
    vampir: () => `<path d="M12 100 L22 62 L78 62 L88 100Z" fill="#111827"/><path d="M22 62 L50 90 L78 62 L78 72 L50 100 L22 72Z" fill="#b91c1c"/>` + body("#1e293b", "#f8fafc") + `<path d="M30 66 L36 56 L44 68Z M70 66 L64 56 L56 68Z" fill="#111827"/>` + head("#e5e7eb") + `<path d="M29 42 Q28 18 50 17 Q72 18 71 42 Q64 30 50 32 Q36 30 29 42Z" fill="#111827"/>` + `<circle cx="42" cy="45" r="2.4" fill="#dc2626"/><circle cx="58" cy="45" r="2.4" fill="#dc2626"/><path d="M42 53 Q50 57 58 53" fill="none" stroke="${K}" stroke-width="1.6"/><path d="M44 54 L45.6 59 L47.4 55 M56 54 L54.4 59 L52.6 55" fill="#fff"/>`,
    astronaut: () => body("#f1f5f9", "#e2e8f0") + `<rect x="36" y="82" width="12" height="6" rx="2" fill="#ef4444"/><rect x="54" y="82" width="12" height="6" rx="2" fill="#3b82f6"/><circle cx="50" cy="42" r="28" fill="#f8fafc"/><circle cx="50" cy="42" r="23" fill="#38bdf8" opacity=".35"/>` + head() + `<circle cx="50" cy="42" r="23" fill="rgba(125,211,252,.28)" stroke="#e2e8f0" stroke-width="3"/><path d="M34 30 Q38 22 46 20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>` + face().replace(blush(), ""),
    nachtwandler: () => body("#93c5fd", "#dbeafe") + `<path d="M24 80 H76 M22 90 H78" stroke="#fff" stroke-width="3"/>` + head() + `<path d="M29 32 Q50 14 71 32 Q84 38 92 60 Q76 46 68 42 Q50 34 32 40Z" fill="#3b82f6"/><circle cx="92" cy="62" r="6" fill="#fff"/><path d="M29 32 Q50 24 71 32 L71 38 Q50 30 29 38Z" fill="#fff"/>` + `<path d="M36 44 Q42 48 48 44 M52 44 Q58 48 64 44" fill="none" stroke="${K}" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="50" cy="54" rx="3" ry="2.2" fill="#b45309"/>` + blush(),
    pirat: () => body("#ef4444", "#fff") + `<path d="M20 80 H80 M21 92 H79" stroke="#fff" stroke-width="4"/>` + head() + `<path d="M29 36 Q50 10 71 36 Q50 28 29 36Z" fill="#111827"/><ellipse cx="50" cy="30" rx="30" ry="5" fill="#1f2937"/><circle cx="50" cy="20" r="3.2" fill="#fff"/><path d="M46 24 L54 28 M54 24 L46 28" stroke="#fff" stroke-width="1.2"/><rect x="31" y="40" width="14" height="10" rx="5" fill="#111827"/><path d="M32 38 L70 30" stroke="#111827" stroke-width="2"/>` + `<circle cx="58" cy="44" r="2.3" fill="${K}"/><path d="M42 54 Q50 58 62 52" fill="none" stroke="${K}" stroke-width="1.8" stroke-linecap="round"/><circle cx="28" cy="54" r="2.4" fill="#facc15"/>`,
    roboter: () => `<rect x="44" y="60" width="12" height="9" fill="#94a3b8"/>` + body("#94a3b8", "#cbd5e1") + `<circle cx="38" cy="86" r="3" fill="#22d3ee"/><circle cx="50" cy="86" r="3" fill="#facc15"/><circle cx="62" cy="86" r="3" fill="#ef4444"/><path d="M50 22 V10" stroke="#64748b" stroke-width="2.4"/><circle cx="50" cy="8" r="4" fill="#ef4444"/><rect x="25" y="22" width="50" height="42" rx="12" fill="#cbd5e1"/><rect x="19" y="36" width="6" height="14" rx="3" fill="#64748b"/><rect x="75" y="36" width="6" height="14" rx="3" fill="#64748b"/><rect x="31" y="32" width="38" height="16" rx="8" fill="#1e293b"/><circle cx="42" cy="40" r="4" fill="#22d3ee"/><circle cx="58" cy="40" r="4" fill="#22d3ee"/><rect x="38" y="53" width="24" height="7" rx="2" fill="#475569"/><path d="M44 53 V60 M50 53 V60 M56 53 V60" stroke="#cbd5e1" stroke-width="1.4"/>`,
    koenig: () => body("#dc2626") + `<path d="M26 72 Q50 84 74 72 L78 86 Q50 98 22 86Z" fill="#f8fafc"/><circle cx="36" cy="82" r="1.5" fill="#111827"/><circle cx="50" cy="88" r="1.5" fill="#111827"/><circle cx="64" cy="82" r="1.5" fill="#111827"/>` + head() + `<path d="M30 44 Q28 20 50 19 Q72 20 70 44 Q64 28 50 30 Q36 28 30 44Z" fill="#e2e8f0"/><path d="M32 52 Q50 80 68 52 Q60 62 50 60 Q40 62 32 52Z" fill="#f1f5f9"/>` + eyes() + `<path d="M31 24 L28 8 L40 17 L50 4 L60 17 L72 8 L69 24Z" fill="#facc15"/><rect x="31" y="21" width="38" height="5" fill="#eab308"/><circle cx="50" cy="10" r="2.2" fill="#ef4444"/>` + blush(),
    drache: () => body("#16a34a", "#fef3c7") + `<path d="M50 66 V100" stroke="#fde68a" stroke-width="0"/><path d="M26 22 L22 4 L38 16Z M74 22 L78 4 L62 16Z" fill="#facc15"/><path d="M36 14 L42 4 L48 14 L54 4 L60 14Z" fill="#15803d"/><ellipse cx="50" cy="42" rx="24" ry="22" fill="#22c55e"/><ellipse cx="50" cy="54" rx="15" ry="10" fill="#86efac"/><circle cx="44" cy="52" r="1.8" fill="#14532d"/><circle cx="56" cy="52" r="1.8" fill="#14532d"/><circle cx="40" cy="38" r="5" fill="#fde047"/><circle cx="60" cy="38" r="5" fill="#fde047"/><circle cx="40" cy="38" r="2.2" fill="${K}"/><circle cx="60" cy="38" r="2.2" fill="${K}"/><path d="M42 60 Q50 64 58 60" fill="none" stroke="#14532d" stroke-width="1.6" stroke-linecap="round"/>`,
    wikinger: () => body("#78350f") + `<path d="M26 66 Q50 82 74 66 L72 76 Q50 90 28 76Z" fill="#d6c7a1"/>` + head() + `<path d="M34 54 Q50 98 66 54 Q58 60 50 58 Q42 60 34 54Z" fill="#ea580c"/><path d="M40 70 V86 M60 70 V86" stroke="#ea580c" stroke-width="4" stroke-linecap="round"/>` + eyes() + `<path d="M29 34 Q50 4 71 34Z" fill="#94a3b8"/><rect x="29" y="30" width="42" height="5" fill="#64748b"/><path d="M30 32 Q14 28 14 8 Q24 18 34 22Z M70 32 Q86 28 86 8 Q76 18 66 22Z" fill="#f8fafc"/>` + blush(),
    fuchs: () => body("#fb923c") + `<path d="M24 68 Q50 84 76 68 L74 80 Q50 94 26 80Z" fill="#dc2626"/><path d="M34 74 L36 84 M44 78 L46 88" stroke="#fff" stroke-width="3"/><path d="M26 30 L30 6 L46 22Z M74 30 L70 6 L54 22Z" fill="#f97316"/><path d="M30 14 L33 24 L38 20Z M70 14 L67 24 L62 20Z" fill="#1f2937"/><ellipse cx="50" cy="44" rx="25" ry="21" fill="#fb923c"/><path d="M26 48 Q36 62 50 62 Q64 62 74 48 Q62 54 50 52 Q38 54 26 48Z" fill="#fff"/><circle cx="50" cy="52" r="3.4" fill="${K}"/>` + eyes(42, 11, 2.2) + `<path d="M46 57 Q50 60 54 57" fill="none" stroke="${K}" stroke-width="1.4"/>`,
    alien: () => body("#94a3b8", "#cbd5e1") + `<path d="M36 22 Q30 6 22 6 M64 22 Q70 6 78 6" stroke="#22c55e" stroke-width="2.4" fill="none"/><circle cx="22" cy="6" r="3.6" fill="#facc15"/><circle cx="78" cy="6" r="3.6" fill="#facc15"/><ellipse cx="50" cy="40" rx="25" ry="26" fill="#4ade80"/><path d="M29 36 Q40 36 44 48 Q32 52 27 42Z M71 36 Q60 36 56 48 Q68 52 73 42Z" fill="#111827"/><circle cx="35" cy="42" r="1.8" fill="#fff"/><circle cx="65" cy="42" r="1.8" fill="#fff"/><path d="M45 58 Q50 61 55 58" fill="none" stroke="#166534" stroke-width="1.6" stroke-linecap="round"/>`,
    superheld: () => `<path d="M14 100 L24 66 L76 66 L86 100Z" fill="#dc2626"/>` + body("#2563eb") + `<path d="M50 74 l3.2 6.6 7.2 1 -5.2 5 1.2 7.2 -6.4 -3.4 -6.4 3.4 1.2 -7.2 -5.2 -5 7.2 -1z" fill="#facc15"/>` + head() + `<path d="M28 38 Q28 14 50 14 L56 6 L58 16 L68 10 L66 20 Q74 26 72 38 Q64 26 50 30 Q36 26 28 38Z" fill="#111827"/><path d="M28 40 Q50 32 72 40 L70 50 Q60 46 56 50 H44 Q40 46 30 50Z" fill="#2563eb"/>` + `<ellipse cx="41" cy="44" rx="4.4" ry="3" fill="#fff"/><ellipse cx="59" cy="44" rx="4.4" ry="3" fill="#fff"/><circle cx="41.6" cy="44" r="1.6" fill="${K}"/><circle cx="59.6" cy="44" r="1.6" fill="${K}"/>` + smile(56, 4),
    quarz: () => WAR(WARP.quarz),
    silber: () => WAR(WARP.silber),
    gold: () => WAR(WARP.gold),
    krieger: () => WAR(WARP.krieger),
    eule: () => `<path d="M24 100 Q20 66 50 62 Q80 66 76 100Z" fill="#92400e"/><ellipse cx="50" cy="86" rx="14" ry="14" fill="#fcd9a8"/><path d="M26 74 Q14 84 22 96 Q30 90 30 78Z M74 74 Q86 84 78 96 Q70 90 70 78Z" fill="#78350f"/><path d="M26 30 L24 10 L40 22Z M74 30 L76 10 L60 22Z" fill="#78350f"/><ellipse cx="50" cy="44" rx="26" ry="23" fill="#a16207"/><circle cx="38" cy="42" r="10" fill="#fef3c7"/><circle cx="62" cy="42" r="10" fill="#fef3c7"/><circle cx="38" cy="42" r="4.4" fill="${K}"/><circle cx="62" cy="42" r="4.4" fill="${K}"/><circle cx="39.4" cy="40.6" r="1.4" fill="#fff"/><circle cx="63.4" cy="40.6" r="1.4" fill="#fff"/><path d="M45 50 L50 59 L55 50Z" fill="#f97316"/><path d="M22 20 L78 20 L50 10Z" fill="#1f2937" opacity=".0"/>`
  };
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
  // Flacher Stil wie bei den alten Figuren: gefüllte Flächen ohne dicke Umrandung, nur reine Linien behalten ihre Kontur.
  function flat(x) {
    return x.replace(/<(path|circle|ellipse|rect)\b[^>]*>/g, (t) => {
      if (!/stroke="#1a1523"/.test(t) || /fill="none"/.test(t)) return t;
      return t.replace(/ stroke="#1a1523"/, "").replace(/ stroke-width="[\d.]+"/, "").replace(/ stroke-linejoin="round"/, "").replace(/ stroke-linecap="round"/, "");
    });
  }
  function svg(a) {
    if (isFig(a) && HAND[a.slice(2)]) return W(HAND[a.slice(2)]());
    const o = typeof a === "string" ? parse(isFig(a) ? a : DEFAULT) : a; // a: Figur-Kennung oder Teile-Objekt
    const skin = SKIN[o.s] || SKIN[0], hc = HAIRC[o.c] || HAIRC[0], tc = TOPC[o.k] || TOPC[0];
    const hs = hair(o.h, hc), tp = top(o.t, tc), ac = acc(o.a, hc), dk = shade(skin, .16);
    const ears = `<ellipse cx="28" cy="46" rx="4" ry="5" fill="${skin}" ${ST} stroke-width="2"/><ellipse cx="72" cy="46" rx="4" ry="5" fill="${skin}" ${ST} stroke-width="2"/>`;
    return flat(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" aria-hidden="true">` +
      tp.back + hs.back +
      `<path d="M43 56 H57 V70 H43Z" fill="${dk}" ${ST}/>` + tp.body +
      ears + `<ellipse cx="50" cy="42" rx="22" ry="23" fill="${skin}" ${ST}/>` +
      `<ellipse cx="35" cy="52" rx="4" ry="2.6" fill="#f472b6" opacity=".35"/><ellipse cx="65" cy="52" rx="4" ry="2.6" fill="#f472b6" opacity=".35"/>` +
      eye(o.e, 41, 1) + eye(o.e, 59, 0) + mouth(o.m) + ac.face + hs.front + ac.head + `</svg>`);
  }
  return { SKIN, HAIRC, TOPC, NAMES, KEYS, COUNT, PRESETS, DEFAULT, isFig, parse, presetLock, sanitize, svg };
});
