// ============================================================
//  FRAGEN-LADER FÜR „DER DÜMMSTE FLIEGT“
//  Die eigentlichen Fragen liegen in  data/questions-*.js  (eine Datei je Thema).
//  Neue Datei  data/questions-XX-name.js  anlegen => wird beim Start automatisch geladen.
//  Jede Datei:  module.exports = (api) => [ ...Fragen ];   (siehe data/questions-00-classic.js)
//  Frage-Felder: cat, q, a:[richtig,...], type ("text"|"est"|"num"), lvl 1-3, img, tol,
//                g = Gruppe für Tipp/Bot-Antworten (Fragen derselben Gruppe liefern einander passende falsche Antworten),
//                f = Fragefamilie (damit riesige Tabellen den Mix nicht überschwemmen), d = feste falsche Antworten.
// ============================================================
const fs = require("fs"), path = require("path");
const { hk } = require("./fairness");
const { giveaway } = require("./giveaway");
const rnd = (a, b) => a + ((Math.random() * (b - a + 1)) | 0);
const pick = (a) => a[(Math.random() * a.length) | 0];
const shuf = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const EN = global.QLANG === "en";   // englischer Fragenpool: data/en-01-….js bis en-07-….js
const INT = global.QLANG === "int";   // Modus International: deutsche Fragen, zu denen es eine englische Fassung gibt
const LG = require("./sprachen");
const BANNED = new Set();   // Fragen, die oft gemeldet wurden (siehe reports.js)
const fnv = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };

// ---------- Hilfen für die Datenmodule ----------
const api = {
  rnd, pick, shuf, shortHash: fnv,
  // Textzeilen "Frage|Antwort|Alt|@3"
  lines(cat, txt, lvl = 2, extra = {}) {
    const out = [];
    for (const l of txt.trim().split("\n")) {
      const [q, ...a] = l.split("|");
      if (!q || !a.length) continue;
      let lv = lvl, fixed = false;
      if (/^@[123]$/.test(a[a.length - 1].trim())) { lv = +a.pop().trim()[1]; fixed = true; }
      out.push({ cat, q: q.trim(), a: a.map((x) => x.trim()), type: "text", lvl: lv, fixed, ...extra });
    }
    return out;
  },
  estLines(cat, txt) {
    return txt.trim().split("\n").filter((l) => l.includes("|")).map((l) => {
      const [q, a, t] = l.split("|");
      return { cat, q: (EN ? "Estimate: " : "Schätze: ") + q.trim(), a: [a.trim()], type: "est", tol: +t, lvl: +t <= 0.05 ? 3 : +t >= 0.2 ? 1 : 2 };
    });
  },
  wfLines(cat, txt) {
    return txt.trim().split("\n").filter((l) => l.includes("|")).map((l) => {
      const [s, v] = l.split("|");
      return { cat, q: "Wahr oder falsch: " + s.trim(), a: v.trim() === "w" ? ["Wahr", "Richtig", "Stimmt", "Ja"] : ["Falsch", "Nein", "Stimmt nicht", "Unwahr"], type: "text", lvl: 1 };
    });
  },
  // Englischer Pool: "Thema|Frage|Richtig;auch richtig|Falsch|Falsch|Falsch|Stufe"
  en(txt, extra = {}) {
    const K = { G: "Geografie", W: "Wissenschaft", H: "Geschichte", F: "Film & Musik", S: "Sport", L: "Sprache & Logik", N: "Natur & Tiere", E: "Essen & Trinken", T: "Technik & Games", C: "Comics & Märchen", P: "Promis & Streamer" };
    return txt.trim().split("\n").filter((l) => l.includes("|")).map((l) => { const p = l.split("|"); if (p.length !== 7 || !K[p[0]] || !/^[123]$/.test(p[6])) { console.error("Englische Frage fehlerhaft:", l); return null; } return { cat: K[p[0]], q: p[1], a: p[2].split(";"), d: p.slice(3, 6), type: "text", lvl: +p[6], fixed: true, show: true, ...extra }; }).filter(Boolean);
  },
  // Neue Fragetypen (Pakete 24 bis 31). Zeile: "Stufe|Richtig;auch richtig|Text|falsch;falsch;falsch". Stufe 1 = leicht, 2-4 = mittel, 5 = schwer (zugleich Punktestufe im Quiz-Board).
  // o: cat = Thema im Hauptspiel, t = Buchstabe des Board-Themas, q = Satzvorlage mit $, g = Gruppe (liefert die falschen Antworten), f = Fragetyp, multi = mehrere richtige Antworten
  neu(o, txt) {
    return txt.trim().split("\n").filter((l) => l.includes("|")).map((l) => {
      const p = l.split("|"), m = /^([A-Za-z]?)([1-5])$/.exec(p[0]); if (!m || p.length < 3) { console.error("Neue Frage fehlerhaft:", l); return null; }
      const x = { cat: o.cat, q: o.q ? o.q.replace("$", p[2]) : p[2], a: p[1].split(";"), type: "text", lvl: [1, 2, 2, 2, 3][m[2] - 1], fixed: true, show: true, th: (m[1] || o.t) + m[2] };
      if (p[3]) x.d = p[3].split(";"); if (o.g && !p[3]) x.g = o.g; if (o.f) x.f = o.f; if (o.multi) x.multi = true; return x;
    }).filter(Boolean);
  },
  // Einzelne Frage: T(Kategorie, Frage, Antwort(en), {lvl, g, f, d, img})
  T(cat, q, a, o = {}) { return { cat, q, a: [].concat(a), type: "text", lvl: 2, ...o }; },
  // Schätzfrage mit Zahl
  E(cat, q, v, tol = 0.15, lvl) { return { cat, q: (EN ? "Estimate: " : "Schätze: ") + q, a: [String(v)], type: "est", tol, lvl: lvl || (tol <= 0.05 ? 3 : tol >= 0.2 ? 1 : 2) }; },
  // Zusätzliche, in keiner Frage vorkommende falsche Antworten je Gruppe (z. B. bekannte Städte): api.extra("stadt:afrika", [...])
  extra(g, list) { (EXTRA[g] = EXTRA[g] || []).push(...list); },
};
const EXTRA = {};

