// ============================================================
//  FRAGEN FÜR „DER DÜMMSTE FLIEGT“  (mittleres bis etwas schwereres Niveau)
//  Neue Fragen: einfach eine Zeile in die passende Liste schreiben.
//  Format Wissensfrage:  Frage|Antwort|Alternative|Alternative
//  Format Schätzfrage:   Frage|Zahl|erlaubte Abweichung (0.1 = 10 %)
// ============================================================
const rnd = (a, b) => a + ((Math.random() * (b - a + 1)) | 0);
const pick = (a) => a[(Math.random() * a.length) | 0];
const shuf = (a) => [...a].sort(() => Math.random() - 0.5);

const RAW = {
  "Geografie": `
Wie heißt die Hauptstadt von Neuseeland?|Wellington
Wie heißt die Hauptstadt von Brasilien?|Brasilia|Brasília
Wie heißt die Hauptstadt der Türkei?|Ankara
Wie heißt die Hauptstadt von Island?|Reykjavik|Reykjavík
Wie heißt die Hauptstadt von Nigeria?|Abuja
Wie heißt die Hauptstadt von Vietnam?|Hanoi
Wie heißt die Hauptstadt von Kenia?|Nairobi
Wie heißt die Hauptstadt von Argentinien?|Buenos Aires
Wie heißt die Hauptstadt von Sachsen-Anhalt?|Magdeburg
Wie heißt die Hauptstadt von Rheinland-Pfalz?|Mainz
Wie heißt die Hauptstadt von Niedersachsen?|Hannover
In welchem Bundesland liegt die Stadt Dresden?|Sachsen
Welcher Fluss fließt durch Wien?|Donau
Welcher ist der längste Fluss Afrikas?|Nil
Welches ist das flächenmäßig kleinste Land der Welt?|Vatikanstadt|Vatikan
Welcher See ist der größte, der komplett in Deutschland liegt?|Müritz
In welchem Land liegt die Stadt Timbuktu?|Mali
Welche Meerenge trennt Europa und Afrika im Westen?|Straße von Gibraltar|Gibraltar
Wie heißt der höchste Berg Afrikas?|Kilimandscharo
Welche Wüste ist die größte Heißwüste der Erde?|Sahara
In welchem Land liegt Machu Picchu?|Peru
Welcher Fluss ist der längste Europas?|Wolga
Welches Land hat durch seine Überseegebiete die meisten Zeitzonen?|Frankreich
In welchem Jahr betraten Menschen zum ersten Mal den Mond?|1969
Welcher römische Kaiser ließ Rom im Jahr 64 n. Chr. angeblich brennen?|Nero
Wie heißt die Eule von Harry Potter?|Hedwig
Wer schrieb „Der Herr der Ringe“?|Tolkien|J. R. R. Tolkien
Aus welchem Land stammt die Paella?|Spanien
Aus welchem Land stammt der Kaffee ursprünglich?|Äthiopien
Welches Gewürz gilt als das teuerste der Welt?|Safran
Wie heißt die Währung der Schweiz?|Franken|Schweizer Franken
Wie heißt die Währung Großbritanniens?|Pfund|Pfund Sterling
Wie heißt die Währung Polens?|Zloty
Wie nennt man ein Wort, das vorwärts und rückwärts gleich gelesen wird?|Palindrom
Wie heißt die Hauptstadt der Mongolei?|Ulaanbaatar|Ulan Bator
Wie heißt die Hauptstadt von Kasachstan?|Astana|Nur-Sultan
In welchem Land liegt die Stadt Marrakesch?|Marokko
Welcher US-Bundesstaat hat die meisten Einwohner?|Kalifornien
Welche Insel ist die größte der Erde, die kein Kontinent ist?|Grönland
Wie heißt die Hauptstadt von Peru?|Lima
Wie heißt die Hauptstadt von Pakistan?|Islamabad
Wie heißt die Hauptstadt von Kolumbien?|Bogotá|Bogota
Welches Meer liegt zwischen Italien und Kroatien?|Adria|Adriatisches Meer
Wie heißt der höchste Berg Südamerikas?|Aconcagua
Welcher Fluss hat das größte Einzugsgebiet der Erde?|Amazonas
Wie heißt die Hauptstadt von Tschechien?|Prag
Wie heißt die Hauptstadt von Rumänien?|Bukarest
Wie heißt die Hauptstadt von Ungarn?|Budapest
In welchem Land liegt der Berg Uluru?|Australien
Wie heißt die Hauptstadt von Thüringen?|Erfurt
Wie heißt die Hauptstadt von Mecklenburg-Vorpommern?|Schwerin
Wie heißt die Hauptstadt des Saarlandes?|Saarbrücken
Wie heißt die größte Insel Deutschlands?|Rügen
Welches Land Afrikas ist flächenmäßig das größte?|Algerien
Wie heißt die Währung Schwedens?|Krone|Schwedische Krone
Wie heißt die Währung der Türkei?|Lira|Türkische Lira
`,
  "Wissenschaft": `
Wie viele Chromosomen hat der Mensch normalerweise?|46|sechsundvierzig
Welches ist das häufigste Element im Universum?|Wasserstoff
Welches Gas macht den größten Teil der Erdatmosphäre aus?|Stickstoff
Wie nennt man den direkten Übergang von gasförmig zu fest?|Resublimation|Desublimation
Welches Organ produziert Insulin?|Bauchspeicheldrüse|Pankreas
Wie heißt der kleinste Knochen im menschlichen Körper?|Steigbügel
Wie lautet das chemische Symbol für Natrium?|Na
Wie lautet das chemische Symbol für Eisen?|Fe
Wie lautet das chemische Symbol für Silber?|Ag
Wie viele Planeten hat unser Sonnensystem?|8|acht
Wie heißt der größte Mond des Saturn?|Titan
Wie heißt der nächste Stern nach der Sonne?|Proxima Centauri
Wer entwickelte die Relativitätstheorie?|Einstein|Albert Einstein
Wer entdeckte das Penicillin?|Fleming|Alexander Fleming
Wie heißt die Einheit der elektrischen Spannung?|Volt
Wie heißt die Einheit der Kraft?|Newton
Wie heißt die Einheit der Frequenz?|Hertz
Wie viele Herzkammern hat das menschliche Herz?|4|vier
Welches Vitamin bildet der Körper mithilfe von Sonnenlicht?|Vitamin D|D
Wie heißt die normale Zellteilung, bei der zwei identische Tochterzellen entstehen?|Mitose
Welches Element hat die Ordnungszahl 6?|Kohlenstoff
Welches ist das härteste natürliche Material?|Diamant
Wie nennt man Tiere, die Pflanzen und Fleisch fressen?|Allesfresser|Omnivoren
Wie nennt man ein Blutgefäß, das Blut vom Herzen wegführt?|Arterie|Schlagader
Wie nennt man die Lehre von den Pilzen?|Mykologie
Wie viele Milchzähne hat ein Kind normalerweise?|20|zwanzig
Wie viele Herzen hat ein Oktopus?|3|drei
Welches Landtier hat die längste Tragzeit?|Elefant
Welches ist das größte Tier der Welt?|Blauwal
Wie nennt man ein junges Känguru?|Joey
Welche Frucht ist die Hauptzutat von Guacamole?|Avocado
Wer gründete Microsoft zusammen mit Paul Allen?|Bill Gates|Gates
Wer war neben Steve Jobs und Steve Wozniak dritter Apple-Gründer?|Ronald Wayne|Wayne
Wofür steht die Abkürzung WWW?|World Wide Web
Welche Programmiersprache ist nach einer britischen Komikergruppe benannt?|Python
Wofür steht die Abkürzung USB?|Universal Serial Bus
Welches Organ filtert das Blut und bildet den Urin?|Niere|Nieren
Welches ist das größte Organ des Menschen?|Haut
Aus welchen beiden Elementen besteht Wasser?|Wasserstoff und Sauerstoff|Sauerstoff und Wasserstoff
Wie nennt man den grünen Farbstoff der Pflanzen?|Chlorophyll
Welchen pH-Wert hat neutrales Wasser?|7|sieben
Wie viele Beine hat ein Insekt?|6|sechs
Welcher ist der zweitgrößte Planet unseres Sonnensystems?|Saturn
Wie heißt der Vorgang, bei dem Pflanzen Licht in Zucker umwandeln?|Fotosynthese|Photosynthese
Welche Blutkörperchen transportieren Sauerstoff?|Rote Blutkörperchen|Erythrozyten
Welches Metall ist das leichteste?|Lithium
Wie nennt man die kleinste Einheit eines chemischen Elements?|Atom
Wie heißt die Wissenschaft von den Sternen?|Astronomie
Wie heißt die Einheit der Energie?|Joule
Wer entwickelte das heliozentrische Weltbild?|Kopernikus|Nikolaus Kopernikus
Welches Element hat das Symbol Hg?|Quecksilber
In welchem Organ sitzen die Lungenbläschen (Alveolen)?|Lunge
Wie nennt man die äußerste feste Schicht der Erde?|Erdkruste|Kruste
`,
  "Geschichte": `
In welchem Jahr begann der Erste Weltkrieg?|1914
In welchem Jahr endete der Zweite Weltkrieg in Europa?|1945
Wer war der erste Bundeskanzler der Bundesrepublik Deutschland?|Adenauer|Konrad Adenauer
In welchem Jahr wurde die Bundesrepublik Deutschland gegründet?|1949
Wer war der erste Mensch im Weltall?|Juri Gagarin|Gagarin
Welcher Feldherr krönte sich 1804 selbst zum Kaiser der Franzosen?|Napoleon|Napoleon Bonaparte
Wie hieß die Schlacht von 1815, in der Napoleon endgültig besiegt wurde?|Waterloo
In welchem Jahr begann die Französische Revolution?|1789
Wer malte die Decke der Sixtinischen Kapelle?|Michelangelo
Welches Land führte 1893 als erstes das nationale Frauenwahlrecht ein?|Neuseeland
In welchem Jahr wurde der Euro als Bargeld eingeführt?|2002
Wer erfand den Buchdruck mit beweglichen Lettern in Europa?|Gutenberg|Johannes Gutenberg
In welchem Jahr sank die Titanic?|1912
Wie hieß der Wikinger, der als erster Europäer Nordamerika erreicht haben soll?|Leif Eriksson|Leif Erikson
Welcher Philosoph sagte „Ich denke, also bin ich“?|Descartes|René Descartes
Wer war der erste Präsident der USA?|George Washington|Washington
Wer war von 1998 bis 2005 Bundeskanzler?|Schröder|Gerhard Schröder
Welches Volk erbaute Machu Picchu?|Inka|Inkas
Welcher Pharao ist für sein goldenes Grab bekannt?|Tutanchamun|Tutenchamun
In welchem Jahr wurde die Berliner Mauer gebaut?|1961
Wer war der letzte deutsche Kaiser?|Wilhelm II.|Wilhelm II|Kaiser Wilhelm II.
Wer gründete im 13. Jahrhundert das Mongolenreich?|Dschingis Khan|Genghis Khan
Welche Stadt wurde 79 n. Chr. durch den Vesuv zerstört?|Pompeji|Pompei
In welchem Jahr veröffentlichte Luther seine 95 Thesen?|1517
Wie nennt man den Krieg von 1618 bis 1648?|Dreißigjähriger Krieg|30-jähriger Krieg
Wer war die erste Frau im Weltall?|Walentina Tereschkowa|Tereschkowa
Wer war britischer Premierminister im Zweiten Weltkrieg?|Churchill|Winston Churchill
In welcher Stadt wurde 1914 der österreichische Thronfolger erschossen?|Sarajevo
`,
  "Film & Musik": `
Wer komponierte die Oper „Die Zauberflöte“?|Mozart
Wer schrieb „Die Verwandlung“?|Kafka|Franz Kafka
Welcher Maler schnitt sich der Legende nach ein Stück seines Ohrs ab?|Van Gogh|Vincent van Gogh
Wer malte „Die Sternennacht“?|Van Gogh|Vincent van Gogh
Wer führte bei „Pulp Fiction“ Regie?|Tarantino|Quentin Tarantino
Wer führte bei „Titanic“ von 1997 Regie?|James Cameron|Cameron
Welche Band sang „Bohemian Rhapsody“?|Queen
Wie heißt der Sänger der Band U2?|Bono
In welcher Stadt spielt „Romeo und Julia“ hauptsächlich?|Verona
Wie heißt die Hauptfigur der Zelda-Spiele, die nicht Zelda heißt?|Link
Welches Studio entwickelte Minecraft ursprünglich?|Mojang
Wer spielte Jack Dawson in „Titanic“?|Leonardo DiCaprio|DiCaprio
Welcher Film gewann 2020 als erster nicht-englischsprachiger Film den Oscar als bester Film?|Parasite
Wer sang „Thriller“?|Michael Jackson
Wie heißt der Hauptdarsteller in „Fluch der Karibik“ (Figurenname)?|Jack Sparrow
Wer wird als „Queen of Pop“ bezeichnet?|Madonna
Welcher berühmte Komponist wurde im Laufe seines Lebens taub?|Beethoven|Ludwig van Beethoven
Wie heißt das Pink-Floyd-Album mit dem Prisma auf dem Cover?|The Dark Side of the Moon|Dark Side of the Moon
Wer komponierte die Musik zu „Star Wars“?|John Williams|Williams
Aus welcher Stadt stammen die Beatles?|Liverpool
Welche Band veröffentlichte „Smells Like Teen Spirit“?|Nirvana
Wer führte bei „Inception“ Regie?|Christopher Nolan|Nolan
Welcher Schauspieler spielt im Marvel-Universum Iron Man?|Robert Downey Jr.|Downey
Wie heißt der Sänger von Coldplay?|Chris Martin
Welches Studio produzierte „Findet Nemo“?|Pixar
`,
  "Sport": `
Alle wie viele Jahre findet die Fußball-Weltmeisterschaft der Männer statt?|4|vier
In welchem Land fand die Fußball-WM 2014 statt?|Brasilien
Welches Land gewann die Fußball-WM 2010?|Spanien
Welches Land hat die meisten Fußball-WM-Titel?|Brasilien
Wie viele Punkte bringt ein Touchdown im American Football?|6|sechs
Auf welchem Belag wird in Wimbledon gespielt?|Rasen
Wie viele Löcher hat ein normaler Golfplatz?|18|achtzehn
Wie viele Spieler hat ein Handballteam gleichzeitig auf dem Feld?|7|sieben
In welcher Stadt fanden die Olympischen Sommerspiele 2012 statt?|London
In welcher Stadt fanden die Olympischen Sommerspiele 2016 statt?|Rio de Janeiro|Rio
In welchem Jahr wurde Deutschland zuletzt Fußball-Weltmeister der Männer?|2014
Wie weit ist der Elfmeterpunkt vom Tor entfernt (in Metern)?|11|elf
Wie viele Sätze muss man bei den Grand-Slam-Turnieren der Männer gewinnen?|3|drei
Aus welchem Land stammt Judo?|Japan
Welche Farbe hat das Trikot des Gesamtführenden bei der Tour de France?|Gelb
Wie viele Felder hat ein Schachbrett?|64|vierundsechzig
Welche Schachfigur zieht nur diagonal?|Läufer
Welche Sportart wird mit einem Puck gespielt?|Eishockey
Wie viele Minuten dauert ein reguläres Fußballspiel?|90|neunzig
`,
  "Sprache & Logik": `
Wie lautet die Mehrzahl von „Kaktus“?|Kakteen
Wie nennt man ein Wort mit gegensätzlicher Bedeutung?|Antonym|Gegenteil
Wie nennt man ein Gedicht aus 14 Zeilen, wie es Shakespeare schrieb?|Sonett
Wie lautet die nächste Zahl: 2, 4, 8, 16, …?|32
Wie lautet die nächste Zahl: 1, 1, 2, 3, 5, 8, …?|13
Wie lautet die nächste Zahl: 3, 6, 12, 24, …?|48
Wie viele Kanten hat ein Würfel?|12|zwölf
Wie viele Ecken hat ein Würfel?|8|acht
Welche ist die kleinste Primzahl?|2|zwei
Wie viele Minuten sind dreieinhalb Stunden?|210
Wie nennt man eine Figur mit acht Ecken?|Achteck|Oktagon
Wie viel ist die Quadratwurzel aus 144?|12|zwölf
Wie viele Grad beträgt die Winkelsumme eines Dreiecks?|180
Welches Wort passt nicht: Apfel, Birne, Karotte, Banane?|Karotte
Wie viele Vokale hat das deutsche Alphabet (a, e, i, o, u)?|5|fünf
`
};

