const rnd = (a, b) => a + ((Math.random() * (b - a + 1)) | 0);
const pick = (a) => a[(Math.random() * a.length) | 0];
const shuf = (a) => [...a].sort(() => Math.random() - 0.5);

// HIER EINFACH NEUE FRAGEN HINZUFÜGEN ODER ÄNDERN:
// Normale Frage:  { cat: "Kategorie", q: "Frage?", a: ["Antwort", "Alternative"], type: "text" }
// Schätzfrage:    { cat: "Kategorie", q: "Schätze: Frage?", a: ["123"], type: "est", tol: 0.15 }
const BASE = [
  // ================= GEOGRAFIE =================
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Australien?", a: ["Canberra"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Kanada?", a: ["Ottawa"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt der Schweiz (Bundesstadt)?", a: ["Bern"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Brasilien?", a: ["Brasília", "Brasilia"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt der Türkei?", a: ["Ankara"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Japan?", a: ["Tokio", "Tokyo"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Ägypten?", a: ["Kairo"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Schweden?", a: ["Stockholm"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Norwegen?", a: ["Oslo"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Griechenland?", a: ["Athen"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Irland?", a: ["Dublin"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Portugal?", a: ["Lissabon"], type: "text" },
  { cat: "Geografie", q: "Auf welchem Kontinent liegt Ägypten größtenteils?", a: ["Afrika"], type: "text" },
  { cat: "Geografie", q: "Auf welchem Kontinent liegt die Atacama-Wüste?", a: ["Südamerika"], type: "text" },
  { cat: "Geografie", q: "Welcher Ozean liegt zwischen Europa und Amerika?", a: ["Atlantik", "Atlantischer Ozean"], type: "text" },
  { cat: "Geografie", q: "Welcher Ozean ist der größte der Erde?", a: ["Pazifik", "Pazifischer Ozean"], type: "text" },
  { cat: "Geografie", q: "Welches Land hat die Form eines Stiefels?", a: ["Italien"], type: "text" },
  { cat: "Geografie", q: "An wie viele Länder grenzt Deutschland?", a: ["9", "neun"], type: "text" },
  { cat: "Geografie", q: "Welches Land hat die meisten Nachbarländer auf der Welt?", a: ["China"], type: "text" },
  { cat: "Geografie", q: "Welches Gebirge trennt Frankreich und Spanien?", a: ["Pyrenäen"], type: "text" },
  { cat: "Geografie", q: "Welches Gebirge erstreckt sich über Deutschland, Österreich, die Schweiz und Italien?", a: ["Alpen"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss fließt durch London?", a: ["Themse"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss fließt durch Paris?", a: ["Seine"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss fließt durch Rom?", a: ["Tiber"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss fließt durch die meisten Länder Europas?", a: ["Donau"], type: "text" },
  { cat: "Geografie", q: "Wie heißt der längste Fluss Deutschlands?", a: ["Rhein"], type: "text" },
  { cat: "Geografie", q: "Wie heißt der tiefste Süßwassersee der Erde in Sibirien?", a: ["Baikalsee"], type: "text" },
  { cat: "Geografie", q: "Welcher Kanal verbindet das Mittelmeer mit dem Roten Meer?", a: ["Suezkanal"], type: "text" },
  { cat: "Geografie", q: "Welcher Kanal verbindet Atlantik und Pazifik in Mittelamerika?", a: ["Panamakanal"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Meerenge zwischen Spanien und Marokko?", a: ["Straße von Gibraltar", "Gibraltar"], type: "text" },
  { cat: "Geografie", q: "Welche ist die größte Insel der Welt (ohne Kontinente)?", a: ["Grönland"], type: "text" },
  { cat: "Geografie", q: "Welche große Insel liegt südöstlich von Afrika im Indischen Ozean?", a: ["Madagaskar"], type: "text" },
  { cat: "Geografie", q: "Welcher Staat ist flächenmäßig der kleinste der Welt?", a: ["Vatikanstadt", "Vatikan"], type: "text" },
  { cat: "Geografie", q: "Wie viele Bundesländer hat Deutschland?", a: ["16", "sechzehn"], type: "text" },
  { cat: "Geografie", q: "Welches Bundesland ist flächenmäßig das größte in Deutschland?", a: ["Bayern"], type: "text" },
  { cat: "Geografie", q: "Welche Farbe hat das Kreuz auf der Schweizer Flagge?", a: ["Weiß"], type: "text" },
  { cat: "Geografie", q: "Welches Blatt ist in der Mitte der Flagge Kanadas abgebildet?", a: ["Ahornblatt"], type: "text" },
  { cat: "Geografie", q: "Schätze: Wie hoch ist der Eiffelturm in Metern?", a: ["330"], type: "est", tol: 0.15 },
  { cat: "Geografie", q: "Schätze: Wie viele Länder gehören zur EU?", a: ["27"], type: "est", tol: 0.12 },
  { cat: "Geografie", q: "Schätze: Wie hoch ist der Mount Everest in Metern?", a: ["8849", "8848"], type: "est", tol: 0.08 },
  { cat: "Geografie", q: "Schätze: Wie lang ist die Donau ungefähr in Kilometern?", a: ["2850"], type: "est", tol: 0.15 },
  { cat: "Geografie", q: "Schätze: Wie lang ist der Rhein in Kilometern?", a: ["1230"], type: "est", tol: 0.15 },
  { cat: "Geografie", q: "Schätze: Wie hoch ist die Zugspitze in Metern?", a: ["2962"], type: "est", tol: 0.12 },
  { cat: "Geografie", q: "Schätze: Wie tief ist der Marianengraben in Metern?", a: ["10900"], type: "est", tol: 0.15 },
  { cat: "Geografie", q: "Schätze: Wie lang ist der Äquator in Kilometern?", a: ["40075"], type: "est", tol: 0.1 },

  // ================= WISSENSCHAFT =================
  { cat: "Wissenschaft", q: "Welcher Planet ist der Sonne am nächsten?", a: ["Merkur"], type: "text" },
  { cat: "Wissenschaft", q: "Welcher Planet ist der größte in unserem Sonnensystem?", a: ["Jupiter"], type: "text" },
  { cat: "Wissenschaft", q: "Welcher Planet ist berühmt für sein großes Ringsystem?", a: ["Saturn"], type: "text" },
  { cat: "Wissenschaft", q: "Welcher Planet wird oft der Rote Planet genannt?", a: ["Mars"], type: "text" },
  { cat: "Wissenschaft", q: "Wie viele Beine hat eine Spinne?", a: ["8", "acht"], type: "text" },
  { cat: "Wissenschaft", q: "Wie viele Beine hat ein Insekt wie eine Biene oder Ameise?", a: ["6", "sechs"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Tier ist das größte Landsäugetier?", a: ["Elefant"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Tier ist das größte Säugetier der Erde?", a: ["Blauwal"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Tier ist das schnellste Landtier der Welt?", a: ["Gepard"], type: "text" },
  { cat: "Wissenschaft", q: "Welcher Vogel kann als einziger dauerhaft rückwärts fliegen?", a: ["Kolibri"], type: "text" },
  { cat: "Wissenschaft", q: "Welcher Vogel legt die größten Eier der Welt?", a: ["Strauß"], type: "text" },
  { cat: "Wissenschaft", q: "Zu welcher Tiergruppe gehört ein Pinguin?", a: ["Vögel", "Vogel"], type: "text" },
  { cat: "Wissenschaft", q: "Zu welcher Tiergruppe gehört eine Fledermaus?", a: ["Säugetiere", "Säugetier"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Metall ist bei Raumtemperatur flüssig?", a: ["Quecksilber"], type: "text" },
  { cat: "Wissenschaft", q: "Was ist das chemische Symbol für Gold?", a: ["Au"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Element hat das Symbol O?", a: ["Sauerstoff"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Gas nehmen Pflanzen vor allem für die Fotosynthese auf?", a: ["Kohlendioxid", "CO2"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Gas geben grüne Pflanzen bei der Fotosynthese ab?", a: ["Sauerstoff"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Gas macht mit rund 78 % den größten Teil unserer Atemluft aus?", a: ["Stickstoff"], type: "text" },
  { cat: "Wissenschaft", q: "Wie viele Zähne hat ein Erwachsener normalerweise?", a: ["32", "zweiunddreißig"], type: "text" },
  { cat: "Wissenschaft", q: "Welches ist das flächenmäßig größte Organ des Menschen?", a: ["Haut"], type: "text" },
  { cat: "Wissenschaft", q: "Welches ist das größte innere Organ des Menschen?", a: ["Leber"], type: "text" },
  { cat: "Wissenschaft", q: "Wie nennt man Tiere, die sowohl Pflanzen als auch Fleisch fressen?", a: ["Allesfresser", "Omnivoren"], type: "text" },
  { cat: "Wissenschaft", q: "Wie nennt man die Wissenschaft von den Erdbeben?", a: ["Seismologie"], type: "text" },
  { cat: "Wissenschaft", q: "In welcher Einheit misst man elektrische Spannung?", a: ["Volt"], type: "text" },
  { cat: "Wissenschaft", q: "In welcher Einheit misst man elektrische Stromstärke?", a: ["Ampere"], type: "text" },
  { cat: "Wissenschaft", q: "In welcher Einheit misst man elektrische Leistung?", a: ["Watt"], type: "text" },
  { cat: "Wissenschaft", q: "Wer formulierte die Relativitätstheorie?", a: ["Albert Einstein", "Einstein"], type: "text" },
  { cat: "Wissenschaft", q: "Wer entdeckte 1928 das Antibiotikum Penicillin?", a: ["Alexander Fleming", "Fleming"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Mineral ist das härteste natürlich vorkommende Material der Erde?", a: ["Diamant"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Vitamin bildet die menschliche Haut mit Sonnenlicht selbst?", a: ["Vitamin D", "D"], type: "text" },
  { cat: "Wissenschaft", q: "Wie nennt man Wasser im festen Zustand?", a: ["Eis"], type: "text" },
  { cat: "Wissenschaft", q: "Bei wie viel Grad Celsius gefriert reines Wasser auf Meereshöhe?", a: ["0", "null"], type: "text" },
  { cat: "Wissenschaft", q: "Schätze: Wie viele Knochen hat ein erwachsener Mensch?", a: ["206"], type: "est", tol: 0.15 },
  { cat: "Wissenschaft", q: "Schätze: Wie viele Minuten braucht das Sonnenlicht bis zur Erde?", a: ["8.3", "8"], type: "est", tol: 0.25 },
  { cat: "Wissenschaft", q: "Schätze: Wie alt ist die Erde in Milliarden Jahren?", a: ["4.5", "4,5"], type: "est", tol: 0.2 },

  // ================= FILM & MUSIK =================
  { cat: "Film & Musik", q: "Wie heißt Marios Bruder im Videospiel?", a: ["Luigi"], type: "text" },
  { cat: "Film & Musik", q: "In welcher Unterwasserstadt wohnt SpongeBob Schwammkopf?", a: ["Bikini Bottom"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der beste Freund von SpongeBob Schwammkopf?", a: ["Patrick", "Patrick Star"], type: "text" },
  { cat: "Film & Musik", q: "Welches Holzblasinstrument spielt Thaddäus Tentakel bei SpongeBob?", a: ["Klarinette"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der Hauself, der Harry Potter warnt?", a: ["Dobby"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der Vater der Familie Simpson?", a: ["Homer", "Homer Simpson"], type: "text" },
  { cat: "Film & Musik", q: "In welcher Stadt spielt die Serie 'Die Simpsons'?", a: ["Springfield"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der Bösewicht mit schwarzer Maske aus Star Wars?", a: ["Darth Vader"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der kleine grüne Jedi-Meister aus Star Wars?", a: ["Yoda"], type: "text" },
  { cat: "Film & Musik", q: "Aus welchem Land stammt die Popgruppe ABBA?", a: ["Schweden"], type: "text" },
  { cat: "Film & Musik", q: "Aus welchem Land stammen die Beatles?", a: ["Großbritannien", "England"], type: "text" },
  { cat: "Film & Musik", q: "Wer sang den Welthit 'Thriller'?", a: ["Michael Jackson"], type: "text" },
  { cat: "Film & Musik", q: "Wie hieß der Sänger der Rockband Queen?", a: ["Freddie Mercury"], type: "text" },
  { cat: "Film & Musik", q: "Wer komponierte die Mondscheinsonate?", a: ["Beethoven", "Ludwig van Beethoven"], type: "text" },
  { cat: "Film & Musik", q: "Welcher Komponist wurde in Salzburg geboren und schrieb 'Die Zauberflöte'?", a: ["Mozart", "Wolfgang Amadeus Mozart"], type: "text" },
  { cat: "Film & Musik", q: "Wie viele Saiten hat eine normale Gitarre?", a: ["6", "sechs"], type: "text" },
  { cat: "Film & Musik", q: "Wie viele Tasten hat ein Standard-Klavier meistens?", a: ["88", "achtundachtzig"], type: "text" },
  { cat: "Film & Musik", q: "Wie nennt man in der Musik eine Gruppe aus vier Musikern?", a: ["Quartett"], type: "text" },
  { cat: "Film & Musik", q: "Wie nennt man den Stab, mit dem ein Dirigent ein Orchester leitet?", a: ["Taktstock"], type: "text" },
  { cat: "Film & Musik", q: "Wer malte die Mona Lisa?", a: ["Leonardo da Vinci", "da Vinci"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der lustige Schneemann aus dem Disney-Film 'Frozen'?", a: ["Olaf"], type: "text" },
  { cat: "Film & Musik", q: "In welcher fiktiven Stadt beschützt Batman die Bürger?", a: ["Gotham City", "Gotham"], type: "text" },
  { cat: "Film & Musik", q: "Welcher Superheld klettert an Wänden und schießt Netze?", a: ["Spider-Man", "Spiderman"], type: "text" },
  { cat: "Film & Musik", q: "Aus welchem Videospiel stammt die Figur Pikachu?", a: ["Pokémon", "Pokemon"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt die Hauptfigur aus 'The Legend of Zelda'?", a: ["Link"], type: "text" },
  { cat: "Film & Musik", q: "Welches Wesen ist Shrek?", a: ["Oger"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der goldene Filmpreis in Hollywood?", a: ["Oscar"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der Kapitän der Nautilus bei Jules Verne?", a: ["Nemo", "Kapitän Nemo"], type: "text" },
  { cat: "Film & Musik", q: "Schätze: Wie viele Filme gehören zur Hauptreihe von Harry Potter?", a: ["8"], type: "est", tol: 0.15 },
  { cat: "Film & Musik", q: "Schätze: Wie viele Tasten hat ein Klavier?", a: ["88"], type: "est", tol: 0.12 },

  // ================= SPORT =================
  { cat: "Sport", q: "Wie viele Ringe hat die olympische Flagge?", a: ["5", "fünf"], type: "text" },
  { cat: "Sport", q: "Wie viele Spieler stehen beim Fußball pro Mannschaft auf dem Feld?", a: ["11", "elf"], type: "text" },
  { cat: "Sport", q: "Wie viele Spieler stehen beim Basketball pro Mannschaft auf dem Feld?", a: ["5", "fünf"], type: "text" },
  { cat: "Sport", q: "Wie viele Spieler stehen beim Volleyball pro Mannschaft auf dem Feld?", a: ["6", "sechs"], type: "text" },
  { cat: "Sport", q: "Wie viele Spieler stehen beim Handball pro Mannschaft auf dem Feld?", a: ["7", "sieben"], type: "text" },
  { cat: "Sport", q: "Wie viele Minuten dauert ein reguläres Fußballspiel ohne Nachspielzeit?", a: ["90", "neunzig"], type: "text" },
  { cat: "Sport", q: "Aus welcher Entfernung (in Metern) wird im Fußball ein Strafstoß geschossen?", a: ["11", "elf"], type: "text" },
  { cat: "Sport", q: "Wie nennt man es im Fußball, wenn ein Spieler drei Tore in einem Spiel erzielt?", a: ["Hattrick"], type: "text" },
  { cat: "Sport", q: "Welche Kartenfarbe führt im Fußball zum sofortigen Platzverweis?", a: ["Rot"], type: "text" },
  { cat: "Sport", q: "Welche Farbe hat das Trikot des Gesamtführenden bei der Tour de France?", a: ["Gelb"], type: "text" },
  { cat: "Sport", q: "In welcher Sportart erzielt man einen 'Homerun'?", a: ["Baseball"], type: "text" },
  { cat: "Sport", q: "In welcher Sportart räumt man mit einem 'Strike' alle Pins ab?", a: ["Bowling"], type: "text" },
  { cat: "Sport", q: "Wie viele Pins stehen beim Bowling am Ende der Bahn?", a: ["10", "zehn"], type: "text" },
  { cat: "Sport", q: "Wie nennt man beim Tennis den Spielstand 40 zu 40?", a: ["Einstand", "Deuce"], type: "text" },
  { cat: "Sport", q: "Auf welchem Untergrund wird bei den French Open Tennis gespielt?", a: ["Sand", "Asche", "Sandplatz"], type: "text" },
  { cat: "Sport", q: "Welches Land gewann 2014 die Fußball-Weltmeisterschaft?", a: ["Deutschland"], type: "text" },
  { cat: "Sport", q: "Welcher Sprinter aus Jamaika hält den 100-Meter-Weltrekord?", a: ["Usain Bolt", "Bolt"], type: "text" },
  { cat: "Sport", q: "Wie viele Punkte bringt ein Treffer genau ins rote Bullseye beim Darts?", a: ["50", "fünfzig"], type: "text" },
  { cat: "Sport", q: "Wie viele Punkte gibt es beim American Football für einen Touchdown?", a: ["6", "sechs"], type: "text" },
  { cat: "Sport", q: "Wie nennt man das Finale der US-amerikanischen Football-Liga NFL?", a: ["Super Bowl"], type: "text" },
  { cat: "Sport", q: "In welchem Land wurden die Olympischen Spiele der Antike erfunden?", a: ["Griechenland"], type: "text" },
  { cat: "Sport", q: "Welcher deutsche Formel-1-Fahrer wurde siebenmal Weltmeister?", a: ["Michael Schumacher", "Schumacher"], type: "text" },
  { cat: "Sport", q: "Wie viele Löcher hat ein regulärer großer Golfplatz?", a: ["18", "achtzehn"], type: "text" },
  { cat: "Sport", q: "Wie nennt man im Golf ein Ergebnis von einem Schlag unter Par?", a: ["Birdie"], type: "text" },
  { cat: "Sport", q: "In welcher Stadt findet das Tennisturnier Wimbledon statt?", a: ["London"], type: "text" },
  { cat: "Sport", q: "Wie viele Runden dauert ein regulärer Profi-WM-Boxkampf maximal?", a: ["12", "zwölf"], type: "text" },
  { cat: "Sport", q: "Schätze: Wie lang ist ein klassischer Marathon in Kilometern?", a: ["42.2", "42,2", "42"], type: "est", tol: 0.08 },
  { cat: "Sport", q: "Schätze: Wie hoch hängt ein Basketballkorb in Zentimetern?", a: ["305"], type: "est", tol: 0.08 },
  { cat: "Sport", q: "Schätze: Wie viele Minuten dauert ein reguläres Eishockeyspiel ohne Verlängerung?", a: ["60"], type: "est", tol: 0.12 },

  // ================= GESCHICHTE =================
  { cat: "Geschichte", q: "In welchem Jahr fiel die Berliner Mauer?", a: ["1989"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr fand die deutsche Wiedervereinigung statt?", a: ["1990"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr wurde das Grundgesetz verkündet?", a: ["1949"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr endete der Zweite Weltkrieg in Europa?", a: ["1945"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr begann der Erste Weltkrieg?", a: ["1914"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr begann die Französische Revolution?", a: ["1789"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr betraten die ersten Menschen den Mond?", a: ["1969"], type: "text" },
  { cat: "Geschichte", q: "Wie hieß der erste Mensch, der 1969 den Mond betrat?", a: ["Neil Armstrong", "Armstrong"], type: "text" },
  { cat: "Geschichte", q: "Wie hieß der erste Mensch im Weltall (1961)?", a: ["Juri Gagarin", "Gagarin"], type: "text" },
  { cat: "Geschichte", q: "Welches Passagierschiff sank 1912 nach einem Eisberg-Zusammenstoß?", a: ["Titanic"], type: "text" },
  { cat: "Geschichte", q: "Wer entdeckte 1492 Amerika?", a: ["Kolumbus", "Christoph Kolumbus"], type: "text" },
  { cat: "Geschichte", q: "Wer veröffentlichte 1517 in Wittenberg seine 95 Thesen?", a: ["Martin Luther", "Luther"], type: "text" },
  { cat: "Geschichte", q: "Wer schrieb Faust?", a: ["Goethe", "Johann Wolfgang von Goethe"], type: "text" },
  { cat: "Geschichte", q: "Wie hieß der erste Bundeskanzler der Bundesrepublik Deutschland?", a: ["Konrad Adenauer", "Adenauer"], type: "text" },
  { cat: "Geschichte", q: "Welches Land schenkte den USA die Freiheitsstatue?", a: ["Frankreich"], type: "text" },
  { cat: "Geschichte", q: "Wie hießen die Herrscher im alten Ägypten?", a: ["Pharaonen", "Pharao"], type: "text" },
  { cat: "Geschichte", q: "Wie hieß die Bilderschrift der alten Ägypter?", a: ["Hieroglyphen"], type: "text" },
  { cat: "Geschichte", q: "Welche antike Stadt wurde 79 n. Chr. beim Ausbruch des Vesuvs verschüttet?", a: ["Pompeji"], type: "text" },
  { cat: "Geschichte", q: "Welcher römische Feldherr wurde 44 v. Chr. ermordet?", a: ["Julius Cäsar", "Cäsar", "Caesar"], type: "text" },
  { cat: "Geschichte", q: "Wie hieß das hölzerne Pferd aus der Sage um Troja?", a: ["Trojanisches Pferd"], type: "text" },
  { cat: "Geschichte", q: "Wer erfand um 1450 in Mainz den Buchdruck mit beweglichen Lettern?", a: ["Johannes Gutenberg", "Gutenberg"], type: "text" },
  { cat: "Geschichte", q: "Welcher französische Kaiser wurde 1815 bei Waterloo besiegt?", a: ["Napoleon", "Napoleon Bonaparte"], type: "text" },
  { cat: "Geschichte", q: "Schätze: Wie viele Jahre dauerte der Dreißigjährige Krieg?", a: ["30"], type: "est", tol: 0.12 },
  { cat: "Geschichte", q: "Schätze: Wie viele Jahre stand die Berliner Mauer (1961–1989)?", a: ["28"], type: "est", tol: 0.12 },

  // ================= SPRACHE & LOGIK =================
  { cat: "Sprache & Logik", q: "Wie viele Kontinente gibt es?", a: ["7", "sieben"], type: "text" },
  { cat: "Sprache & Logik", q: "Wie viele Farben hat ein Regenbogen?", a: ["7", "sieben"], type: "text" },
  { cat: "Sprache & Logik", q: "Wie viele Monate im Jahr haben 28 Tage?", a: ["12", "alle", "zwölf"], type: "text" },
  { cat: "Sprache & Logik", q: "Was ist das Gegenteil von 'optimistisch'?", a: ["pessimistisch"], type: "text" },
  { cat: "Sprache & Logik", q: "Wie nennt man ein Wort, das vorwärts und rückwärts gleich gelesen wird?", a: ["Palindrom"], type: "text" },
  { cat: "Sprache & Logik", q: "Wie viele Sekunden hat eine halbe Stunde?", a: ["1800"], type: "text" },
  { cat: "Sprache & Logik", q: "Wie viele Minuten hat ein Tag?", a: ["1440"], type: "text" },
  { cat: "Sprache & Logik", q: "Was ist schwerer: ein Kilo Federn oder ein Kilo Blei?", a: ["Gleich schwer", "Beides gleich schwer", "Keins"], type: "text" },
  { cat: "Sprache & Logik", q: "Du überholst im Rennen den Zweiten. Auf welchem Platz bist du jetzt?", a: ["Zweiter", "2", "2."], type: "text" },
  { cat: "Sprache & Logik", q: "Wie viele Ecken hat ein Würfel?", a: ["8", "acht"], type: "text" },
  { cat: "Sprache & Logik", q: "Wie viele Kanten hat ein Würfel?", a: ["12", "zwölf"], type: "text" },
  { cat: "Sprache & Logik", q: "Wie viele Seiten hat ein Sechseck?", a: ["6", "sechs"], type: "text" },
  { cat: "Sprache & Logik", q: "Welcher Wochentag kommt zwei Tage nach Donnerstag?", a: ["Samstag", "Sonnabend"], type: "text" },
  { cat: "Sprache & Logik", q: "Wie viele Nullen hat eine Milliarde?", a: ["9", "neun"], type: "text" },
  { cat: "Sprache & Logik", q: "Wie viel Prozent sind die Hälfte von 50 Prozent?", a: ["25", "25%", "25 Prozent"], type: "text" },
  { cat: "Sprache & Logik", q: "Was ergibt 15 % von 200?", a: ["30", "dreißig"], type: "text" },
  { cat: "Sprache & Logik", q: "In einer Schale liegen 3 Äpfel und du nimmst 2 davon weg. Wie viele Äpfel hast du?", a: ["2", "zwei"], type: "text" }
];

// Automatische Zusatzfragen (Hauptstädte, Währungen, Elemente)
const CAPITALS = [
  ["Frankreich", "Paris"], ["Spanien", "Madrid"], ["Italien", "Rom"],
  ["Portugal", "Lissabon"], ["Österreich", "Wien"], ["Polen", "Warschau"],
  ["Schweden", "Stockholm"], ["Norwegen", "Oslo"], ["Finnland", "Helsinki"],
  ["Griechenland", "Athen"], ["Ägypten", "Kairo"], ["Japan", "Tokio", "Tokyo"],
  ["Südkorea", "Seoul"], ["Argentinien", "Buenos Aires"], ["Mexiko", "Mexiko-Stadt"],
  ["Australien", "Canberra"], ["Kanada", "Ottawa"], ["Schweiz", "Bern"],
  ["Türkei", "Ankara"], ["Irland", "Dublin"]
];

const CURRENCIES = [
  ["Japan", "Yen"], ["USA", "Dollar", "US-Dollar"], ["Großbritannien", "Pfund", "Britisches Pfund"],
  ["Schweiz", "Franken", "Schweizer Franken"], ["Polen", "Zloty", "Złoty"],
  ["Türkei", "Lira", "Türkische Lira"], ["Indien", "Rupie", "Indische Rupie"],
  ["Schweden", "Krone", "Schwedische Krone"], ["Norwegen", "Krone", "Norwegische Krone"],
  ["Dänemark", "Krone", "Dänische Krone"], ["Brasilien", "Real", "Brasilianischer Real"]
];

const ELEMENTS = [
  ["Gold", "Au"], ["Silber", "Ag"], ["Eisen", "Fe"], ["Kupfer", "Cu"],
  ["Sauerstoff", "O"], ["Wasserstoff", "H"], ["Kohlenstoff", "C"],
  ["Natrium", "Na"], ["Kalium", "K"], ["Helium", "He"], ["Blei", "Pb"]
];

function buildStaticPool(cat) {
  const list = BASE.filter((x) => !cat || cat === "Mix" || x.cat === cat);
  const extra = [];

  if (!cat || cat === "Mix" || cat === "Geografie") {
    for (const [country, ...caps] of CAPITALS) {
      extra.push({ cat: "Geografie", q: `Wie heißt die Hauptstadt von ${country}?`, a: caps, type: "text" });
    }
    for (const [country, ...curr] of CURRENCIES) {
      extra.push({ cat: "Geografie", q: `Wie heißt die Währung in ${country}?`, a: curr, type: "text" });
    }
  }

  if (!cat || cat === "Mix" || cat === "Wissenschaft") {
    for (const [name, symbol] of ELEMENTS) {
      extra.push({ cat: "Wissenschaft", q: `Welches chemische Element hat das Symbol „${symbol}“?`, a: [name], type: "text" });
    }
  }

  const merged = [...list, ...extra];
  return shuf(merged.length ? merged : BASE);
}

// Schnelle Kopfrechen-Quickies
function gen(cat = "Mix") {
  const a = rnd(4, 18), b = rnd(4, 12), p = pick([10, 20, 25, 50]), n = rnd(2, 8) * 20;
  const x1 = rnd(100, 450), x2 = rnd(100, 450);
  const t = pick([
    [`${a} × ${b}`, a * b],
    [`${x1} + ${x2}`, x1 + x2],
    [`${p}% von ${n * 5}`, (n * 5 * p) / 100],
    [`${a * b} ÷ ${b}`, a]
  ]);
  return {
    cat: cat === "Mix" ? "Sprache & Logik" : cat,
    q: "Rechne: " + t[0],
    a: [String(t[1])],
    type: "num",
    tol: 0
  };
}

module.exports = { BASE, buildStaticPool, gen };