// ---------- Alle Module laden ----------
const BASE = [];
const DIR = path.join(__dirname, "data");
const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => (EN ? /^en-\d.+\.js$/ : /^questions-.+\.js$/).test(f)).sort() : [];
const seenKey = new Map();
for (const f of files) {
  let items;
  try { items = require(path.join(DIR, f))(api); } catch (e) { console.error("Fragen-Modul fehlerhaft:", f, e.message); continue; }
  for (const x of items || []) {
    if (!x || !x.q || !x.a || !x.a.length || !x.cat) continue;
    x.a = x.a.map((s) => String(s).trim()).filter(Boolean);
    if (!x.a.length) continue;
    x.src = f; x.type = x.type || "text"; x.lvl = x.lvl || 2; x.q = String(x.q).trim();
    const k = hk(x), old = seenKey.get(k);
    if (old) { for (const p of ["g", "g2", "f", "d"]) if (x[p] && !old[p]) old[p] = x[p]; continue; }   // Doppelte: erste bleibt, Gruppeninfo wird übernommen
    seenKey.set(k, x); BASE.push(x);
  }
}
for (let i = BASE.length - 1; i >= 0; i--) if (/Regie/.test(BASE[i].q)) BASE.splice(i, 1);
// Zu verkopfte Rätsel sind raus (Wunsch vom 30.12.2026): Buchstabensalat, Wort-Brücke, umständliche Sprichwörter, „Vergleich: … und …?“, fehlende Vornamen und die meisten kreativen Umschreibungen.
const KOMISCH = /^(salat|bruecke|umstaendlich|vergleich|gleicher-name|zahlen-mix|kreativ-(werbung|gegenteil|stern|post|nachbar|stimme|anzeige|suche|chat|stelle|beruf|zeitung|erfindung|koerper|all|stoff))$/;
for (let i = BASE.length - 1; i >= 0; i--) if (KOMISCH.test(BASE[i].f || "")) BASE.splice(i, 1);
// Diese Rätsel bleiben, kommen aber nur noch ab und zu (Quiz-Board-Themen dazu kann man weiter auswählen).
const RAETSEL = /^(i:)?(kreativ-|wer-(promi|kunst|geschichte|sport|figur|wissen)|(film|serie|spiel|buch)-schlecht|teekessel|verbindung|fortsetzen|luecke-|stadt-gesucht|land-gesucht|jahr-gesucht|was-(ding|essen|tier))/;
const selten = (x) => RAETSEL.test(x.f || "");
// Nur für Deutschland interessant: kommt nicht ins englische Spiel und nicht in den Modus International
// „Billion“ heißt auf Deutsch etwas anderes als auf Englisch: solche Fragen nicht gemeinsam stellen
const NOINT = /power of (9|12) called|^Which two digits/;
const NURDE = /\bGerman (state|club|TV|version)\b|Bundesliga|German football league|Bundestag/;
// Englisch: dazu kommen alle übersetzten deutschen Fragen. Was es auf Englisch schon ähnlich gibt, bleibt weg.
if (EN) {
  const STP = new Set("what which who how many is are was were the a an of in on at to do does did you call called name for with and it its by from that has have there be".split(" "));
  const ws = (q) => new Set(q.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter((w) => w && !STP.has(w)).map((w) => w.replace(/s$/, "").slice(0, 7))), byA = new Map(), qs = new Set(BASE.map((x) => x.q + (x.img || "")));
  const put = (x) => { const k = String(x.a[0]).toLowerCase(); (byA.get(k) || byA.set(k, []).get(k)).push(ws(x.q)); };
  for (const x of BASE) if (!x.img) put(x);
  const T = LG.trans();
  if (T.size) for (const y of LG.withLang("de", () => require("./questions")).BASE) {
    const t = T.get(y.h); if (!t || y.cmp || NURDE.test(t.q)) continue;
    const x = { cat: y.cat, q: t.q, a: [...t.a], type: y.type, lvl: y.lvl, fixed: true, src: "int" }; if (y.tol != null) x.tol = y.tol;
    if (y.img) x.img = y.img; if (y.g) x.g = "i:" + y.g; if (y.g2) x.g2 = "i:" + y.g2; if (y.f) x.f = "i:" + y.f; if (y.show || y.open) x.open = true; if (y.foto) { x.foto = true; x.th = y.th; }
    if (t.d.size) x.d = [...t.d.values()];
    if (qs.has(x.q + (x.img || ""))) continue;
    if (!x.img && x.type === "text") { const w = ws(x.q); if (t.a.flatMap((a) => byA.get(a.toLowerCase()) || []).some((c) => { let n = 0; for (const z of w) if (c.has(z)) n++; return n / (w.size + c.size - n) >= 0.55; })) continue; put(x); }
    qs.add(x.q + (x.img || "")); BASE.push(x);
  }
}
if (!EN) try { for (const x of require("./imgvariants")(BASE)) { const k = hk(x); if (!seenKey.has(k)) { seenKey.set(k, x); BASE.push(x); } } } catch (e) { console.error("Bildvarianten:", e.message); }
{ const { bloed } = require("./imgvariants"); for (let i = BASE.length - 1; i >= 0; i--) if (bloed(BASE[i])) BASE.splice(i, 1); else if (BASE[i].img && !/^(https?:|[\/@])/.test(BASE[i].img)) BASE[i].f = "emoji-film"; }
// Fragen, bei denen die Antwort gefühlt schon in der Frage steht, fliegen raus (Prüfung in giveaway.js, dazu Kinderquiz-Fragen und Fehler).
{
  const KID = new RegExp([
    "^Welches Tier (bellt|macht „|macht Honig|gibt |legt Eier|ist ein Säugetier|hat (einen )?(sehr )?langen Hals|hat einen (langen|sehr langen) Hals|hat einen Rüssel|hat schwarz|lebt im (Wasser|Bau)|kann nicht fliegen, ist aber|liefert|schläft im Winter|trägt sein Haus|hat einen (Höcker|Stachel)|(wird oft als „|ist der )beste|ist Garfield|verwandelt sich in Aschen|ist der Grüffelo)",
    "^Wie heißt (das Gegenteil|der Gegensatz) von", "^Was ist das Gegenteil von „", "^Was reimt", "^Welches Wort ist ein", "^Welcher (Tag|Buchstabe) kommt", "^Welche Zahl (kommt|fehlt)", "^Was ist \\d+ (.|geteilt)",
    "^Wie viele (Minuten hat eine Stunde|Sekunden hat eine Minute|Tage hat eine Woche|Monate hat ein Jahr|Stunden hat ein Tag|Ecken hat ein (Dreieck|Quadrat)|Finger hat|Seiten hat ein (Sechs|Acht)eck|Tage hat ein normales|Geißlein)",
    "^Wie nennt man ein Baby", "^Wie lautet die Mehrzahl von „(Haus|Maus|Mann|Bruder|Stadt|Baum|Buch|Fuß|Kind|Rad|Ei|Apfel)“", "^Wie heißt die Mehrzahl",
    "^(Was|Wo|Womit|Woraus|Wofür|Worauf) (braucht|fährt|hört|schaut|telefoniert|bewegt|tippt|atmen|atmet|umkreist|leuchtet|zeigt (eine|ein|der)|misst ein|zieht Dinge|isst man oft|kommt auf ein|findet Schwimmen|wohnt|liegt der Nordpol|macht ein|frisst|passiert bei|sind die Schlümpfe|waren die|ist (ein|Joghurt|Ketchup|Pizza|WLAN|Phishing|H₂O)|bedeutet (das Wort|das englische|„Cloud|„AFK)|muss man in Candy|verbirgt sich|kommt auf die Pech)",
    "^Wer war (Cleopatra|Julius)", "^Welche Zeit nennt man", "^Welche Farbe hat (Gras|das Käppchen|die Medaille)", "^Wie nennt man (ein Essen am|das Essen am|die süße Speise|einen Sportler, der im Tor|eine Person, die ein Lied|die Knochen im Körper|den Stern, um den|ein Gerät, mit dem man tippen|ein Spiel, das man)",
    "^Wie heißt (der Stern, um den|der König der Tiere|die Eiskönigin im|der Löwe, der|das Tier, das Eier|der Film über (den|einen) |die Suchmaschine mit dem bunten|das Handyspiel|die Hexe, die|der Kater in „Der gest|die Hauptstadt von England)", "^In welchem Land (steht der Schiefe Turm von|liegt (Berlin|Barcelona))",
    "^In was verwandelt sich der Prinz, wenn man ihn nicht", "^Welches (Gerät misst man|Fahrzeug|Lied singt|Getränk ist durchsichtig|weiße Gewürz|Getränk wird aus Orangen)", "^Welche (Sängerin heißt mit Nachnamen|Frucht ist (sauer|außen grün)|Jahreszeit kommt|Sinne hat)", "^Welcher Baum (hat Nadeln|behält)", "^Welcher Planet hat Ringe",
    "Katze in Michel Endes", "Gebirge ist auf der Toblerone", "^Wie nannte man die Kaiser im alten Ägypten", "^Was schenken die Sterne", "^Wohin wollen die Bremer", "^Was hat vier Beine, aber",
  ].join("|"));
  const RAUS = new Set(["Welches Duo besteht aus einer Katze und einer Maus, die sich ständig jagen?", "Welches Volk baute die Pyramiden von Gizeh?", "Welches Getränk ist schwarz und enthält Koffein, wird oft morgens getrunken?", "Wie heißt das Spiel, in dem man Blöcke baut und Creeper trifft?", "Welches Gewürz ist weiß und wird zum Würzen von Suppen genutzt?", "Welches Obst ist gelb und krumm?", "Welches Gemüse ist orange und gut für die Augen?", "Wie heißt die Maus, die ständig von Kater Tom gejagt wird?", "Auf welcher Plattform lädt man Videos hoch, die Millionen Abonnenten haben können?", "Wie hieß die Hauptstadt des Römischen Reiches?", "Welche Stadt war im Altertum das Zentrum des Römischen Reiches?", "Welches Ereignis begann 1914 und kostete Millionen das Leben, bevor 1918 Frieden kam?", "Welches Organ nutzt man zum Atmen?", "Welches Land ist der Heimatort der Kängurus?", "Welche Insel gehört zu Spanien und ist bei Urlaubern sehr beliebt?", "Wie heißt das Land von Alice, in dem sie dem Kaninchen folgt?", "Ergänze das Sprichwort: „Ein Geben und …“", "Wie heißen die Vögel, die in einem Handyspiel Schweine mit der Schleuder bekämpfen?", "Wie heißt die Autofußball-Reihe mit Raketenautos?", "Wie heißt das kleine Schwein, das gerne in Pfützen springt (britische Serie)?", "Welches Land hat Warschau als Hauptstadt?", "Wie nennt man das Hochladen von Dateien in Online-Speicher?", "Welche Biersorte kommt aus Köln?", "Welche deutsche Stadt ist für ihren Dom und das Kölsch bekannt?", "Wie heißt der gummiartige Bonbonbär von Haribo?", "Wie heißt der Zeichentrickfilm über die Eisprinzessin Elsa?", "Wie nennt man Tiere, die beides fressen?", "Wie heißt das Mädchen, das ihn sucht?", "Welche Frucht isst die kleine Raupe Nimmersatt am Samstag?", "Was ist die Landeshauptstadt von Saarland?", "Wie heißt die Hauptstadt des Saarlandes?", "Wie heißt die Hauptstadt von Algerien?", "Wie heißt die Hauptstadt von Tunesien?", "Welches geflügelte Pferd gehört in der Mythologie Perseus?", "Wie nennt man das Jungtier von einem Aal?", "Wie nennt man das Jungtier von einem Hasen?", "Wie nennt man den Laut, den ein Kuckuck von sich gibt?", "Wie nennt man den Laut, den ein Specht von sich gibt?", "Aus welchem Land kommt der Portwein?", "Wie heißt der rote Vogel-Held in einem Handyspiel, der Schweine jagt?", "Wie heißt der Superheld im roten Anzug mit dem Netz und dem Namen Peter Parker?", "Ergänze das Sprichwort: „Auge um Auge, Zahn um …“", "Ergänze das Sprichwort: „Von nichts kommt …“", "Ergänze das Sprichwort: „Ende gut, alles …“", "Ergänze das Sprichwort: „Wer den Pfennig nicht ehrt, ist des Talers …“", "Wie weit ist der Elfmeterpunkt vom Tor entfernt (in Metern)?", "Was bedeutet das Fremdwort „Pragmatisch“?", "Wie nennt man ein Erdbebenzentrum an der Oberfläche?", "Wie heißt die Süßspeise aus Eiern, Milch und Zucker mit Karamell?", "Wie heißen die schwäbischen gefüllten Nudeltaschen?"]);
  for (let i = BASE.length - 1; i >= 0; i--) {
    const x = BASE[i]; if (x.cmp) continue;
    // Paket 14 war ein reines Kinderquiz. Die einfachen Show-Fragen (Pakete 21 und 22) ersetzen es.
    if (x.src === "questions-14-leicht.js" || giveaway(x) || (!x.show && !x.img && KID.test(x.q)) || RAUS.has(x.q) || (/Jungtier.*Eichhörnchen/.test(x.q) && x.a[0] === "Kobel")) BASE.splice(i, 1);
  }
}
// Fragen, die ihre Antwort schon selbst verraten („In welcher Stadt steht das London Eye?“), fliegen raus. Aufzählungen mit „oder“ / Doppelpunkt sind erlaubt.
{
  const w = (t) => " " + String(t).toLowerCase().replace(/[^a-zäöüß0-9]+/g, " ").trim() + " ";
  for (let i = BASE.length - 1; i >= 0; i--) {
    const x = BASE[i]; if (x.type !== "text" || x.cmp || /^Wahr oder|:| oder |^Wie heißt die Hauptstadt|^What is the capital of/.test(x.q)) continue;
    const a = w(x.a[0]).trim(); if (a.length > 3 && w(x.q).includes(" " + a + " ")) BASE.splice(i, 1);
  }
}
// An „Der Dümmste fliegt“ angepasst: In den Videos gibt es fast nur kurze, offene Fragen (ausgewertet Dez. 2026: rund 97 von 100).
// Reine Auswahlfragen fliegen deshalb ganz raus: wahr/falsch, „der, die oder das?“, Pflanzen-/Fleischfresser, „Was gehört nicht dazu?“.
{
  const out = (x) => /^Wahr oder falsch/.test(x.q) || /der, die oder das\?$|als Pflanzenfresser, Fleischfresser oder/.test(x.q) || /^nicht-/.test(x.f || "") || (!x.cmp && !x.show && /: [^:?]+ oder [^:?]+\?$/.test(x.q));
  for (let i = BASE.length - 1; i >= 0; i--) if (out(BASE[i])) BASE.splice(i, 1);
  // Gleiche Frage in alter und neuer Formulierung: Die neue im Show-Stil bleibt.
  const STOP = new Set("wie was wer wo der die das den dem des ein eine einen einem einer in im am an auf aus von vom zu zum und oder ist sind war hat haben man nennt heißt heißen welcher welche welches welchem welchen mit bei für beim es nach".split(" "));
  const ws = (q) => new Set(q.toLowerCase().replace(/[^a-zäöüß0-9]+/g, " ").trim().split(" ").filter((w) => w && !STOP.has(w)).map((w) => w.slice(0, 7)));
  const byA = new Map(); for (const x of BASE) if (x.show) { const k = x.a[0].toLowerCase(); (byA.get(k) || byA.set(k, []).get(k)).push(ws(x.q)); }
  for (let i = BASE.length - 1; i >= 0; i--) {
    const x = BASE[i]; if (x.show || x.img || x.cmp || x.type === "est") continue;
    const cand = x.a.flatMap((a) => byA.get(String(a).toLowerCase()) || []); if (!cand.length) continue;
    const w = ws(x.q); if (cand.some((c) => { let n = 0; for (const t of w) if (c.has(t)) n++; return n / (w.size + c.size - n) >= 0.6; })) BASE.splice(i, 1);
  }
  // Auch ältere Einzelfragen (keine Tabellen) zählen zum Show-Stil, wenn sie kurz und offen sind.
  const GOOD = new Set("natur tier-wissen tiergeschlecht jungtier tiergruppe tierlaut tier-rekord tier-begriff wissen-allgemein wissen-all wissen-koerper film-figuren maerchen cartoon-sonst simpsons game-wissen pokemon tech-wissen redewendung-rev sprichwort griech-gott fabelwesen kuerzel roemisch logik-zahl raetsel geo-fakten landeshauptstadt sport-zahl sportart zutat getraenk begriff mythen-wofuer spitzname plural stadt-fluss wahrzeichen politiker alterego-rev sprache-sonst einheit suesses rolle-wer".split(" "));
  for (const x of BASE) if (!x.show && !x.cmp && !x.img && (x.type === "text" || x.type === "num") && x.q.length <= 105 && (x.f || x.g ? GOOD.has(x.f || x.g) : true) && (x.a[0].split(" ").length <= 4 || / und |,/.test(x.a[0]))) x.open = true;   // lange Erklär-Antworten kann man schlecht tippen
}
let HANDD = {}; if (!EN) try { HANDD = require("./data/distractors.js"); } catch (e) {}
// Schlecht zu tippen (lange englische Fachbegriffe, ganze Sätze): nur noch zum Antippen
for (const x of BASE) if (x.open && (/^(Wofür steht|Was bedeutet) .*(HTML|JPEG|SIM|HDMI|GIF|DNS|HTTP|LCD|LED|URL|SSD|VPN|RAM|WLAN|PDF|CPU)/.test(x.q) || /^(Welche Hauptzutaten hat Pesto|Wofür ist die Sprache HTML|Was heißt „übermorgen“)/.test(x.q))) x.open = false;