const EST_RAW = {
  "Geografie": `
Wie hoch ist der Eiffelturm in Metern?|330|.15
Wie viele Millionen Einwohner hat Berlin (gerundet)?|3.8|.15
Wie lang ist der Rhein in Kilometern?|1230|.15
Wie hoch ist die Zugspitze in Metern?|2962|.1
Wie viele Länder sind in der EU?|27|.1
Wie tief ist der Marianengraben in Metern?|10900|.15
Wie lang ist der Äquator in Kilometern?|40075|.1
Wie hoch ist der Mount Everest in Metern?|8849|.1
Wie hoch ist die Freiheitsstatue samt Sockel in Metern?|93|.15
Wie viele Milliarden Menschen leben auf der Erde?|8.1|.1
Wie viele Millionen Einwohner hat Deutschland?|84|.08
Wie lang ist die Donau in Kilometern?|2850|.1
Wie hoch ist der Burj Khalifa in Metern?|828|.1
Wie viele Staaten sind Mitglied der Vereinten Nationen?|193|.08
Wie viele Kilometer beträgt die Luftlinie von Berlin nach München?|504|.1
`,
  "Wissenschaft": `
Wie viele Knochen hat ein erwachsener Mensch?|206|.15
Wie viele Minuten braucht das Sonnenlicht bis zur Erde?|8.3|.25
Wie alt ist die Erde in Milliarden Jahren?|4.5|.2
Wie viele Zähne hat ein Erwachsener?|32|.15
Wie schnell ist Schall in Luft in Metern pro Sekunde?|343|.1
Wie weit ist der Mond im Schnitt von der Erde entfernt (in Tausend Kilometern)?|384|.1
Wie schnell ist ein Gepard maximal in Kilometern pro Stunde?|110|.15
Wie heiß ist die Oberfläche der Sonne in Grad Celsius?|5500|.15
Wie viele Liter Blut hat ein Erwachsener ungefähr?|5|.25
Wie schwer kann ein Blauwal maximal werden (in Tonnen)?|150|.3
`,
  "Geschichte": `
In welchem Jahr wurde die Magna Carta unterzeichnet?|1215|.01
In welchem Jahr wurde das Brandenburger Tor fertiggestellt?|1791|.005
In welchem Jahr kam das erste iPhone auf den Markt?|2007|.002
Wie viele Jahre dauerte der Hundertjährige Krieg tatsächlich?|116|.1
`,
  "Film & Musik": `
Wie viele Tasten hat ein Klavier?|88|.1
Wie alt wurde Wolfgang Amadeus Mozart?|35|.1
Wie viele Oscars gewann „Titanic“?|11|.1
Wie lang ist „Der Herr der Ringe: Die Rückkehr des Königs“ in der Kinofassung in Minuten?|201|.1
`,
  "Sport": `
Wie lang ist ein Fußballfeld in Metern, üblich bei Profispielen?|105|.1
Wie lang ist ein Marathon in Metern?|42195|.02
Wie hoch hängt der Korb beim Basketball in Metern?|3.05|.05
Wie viele Zentimeter beträgt der Durchmesser eines Basketballkorbs?|45|.1
`,
  "Sprache & Logik": `
Wie viele Sprachen werden auf der Welt ungefähr gesprochen?|7000|.15
`
};

