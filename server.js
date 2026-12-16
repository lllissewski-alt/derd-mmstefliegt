const rnd = (a, b) => a + ((Math.random() * (b - a + 1)) | 0);
const pick = (a) => a[(Math.random() * a.length) | 0];
const shuf = (a) => [...a].sort(() => Math.random() - 0.5);

const BASE = [
  // Geografie (Schwerpunkt: Grenzen, Nachbarländer, Meere, Flüsse, Inseln, Schätzen)
  { cat: "Geografie", q: "An wie viele Nachbarländer grenzt Deutschland?", a: ["9", "neun"], type: "text" },
  { cat: "Geografie", q: "Welches Nachbarland grenzt im Süden an Österreich und im Westen an Deutschland?", a: ["Schweiz", "Die Schweiz"], type: "text" },
  { cat: "Geografie", q: "Welches Land hat die meisten Nachbarländer auf der Welt?", a: ["China"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss bildet auf einem langen Abschnitt die Grenze zwischen Deutschland und Polen?", a: ["Oder"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss fließt durch die meisten Länder Europas?", a: ["Donau"], type: "text" },
  { cat: "Geografie", q: "Welches Meer trennt Europa von Afrika?", a: ["Mittelmeer"], type: "text" },
  { cat: "Geografie", q: "Welche ist die größte Insel der Welt (ohne Kontinente)?", a: ["Grönland"], type: "text" },
  { cat: "Geografie", q: "Welcher Staat ist flächenmäßig der kleinste der Welt?", a: ["Vatikanstadt", "Vatikan"], type: "text" },
  { cat: "Geografie", q: "Durch wie viele Zeitzonen erstreckt sich Russland?", a: ["11", "elf"], type: "text" },
  { cat: "Geografie", q: "Welches Land liegt sowohl in Europa als auch in Asien und hat eine Grenze zu Griechenland und Bulgarien?", a: ["Türkei", "Die Türkei"], type: "text" },
  { cat: "Geografie", q: "Welcher Kanal verbindet das Mittelmeer mit dem Roten Meer?", a: ["Suezkanal"], type: "text" },
  { cat: "Geografie", q: "Welcher Kanal verbindet Atlantik und Pazifik in Mittelamerika?", a: ["Panamakanal"], type: "text" },
  { cat: "Geografie", q: "Welcher See ist der tiefste Süßwassersee der Erde?", a: ["Baikalsee"], type: "text" },
  { cat: "Geografie", q: "In welchem Land liegt die Wüste Sahara größtenteils flächenmäßig?", a: ["Algerien"], type: "text" },
  { cat: "Geografie", q: "Welches Land grenzt an Spanien und Portugal, liegt aber in Nordafrika?", a: ["Marokko"], type: "text" },
  { cat: "Geografie", q: "Welcher Gebirgszug trennt Frankreich und Spanien?", a: ["Pyrenäen"], type: "text" },
  { cat: "Geografie", q: "Welcher Gebirgszug verläuft entlang der Westküste Südamerikas?", a: ["Anden"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Meerenge zwischen Spanien und Marokko?", a: ["Straße von Gibraltar", "Gibraltar"], type: "text" },
  { cat: "Geografie", q: "Schätze: Wie hoch ist der Eiffelturm in Metern?", a: ["330"], type: "est", tol: 0.15 },
  { cat: "Geografie", q: "Schätze: Wie lang ist die Donau ungefähr in Kilometern?", a: ["2850"], type: "est", tol: 0.15 },
  { cat: "Geografie", q: "Schätze: Wie hoch ist die Zugspitze in Metern?", a: ["2962"], type: "est", tol: 0.1 },
  { cat: "Geografie", q: "Schätze: Wie tief ist der Marianengraben in Metern?", a: ["10900"], type: "est", tol: 0.15 },
  { cat: "Geografie", q: "Schätze: Wie viele Länder gehören zur Europäischen Union?", a: ["27"], type: "est", tol: 0.1 },

  // Wissenschaft (Natur, Körper, Chemie, Weltraum, Schätzen)
  { cat: "Wissenschaft", q: "Welches Tier ist das größte Landsäugetier?", a: ["Elefant"], type: "text" },
  { cat: "Wissenschaft", q: "Welcher Planet ist der Sonne am nächsten?", a: ["Merkur"], type: "text" },
  { cat: "Wissenschaft", q: "Welche Farbe entsteht aus Blau und Gelb?", a: ["Grün"], type: "text" },
  { cat: "Wissenschaft", q: "Wie viele Beine hat eine Spinne?", a: ["8", "acht"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Metall ist bei Raumtemperatur flüssig?", a: ["Quecksilber"], type: "text" },
  { cat: "Wissenschaft", q: "Welcher Planet ist der größte in unserem Sonnensystem?", a: ["Jupiter"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Element hat das chemische Symbol Au?", a: ["Gold"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Tier ist das schnellste Landtier?", a: ["Gepard"], type: "text" },
  { cat: "Wissenschaft", q: "Wie viele Farben hat ein Regenbogen klassisch?", a: ["7", "sieben"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Gas nehmen Pflanzen vor allem für die Fotosynthese auf?", a: ["Kohlendioxid", "CO2"], type: "text" },
  { cat: "Wissenschaft", q: "Wie nennt man Wasser im festen Zustand?", a: ["Eis"], type: "text" },
  { cat: "Wissenschaft", q: "Welcher Vogel kann als einziger dauerhaft rückwärts fliegen?", a: ["Kolibri"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Organ pumpt Blut durch den menschlichen Körper?", a: ["Herz"], type: "text" },
  { cat: "Wissenschaft", q: "Aus welchem Gas besteht die Sonne zum größten Teil?", a: ["Wasserstoff"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Edelmetall leitet Strom besonders gut und wird oft in Elektronik genutzt?", a: ["Gold"], type: "text" },
  { cat: "Wissenschaft", q: "Wie heißt der Prozess, bei dem eine Raupe zum Schmetterling wird?", a: ["Metamorphose", "Verwandlung"], type: "text" },
  { cat: "Wissenschaft", q: "Schätze: Wie viele Knochen hat ein erwachsener Mensch?", a: ["206"], type: "est", tol: 0.15 },
  { cat: "Wissenschaft", q: "Schätze: Wie viele Minuten braucht das Sonnenlicht bis zur Erde?", a: ["8.3"], type: "est", tol: 0.25 },
  { cat: "Wissenschaft", q: "Schätze: Wie alt ist die Erde in Milliarden Jahren?", a: ["4.5"], type: "est", tol: 0.2 },
  { cat: "Wissenschaft", q: "Schätze: Wie viele Zähne hat ein Erwachsener normalerweise?", a: ["32"], type: "est", tol: 0.15 },
  { cat: "Wissenschaft", q: "Schätze: Wie viele Grad Celsius hat kochendes Wasser auf Meereshöhe?", a: ["100"], type: "est", tol: 0.05 },

  // Film & Musik (Kino, Serien, Songs, Instrumente, Kunst)
  { cat: "Film & Musik", q: "Wer malte die Mona Lisa?", a: ["Leonardo da Vinci", "da Vinci"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt Marios grüner Bruder aus dem Videospiel?", a: ["Luigi"], type: "text" },
  { cat: "Film & Musik", q: "Wer komponierte die Mondscheinsonate?", a: ["Beethoven", "Ludwig van Beethoven"], type: "text" },
  { cat: "Film & Musik", q: "Wie viele Saiten hat eine klassische Gitarre normalerweise?", a: ["6", "sechs"], type: "text" },
  { cat: "Film & Musik", q: "In welcher Stadt wohnt SpongeBob Schwammkopf?", a: ["Bikini Bottom"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der Hauself, der Harry Potter warnt?", a: ["Dobby"], type: "text" },
  { cat: "Film & Musik", q: "Welches Instrument hat schwarze und weiße Tasten und meist 88 davon?", a: ["Klavier", "Piano"], type: "text" },
  { cat: "Film & Musik", q: "Aus welchem Land stammt die Band ABBA?", a: ["Schweden"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der Bösewicht mit schwarzer Maske und Atemgeräusch aus Star Wars?", a: ["Darth Vader"], type: "text" },
  { cat: "Film & Musik", q: "Welches Tier ist der König der Löwen im gleichnamigen Disney-Film?", a: ["Simba"], type: "text" },
  { cat: "Film & Musik", q: "Wie nennt man ein Trio in der Musik?", a: ["Gruppe aus drei", "Dreiergruppe", "3 Musiker", "drei"], type: "text" },
  { cat: "Film & Musik", q: "Schätze: Wie viele Tasten hat ein Standard-Klavier?", a: ["88"], type: "est", tol: 0.1 },

  // Sport (Regeln, Disziplinen, Begriffe, Rekorde)
  { cat: "Sport", q: "Wie viele Ringe hat die olympische Flagge?", a: ["5", "fünf"], type: "text" },
  { cat: "Sport", q: "Wie viele Feldspieler plus Torwart stehen pro Team beim Fußball auf dem Platz?", a: ["11", "elf"], type: "text" },
  { cat: "Sport", q: "In welcher Sportart gibt es einen 'Homerun'?", a: ["Baseball"], type: "text" },
  { cat: "Sport", q: "Wie viele Minuten dauert ein reguläres Fußballspiel (ohne Nachspielzeit)?", a: ["90", "neunzig"], type: "text" },
  { cat: "Sport", q: "Wie heißt der höchste deutsche Fußball-Pokalwettbewerb für Vereine?", a: ["DFB-Pokal"], type: "text" },
  { cat: "Sport", q: "Welche Farbe hat die Karte im Fußball, die sofort zum Platzverweis führt?", a: ["Rot"], type: "text" },
  { cat: "Sport", q: "Wie nennt man beim Tennis ein Spielstand-Punkt mit 40:40?", a: ["Einstand", "Deuce"], type: "text" },
  { cat: "Sport", q: "Wie viele Spieler stehen beim Basketball gleichzeitig pro Team auf dem Feld?", a: ["5", "fünf"], type: "text" },
  { cat: "Sport", q: "In welcher Sportart nutzt man einen Puck und Schläger auf dem Eis?", a: ["Eishockey"], type: "text" },
  { cat: "Sport", q: "Schätze: Wie lang ist ein klassischer Marathon in Kilometern?", a: ["42.2", "42,2", "42"], type: "est", tol: 0.08 },
  { cat: "Sport", q: "Schätze: Wie viele Minuten dauert ein reguläres Eishockeyspiel (ohne Verlängerung)?", a: ["60"], type: "est", tol: 0.1 },

  // Geschichte (Epochen, Ereignisse, Persönlichkeiten, Bauwerke)
  { cat: "Geschichte", q: "In welchem Jahr fiel die Berliner Mauer?", a: ["1989"], type: "text" },
  { cat: "Geschichte", q: "Wer schrieb das Drama 'Faust'?", a: ["Goethe", "Johann Wolfgang von Goethe"], type: "text" },
  { cat: "Geschichte", q: "Wer erreichte 1492 mit Schiffen den amerikanischen Kontinent?", a: ["Kolumbus", "Christoph Kolumbus"], type: "text" },
  { cat: "Geschichte", q: "Wer meldete 1517 in Wittenberg seine 95 Thesen an?", a: ["Martin Luther", "Luther"], type: "text" },
  { cat: "Geschichte", q: "Wie hießen die alten Bilderschriften der Ägypter?", a: ["Hieroglyphen"], type: "text" },
  { cat: "Geschichte", q: "Welches berühmte Amphitheater steht in Rom?", a: ["Kolosseum"], type: "text" },
  { cat: "Geschichte", q: "Welches Schiff sank auf seiner Jungfernfahrt 1912 nach einer Kollision mit einem Eisberg?", a: ["Titanic"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr landeten die ersten Menschen auf dem Mond?", a: ["1969"], type: "text" },
  { cat: "Geschichte", q: "Welche Mauer trennte bis 1989 Ost- und West-Berlin?", a: ["Berliner Mauer"], type: "text" },
  { cat: "Geschichte", q: "Schätze: Wie viele Jahre dauerte der Dreißigjährige Krieg?", a: ["30"], type: "est", tol: 0.1 }
];

// Grenzen & Nachbarländer (ohne "Hauptstadt von ...")
const BORDERS = [
  ["Deutschland", "Dänemark"],
  ["Deutschland", "Niederlande"],
  ["Deutschland", "Belgien"],
  ["Deutschland", "Luxemburg"],
  ["Deutschland", "Frankreich"],
  ["Deutschland", "Schweiz"],
  ["Deutschland", "Österreich"],
  ["Deutschland", "Tschechien"],
  ["Deutschland", "Polen"],
  ["Frankreich", "Spanien"],
  ["Frankreich", "Italien"],
  ["Frankreich", "Belgien"],
  ["Italien", "Österreich"],
  ["Italien", "Slowenien"],
  ["Polen", "Tschechien"],
  ["Polen", "Slowakei"],
  ["Polen", "Ukraine"],
  ["Spanien", "Portugal"],
  ["Schweden", "Norwegen"],
  ["Schweden", "Finnland"],
  ["Kanada", "USA"],
  ["Brasilien", "Argentinien"]
];

// Städte & Länder (ohne immer nur "Hauptstadt von ..." zu fragen)
const CITIES = [
  ["Paris", "Frankreich"], ["München", "Deutschland"], ["Hamburg", "Deutschland"],
  ["Wien", "Österreich"], ["Zürich", "Schweiz"], ["Warschau", "Polen"],
  ["Stockholm", "Schweden"], ["Oslo", "Norwegen"], ["Kopenhagen", "Dänemark"],
  ["Helsinki", "Finnland"], ["Dublin", "Irland"], ["Brüssel", "Belgien"],
  ["Amsterdam", "Niederlande"], ["Prag", "Tschechien"], ["Budapest", "Ungarn"],
  ["Zagreb", "Kroatien"], ["Bukarest", "Rumänien"], ["Athen", "Griechenland"],
  ["Lissabon", "Portugal"], ["Madrid", "Spanien"], ["Rom", "Italien"],
  ["Tokio", "Japan"], ["Seoul", "Südkorea"], ["Bangkok", "Thailand"],
  ["Kairo", "Ägypten"], ["Nairobi", "Kenja"], ["Buenos Aires", "Argentinien"],
  ["Lima", "Peru"], ["Ottawa", "Kanada"], ["Canberra", "Australien"]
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

// Kreative "Was passt nicht?"-Rätsel pro Kategorie
const ODD_ONE_OUT = [
  { cat: "Geografie", items: ["Rhein", "Donau", "Elbe", "Sahara"], odd: "Sahara", why: "Wüste statt Fluss" },
  { cat: "Geografie", items: ["Norwegen", "Schweden", "Finnland", "Portugal"], odd: "Portugal", why: "liegt nicht in Nordeuropa/Skandinavien" },
  { cat: "Geografie", items: ["Anden", "Alpen", "Pyrenäen", "Nil"], odd: "Nil", why: "Fluss statt Gebirge" },
  { cat: "Geografie", items: ["Grönland", "Madagaskar", "Island", "Ägypten"], odd: "Ägypten", why: "keine Insel" },
  { cat: "Wissenschaft", items: ["Merkur", "Mars", "Jupiter", "Pluto"], odd: "Pluto", why: "Zwergplanet statt klassischer Planet" },
  { cat: "Wissenschaft", items: ["Sauerstoff", "Stickstoff", "Helium", "Quarz"], odd: "Quarz", why: "Mineral/Feststoff statt Gas" },
  { cat: "Wissenschaft", items: ["Fledermaus", "Delfin", "Wal", "Hai"], odd: "Hai", why: "Fisch statt Säugetier" },
  { cat: "Sport", items: ["Tennis", "Badminton", "Tischtennis", "Rudern"], odd: "Rudern", why: "kein Rückschlag-/Ballspiel mit Schläger" },
  { cat: "Sport", items: ["Abseits", "Elfmeter", "Ecke", "Touchdown"], odd: "Touchdown", why: "Football statt Fußball" },
  { cat: "Film & Musik", items: ["Geige", "Cello", "Kontrabass", "Trompete"], odd: "Trompete", why: "Blechblasinstrument statt Streichinstrument" },
  { cat: "Geschichte", items: ["Kolosseum", "Pantheon", "Forum Romanum", "Brandenburger Tor"], odd: "Brandenburger Tor", why: "neuzeitlich in Berlin statt antikes Rom" }
];

const WORDS = [
  "Schmetterling", "Kartoffel", "Fahrrad", "Regenbogen", "Bibliothek", "Krokodil",
  "Computer", "Schokolade", "Wasserfall", "Fußball", "Känguru", "Sonnenschein",
  "Elefant", "Kühlschrank", "Abenteuer", "Gitarre", "Zauberer", "Pinguin",
  "Feuerwehr", "Marmelade", "Dinosaurier", "Astronaut", "Vulkan", "Leuchtturm",
  "Pyramide", "Labyrinth", "Schifffahrt", "Weltreise", "Gewitter", "Sternschnuppe"
];

function mostFrequentLetter(word) {
  const clean = word.toUpperCase().replace(/[^A-ZÄÖÜ]/g, "");
  const map = new Map();
  for (const ch of clean) map.set(ch, (map.get(ch) || 0) + 1);
  let best = clean[0], max = 0;
  for (const [ch, cnt] of map.entries()) {
    if (cnt > max) { max = cnt; best = ch; }
  }
  return best;
}

function buildPool() {
  const list = [...BASE];

  for (const [a, b] of BORDERS) {
    list.push({
      cat: "Geografie",
      q: `Welches Nachbarland grenzt direkt an ${a} – ist es ${b} oder Japan?`,
      a: [b],
      type: "text"
    });
    list.push({
      cat: "Geografie",
      q: `Teilen sich ${a} und ${b} eine gemeinsame Landesgrenze? (Ja/Nein)`,
      a: ["Ja"],
      type: "text"
    });
  }

  for (const [stadt, land] of CITIES) {
    list.push({
      cat: "Geografie",
      q: `In welchem Land liegt die Stadt ${stadt}?`,
      a: [land],
      type: "text"
    });
  }

  for (const [land, ...waehrung] of CURRENCIES) {
    list.push({
      cat: "Geografie",
      q: `Womit bezahlt man in ${land} (Währung)?`,
      a: waehrung,
      type: "text"
    });
  }

  for (const [el, sym] of ELEMENTS) {
    list.push({
      cat: "Wissenschaft",
      q: `Welches chemische Element hat das Symbol ${sym}?`,
      a: [el],
      type: "text"
    });
  }

  for (const item of ODD_ONE_OUT) {
    list.push({
      cat: item.cat,
      q: `Was passt hier nicht in die Reihe: ${item.items.join(", ")}?`,
      a: [item.odd],
      type: "text",
      hint: `Hinweis: ${item.why}.`
    });
  }

  for (const w of WORDS) {
    list.push({
      cat: "Mix",
      q: `Welcher Buchstabe kommt im Wort „${w}“ am häufigsten vor?`,
      a: [mostFrequentLetter(w)],
      type: "exact"
    });
    const midIdx = Math.floor((w.length - 1) / 2);
    list.push({
      cat: "Mix",
      q: `Welcher Buchstabe steht genau in der Mitte von „${w}“?`,
      a: [w[midIdx].toUpperCase()],
      type: "exact"
    });
  }

  // Kreativere Kopfrechen- & Knobelaufgaben ohne #nummern
  for (let i = 0; i < 600; i++) {
    const mode = i % 4;
    if (mode === 0) {
      const a = rnd(6, 18), b = rnd(4, 15);
      list.push({ cat: "Mix", q: `Kopfrechnen: Wie viel ist das Doppelte von ${a} × ${b}?`, a: [String(a * b * 2)], type: "num", tol: 0 });
    } else if (mode === 1) {
      const p = pick([10, 20, 25, 50]);
      const base = rnd(3, 12) * 20;
      list.push({ cat: "Mix", q: `Wie viel sind ${p}% von ${base}?`, a: [String((base * p) / 100)], type: "num", tol: 0 });
    } else if (mode === 2) {
      const start = rnd(20, 250), step = rnd(7, 25), steps = rnd(3, 5);
      const ans = start + step * steps;
      const seq = Array.from({ length: steps }, (_, k) => start + step * k).join(", ");
      list.push({ cat: "Mix", q: `Welche Zahl kommt als Nächstes in der Reihe: ${seq}, ...?`, a: [String(ans)], type: "num", tol: 0 });
    } else {
      const w = WORDS[i % WORDS.length];
      list.push({
        cat: "Mix",
        q: `Welcher Buchstabe kommt in „${w}“ am häufigsten vor?`,
        a: [mostFrequentLetter(w)],
        type: "exact"
      });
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
  if (x < 0.45) {
    const a = rnd(5, 16), b = rnd(4, 14);
    return { cat: "Mix", q: `Rechne im Kopf: ${a} × ${b} + 10`, a: [String(a * b + 10)], type: "num", tol: 0 };
  }
  if (x < 0.75) {
    const start = rnd(15, 200), step = rnd(6, 24);
    return {
      cat: "Mix",
      q: `Zahlenreihe: ${start}, ${start + step}, ${start + step * 2}, ... – wie lautet die nächste Zahl?`,
      a: [String(start + step * 3)],
      type: "num",
      tol: 0
    };
  }
  const w = pick(WORDS);
  return {
    cat: "Mix",
    q: `Welcher Buchstabe kommt in „${w}“ am häufigsten vor?`,
    a: [mostFrequentLetter(w)],
    type: "exact"
  };
}

module.exports = { ALL_QUESTIONS, getPoolByCat, genChallenge, WORDS };