// Automatische Feinjustierung der Schwierigkeit
const MID_CAP = new Set("Amsterdam Kopenhagen Dublin Bukarest Sofia Belgrad Zagreb Ljubljana Bratislava Vilnius Riga Tallinn Minsk Kiew Reykjavik Ankara Nairobi Lima Santiago Bogotá Havanna Brasília Brasilia Seoul Bangkok Hanoi Manila Jakarta Teheran Bagdad Riad Kabul Islamabad Pretoria Wellington Abuja Mexiko-Stadt Buenos_Aires Neu-Delhi Jerusalem Lissabon Luxemburg Valletta Nikosia Sarajevo Skopje Tirana Chisinau Kairo Rabat Tunis Algier Caracas Quito Montevideo Asunción La_Paz Kingston Dhaka Kathmandu Colombo Taipeh Singapur Kuala_Lumpur Addis_Abeba Accra Dakar".replace(/_/g," ").split(" ")).add("Buenos Aires").add("Neu-Delhi").add("Addis Abeba").add("Kuala Lumpur").add("La Paz").add("Mexiko-Stadt");
const EASY_CAP = new Set(["Madrid", "Rom", "Ottawa", "Lissabon", "Bern", "Canberra", "Berlin", "Paris", "London", "Wien", "Moskau", "Tokio", "Peking", "Athen", "Kairo", "Prag", "Budapest", "Stockholm", "Oslo", "Helsinki", "Warschau", "Brüssel", "Amsterdam", "Washington"]);
for (const x of BASE) {
  x.h = fnv(x.q + (x.img || ""));
  if (!EN && x.type === "text" && (x.a.includes("Krake") !== x.a.includes("Oktopus"))) x.a.push(x.a.includes("Krake") ? "Oktopus" : "Krake");
  if (x.img) x.img = x.img.replace(/https:\/\/flagcdn\.com\/w320\/([a-z-]+)\.png/, "/qi/flag/$1.png");   // Flaggen kommen vom eigenen Server
  if (HANDD[x.h] && !x.d) x.d = HANDD[x.h];   // handgeschriebene falsche Antworten
  if (x.fixed) continue;
  if (/komponierte|malte/.test(x.q)) x.lvl = Math.max(x.lvl, 2);
  if (/^Wie heißt die (offizielle )?Hauptstadt/.test(x.q)) x.lvl = EASY_CAP.has(x.a[0]) ? 1 : MID_CAP.has(x.a[0]) ? 2 : 3;
}
const TO = new Map();   // Modus International: deutscher Begriff -> englischer Begriff
if (INT) {
  const T = LG.trans(), E = LG.withLang("en", () => require("./questions")), give = LG.withLang("en", () => require("./giveaway")).giveaway, lc0 = (s) => String(s).toLowerCase().trim();
  for (let i = BASE.length - 1; i >= 0; i--) {
    const x = BASE[i], t = T.get(x.h); if (!t || x.cmp || NURDE.test(t.q) || NOINT.test(t.q)) { BASE.splice(i, 1); continue; }
    const e = { cat: x.cat, q: t.q, a: [...t.a], type: x.type, tol: x.tol, lvl: x.lvl, img: x.img, show: x.show }; if (give(e)) { BASE.splice(i, 1); continue; }
    if (x.d) { x.d = x.d.filter((d) => t.d.has(d)); if (!x.d.length) delete x.d; else e.d = [...t.d.values()]; }
    x.en = e; x.to = new Map(t.d); x.to.set(x.a[0], t.a[0]);
  }
  void E;
  for (const x of BASE) { for (const [k, v] of x.to) if (!TO.has(lc0(k))) TO.set(lc0(k), v); }
  for (const x of BASE) if (x.type === "text") TO.set(lc0(x.a[0]), x.en.a[0]);
}
// „Normal“ soll Allgemeinwissen sein: Was nur Spezialisten wissen, rutscht in „Schwer“ (lvl 3).
const FAMOUS_C = new Set("Deutschland Österreich Schweiz Frankreich Italien Spanien Portugal Großbritannien Vereinigtes Königreich Niederlande Belgien Polen Tschechien Ungarn Griechenland Türkei Russland Ukraine Schweden Norwegen Dänemark Finnland Irland USA Kanada Mexiko Brasilien Argentinien Chile Kolumbien Peru Kuba China Japan Indien Südkorea Thailand Vietnam Indonesien Australien Neuseeland Ägypten Südafrika Marokko Nigeria Kenia Israel Iran Irak Saudi-Arabien Island Kroatien Serbien Rumänien Bulgarien Slowakei Slowenien".split(" "));
const FAMOUS_P = /Einstein|Newton|Edison|Curie|Galilei|Darwin|Bell|Mozart|Beethoven|Vinci|Picasso|Kolumbus|Columbus|Freud|Kopernikus|Pasteur|Gutenberg|Röntgen|Hawking|Tesla|Marx|Goethe|Schiller|Bach|Van Gogh|Michelangelo/;
for (const x of BASE) {
  if (x.fixed || x.lvl >= 3 || x.type !== "text") continue;
  let m;
  if (/Hauptstadt des US-Bundesstaates/.test(x.q)) x.lvl = /Kalifornien|Texas|Florida|New York/.test(x.q) ? 2 : 3;
  else if ((m = x.q.match(/^Welche (Währung gilt|Sprache ist Amtssprache) in (.+?)\?$/))) { if (!FAMOUS_C.has(m[2])) x.lvl = 3; }
  else if (/^Wofür ist .+ vor allem bekannt/.test(x.q) && !FAMOUS_P.test(x.q)) x.lvl = 3;
  else if (/^Was bedeutet das Fremdwort/.test(x.q)) x.lvl = Math.max(x.lvl, 2);
}

