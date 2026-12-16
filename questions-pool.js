const rnd = (a, b) => a + ((Math.random() * (b - a + 1)) | 0);
const pick = (a) => a[(Math.random() * a.length) | 0];
const shuf = (a) => [...a].sort(() => Math.random() - 0.5);

const BASE = [
  // ================= GEOGRAFIE =================
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Kasachstan?", a: ["Astana"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Neuseeland?", a: ["Wellington"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Marokko?", a: ["Rabat"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Südkorea?", a: ["Seoul"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Vietnam?", a: ["Hanoi"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Island?", a: ["Reykjavík", "Reykjavik"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Peru?", a: ["Lima"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Kenia?", a: ["Nairobi"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Jordanien?", a: ["Amman"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Finnland?", a: ["Helsinki"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Portugal?", a: ["Lissabon"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Irland?", a: ["Dublin"], type: "text" },
  { cat: "Geografie", q: "Welches Land hat die meisten Landgrenzen zu Nachbarstaaten?", a: ["China"], type: "text" },
  { cat: "Geografie", q: "Welche zwei Länder teilen sich die längste zusammenhängende Landgrenze der Welt?", a: ["Kanada und USA", "USA und Kanada", "Kanada und die USA"], type: "text" },
  { cat: "Geografie", q: "Welcher Staat ist vollständig von Südafrika umschlossen (Enklave)?", a: ["Lesotho"], type: "text" },
  { cat: "Geografie", q: "Auf welchem Kontinent liegt die Atacama-Wüste?", a: ["Südamerika"], type: "text" },
  { cat: "Geografie", q: "In welchem Land liegt der Titicacasee neben Peru noch?", a: ["Bolivien"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss fließt durch die meisten Länder Europas?", a: ["Donau"], type: "text" },
  { cat: "Geografie", q: "Wie heißt der längste Fluss Südamerikas (nach dem Amazonas)?", a: ["Paraná", "Parana"], type: "text" },
  { cat: "Geografie", q: "Wie heißt der tiefste Süßwassersee der Erde?", a: ["Baikalsee"], type: "text" },
  { cat: "Geografie", q: "Welches Meer liegt zwischen Italien und dem Balkan?", a: ["Adria", "Adriatisches Meer"], type: "text" },
  { cat: "Geografie", q: "Welcher Kanal verbindet das Mittelmeer mit dem Roten Meer?", a: ["Suezkanal"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Meerenge zwischen Spanien und Marokko?", a: ["Straße von Gibraltar", "Gibraltar"], type: "text" },
  { cat: "Geografie", q: "Welche ist die größte Insel der Welt (ohne Kontinente)?", a: ["Grönland"], type: "text" },
  { cat: "Geografie", q: "Welche große Insel liegt vor der Südostküste Afrikas im Indischen Ozean?", a: ["Madagaskar"], type: "text" },
  { cat: "Geografie", q: "Welcher Staat ist das flächenmäßig kleinste Land der Welt?", a: ["Vatikanstadt", "Vatikan"], type: "text" },
  { cat: "Geografie", q: "Welches Bundesland ist flächenmäßig das größte in Deutschland?", a: ["Bayern"], type: "text" },
  { cat: "Geografie", q: "Welches Bundesland ist das flächenmäßig kleinste in Deutschland?", a: ["Bremen"], type: "text" },
  { cat: "Geografie", q: "Welches Gebirge trennt Frankreich und Spanien?", a: ["Pyrenäen"], type: "text" },
  { cat: "Geografie", q: "Wie heißt der höchste Berg Afrikas?", a: ["Kilimandscharo"], type: "text" },
  { cat: "Geografie", q: "Wie heißt der höchste Berg Nordamerikas?", a: ["Denali", "Mount McKinley"], type: "text" },
  { cat: "Geografie", q: "Welches Land ist der größte Kaffeeproduzent der Welt?", a: ["Brasilien"], type: "text" },
  { cat: "Geografie", q: "Schätze: Wie hoch ist der Eiffelturm in Metern?", a: ["330"], type: "est", tol: 0.12 },
  { cat: "Geografie", q: "Schätze: Wie hoch ist der Mount Everest in Metern?", a: ["8848"], type: "est", tol: 0.06 },
  { cat: "Geografie", q: "Schätze: Wie lang ist die Donau ungefähr in Kilometern?", a: ["2850"], type: "est", tol: 0.12 },
  { cat: "Geografie", q: "Schätze: Wie tief ist der Baikalsee maximal in Metern?", a: ["1642"], type: "est", tol: 0.15 },
  { cat: "Geografie", q: "Schätze: Wie viele Länder gehören zur EU?", a: ["27"], type: "est", tol: 0.08 },

  // ================= WISSENSCHAFT =================
  { cat: "Wissenschaft", q: "Welcher Planet rotiert extrem stark gekippt fast auf der Seite?", a: ["Uranus"], type: "text" },
  { cat: "Wissenschaft", q: "Welcher Planet hat die höchste Oberflächentemperatur in unserem Sonnensystem?", a: ["Venus"], type: "text" },
  { cat: "Wissenschaft", q: "Wie heißt der größte Mond des Saturn?", a: ["Titan"], type: "text" },
  { cat: "Wissenschaft", q: "Wie heißt der größte Mond im Sonnensystem?", a: ["Ganymed"], type: "text" },
  { cat: "Wissenschaft", q: "Welches chemische Element hat das Symbol 'W'?", a: ["Wolfram"], type: "text" },
  { cat: "Wissenschaft", q: "Welches chemische Element hat das Symbol 'Na'?", a: ["Natrium"], type: "text" },
  { cat: "Wissenschaft", q: "Welches chemische Element hat das Symbol 'K'?", a: ["Kalium"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Element hat die Ordnungszahl 79?", a: ["Gold"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Gas macht mit rund 78 % den Hauptteil der Erdatmosphäre aus?", a: ["Stickstoff"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Edelgas kommt in der Luft am häufigsten vor?", a: ["Argon"], type: "text" },
  { cat: "Wissenschaft", q: "Wie nennt man den direkten Übergang eines Feststoffs in den gasförmigen Zustand?", a: ["Sublimation"], type: "text" },
  { cat: "Wissenschaft", q: "In welcher SI-Einheit misst man den elektrischen Widerstand?", a: ["Ohm"], type: "text" },
  { cat: "Wissenschaft", q: "In welcher Einheit misst man die Frequenz?", a: ["Hertz"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Organ produziert Insulin?", a: ["Bauchspeicheldrüse", "Pankreas"], type: "text" },
  { cat: "Wissenschaft", q: "Welches ist das größte innere Organ des Menschen?", a: ["Leber"], type: "text" },
  { cat: "Wissenschaft", q: "Welcher Vogel kann als einziger dauerhaft rückwärts fliegen?", a: ["Kolibri"], type: "text" },
  { cat: "Wissenschaft", q: "Zu welcher Tiergruppe gehört ein Schnabeltier?", a: ["Säugetiere", "Säugetier"], type: "text" },
  { cat: "Wissenschaft", q: "Zu welcher Tiergruppe gehört ein Seepferdchen?", a: ["Fische", "Fisch"], type: "text" },
  { cat: "Wissenschaft", q: "Wie nennt man die Wissenschaft von den Erdbeben?", a: ["Seismologie"], type: "text" },
  { cat: "Wissenschaft", q: "Wie nennt man die Wissenschaft von den Pilzen?", a: ["Mykologie"], type: "text" },
  { cat: "Wissenschaft", q: "Wer entdeckte 1928 das Penicillin?", a: ["Alexander Fleming", "Fleming"], type: "text" },
  { cat: "Wissenschaft", q: "Welche Skala misst die Stärke von Erdbeben (früher oft genannt)?", a: ["Richterskala", "Richter-Skala"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Vitamin wird für die Blutgerinnung besonders benötigt?", a: ["Vitamin K", "K"], type: "text" },
  { cat: "Wissenschaft", q: "Wie viele Chromosomenpaare hat ein normaler menschlicher Körperzellkern?", a: ["23", "dreiundzwanzig"], type: "text" },
  { cat: "Wissenschaft", q: "Wie heißt das härteste natürlich vorkommende Mineral?", a: ["Diamant"], type: "text" },
  { cat: "Wissenschaft", q: "Schätze: Wie viele Knochen hat ein erwachsener Mensch?", a: ["206"], type: "est", tol: 0.12 },
  { cat: "Wissenschaft", q: "Schätze: Wie viele Minuten braucht Sonnenlicht bis zur Erde?", a: ["8.3", "8"], type: "est", tol: 0.2 },
  { cat: "Wissenschaft", q: "Schätze: Wie alt ist die Erde ungefähr in Milliarden Jahren?", a: ["4.5", "4,5"], type: "est", tol: 0.15 },
  { cat: "Wissenschaft", q: "Schätze: Wie viele km/h beträgt die Schallgeschwindigkeit in trockener Luft bei 20 °C grob?", a: ["1235", "1236", "1200"], type: "est", tol: 0.12 },

  // ================= FILM & MUSIK =================
  { cat: "Film & Musik", q: "Wie heißt der Jedi-Meister, der auf dem Planeten Dagobah lebt?", a: ["Yoda"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der Kopfgeldjäger mit grüner Rüstung in 'Das Imperium schlägt zurück'?", a: ["Boba Fett"], type: "text" },
  { cat: "Film & Musik", q: "Welches Instrument spielt Thaddäus Tentakel bei SpongeBob?", a: ["Klarinette"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der Hauself, der Harry Potter vor der Kammer des Schreckens warnt?", a: ["Dobby"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der Vater bei den Simpsons?", a: ["Homer", "Homer Simpson"], type: "text" },
  { cat: "Film & Musik", q: "In welcher Stadt leben die Simpsons?", a: ["Springfield"], type: "text" },
  { cat: "Film & Musik", q: "Wer führte Regie bei 'Pulp Fiction' und 'Django Unchained'?", a: ["Quentin Tarantino", "Tarantino"], type: "text" },
  { cat: "Film & Musik", q: "Wer führte Regie bei 'Inception' und 'Interstellar'?", a: ["Christopher Nolan", "Nolan"], type: "text" },
  { cat: "Film & Musik", q: "Aus welchem Land stammt die Popband ABBA?", a: ["Schweden"], type: "text" },
  { cat: "Film & Musik", q: "Wie hieß der Sänger der Band Queen?", a: ["Freddie Mercury"], type: "text" },
  { cat: "Film & Musik", q: "Wer komponierte die 'Mondscheinsonate'?", a: ["Beethoven", "Ludwig van Beethoven"], type: "text" },
  { cat: "Film & Musik", q: "Welcher Komponist schrieb 'Die vier Jahreszeiten'?", a: ["Antonio Vivaldi", "Vivaldi"], type: "text" },
  { cat: "Film & Musik", q: "Welcher Komponist wurde in Salzburg geboren und schrieb 'Die Zauberflöte'?", a: ["Mozart", "Wolfgang Amadeus Mozart"], type: "text" },
  { cat: "Film & Musik", q: "Wie nennt man in der Musik eine Gruppe aus vier Ausführenden?", a: ["Quartett"], type: "text" },
  { cat: "Film & Musik", q: "Wie nennt man den Stab, mit dem ein Dirigent ein Orchester leitet?", a: ["Taktstock"], type: "text" },
  { cat: "Film & Musik", q: "Welches Blechblasinstrument hat einen Zug statt Ventilen?", a: ["Posaune"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt das Alter Ego von Bruce Wayne?", a: ["Batman"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt das Alter Ego von Peter Parker?", a: ["Spider-Man", "Spiderman"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt die Hauptfigur aus 'The Legend of Zelda'?", a: ["Link"], type: "text" },
  { cat: "Film & Musik", q: "Welches Filmstudio produzierte 'Toy Story' und 'Wall-E'?", a: ["Pixar"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der Zauberer mit dem grauen und später weißen Gewand aus 'Der Herr der Ringe'?", a: ["Gandalf"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der fiktive Geheimagent mit der Nummer 007?", a: ["James Bond"], type: "text" },
  { cat: "Film & Musik", q: "Schätze: Wie viele Harry-Potter-Filme gibt es in der Hauptreihe?", a: ["8"], type: "est", tol: 0.12 },
  { cat: "Film & Musik", q: "Schätze: Wie viele Tasten hat ein Standard-Klavier?", a: ["88"], type: "est", tol: 0.08 },
  { cat: "Film & Musik", q: "Schätze: Wie viele Saiten hat eine klassische Gitarre?", a: ["6"], type: "est", tol: 0.1 },

  // ================= SPORT =================
  { cat: "Sport", q: "Welche fünf Farben haben die olympischen Ringe?", a: ["Blau, Gelb, Schwarz, Grün, Rot", "Blau, Gelb, Grün, Schwarz, Rot"], type: "text" },
  { cat: "Sport", q: "Wie viele Spieler stehen beim Fußball pro Team auf dem Platz?", a: ["11", "elf"], type: "text" },
  { cat: "Sport", q: "Wie viele Spieler stehen beim Basketball pro Team auf dem Feld?", a: ["5", "fünf"], type: "text" },
  { cat: "Sport", q: "Wie viele Spieler stehen beim Volleyball pro Team auf dem Feld?", a: ["6", "sechs"], type: "text" },
  { cat: "Sport", q: "Wie viele Spieler stehen beim Handball pro Team auf dem Feld?", a: ["7", "sieben"], type: "text" },
  { cat: "Sport", q: "Wie viele Minuten dauert ein reguläres Fußballspiel ohne Nachspielzeit?", a: ["90", "neunzig"], type: "text" },
  { cat: "Sport", q: "Aus welcher Entfernung (in Metern) wird im Fußball ein Strafstoß geschossen?", a: ["11", "elf"], type: "text" },
  { cat: "Sport", q: "Wie nennt man es im Fußball, wenn ein Spieler drei Tore in einem Spiel erzielt?", a: ["Hattrick"], type: "text" },
  { cat: "Sport", q: "Welche Farbe hat das Trikot des Gesamtführenden bei der Tour de France?", a: ["Gelb"], type: "text" },
  { cat: "Sport", q: "Welche Farbe hat das Trikot des besten Bergfahrers bei der Tour de France?", a: ["Gepunktet", "Weiß mit roten Punkten", "Gepunktetes Trikot"], type: "text" },
  { cat: "Sport", q: "In welcher Sportart gibt es einen 'Homerun'?", a: ["Baseball"], type: "text" },
  { cat: "Sport", q: "Wie viele Pins stehen beim Bowling?", a: ["10", "zehn"], type: "text" },
  { cat: "Sport", q: "Wie nennt man beim Tennis den Spielstand 40 zu 40?", a: ["Einstand", "Deuce"], type: "text" },
  { cat: "Sport", q: "Auf welchem Belag wird bei den French Open Tennis gespielt?", a: ["Sand", "Asche", "Sandplatz"], type: "text" },
  { cat: "Sport", q: "Welches Land gewann die Fußball-WM 2014?", a: ["Deutschland"], type: "text" },
  { cat: "Sport", q: "Welcher Sprinter aus Jamaika hält den 100-Meter-Weltrekord?", a: ["Usain Bolt", "Bolt"], type: "text" },
  { cat: "Sport", q: "Wie viele Punkte bringt das rote Bullseye beim Darts?", a: ["50", "fünfzig"], type: "text" },
  { cat: "Sport", q: "Wie viele Punkte gibt es beim American Football für einen Touchdown?", a: ["6", "sechs"], type: "text" },
  { cat: "Sport", q: "Wie viele Löcher hat ein regulärer großer Golfplatz?", a: ["18", "achtzehn"], type: "text" },
  { cat: "Sport", q: "Wie nennt man im Golf ein Ergebnis von einem Schlag unter Par?", a: ["Birdie"], type: "text" },
  { cat: "Sport", q: "Wie nennt man im Golf ein Ergebnis von zwei Schlägen unter Par?", a: ["Eagle"], type: "text" },
  { cat: "Sport", q: "Wie viele Runden umfasst ein regulärer WM-Boxkampf maximal?", a: ["12", "zwölf"], type: "text" },
  { cat: "Sport", q: "In welcher Stadt findet das Tennisturnier Wimbledon statt?", a: ["London"], type: "text" },
  { cat: "Sport", q: "Schätze: Wie lang ist ein klassischer Marathon in Kilometern?", a: ["42.2", "42,2", "42"], type: "est", tol: 0.06 },
  { cat: "Sport", q: "Schätze: Wie hoch hängt ein Basketballkorb in Zentimetern?", a: ["305"], type: "est", tol: 0.06 },
  { cat: "Sport", q: "Schätze: Wie viele Sekunden hat man beim Basketball für einen Wurfversuch (Shot Clock) meist?", a: ["24"], type: "est", tol: 0.1 },

  // ================= GESCHICHTE =================
  { cat: "Geschichte", q: "In welchem Jahr fiel die Berliner Mauer?", a: ["1989"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr fand die deutsche Wiedervereinigung statt?", a: ["1990"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr wurde das Grundgesetz verkündet?", a: ["1949"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr endete der Zweite Weltkrieg in Europa?", a: ["1945"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr begann der Erste Weltkrieg?", a: ["1914"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr begann die Französische Revolution?", a: ["1789"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr endete das Oströmische / Byzantinische Reich mit dem Fall Konstantinopels?", a: ["1453"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr betraten die ersten Menschen den Mond?", a: ["1969"], type: "text" },
  { cat: "Geschichte", q: "Wie hieß der erste Mensch im Weltall (1961)?", a: ["Juri Gagarin", "Gagarin"], type: "text" },
  { cat: "Geschichte", q: "Welches Passagierschiff sank 1912 nach einem Eisberg-Zusammenstoß?", a: ["Titanic"], type: "text" },
  { cat: "Geschichte", q: "Wer fand 1498 den Seeweg von Europa nach Indien?", a: ["Vasco da Gama"], type: "text" },
  { cat: "Geschichte", q: "Wer veröffentlichte 1517 seine 95 Thesen?", a: ["Martin Luther", "Luther"], type: "text" },
  { cat: "Geschichte", q: "Wer erfand um 1450 in Mainz den Buchdruck mit beweglichen Metalllettern?", a: ["Johannes Gutenberg", "Gutenberg"], type: "text" },
  { cat: "Geschichte", q: "Wie hieß der erste Bundeskanzler der Bundesrepublik Deutschland?", a: ["Konrad Adenauer", "Adenauer"], type: "text" },
  { cat: "Geschichte", q: "Welches Land schenkte den USA die Freiheitsstatue?", a: ["Frankreich"], type: "text" },
  { cat: "Geschichte", q: "Welche antike Stadt wurde 79 n. Chr. beim Ausbruch des Vesuvs verschüttet?", a: ["Pompeji"], type: "text" },
  { cat: "Geschichte", q: "Welcher römische Feldherr wurde 44 v. Chr. ermordet?", a: ["Julius Cäsar", "Cäsar", "Caesar"], type: "text" },
  { cat: "Geschichte", q: "Welcher griechische Philosoph war der Lehrer von Alexander dem Großen?", a: ["Aristoteles"], type: "text" },
  { cat: "Geschichte", q: "Welcher französische Kaiser wurde 1815 bei Waterloo endgültig besiegt?", a: ["Napoleon", "Napoleon Bonaparte"], type: "text" },
  { cat: "Geschichte", q: "Wie hieß der Vertrag von 1919 nach dem Ersten Weltkrieg?", a: ["Versailler Vertrag", "Vertrag von Versailles"], type: "text" },
  { cat: "Geschichte", q: "Wie hieß die pestartige Seuche im 14. Jahrhundert in Europa?", a: ["Schwarzer Tod", "Pest"], type: "text" },
  { cat: "Geschichte", q: "Schätze: Wie viele Jahre dauerte der Dreißigjährige Krieg?", a: ["30"], type: "est", tol: 0.08 },
  { cat: "Geschichte", q: "Schätze: Wie viele Jahre stand die Berliner Mauer (1961–1989)?", a: ["28"], type: "est", tol: 0.08 },

  // ================= SPRACHE & LOGIK =================
  { cat: "Sprache & Logik", q: "Wie viele Vokale hat das deutsche Alphabet (ohne Umlaute)?", a: ["5", "fünf"], type: "text" },
  { cat: "Sprache & Logik", q: "Wie nennt man ein Wort oder einen Satz, der vorwärts und rückwärts gleich lautet?", a: ["Palindrom"], type: "text" },
  { cat: "Sprache & Logik", q: "Wie nennt man ein Wort, das durch Umstellen der Buchstaben eines anderen Worts entsteht?", a: ["Anagramm"], type: "text" },
  { cat: "Sprache & Logik", q: "Wie viele Sekunden hat eine halbe Stunde?", a: ["1800"], type: "text" },
  { cat: "Sprache & Logik", q: "Wie viele Minuten hat ein Tag?", a: ["1440"], type: "text" },
  { cat: "Sprache & Logik", q: "Was ist schwerer: ein Kilo Federn oder ein Kilo Blei?", a: ["Gleich schwer", "Beides gleich schwer", "Keins"], type: "text" },
  { cat: "Sprache & Logik", q: "Du überholst im Rennen den Zweiten. Auf welchem Platz bist du jetzt?", a: ["Zweiter", "2", "2."], type: "text" },
  { cat: "Sprache & Logik", q: "Ein Vater und sein Sohn haben zusammen 36 Jahre. Der Vater ist 30 Jahre älter als der Sohn. Wie alt ist der Sohn?", a: ["3", "drei"], type: "text" },
  { cat: "Sprache & Logik", q: "Wenn 3 Maschinen in 3 Minuten 3 Teile herstellen, wie viele Minuten brauchen 6 Maschinen für 6 Teile?", a: ["3", "drei"], type: "text" },
  { cat: "Sprache & Logik", q: "Wie viele Kanten hat ein Würfel?", a: ["12", "zwölf"], type: "text" },
  { cat: "Sprache & Logik", q: "Wie viele Seiten hat ein Achteck?", a: ["8", "acht"], type: "text" },
  { cat: "Sprache & Logik", q: "Welcher Wochentag war vorgestern, wenn übermorgen Freitag ist?", a: ["Montag"], type: "text" },
  { cat: "Sprache & Logik", q: "Wie viele Nullen hat eine Billion (im deutschen Sprachgebrauch)?", a: ["12", "zwölf"], type: "text" },
  { cat: "Sprache & Logik", q: "Wie viel Prozent sind die Hälfte von 50 Prozent?", a: ["25", "25%", "25 Prozent"], type: "text" },
  { cat: "Sprache & Logik", q: "Was ergibt 15 % von 200?", a: ["30", "dreißig"], type: "text" },
  { cat: "Sprache & Logik", q: "Ein Buch kostet 10 Euro plus den halben eigenen Preis. Wie viel kostet das Buch?", a: ["20", "20 Euro", "zwanzig"], type: "text" },
  { cat: "Sprache & Logik", q: "In einer Schale liegen 3 Äpfel und du nimmst 2 davon weg. Wie viele Äpfel hast du?", a: ["2", "zwei"], type: "text" }
];

// ================= DYNAMISCHER GENERATOR (höheres Niveau) =================

const CAPITALS = [
  ["Kasachstan", "Astana"], ["Neuseeland", "Wellington"], ["Marokko", "Rabat"],
  ["Südkorea", "Seoul"], ["Vietnam", "Hanoi"], ["Island", "Reykjavík", "Reykjavik"],
  ["Peru", "Lima"], ["Kenia", "Nairobi"], ["Jordanien", "Amman"],
  ["Finnland", "Helsinki"], ["Portugal", "Lissabon"], ["Irland", "Dublin"],
  ["Argentinien", "Buenos Aires"], ["Mexiko", "Mexiko-Stadt"], ["Australien", "Canberra"]
];

const CURRENCIES = [
  ["Japan", "Yen"], ["USA", "Dollar", "US-Dollar"], ["Großbritannien", "Pfund", "Britisches Pfund"],
  ["Schweiz", "Franken", "Schweizer Franken"], ["Polen", "Zloty", "Złoty"],
  ["Türkei", "Lira", "Türkische Lira"], ["Indien", "Rupie", "Indische Rupie"],
  ["Schweden", "Krone", "Schwedische Krone"], ["Norwegen", "Krone", "Norwegische Krone"],
  ["Dänemark", "Krone", "Dänische Krone"], ["Südkorea", "Won"], ["Brasilien", "Real", "Brasilianischer Real"]
];

const ELEMENTS = [
  ["Wolfram", "W"], ["Natrium", "Na"], ["Kalium", "K"], ["Gold", "Au"],
  ["Silber", "Ag"], ["Eisen", "Fe"], ["Kupfer", "Cu"], ["Blei", "Pb"],
  ["Zinn", "Sn"], ["Quecksilber", "Hg"], ["Uran", "U"], ["Argon", "Ar"]
];

const UNITS = [
  ["elektrischen Widerstand", "Ohm"],
  ["Frequenz", "Hertz"],
  ["elektrische Spannung", "Volt"],
  ["elektrische Stromstärke", "Ampere"],
  ["elektrische Leistung", "Watt"]
];

function buildQuestionPool(extraMathCount = 35) {
  const generated = [];

  for (const [country, ...caps] of CAPITALS) {
    generated.push({
      cat: "Geografie",
      q: `Wie heißt die Hauptstadt von ${country}?`,
      a: caps,
      type: "text"
    });
  }

  for (const [country, ...curr] of CURRENCIES) {
    generated.push({
      cat: "Geografie",
      q: `Wie heißt die offizielle Währung in ${country}?`,
      a: curr,
      type: "text"
    });
  }

  for (const [name, symbol] of ELEMENTS) {
    generated.push({
      cat: "Wissenschaft",
      q: `Welches chemische Element hat das Symbol "${symbol}"?`,
      a: [name],
      type: "text"
    });
  }

  for (const [quantity, unit] of UNITS) {
    generated.push({
      cat: "Wissenschaft",
      q: `In welcher SI-Einheit misst man ${quantity}?`,
      a: [unit],
      type: "text"
    });
  }

  // Anspruchsvollere Kopfrechen-, Prozent- & Teilbarkeits-Quickies
  for (let i = 0; i < extraMathCount; i++) {
    const mode = i % 3;
    if (mode === 0) {
      const a = rnd(14, 29);
      const b = rnd(7, 16);
      generated.push({
        cat: "Sprache & Logik",
        q: `Schnell gerechnet: Was ergibt ${a} × ${b}?`,
        a: [String(a * b)],
        type: "text"
      });
    } else if (mode === 1) {
      const pct = pick([12.5, 15, 20, 25, 35, 75]);
      const base = pick([80, 120, 160, 200, 240, 320, 400]);
      const result = (pct * base) / 100;
      generated.push({
        cat: "Sprache & Logik",
        q: `Prozent-Quickie: Wie viel sind ${pct} % von ${base}?`,
        a: [String(result), String(result).replace(".", ",")],
        type: "text"
      });
    } else {
      const x = rnd(8, 25);
      const add = rnd(13, 47);
      const mult = pick([2, 3, 4]);
      const total = x * mult + add;
      generated.push({
        cat: "Sprache & Logik",
        q: `Gleichungs-Quickie: Welche Zahl ergibt mal ${mult} plus ${add} genau ${total}?`,
        a: [String(x)],
        type: "text"
      });
    }
  }

  return shuf([...BASE, ...generated]);
}
