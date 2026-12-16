const rnd = (a, b) => a + ((Math.random() * (b - a + 1)) | 0);
const pick = (a) => a[(Math.random() * a.length) | 0];
const shuf = (a) => [...a].sort(() => Math.random() - 0.5);

const BASE = [
  // Geografie
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Australien?", a: ["Canberra"], type: "text" },
  { cat: "Geografie", q: "Wie viele Bundesländer hat Deutschland?", a: ["16", "sechzehn"], type: "text" },
  { cat: "Geografie", q: "In welchem Land steht der Eiffelturm?", a: ["Frankreich"], type: "text" },
  { cat: "Geografie", q: "Wie viele Kontinente gibt es?", a: ["7", "sieben"], type: "text" },
  { cat: "Geografie", q: "Wie heißt der längste Fluss Deutschlands?", a: ["Rhein"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Spanien?", a: ["Madrid"], type: "text" },
  { cat: "Geografie", q: "Welcher Ozean ist der größte?", a: ["Pazifik", "Pazifischer Ozean"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Kanada?", a: ["Ottawa"], type: "text" },
  { cat: "Geografie", q: "Welches ist das größte Land der Erde?", a: ["Russland"], type: "text" },
  { cat: "Geografie", q: "Welche Sprache spricht man in Brasilien?", a: ["Portugiesisch"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Italien?", a: ["Rom"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt der Schweiz?", a: ["Bern"], type: "text" },
  { cat: "Geografie", q: "In welcher Stadt steht das Brandenburger Tor?", a: ["Berlin"], type: "text" },
  { cat: "Geografie", q: "Welches Land hat die Form eines Stiefels?", a: ["Italien"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Portugal?", a: ["Lissabon"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Griechenland?", a: ["Athen"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Ägypten?", a: ["Kairo"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Japan?", a: ["Tokio", "Tokyo"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss fließt durch London?", a: ["Themse"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss fließt durch Paris?", a: ["Seine"], type: "text" },
  { cat: "Geografie", q: "Schätze: Wie hoch ist der Eiffelturm in Metern?", a: ["330"], type: "est", tol: 0.15 },
  { cat: "Geografie", q: "Schätze: Wie lang ist der Rhein in Kilometern?", a: ["1230"], type: "est", tol: 0.15 },
  { cat: "Geografie", q: "Schätze: Wie hoch ist die Zugspitze in Metern?", a: ["2962"], type: "est", tol: 0.1 },
  { cat: "Geografie", q: "Schätze: Wie tief ist der Marianengraben in Metern?", a: ["10900"], type: "est", tol: 0.15 },
  { cat: "Geografie", q: "Schätze: Wie lang ist der Äquator in Kilometern?", a: ["40075"], type: "est", tol: 0.1 },
  { cat: "Geografie", q: "Schätze: Wie hoch ist der Mount Everest in Metern?", a: ["8849"], type: "est", tol: 0.1 },

  // Wissenschaft
  { cat: "Wissenschaft", q: "Welches Tier ist das größte Landsäugetier?", a: ["Elefant"], type: "text" },
  { cat: "Wissenschaft", q: "Welcher Planet ist der Sonne am nächsten?", a: ["Merkur"], type: "text" },
  { cat: "Wissenschaft", q: "Welche Farbe entsteht aus Blau und Gelb?", a: ["Grün"], type: "text" },
  { cat: "Wissenschaft", q: "Wie viele Beine hat eine Spinne?", a: ["8", "acht"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Metall ist bei Raumtemperatur flüssig?", a: ["Quecksilber"], type: "text" },
  { cat: "Wissenschaft", q: "Welcher Planet ist der größte?", a: ["Jupiter"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Element hat das Symbol O?", a: ["Sauerstoff"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Tier ist das schnellste Landtier?", a: ["Gepard"], type: "text" },
  { cat: "Wissenschaft", q: "Wie viele Farben hat ein Regenbogen?", a: ["7", "sieben"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Gas brauchen Pflanzen zur Fotosynthese?", a: ["Kohlendioxid", "CO2"], type: "text" },
  { cat: "Wissenschaft", q: "Wie nennt man Wasser im festen Zustand?", a: ["Eis"], type: "text" },
  { cat: "Wissenschaft", q: "Welcher Vogel kann rückwärts fliegen?", a: ["Kolibri"], type: "text" },
  { cat: "Wissenschaft", q: "Wie heißt der rote Planet in unserem Sonnensystem?", a: ["Mars"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Säugetier kann richtig fliegen?", a: ["Fledermaus"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Gas atmen wir hauptsächlich zum Überleben ein?", a: ["Sauerstoff"], type: "text" },
  { cat: "Wissenschaft", q: "Wie viele Planeten hat unser Sonnensystem?", a: ["8", "acht"], type: "text" },
  { cat: "Wissenschaft", q: "Schätze: Wie viele Knochen hat ein erwachsener Mensch?", a: ["206"], type: "est", tol: 0.15 },
  { cat: "Wissenschaft", q: "Schätze: Wie viele Minuten braucht das Sonnenlicht bis zur Erde?", a: ["8.3"], type: "est", tol: 0.25 },
  { cat: "Wissenschaft", q: "Schätze: Wie alt ist die Erde in Milliarden Jahren?", a: ["4.5"], type: "est", tol: 0.2 },
  { cat: "Wissenschaft", q: "Schätze: Wie viele Zähne hat ein Erwachsener?", a: ["32"], type: "est", tol: 0.15 },

  // Film & Musik
  { cat: "Film & Musik", q: "Wer malte die Mona Lisa?", a: ["Leonardo da Vinci", "da Vinci"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt Marios Bruder im Videospiel?", a: ["Luigi"], type: "text" },
  { cat: "Film & Musik", q: "Wer komponierte die Mondscheinsonate?", a: ["Beethoven"], type: "text" },
  { cat: "Film & Musik", q: "Wie viele Saiten hat eine normale Gitarre?", a: ["6", "sechs"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der gelbe Schwamm aus der Zeichentrickserie?", a: ["SpongeBob"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der Zauberschüler mit der Blitz-Narbe auf der Stirn?", a: ["Harry Potter"], type: "text" },
  { cat: "Film & Musik", q: "In welchem Film spielt ein Spielzeug-Cowboy namens Woody mit?", a: ["Toy Story"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der grüne Oger aus dem Animationsfilm?", a: ["Shrek"], type: "text" },
  { cat: "Film & Musik", q: "Wie viele Tasten hat ein Klavier?", a: ["88"], type: "est", tol: 0.1 },

  // Sport
  { cat: "Sport", q: "Wie viele Ringe hat die olympische Flagge?", a: ["5", "fünf"], type: "text" },
  { cat: "Sport", q: "Wie viele Spieler stehen pro Mannschaft auf dem Fußballfeld?", a: ["11", "elf"], type: "text" },
  { cat: "Sport", q: "In welcher Sportart gibt es den Begriff 'Homerun'?", a: ["Baseball"], type: "text" },
  { cat: "Sport", q: "Wie viele Minuten dauert ein reguläres Fußballspiel ohne Nachspielzeit?", a: ["90", "neunzig"], type: "text" },
  { cat: "Sport", q: "Wie heißt die höchste deutsche Fußball-Spielklasse?", a: ["Bundesliga"], type: "text" },
  { cat: "Sport", q: "Welche Farbe hat die gelbe Karte im Fußball?", a: ["Gelb"], type: "text" },
  { cat: "Sport", q: "In welcher Sportart schlägt man einen Federball über ein Netz?", a: ["Badminton"], type: "text" },
  { cat: "Sport", q: "Wie lang ist ein klassischer Marathon in Kilometern?", a: ["42.2", "42,2", "42"], type: "est", tol: 0.08 },

  // Geschichte
  { cat: "Geschichte", q: "In welchem Jahr fiel die Berliner Mauer?", a: ["1989"], type: "text" },
  { cat: "Geschichte", q: "Wer schrieb Faust?", a: ["Goethe"], type: "text" },
  { cat: "Geschichte", q: "Wer entdeckte 1492 Amerika?", a: ["Kolumbus", "Christoph Kolumbus"], type: "text" },
  { cat: "Geschichte", q: "Wer gilt als Erfinder der Glühbirne?", a: ["Edison", "Thomas Edison"], type: "text" },
  { cat: "Geschichte", q: "Wie hießen die alten Schriftzeichen in Ägypten?", a: ["Hieroglyphen"], type: "text" },
  { cat: "Geschichte", q: "Welches Bauwerk steht in Rom und war eine Arena für Gladiatoren?", a: ["Kolosseum"], type: "text" },
  { cat: "Geschichte", q: "Welches Volk baute die großen Pyramiden von Gizeh?", a: ["Ägypter"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr landeten die ersten Menschen auf dem Mond?", a: ["1969"], type: "text" }
];

const CAPITALS = [
  ["Frankreich", "Paris"], ["Deutschland", "Berlin"], ["Österreich", "Wien"],
  ["Polen", "Warschau"], ["Schweden", "Stockholm"], ["Norwegen", "Oslo"],
  ["Dänemark", "Kopenhagen"], ["Finnland", "Helsinki"], ["Irland", "Dublin"],
  ["Belgien", "Brüssel"], ["Niederlande", "Amsterdam"], ["Tschechien", "Prag"],
  ["Ungarn", "Budapest"], ["Kroatien", "Zagreb"], ["Rumänien", "Bukarest"],
  ["Bulgarien", "Sofia"], ["Türkei", "Ankara"], ["Indien", "Neu-Delhi"],
  ["China", "Peking"], ["Südkorea", "Seoul"], ["Thailand", "Bangkok"],
  ["Mexiko", "Mexiko-Stadt"], ["Argentinien", "Buenos Aires"], ["Chile", "Santiago de Chile"],
  ["Peru", "Lima"], ["Kolumbien", "Bogotá"], ["Marokko", "Rabat"],
  ["Tunesien", "Tunis"], ["Kenja", "Nairobi"], ["Südafrika", "Pretoria"]
];

const CURRENCIES = [
  ["Japan", "Yen"], ["USA", "US-Dollar", "Dollar"], ["Großbritannien", "Pfund", "Britisches Pfund"],
  ["Schweiz", "Franken", "Schweizer Franken"], ["Schweden", "Krone", "Schwedische Krone"],
  ["Norwegen", "Krone", "Norwegische Krone"], ["Dänemark", "Krone", "Dänische Krone"],
  ["Polen", "Zloty", "Złoty"], ["Türkei", "Lira", "Türkische Lira"],
  ["Mexiko", "Peso", "Mexikanischer Peso"], ["Indien", "Rupie", "Indische Rupie"],
  ["China", "Yuan", "Renminbi"], ["Brasilien", "Real", "Brasilianischer Real"],
  ["Kanada", "Kanadischer Dollar", "Dollar"], ["Australien", "Australischer Dollar", "Dollar"]
];

const ELEMENTS = [
  ["Gold", "Au"], ["Silber", "Ag"], ["Eisen", "Fe"], ["Kupfer", "Cu"],
  ["Kohlenstoff", "C"], ["Stickstoff", "N"], ["Wasserstoff", "H"], ["Helium", "He"],
  ["Natrium", "Na"], ["Kalium", "K"], ["Calcium", "Ca"], ["Magnesium", "Mg"],
  ["Aluminium", "Al"], ["Chlor", "Cl"], ["Neon", "Ne"], ["Zink", "Zn"]
];

const EST_EXTRA = [
  ["Geografie", "Wie viele Einwohner hat Deutschland in Millionen (gerundet)?", "84", 0.12],
  ["Geografie", "Wie viele Einwohner hat Berlin in Millionen (gerundet)?", "3.8", 0.15],
  ["Geografie", "Wie viele Länder gehören zur Europäischen Union?", "27", 0.1],
  ["Geografie", "Wie lang ist die Donau ungefähr in Kilometern?", "2850", 0.15],
  ["Wissenschaft", "Wie viele Grad Celsius hat kochendes Wasser auf Meereshöhe?", "100", 0.05],
  ["Wissenschaft", "Wie viele Zähne hat ein Milchgebiss?", "20", 0.1],
  ["Wissenschaft", "Wie viele Stunden hat eine Woche?", "168", 0.1],
  ["Sport", "Wie viele Minuten hat ein Eishockeyspiel regulär (ohne Verlängerung)?", "60", 0.1],
  ["Sport", "Wie viele Punkte zählt ein normaler Wurf im Basketball?", "2", 0.1],
  ["Geschichte", "Wie viele Jahre dauerte der Dreißigjährige Krieg?", "30", 0.1]
];

const WORDS = [
  "Schmetterling", "Kartoffel", "Fahrrad", "Regenbogen", "Bibliothek", "Krokodil",
  "Computer", "Schokolade", "Wasserfall", "Fußball", "Känguru", "Sonnenschein",
  "Elefant", "Kühlschrank", "Abenteuer", "Gitarre", "Zauberer", "Pinguin",
  "Feuerwehr", "Marmelade", "Dinosaurier", "Astronaut", "Vulkan", "Leuchtturm",
  "Pyramide", "Labyrinth", "Schiffahrt", "Weltreise", "Gewitter", "Sternschnuppe"
];

function buildPool() {
  const list = [...BASE];

  for (const [land, stadt] of CAPITALS) {
    list.push({ cat: "Geografie", q: `Wie heißt die Hauptstadt von ${land}?`, a: [stadt], type: "text" });
    list.push({ cat: "Geografie", q: `In welchem Land liegt die Stadt ${stadt}?`, a: [land], type: "text" });
  }

  for (const [land, ...waehrung] of CURRENCIES) {
    list.push({ cat: "Geografie", q: `Wie heißt die Währung in ${land}?`, a: waehrung, type: "text" });
  }

  for (const [el, sym] of ELEMENTS) {
    list.push({ cat: "Wissenschaft", q: `Wie lautet das chemische Symbol für ${el}?`, a: [sym], type: "text" });
    list.push({ cat: "Wissenschaft", q: `Welches chemische Element hat das Symbol ${sym}?`, a: [el], type: "text" });
  }

  for (const [cat, q, a, tol] of EST_EXTRA) {
    list.push({ cat, q: q.startsWith("Schätze:") ? q : `Schätze: ${q}`, a: [String(a)], type: "est", tol });
  }

  for (const w of WORDS) {
    list.push({ cat: "Mix", q: `Buchstabiere rückwärts: ${w}`, a: [w.split("").reverse().join("")], type: "exact" });
    list.push({ cat: "Mix", q: `Wie viele Buchstaben hat das Wort „${w}“?`, a: [String(w.length)], type: "num", tol: 0 });
    const idx = rnd(1, Math.min(6, w.length));
    list.push({ cat: "Mix", q: `Welcher ist der ${idx}. Buchstabe von „${w}“?`, a: [w[idx - 1].toUpperCase()], type: "exact" });
  }

  // Zusätzliche eindeutige Rechen- & Buchstabier-Aufgaben für > 1000 Fragen gesamt
  for (let i = 0; i < 820; i++) {
    if (i % 2 === 0) {
      const a = rnd(3, 19);
      const b = rnd(3, 19);
      const kind = i % 6;
      if (kind === 0) {
        list.push({ cat: "Mix", q: `Rechne: ${a} × ${b} (#${i + 1})`, a: [String(a * b)], type: "num", tol: 0 });
      } else if (kind === 2) {
        const x = rnd(100, 600);
        const y = rnd(50, 399);
        list.push({ cat: "Mix", q: `Rechne: ${x} + ${y} (#${i + 1})`, a: [String(x + y)], type: "num", tol: 0 });
      } else {
        const p = pick([10, 20, 25, 50]);
        const baseNum = rnd(2, 10) * 20;
        list.push({ cat: "Mix", q: `Rechne: ${p}% von ${baseNum} (#${i + 1})`, a: [String((baseNum * p) / 100)], type: "num", tol: 0 });
      }
    } else {
      const w = WORDS[i % WORDS.length];
      if (i % 3 === 1) {
        list.push({ cat: "Mix", q: `Buchstabiere rückwärts (#${i + 1}): ${w}`, a: [w.split("").reverse().join("")], type: "exact" });
      } else {
        const pos = rnd(1, w.length);
        list.push({ cat: "Mix", q: `Welcher ist der ${pos}. Buchstabe von „${w}“ (#${i + 1})?`, a: [w[pos - 1].toUpperCase()], type: "exact" });
      }
    }
  }

  return list;
}

const ALL_QUESTIONS = buildPool();

function getPoolByCat(cat) {
  if (!cat || cat === "Mix") return shuf(ALL_QUESTIONS);
  const filtered = ALL_QUESTIONS.filter((q) => q.cat === cat);
  return filtered.length ? shuf(filtered) : shuf(ALL_QUESTIONS);
}

function genChallenge() {
  const x = Math.random();
  const w = pick(WORDS);
  if (x < 0.5) {
    const a = rnd(3, 19);
    const b = rnd(3, 19);
    const p = pick([10, 20, 25, 50]);
    const n = rnd(2, 9) * 20;
    const t = pick([
      [`${a} × ${b}`, a * b],
      [`${rnd(100, 500)} + ${rnd(100, 500)}`],
      [`${p}% von ${n * 5}`, (n * 5 * p) / 100],
      [`${a * b} ÷ ${b}`, a]
    ]);
    const v = t[1] !== undefined ? t[1] : eval(t[0].replace("+", "+"));
    return { cat: "Mix", q: "Rechne: " + t[0], a: [String(v)], type: "num", tol: 0 };
  }
  const k = Math.random();
  if (k < 0.4) return { cat: "Mix", q: `Buchstabiere rückwärts: ${w}`, a: [w.split("").reverse().join("")], type: "exact" };
  if (k < 0.7) return { cat: "Mix", q: `Wie viele Buchstaben hat das Wort „${w}“?`, a: [String(w.length)], type: "num", tol: 0 };
  const idx = rnd(1, Math.min(5, w.length));
  return { cat: "Mix", q: `Welcher ist der ${idx}. Buchstabe von „${w}“?`, a: [w[idx - 1].toUpperCase()], type: "exact" };
}

module.exports = { ALL_QUESTIONS, getPoolByCat, genChallenge, WORDS };