// Spezialwissen, das fast niemand weiß: kommt nur noch auf „Schwer“ und auch da selten (siehe niveau.js)
{ const { nische, verraten, fuell } = require("./niveau"); for (let i = BASE.length - 1; i >= 0; i--) { const x = BASE[i]; if (verraten.has(x.h) || fuell(x)) { BASE.splice(i, 1); continue; } if (nische(x)) { x.nische = true; x.lvl = 3; } } }

// Index: Gruppe -> eindeutige Antworten (für Tipps und Bot-Antworten)
const lc = (s) => String(s).toLowerCase().trim();
const GROUPS = {};
for (const x of BASE) {
  if (x.type !== "text") continue;
  for (const gk of [x.g, x.g2]) { if (!gk) continue; const G = GROUPS[gk] = GROUPS[gk] || new Map(); G.set(lc(x.a[0]), x.a[0]); }
}
for (const [g, l] of Object.entries(EXTRA)) { if (INT) for (let i = l.length - 1; i >= 0; i--) if (!TO.has(String(l[i]).toLowerCase().trim())) l.splice(i, 1); const G = GROUPS[g] = GROUPS[g] || new Map(); for (const s of l) if (!G.has(lc(s))) G.set(lc(s), s); }
require("./aliases").addAliases(BASE, (g) => (GROUPS[g] ? [...GROUPS[g].values()] : []));   // „Schalke“, „BVB“, „GTA“, „Amerika“ ... gelten auch