// Flaggen: [Ländercode, Name, Alternative]  (Bilder von flagcdn.com)
const FLAGS = [
  ["fr", "Frankreich"],
  ["it", "Italien"],
  ["es", "Spanien"],
  ["pt", "Portugal"],
  ["nl", "Niederlande"],
  ["be", "Belgien"],
  ["ch", "Schweiz"],
  ["at", "Österreich"],
  ["pl", "Polen"],
  ["cz", "Tschechien", "Tschechische Republik"],
  ["se", "Schweden"],
  ["no", "Norwegen"],
  ["fi", "Finnland"],
  ["dk", "Dänemark"],
  ["ie", "Irland"],
  ["gr", "Griechenland"],
  ["tr", "Türkei"],
  ["ua", "Ukraine"],
  ["hu", "Ungarn"],
  ["ro", "Rumänien"],
  ["jp", "Japan"],
  ["kr", "Südkorea"],
  ["cn", "China"],
  ["in", "Indien"],
  ["br", "Brasilien"],
  ["ar", "Argentinien"],
  ["mx", "Mexiko"],
  ["ca", "Kanada"],
  ["au", "Australien"],
  ["nz", "Neuseeland"],
  ["za", "Südafrika"],
  ["eg", "Ägypten"],
  ["ma", "Marokko"],
  ["ng", "Nigeria"],
  ["ke", "Kenia"],
  ["cl", "Chile"],
  ["co", "Kolumbien"],
  ["pe", "Peru"],
  ["il", "Israel"],
  ["th", "Thailand"],
  ["vn", "Vietnam"],
  ["id", "Indonesien"],
  ["sa", "Saudi-Arabien"],
  ["is", "Island"],
  ["hr", "Kroatien"],
  ["rs", "Serbien"],
  ["bg", "Bulgarien"]
];

