const rnd = (a, b) => a + ((Math.random() * (b - a + 1)) | 0);
const pick = (a) => a[(Math.random() * a.length) | 0];
const shuf = (a) => [...a].sort(() => Math.random() - 0.5);

const BASE = [
  // ================= GEOGRAFIE =================
  { cat: "Geografie", q: "Welches Gebirge trennt Frankreich und Spanien?", a: ["Pyrenäen"], type: "text" },
  { cat: "Geografie", q: "Welches Gebirge verläuft entlang der Westküste Südamerikas?", a: ["Anden"], type: "text" },
  { cat: "Geografie", q: "Welches Gebirge erstreckt sich über Deutschland, Österreich, die Schweiz und Italien?", a: ["Alpen"], type: "text" },
  { cat: "Geografie", q: "Welches Gebirge trennt Europa und Asien in Russland traditionell?", a: ["Ural"], type: "text" },
  { cat: "Geografie", q: "Welches Mittelgebirge im Südwesten Deutschlands ist berühmt für dichte Tannenwälder?", a: ["Schwarzwald"], type: "text" },
  { cat: "Geografie", q: "Wie heißt das höchste Gebirge der Erde?", a: ["Himalaya"], type: "text" },
  { cat: "Geografie", q: "Welches Gebirge liegt in Nordafrika, unter anderem in Marokko?", a: ["Atlas", "Atlasgebirge"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss fließt durch die meisten Länder Europas?", a: ["Donau"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss bildet streckenweise die Grenze zwischen Deutschland und Polen?", a: ["Oder"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss fließt durch London?", a: ["Themse"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss fließt durch Paris?", a: ["Seine"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss fließt durch Rom?", a: ["Tiber"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss fließt durch Kairo?", a: ["Nil"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss hat das größte Einzugsgebiet und fließt durch Südamerika?", a: ["Amazonas"], type: "text" },
  { cat: "Geografie", q: "Welcher See in Sibirien ist der tiefste Süßwassersee der Erde?", a: ["Baikalsee"], type: "text" },
  { cat: "Geografie", q: "Welcher große See grenzt an Deutschland, Österreich und die Schweiz?", a: ["Bodensee"], type: "text" },
  { cat: "Geografie", q: "Welches Meer trennt Europa von Afrika?", a: ["Mittelmeer"], type: "text" },
  { cat: "Geografie", q: "Welcher Ozean liegt zwischen Amerika sowie Europa und Afrika?", a: ["Atlantik", "Atlantischer Ozean"], type: "text" },
  { cat: "Geografie", q: "Welcher Ozean ist der größte und tiefste der Erde?", a: ["Pazifik", "Pazifischer Ozean"], type: "text" },
  { cat: "Geografie", q: "Welcher Kanal verbindet das Mittelmeer mit dem Roten Meer?", a: ["Suezkanal"], type: "text" },
  { cat: "Geografie", q: "Welcher Kanal verbindet Atlantik und Pazifik in Mittelamerika?", a: ["Panamakanal"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Meerenge zwischen Spanien und Marokko?", a: ["Straße von Gibraltar", "Gibraltar"], type: "text" },
  { cat: "Geografie", q: "Welche ist die größte Insel der Welt (ohne Kontinente)?", a: ["Grönland"], type: "text" },
  { cat: "Geografie", q: "Welcher Staat ist flächenmäßig der kleinste der Welt?", a: ["Vatikanstadt", "Vatikan"], type: "text" },
  { cat: "Geografie", q: "An wie viele Nachbarländer grenzt Deutschland?", a: ["9", "neun"], type: "text" },
  { cat: "Geografie", q: "Welches Land hat die meisten Nachbarländer auf der Welt?", a: ["China"], type: "text" },
  { cat: "Geografie", q: "Welches Land hat durch seine Überseegebiete die meisten Zeitzonen?", a: ["Frankreich"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Neuseeland?", a: ["Wellington"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Island?", a: ["Reykjavik", "Reykjavík"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt der Mongolei?", a: ["Ulaanbaatar", "Ulan Bator"], type: "text" },
  { cat: "Geografie", q: "In welchem Land liegt die historische Stadt Timbuktu?", a: ["Mali"], type: "text" },
  { cat: "Geografie", q: "In welchem Land liegt Machu Picchu?", a: ["Peru"], type: "text" },
  { cat: "Geografie", q: "Schätze: Wie hoch ist der Eiffelturm in Metern?", a: ["330"], type: "est", tol: 0.15 },
  { cat: "Geografie", q: "Schätze: Wie lang ist die Donau ungefähr in Kilometern?", a: ["2850"], type: "est", tol: 0.15 },
  { cat: "Geografie", q: "Schätze: Wie hoch ist die Zugspitze in Metern?", a: ["2962"], type: "est", tol: 0.1 },
  { cat: "Geografie", q: "Schätze: Wie tief ist der Marianengraben in Metern?", a: ["10900"], type: "est", tol: 0.15 },
  { cat: "Geografie", q: "Schätze: Wie hoch ist der Mount Everest in Metern?", a: ["8849", "8848"], type: "est", tol: 0.08 },

  // ================= WISSENSCHAFT =================
  { cat: "Wissenschaft", q: "Welches ist das häufigste chemische Element im Universum?", a: ["Wasserstoff"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Gas macht mit rund 78 Prozent den größten Teil der Erdatmosphäre aus?", a: ["Stickstoff"], type: "text" },
  { cat: "Wissenschaft", q: "Wie nennt man den direkten Übergang von gasförmig zu fest?", a: ["Resublimation", "Desublimation"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Organ produziert Insulin?", a: ["Bauchspeicheldrüse", "Pankreas"], type: "text" },
  { cat: "Wissenschaft", q: "Wie heißt der kleinste Knochen im menschlichen Körper?", a: ["Steigbügel"], type: "text" },
  { cat: "Wissenschaft", q: "Wie heißt der größte Mond des Saturn?", a: ["Titan"], type: "text" },
  { cat: "Wissenschaft", q: "Wie heißt der nächste Stern nach unserer Sonne?", a: ["Proxima Centauri"], type: "text" },
  { cat: "Wissenschaft", q: "Wie heißt die normale Zellteilung, bei der zwei identische Tochterzellen entstehen?", a: ["Mitose"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Element hat die Ordnungszahl 6?", a: ["Kohlenstoff"], type: "text" },
  { cat: "Wissenschaft", q: "Wie nennt man die Lehre von den Pilzen?", a: ["Mykologie"], type: "text" },
  { cat: "Wissenschaft", q: "Wie viele Herzen hat ein Oktopus?", a: ["3", "drei"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Säugetier legt Eier?", a: ["Schnabeltier", "Ameisenigel"], type: "text" },
  { cat: "Wissenschaft", q: "Welcher Vogel kann als einziger dauerhaft rückwärts fliegen?", a: ["Kolibri"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Metall ist bei Raumtemperatur flüssig?", a: ["Quecksilber"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Edelmetall hat das Symbol Au?", a: ["Gold"], type: "text" },
  { cat: "Wissenschaft", q: "Wer entdeckte 1928 das Penicillin?", a: ["Fleming", "Alexander Fleming"], type: "text" },
  { cat: "Wissenschaft", q: "Welche Einheit nutzt man für elektrische Spannung?", a: ["Volt"], type: "text" },
  { cat: "Wissenschaft", q: "Welche Einheit nutzt man für die Frequenz?", a: ["Hertz"], type: "text" },
  { cat: "Wissenschaft", q: "Schätze: Wie viele Knochen hat ein erwachsener Mensch?", a: ["206"], type: "est", tol: 0.15 },
  { cat: "Wissenschaft", q: "Schätze: Wie viele Minuten braucht das Sonnenlicht bis zur Erde?", a: ["8.3"], type: "est", tol: 0.25 },
  { cat: "Wissenschaft", q: "Schätze: Wie alt ist die Erde in Milliarden Jahren?", a: ["4.5"], type: "est", tol: 0.2 },
  { cat: "Wissenschaft", q: "Schätze: Wie schnell ist Schall in Luft ungefähr in Metern pro Sekunde?", a: ["343"], type: "est", tol: 0.1 },

  // ================= FILM & MUSIK =================
  { cat: "Film & Musik", q: "Wer komponierte die Oper „Die Zauberflöte“?", a: ["Mozart", "Wolfgang Amadeus Mozart"], type: "text" },
  { cat: "Film & Musik", q: "Wer komponierte die Mondscheinsonate?", a: ["Beethoven", "Ludwig van Beethoven"], type: "text" },
  { cat: "Film & Musik", q: "Wer komponierte „Die vier Jahreszeiten“?", a: ["Vivaldi", "Antonio Vivaldi"], type: "text" },
  { cat: "Film & Musik", q: "Wer komponierte die Filmmusik zu „Star Wars“?", a: ["John Williams", "Williams"], type: "text" },
  { cat: "Film & Musik", q: "Wer führte bei „Pulp Fiction“ Regie?", a: ["Tarantino", "Quentin Tarantino"], type: "text" },
  { cat: "Film & Musik", q: "Wer führte bei „Inception“ und „Oppenheimer“ Regie?", a: ["Christopher Nolan", "Nolan"], type: "text" },
  { cat: "Film & Musik", q: "Welcher Film gewann 2020 als erster nicht-englischsprachiger Film den Oscar als bester Film?", a: ["Parasite"], type: "text" },
  { cat: "Film & Musik", q: "Wer spielte den Joker in „The Dark Knight“?", a: ["Heath Ledger", "Ledger"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt das berühmte Pink-Floyd-Album mit dem Prisma auf dem Cover?", a: ["The Dark Side of the Moon", "Dark Side of the Moon"], type: "text" },
  { cat: "Film & Musik", q: "Welche Band veröffentlichte „Smells Like Teen Spirit“?", a: ["Nirvana"], type: "text" },
  { cat: "Film & Musik", q: "Welche Band sang „Bohemian Rhapsody“?", a: ["Queen"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der Bösewicht mit schwarzer Maske aus Star Wars?", a: ["Darth Vader"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der Hauself, der Harry Potter warnt?", a: ["Dobby"], type: "text" },
  { cat: "Film & Musik", q: "Welches Studio entwickelte Minecraft ursprünglich?", a: ["Mojang"], type: "text" },
  { cat: "Film & Musik", q: "Schätze: Wie viele Tasten hat ein Standard-Klavier?", a: ["88"], type: "est", tol: 0.1 },
  { cat: "Film & Musik", q: "Schätze: Wie viele Oscars gewann der Film „Titanic“ (1997)?", a: ["11"], type: "est", tol: 0.1 },

  // ================= SPORT =================
  { cat: "Sport", q: "Alle wie viele Jahre findet die Fußball-Weltmeisterschaft der Männer statt?", a: ["4", "vier"], type: "text" },
  { cat: "Sport", q: "Welches Land hat die meisten Fußball-WM-Titel gewonnen?", a: ["Brasilien"], type: "text" },
  { cat: "Sport", q: "Welches Land gewann die Fußball-WM 2010?", a: ["Spanien"], type: "text" },
  { cat: "Sport", q: "Wie viele Punkte bringt ein Touchdown im American Football?", a: ["6", "sechs"], type: "text" },
  { cat: "Sport", q: "Auf welchem Belag wird das Tennisturnier in Wimbledon gespielt?", a: ["Rasen"], type: "text" },
  { cat: "Sport", q: "Wie viele Löcher hat ein regulärer großer Golfplatz?", a: ["18", "achtzehn"], type: "text" },
  { cat: "Sport", q: "Wie viele Spieler stehen beim Handball gleichzeitig pro Team auf dem Feld?", a: ["7", "sieben"], type: "text" },
  { cat: "Sport", q: "Wie viele Sätze muss man bei Grand-Slam-Turnieren der Männer gewinnen?", a: ["3", "drei"], type: "text" },
  { cat: "Sport", q: "Aus welchem Land stammt die Kampfsportart Judo?", a: ["Japan"], type: "text" },
  { cat: "Sport", q: "Welche Farbe hat das Trikot des Gesamtführenden bei der Tour de France?", a: ["Gelb"], type: "text" },
  { cat: "Sport", q: "Wie viele Felder hat ein Schachbrett?", a: ["64", "vierundsechzig"], type: "text" },
  { cat: "Sport", q: "Welche Schachfigur zieht ausschließlich diagonal?", a: ["Läufer"], type: "text" },
  { cat: "Sport", q: "Wie nennt man beim Tennis null Punkte?", a: ["Love"], type: "text" },
  { cat: "Sport", q: "Schätze: Wie lang ist ein Marathon in Metern?", a: ["42195"], type: "est", tol: 0.03 },
  { cat: "Sport", q: "Schätze: Wie hoch hängt ein Basketballkorb in Metern?", a: ["3.05"], type: "est", tol: 0.05 },

  // ================= GESCHICHTE =================
  { cat: "Geschichte", q: "In welchem Jahr begann der Erste Weltkrieg?", a: ["1914"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr endete der Zweite Weltkrieg in Europa?", a: ["1945"], type: "text" },
  { cat: "Geschichte", q: "Wer war der erste Bundeskanzler der Bundesrepublik Deutschland?", a: ["Adenauer", "Konrad Adenauer"], type: "text" },
  { cat: "Geschichte", q: "Welcher Feldherr krönte sich 1804 selbst zum Kaiser der Franzosen?", a: ["Napoleon", "Napoleon Bonaparte"], type: "text" },
  { cat: "Geschichte", q: "Wie hieß die Schlacht von 1815, in der Napoleon endgültig besiegt wurde?", a: ["Waterloo"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr begann die Französische Revolution?", a: ["1789"], type: "text" },
  { cat: "Geschichte", q: "Wer malte die Decke der Sixtinischen Kapelle?", a: ["Michelangelo"], type: "text" },
  { cat: "Geschichte", q: "Welches Land führte 1893 als erstes das nationale Frauenwahlrecht ein?", a: ["Neuseeland"], type: "text" },
  { cat: "Geschichte", q: "Wer erfand um 1450 in Mainz den Buchdruck mit beweglichen Lettern?", a: ["Gutenberg", "Johannes Gutenberg"], type: "text" },
  { cat: "Geschichte", q: "Wie hieß der Wikinger, der als erster Europäer Nordamerika erreicht haben soll?", a: ["Leif Eriksson", "Leif Erikson"], type: "text" },
  { cat: "Geschichte", q: "Welcher Philosoph sagte „Ich denke, also bin ich“?", a: ["Descartes", "René Descartes"], type: "text" },
  { cat: "Geschichte", q: "Welches Volk erbaute Machu Picchu?", a: ["Inka", "Inkas"], type: "text" },
  { cat: "Geschichte", q: "Welcher Pharao ist für sein goldenes Grab bekannt?", a: ["Tutanchamun", "Tutenchamun"], type: "text" },
  { cat: "Geschichte", q: "Wer gründete im 13. Jahrhundert das Mongolenreich?", a: ["Dschingis Khan", "Genghis Khan"], type: "text" },
  { cat: "Geschichte", q: "Welche antike Stadt wurde 79 n. Chr. durch den Vesuv verschüttet?", a: ["Pompeji", "Pompei"], type: "text" },
  { cat: "Geschichte", q: "Wer war die erste Frau im Weltall (1963)?", a: ["Walentina Tereschkowa", "Tereschkowa"], type: "text" },
  { cat: "Geschichte", q: "Schätze: In welchem Jahr wurde die Magna Carta unterzeichnet?", a: ["1215"], type: "est", tol: 0.02 },
  { cat: "Geschichte", q: "Schätze: Wie viele Jahre dauerte der Hundertjährige Krieg tatsächlich?", a: ["116"], type: "est", tol: 0.1 }
];

const RIVERS_AND_LAKES = [
  ["Rhein", "Deutschland"], ["Elbe", "Deutschland"], ["Weser", "Deutschland"],
  ["Wolga", "Russland"], ["Nil", "Ägypten"], ["Themse", "Großbritannien"],
  ["Seine", "Frankreich"], ["Tiber", "Italien"], ["Ebro", "Spanien"],
  ["Weichsel", "Polen"], ["Baikalsee", "Russland"], ["Bodensee", "Deutschland"]
];

const MOUNTAINS = [
  ["Zugspitze", "Deutschland"], ["Mount Everest", "Nepal"], ["Mont Blanc", "Frankreich"],
  ["Matterhorn", "Schweiz"], ["Großglockner", "Österreich"], ["Kilimandscharo", "Tansania"],
  ["Vesuv", "Italien"], ["Ätna", "Italien"], ["Fuji", "Japan"], ["Olymp", "Griechenland"]
];

const CURRENCIES = [
  ["Japan", "Yen"], ["USA", "US-Dollar", "Dollar"], ["Großbritannien", "Pfund", "Pfund Sterling"],
  ["Schweiz", "Franken", "Schweizer Franken"], ["Schweden", "Krone", "Schwedische Krone"],
  ["Polen", "Zloty", "Złoty"], ["Türkei", "Lira", "Türkische Lira"],
  ["Mexiko", "Peso", "Mexikanischer Peso"], ["Brasilien", "Real", "Brasilianischer Real"]
];

const ELEMENTS = [
  ["Gold", "Au"], ["Silber", "Ag"], ["Eisen", "Fe"], ["Kupfer", "Cu"],
  ["Kohlenstoff", "C"], ["Stickstoff", "N"], ["Wasserstoff", "H"], ["Helium", "He"],
  ["Natrium", "Na"], ["Kalium", "K"], ["Calcium", "Ca"], ["Blei", "Pb"],
  ["Zinn", "Sn"], ["Platin", "Pt"], ["Uran", "U"], ["Quecksilber", "Hg"]
];

const ODD_ONE_OUT = [
  { cat: "Geografie", items: ["Rhein", "Donau", "Elbe", "Sahara"], odd: "Sahara", why: "Wüste statt Fluss" },
  { cat: "Geografie", items: ["Norwegen", "Schweden", "Finnland", "Portugal"], odd: "Portugal", why: "liegt nicht in Nordeuropa" },
  { cat: "Geografie", items: ["Anden", "Alpen", "Pyrenäen", "Nil"], odd: "Nil", why: "Fluss statt Gebirge" },
  { cat: "Geografie", items: ["Grönland", "Madagaskar", "Island", "Ägypten"], odd: "Ägypten", why: "keine Insel" },
  { cat: "Wissenschaft", items: ["Merkur", "Mars", "Jupiter", "Pluto"], odd: "Pluto", why: "Zwergplanet statt klassischer Planet" },
  { cat: "Wissenschaft", items: ["Sauerstoff", "Stickstoff", "Helium", "Quarz"], odd: "Quarz", why: "Mineral statt Gas" },
  { cat: "Wissenschaft", items: ["Fledermaus", "Delfin", "Wal", "Hai"], odd: "Hai", why: "Fisch statt Säugetier" },
  { cat: "Sport", items: ["Tennis", "Badminton", "Tischtennis", "Rudern"], odd: "Rudern", why: "kein Rückschlagspiel" },
  { cat: "Sport", items: ["Abseits", "Elfmeter", "Ecke", "Touchdown"], odd: "Touchdown", why: "Football statt Fußball" },
  { cat: "Film & Musik", items: ["Geige", "Cello", "Kontrabass", "Trompete"], odd: "Trompete", why: "Blechblasinstrument statt Streichinstrument" },
  { cat: "Geschichte", items: ["Kolosseum", "Pantheon", "Forum Romanum", "Brandenburger Tor"], odd: "Brandenburger Tor", why: "in Berlin statt im antiken Rom" }
];

const RIDDLES = [
  { cat: "Mix", q: "Rätsel: Was hat Zähne, kann aber nicht beißen?", a: ["Kamm"], type: "text" },
  { cat: "Mix", q: "Rätsel: Was wird nasser, je mehr es trocknet?", a: ["Handtuch"], type: "text" },
  { cat: "Mix", q: "Rätsel: Was hat einen Hals, aber keinen Kopf?", a: ["Flasche"], type: "text" },
  { cat: "Mix", q: "Rätsel: Was hat Hände, aber kann nicht klatschen?", a: ["Uhr"], type: "text" },
  { cat: "Mix", q: "Sprichwort ergänzen: Wer anderen eine Grube gräbt, …", a: ["fällt selbst hinein", "fällt selbst rein"], type: "text" },
  { cat: "Mix", q: "Sprichwort ergänzen: Der Apfel fällt nicht weit vom …", a: ["Stamm"], type: "text" },
  { cat: "Mix", q: "Sprichwort ergänzen: Wo gehobelt wird, da fallen …", a: ["Späne"], type: "text" },
  { cat: "Mix", q: "Sprichwort ergänzen: Eine Schwalbe macht noch keinen …", a: ["Sommer"], type: "text" }
];

function buildPool() {
  const list = [...BASE, ...RIDDLES];

  for (const [gew, land] of RIVERS_AND_LAKES) {
    list.push({ cat: "Geografie", q: `In welchem Land liegt oder fließt vor allem das Gewässer „${gew}“?`, a: [land], type: "text" });
  }
  for (const [berg, land] of MOUNTAINS) {
    list.push({ cat: "Geografie", q: `In welchem Land liegt „${berg}“?`, a: [land], type: "text" });
  }
  for (const [land, ...waehrung] of CURRENCIES) {
    list.push({ cat: "Geografie", q: `Wie heißt die Währung in ${land}?`, a: waehrung, type: "text" });
  }
  for (const [el, sym] of ELEMENTS) {
    list.push({ cat: "Wissenschaft", q: `Welches chemische Element hat das Symbol ${sym}?`, a: [el], type: "text" });
  }
  for (const item of ODD_ONE_OUT) {
    list.push({ cat: item.cat, q: `Welches Wort passt hier nicht in die Reihe: ${item.items.join(", ")}?`, a: [item.odd], type: "text", hint: `Hinweis: ${item.why}.` });
  }

  // Nur noch 40 Zahlenreihen statt 600 Rechen-/Buchstaben-Füller
  for (let i = 0; i < 40; i++) {
    const start = rnd(15, 180), step = rnd(6, 22), steps = 3;
    const ans = start + step * steps;
    const seq = Array.from({ length: steps }, (_, k) => start + step * k).join(", ");
    list.push({ cat: "Mix", q: `Welche Zahl kommt als Nächstes in der Reihe: ${seq}, ...?`, a: [String(ans)], type: "num", tol: 0 });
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
  if (Math.random() < 0.5) {
    const start = rnd(12, 160), step = rnd(5, 20);
    return {
      cat: "Mix",
      q: `Zahlenreihe: ${start}, ${start + step}, ${start + step * 2}, ... – wie lautet die nächste Zahl?`,
      a: [String(start + step * 3)],
      type: "num",
      tol: 0
    };
  }
  return pick(ODD_ONE_OUT.map(item => ({
    cat: item.cat,
    q: `Welches Wort passt hier nicht in die Reihe: ${item.items.join(", ")}?`,
    a: [item.odd],
    type: "text",
    hint: `Hinweis: ${item.why}.`
  })));
}

module.exports = { ALL_QUESTIONS, getPoolByCat, genChallenge };