function buildStaticPool(cat) {
  const list = BASE.filter((x) => !cat || cat === "Mix" || x.cat === cat);
  return shuf(list.length ? list : BASE);
}

const DYN = new Map();   // Modus International: gerade erzeugte Rechenfragen, deutsch -> englisch
const dyn = (d, e) => { if (DYN.size > 3000) DYN.delete(DYN.keys().next().value); DYN.set(d, e); };
// ---------- Rechen- und Zahlenreihen (unendlich viele) ----------
function gen0() {   // Kopfrechnen wie in der Show: kurz und im Kopf lösbar
  const a = rnd(3, 12), b = rnd(3, 9), c = rnd(2, 9), x = rnd(11, 89), y = rnd(11, 89), n = rnd(2, 9), sq = rnd(4, 15);
  const E = [[`What is ${a} times ${b}?`, a * b], [`What is ${a} times ${b} plus ${c}?`, a * b + c], [`What is ${x} plus ${y}?`, x + y], [`What is ${x + y} minus ${y}?`, x], [`What is ${a * b} divided by ${b}?`, a], [`What is ${sq} squared?`, sq * sq],
      [`What is the square root of ${sq * sq}?`, sq], [`What is 50 percent of ${n * 20}?`, n * 10], [`What is 10 percent of ${n * 50}?`, n * 5], [`How many legs do ${n} spiders have in total?`, n * 8], [`How many minutes are in ${n} hours?`, n * 60], [`How many days are in ${n} weeks?`, n * 7]];
  const D = [
    [`Was ist ${a} mal ${b}?`, a * b], [`Was ist ${a} mal ${b} plus ${c}?`, a * b + c], [`Was ist ${x} plus ${y}?`, x + y],
    [`Was ist ${x + y} minus ${y}?`, x], [`Was ist ${a * b} geteilt durch ${b}?`, a], [`Was ergibt ${sq} hoch 2?`, sq * sq],
    [`Was ist die Wurzel aus ${sq * sq}?`, sq], [`Wie viel sind 50 Prozent von ${n * 20}?`, n * 10], [`Wie viel sind 10 Prozent von ${n * 50}?`, n * 5],
    [`Wie viele Beine haben ${n} Spinnen zusammen?`, n * 8], [`Wie viele Minuten sind ${n} Stunden?`, n * 60], [`Wie viele Tage sind ${n} Wochen?`, n * 7],
  ];
  const i = rnd(0, D.length - 1), t = EN ? E[i] : D[i]; if (INT) dyn(D[i][0], E[i][0]);
  return { cat: "Sprache & Logik", q: t[0], a: [String(t[1])], type: "num", tol: 0, lvl: 1 };
}