// Tiere: [Emoji, Name, Alternative]
const ANIMALS = [
  ["🦘", "Känguru"],
  ["🦥", "Faultier"],
  ["🦔", "Igel"],
  ["🦒", "Giraffe"],
  ["🦓", "Zebra"],
  ["🦏", "Nashorn"],
  ["🦛", "Nilpferd", "Flusspferd"],
  ["🦩", "Flamingo"],
  ["🦚", "Pfau"],
  ["🦉", "Eule"],
  ["🦅", "Adler"],
  ["🐧", "Pinguin"],
  ["🦈", "Hai"],
  ["🐙", "Oktopus", "Krake"],
  ["🦀", "Krabbe"],
  ["🐢", "Schildkröte"],
  ["🦎", "Eidechse"],
  ["🐍", "Schlange"],
  ["🦦", "Otter"],
  ["🦫", "Biber"],
  ["🐿️", "Eichhörnchen"],
  ["🦇", "Fledermaus"],
  ["🦌", "Hirsch"],
  ["🐫", "Kamel", "Trampeltier"],
  ["🐪", "Dromedar"],
  ["🦙", "Lama"],
  ["🦬", "Bison"],
  ["🦭", "Robbe", "Seehund"],
  ["🦞", "Hummer"],
  ["🦂", "Skorpion"],
  ["🦜", "Papagei"],
  ["🦢", "Schwan"],
  ["🦋", "Schmetterling"],
  ["🐌", "Schnecke"],
  ["🐝", "Biene"],
  ["🦆", "Ente"],
  ["🦃", "Truthahn", "Pute"],
  ["🐗", "Wildschwein"],
  ["🦡", "Dachs"],
  ["🦨", "Stinktier"]
];