function seq() {
  const t = rnd(0, 3);
  let s, next;
  if (t === 0) { const a = rnd(2, 20), d = rnd(3, 9); s = [0, 1, 2, 3, 4].map((i) => a + d * i); next = a + d * 5; }
  else if (t === 1) { const a = rnd(1, 4), r = pick([2, 3]); s = [0, 1, 2, 3, 4].map((i) => a * r ** i); next = a * r ** 5; }
  else if (t === 2) { const a = rnd(1, 5); s = [1, 2, 3, 4, 5].map((i) => (i + a) ** 2); next = (6 + a) ** 2; }
  else { let v = rnd(1, 10); const inc = rnd(1, 3); s = []; for (let i = 0; i < 5; i++) { s.push(v); v += inc + i; } next = v; }
  if (INT) dyn(`Wie lautet die nächste Zahl? ${s.join(", ")}, …`, `What is the next number? ${s.join(", ")}, …`);
  return { cat: "Sprache & Logik", q: `${EN ? "What is the next number?" : "Wie lautet die nächste Zahl?"} ${s.join(", ")}, …`, a: [String(next)], type: "num", tol: 0 };
}

function gen() {
  return Math.random() < 0.2 ? seq() : gen0();
}

const kindOf = (x) => x.show || x.open ? "show" : x.cmp ? "cmp" : x.q.startsWith("Wahr oder falsch") ? "wf" : x.type === "est" ? "est" : x.img ? (/^(\/|@)/.test(x.img) ? "img" : "emoji") : "text";
const KW = { show: 0.72, text: 0.06, est: 0.03, img: 0.34, emoji: 0.05, wf: 0, cmp: 0 };   // Anteile im Hauptspiel: fast nur offene Fragen, Tabellen-Wissen und Schätzen selten
const wPick = (list, w) => { const t = list.reduce((s, x) => s + w(x), 0); let r = Math.random() * t; for (const x of list) { r -= w(x); if (r <= 0) return x; } return list[list.length - 1]; };