const BASE = [];
for (const [cat, txt] of Object.entries(RAW)) {
  for (const l of txt.trim().split("\n")) {
    const [q, ...a] = l.split("|");
    if (q && a.length) BASE.push({ cat, q: q.trim(), a: a.map((x) => x.trim()), type: "text" });
  }
}
for (const [cat, txt] of Object.entries(EST_RAW)) {
  for (const l of txt.trim().split("\n")) {
    const [q, a, t] = l.split("|");
    BASE.push({ cat, q: "Schätze: " + q.trim(), a: [a.trim()], type: "est", tol: +t });
  }
}
for (const [code, ...a] of FLAGS) {
  BASE.push({ cat: "Geografie", q: "Zu welchem Land gehört diese Flagge?", img: `https://flagcdn.com/w320/${code}.png`, a, type: "text" });
}
for (const [emoji, ...a] of ANIMALS) {
  BASE.push({ cat: "Wissenschaft", q: "Welches Tier ist das?", img: emoji, a, type: "text" });
}

function buildStaticPool(cat) {
  const list = BASE.filter((x) => !cat || cat === "Mix" || x.cat === cat);
  return shuf(list.length ? list : BASE);
}

const WORDS = ["Schmetterling", "Kartoffel", "Fahrrad", "Regenbogen", "Bibliothek", "Krokodil", "Computer", "Schokolade", "Wasserfall", "Fußball", "Känguru", "Sonnenschein", "Elefant", "Kühlschrank", "Abenteuer", "Gitarre", "Zauberer", "Pinguin", "Feuerwehr", "Marmelade", "Rhythmus", "Chrysantheme", "Entschuldigung", "Quarantäne", "Schlittschuh", "Eichhörnchen", "Verantwortung", "Sehenswürdigkeit"];