// Zufällige Frage: erst Thema (alle gleich wahrscheinlich), dann Fragetyp, dann Fragefamilie (Wurzel-Gewicht, damit große Tabellen nicht dominieren), dann Frage.
// "avoid" = Fragen, die Mitspieler in den letzten 10 Spielen schon hatten (Hash -> wie viele Spiele her).
const LWT = { leicht: { 1: 6, 2: 0.25, 3: 0 }, mittel: { 1: 3, 2: 1.8, 3: 0 }, schwer: { 1: 0.2, 2: 2, 3: 4 } };
const LW = (x, d) => (x.nische ? (d === "schwer" ? 0.25 : 0) : (LWT[d] || LWT.mittel)[x.lvl || 2]);
const CATS = [...new Set(BASE.map((x) => x.cat))];
// Antwort-Schlüssel: Zwei Fragen mit derselben Antwort (nur anders formuliert) sollen in einem Spiel nicht beide vorkommen.
const AK = new WeakMap();
const ansKeys = (x) => {
  if (!x || !x.a) return [];
  let k = AK.get(x); if (k) return k;
  k = (x.cmp || x.multi || x.type === "est" || x.type === "num" || /^Wahr oder falsch/.test(x.q || "")) ? [] :
    [...new Set(x.a.map((s) => "A|" + String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim()).filter((s) => s.length >= 6 && !/^A\|\d+$/.test(s)))];
  AK.set(x, k); return k;
};
const famOf = (x) => x.f || x.g || "~" + x.cat;
const famKey = (x) => (x.cat || "") + "|" + famOf(x);
function pickQuestion(cat, seen, diff, avoid, recent) {
  const rc = recent && recent.length ? recent : [], lastCat = rc.length ? rc[rc.length - 1].split("|")[0] : null, rfam = new Set(rc.map((k) => k.slice(0, 80)));
  const free = (x) => !BANNED.has(x.h) && !(seen && (seen.has(x.q + (x.img || "")) || ansKeys(x).some((k) => seen.has(k))));
  const fresh = (x) => free(x) && !(avoid && avoid.has(x.h));
  let order = !cat || cat === "Mix" ? shuf(CATS) : [cat];
  if (order.length > 1 && lastCat) order = [...order.filter((c) => c !== lastCat), ...order.filter((c) => c === lastCat)];   // nie zweimal dieselbe Kategorie direkt hintereinander
  let c = order[0], list = [], aged = false;
  for (const cc of order) { const l = BASE.filter((x) => x.cat === cc && fresh(x)); if (l.length) { c = cc; list = l; break; } }
  if (!list.length) for (const cc of order) { const l = BASE.filter((x) => x.cat === cc && free(x)); if (l.length) { c = cc; list = l; aged = true; break; } }
  const by = {};
  for (const x of list) (by[kindOf(x)] = by[kindOf(x)] || []).push(x);
  const kinds = Object.keys(by).map((k) => [k, (k in KW ? KW[k] : 0.1) * (by[k].reduce((s, x) => s + LW(x, diff), 0) / by[k].length)]);
  if (c === "Sprache & Logik") kinds.push(["gen", 0.06 * LW({ lvl: 2 }, diff)]); else if (Math.random() < 0.025 && !rfam.has("Sprache & Logik|~Sprache & Logik")) return gen();
  if (!kinds.some((k) => k[1] > 0)) return gen();
  const k = wPick(kinds, (x) => x[1])[0];
  if (k === "gen") return gen();
  const fam = {};
  for (const x of by[k]) (fam[famOf(x)] = fam[famOf(x)] || []).push(x);
  const fl = Object.values(fam);
  const f = wPick(fl, (l) => Math.sqrt(l.length) * (selten(l[0]) ? 0.12 : /^~/.test(famOf(l[0])) ? 1.6 : 1) * (/^(show-(slogan|logo)|sprichwort|plural|tierlaut|jungtier)$/.test(l[0].f || "") ? 0.35 : 1) * (l.reduce((s, x) => s + LW(x, diff), 0) / l.length) * (rfam.has(famKey(l[0]).slice(0, 80)) ? 0.03 : 1));   // Fragenfamilie der letzten Fragen kaum noch wählen
  return wPick(f, (x) => LW(x, diff) * (x.show ? 4 : 1) * (aged ? (avoid.get(x.h) || 10) : 1));
}

function pickEst(cat, seen, avoid) {
  const all = BASE.filter((x) => x.type === "est");
  const ok = (x) => !BANNED.has(x.h) && !(seen && seen.has(x.q)), fr = (x) => ok(x) && !(avoid && avoid.has(x.h));
  const inCat = all.filter((x) => (!cat || cat === "Mix" || x.cat === cat) && fr(x));
  const any = all.filter(fr), any2 = all.filter(ok);
  return pick(inCat.length ? inCat : any.length ? any : any2.length ? any2 : all);
}

// ---------- Falsche, aber passende Antworten (Tipp-Joker und Bots) ----------
// Reihenfolge: feste Liste (d) -> Gruppe (g) -> ähnlicher Fragenanfang (alter Weg).
const stem = (q, n) => q.split(" ").slice(0, n).join(" ");
const grp = (x) => /Sachsen|Rheinland|Niedersachsen|Thüringen|Mecklenburg|Saarland|Bundesland|Bayern/.test(x.q);
const TWINS = EN ? [["Indonesia", "Monaco", "Poland"], ["Romania", "Chad", "Moldova", "Andorra"], ["Netherlands", "Luxembourg"], ["Ireland", "Ivory Coast"], ["Australia", "New Zealand"], ["Slovenia", "Slovakia", "Russia"]] : [["Indonesien", "Monaco", "Polen"], ["Rumänien", "Tschad", "Moldau", "Andorra"], ["Niederlande", "Luxemburg"], ["Irland", "Elfenbeinküste"], ["Australien", "Neuseeland"], ["Slowenien", "Slowakei", "Russland"]];
const SAME = EN ? [["UK", "United Kingdom"], ["USA", "United States"], ["Soccer", "Football"], ["Netherlands", "Holland"]] : [["Krake", "Oktopus"], ["Korea", "Südkorea"], ["Deutschland", "Westdeutschland"], ["Jurassic Park", "Jurassic World"], ["USA", "Vereinigte Staaten"], ["Großbritannien", "Vereinigtes Königreich"]];   // dasselbe unter zwei Namen: nie beides zur Auswahl
function distractors(Q, n) {
  const a0 = lc(Q.a[0]), used = new Set(Q.a.map(lc)), out = [];
  const bag = (t) => (/ und | and /.test(t) && !/von oben nach unten/.test(Q.q) ? lc(t).split(/,| und | and /).map((w) => w.trim()).sort().join("+") : null);   // „Englisch und Französisch“ = „Französisch und Englisch“
  const bags = new Set(Q.a.map(bag).filter(Boolean));
  if (/Flagge|flag/.test(Q.q)) for (const p of TWINS) if (p.includes(Q.a[0])) for (const t of p) used.add(lc(t));   // fast gleiche Flaggen nie gemeinsam zur Auswahl
  for (const p of SAME) if (Q.a.some((t) => p.includes(t))) for (const t of p) used.add(lc(t));
  const add = (t) => { const b = t && bag(t); if (t && !used.has(lc(t)) && !(b && bags.has(b))) { if (b) bags.add(b); used.add(lc(t)); for (const p of SAME) if (p.includes(t)) for (const z of p) used.add(lc(z)); out.push(t); } return out.length >= n; };
  if (Q.d) for (const t of shuf(Q.d)) if (add(t)) return out;
  if (Q.g2 && GROUPS[Q.g2]) {   // engere Gruppe zuerst (z. B. Nachbarländer), höchstens 3 Stück, damit die Auswahl abwechslungsreich bleibt
    for (const t of shuf([...GROUPS[Q.g2].values()])) { add(t); if (out.length >= Math.min(n, 3)) break; }
  }
  if (Q.g && GROUPS[Q.g] && out.length < n) {
    const pool = shuf([...GROUPS[Q.g].values()]);
    const len = Q.a[0].length;
    pool.sort((p, q) => Math.abs(p.length - len) - Math.abs(q.length - len) + (Math.random() - 0.5) * 6);   // ähnliche Länge bevorzugt, aber mit Zufall
    for (const t of pool) if (add(t)) return out;
  }
  if (out.length >= n) return out;
  const len = Q.a[0].length, words = Q.a[0].split(" ").length, isNum = /^\d+$/.test(Q.a[0]);
  const scored = [];
  for (const x of BASE) {
    if (x.type !== "text" || x.cmp || x.q.startsWith("Wahr oder falsch") || lc(x.a[0]) === a0 || !!x.img !== !!Q.img) continue;
    const st = stem(x.q, 4) === stem(Q.q, 4) ? 6 : stem(x.q, 3) === stem(Q.q, 3) ? 4 : stem(x.q, 2) === stem(Q.q, 2) ? 2 : 0;
    if (st < 4 || x.cat !== Q.cat || grp(x) !== grp(Q)) continue;
    let s = st + (x.cat === Q.cat ? 1.5 : 0) + Math.random() * 1.2;
    const r = x.a[0].length / len;
    if (r > 0.6 && r < 1.7) s += 1;
    if (x.a[0].split(" ").length === words) s += 0.7;
    if (/^\d+$/.test(x.a[0]) === isNum) s += 1;
    scored.push([s, x.a[0]]);
  }
  scored.sort((p, q) => q[0] - p[0]);
  for (const [, t] of scored) if (add(t)) break;
  if (out.length >= n) return out;
  // Zahlen: passende Nachbarwerte erzeugen (Jahre bleiben Jahre, kleine Zahlen bleiben klein)
  if (isNum) {
    const v = +Q.a[0], big = v >= 1000 && v <= 2100;
    const steps = big ? [5, 10, 20, 50, 100, 2, 1] : v < 20 ? [1, 2, 3, 4, 5, 6] : [Math.ceil(v * 0.1), Math.ceil(v * 0.25), Math.ceil(v * 0.5), v];
    for (const st of shuf(steps)) for (const sg of shuf([-1, 1])) { const c = v + sg * st; if (c > 0 && !(big && c > 2100)) add(String(c)); if (out.length >= n) return out; }
    return out;
  }
  // Gleiche Antwortform in derselben Kategorie (Person, Einzelwort, ...) als letzter Ausweg
  const shape = (t) => /\d/.test(t) ? "n" : /^[A-ZÄÖÜ][\wäöüß.'-]+( [A-ZÄÖÜ][\wäöüß.'-]+){1,2}$/.test(t) ? "p" : /^[A-ZÄÖÜ][\wäöüß-]+$/.test(t) ? "w" : "x";
  const sh = shape(Q.a[0]);
  if (sh !== "x" && sh !== "n") {
    const pool = [];
    for (const x of BASE) { if (x.type !== "text" || x.cmp || x.cat !== Q.cat || x.q.startsWith("Wahr oder falsch") || !!x.img !== !!Q.img || shape(x.a[0]) !== sh) continue; pool.push([Math.abs(x.a[0].length - len) + Math.random() * 6, x.a[0]]); }
    pool.sort((p, q) => p[0] - q[0]);
    for (const [, t] of pool.slice(0, 40)) if (add(t) && out.length >= n) break;
  }
  return out;
}

require("./korrektur")(BASE, EN);   // Sprache glätten, Fehlerhaftes entfernen
const groupOf = (g) => (g && GROUPS[g] ? [...GROUPS[g].values()] : []);
module.exports = { selten, TO, DYN, groupOf, ansKeys, BANNED, fnv, famKey, BASE, buildStaticPool, gen, pickQuestion, pickEst, distractors, CATS };