// Rechen- und Buchstabieraufgaben (unendlich viele)
function gen() {
  const w = pick(WORDS);
  if (Math.random() < 0.5) {
    const a = rnd(12, 29), b = rnd(6, 19), c = rnd(3, 12), p = pick([5, 15, 35, 45, 60, 75]), n = rnd(2, 9) * 40;
    const x = rnd(300, 950), y = rnd(300, 950), z = rnd(50, 299);
    const t = pick([
      [`${a} × ${b}`, a * b],
      [`${x} + ${y} − ${z}`, x + y - z],
      [`${p}% von ${n}`, (n * p) / 100],
      [`(${a} + ${b}) × ${c}`, (a + b) * c],
      [`${a}² (also ${a} mal ${a})`, a * a],
      [`${a * b * c} ÷ ${c}`, a * b]
    ]);
    return { cat: "Sprache & Logik", q: "Rechne: " + t[0], a: [String(t[1])], type: "num", tol: 0 };
  }
  const k = Math.random();
  if (k < 0.4) return { cat: "Sprache & Logik", q: `Buchstabiere rückwärts: ${w}`, a: [w.split("").reverse().join("")], type: "exact" };
  if (k < 0.7) return { cat: "Sprache & Logik", q: `Wie viele Buchstaben hat das Wort „${w}“?`, a: [String(w.length)], type: "num", tol: 0 };
  const i = rnd(1, Math.min(5, w.length));
  return { cat: "Sprache & Logik", q: `Welcher ist der ${i}. Buchstabe von „${w}“?`, a: [w[i - 1].toUpperCase()], type: "exact" };
}

module.exports = { BASE, buildStaticPool, gen };
