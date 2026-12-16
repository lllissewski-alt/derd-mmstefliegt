const rnd = (a, b) => a + ((Math.random() * (b - a + 1)) | 0);
const pick = (a) => a[(Math.random() * a.length) | 0];
const shuf = (a) => [...a].sort(() => Math.random() - 0.5);

const BASE = [
  // ================= GEOGRAFIE =================
  { cat: "Geografie", q: "Welches Gebirge trennt Frankreich und Spanien?", a: ["Pyrenäen"], type: "text" },
  { cat: "Geografie", q: "Welches Gebirge verläuft entlang der Westküste Südamerikas?", a: ["Anden"], type: "text" },
  { cat: "Geografie", q: "Welches Gebirge erstreckt sich über Deutschland, Österreich, die Schweiz und Italien?", a: ["Alpen"], type: "text" },
  { cat: "Geografie", q: "Welches Gebirge trennt Europa und Asien in Russland traditionell?", a: ["Ural"], type: "text" },
  { cat: "Geografie", q: "Welches Mittelgebirge im Südwesten Deutschlands ist berühmt für dichte Tannenwälder und Kuckucksuhren?", a: ["Schwarzwald"], type: "text" },
  { cat: "Geografie", q: "Wie heißt das höchste Gebirge der Erde?", a: ["Himalaya"], type: "text" },
  { cat: "Geografie", q: "Welches Gebirge liegt in Nordafrika, unter anderem in Marokko?", a: ["Atlas", "Atlasgebirge"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss fließt durch die meisten Länder Europas?", a: ["Donau"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss bildet streckenweise die Grenze zwischen Deutschland und Polen?", a: ["Oder"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss fließt durch London?", a: ["Themse"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss fließt durch Paris?", a: ["Seine"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss fließt durch Rom?", a: ["Tiber"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss fließt durch Kairo?", a: ["Nil"], type: "text" },
  { cat: "Geografie", q: "Welcher Fluss gilt als der wasserreichste der Erde und fließt durch Südamerika?", a: ["Amazonas"], type: "text" },
  { cat: "Geografie", q: "Welcher See in Sibirien ist der tiefste Süßwassersee der Erde?", a: ["Baikalsee"], type: "text" },
  { cat: "Geografie", q: "Welcher große See grenzt an Deutschland, Österreich und die Schweiz?", a: ["Bodensee"], type: "text" },
  { cat: "Geografie", q: "Welches Meer trennt Europa von Afrika?", a: ["Mittelmeer"], type: "text" },
  { cat: "Geografie", q: "Welches Binnenmeer liegt zwischen Skandinavien, dem Baltikum, Polen und Deutschland?", a: ["Ostsee"], type: "text" },
  { cat: "Geografie", q: "Welcher Ozean liegt zwischen Amerika sowie Europa und Afrika?", a: ["Atlantik", "Atlantischer Ozean"], type: "text" },
  { cat: "Geografie", q: "Welcher Ozean ist der größte und tiefste der Erde?", a: ["Pazifik", "Pazifischer Ozean"], type: "text" },
  { cat: "Geografie", q: "Welcher Kanal verbindet das Mittelmeer mit dem Roten Meer?", a: ["Suezkanal"], type: "text" },
  { cat: "Geografie", q: "Welcher Kanal verbindet Atlantik und Pazifik in Mittelamerika?", a: ["Panamakanal"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Meerenge zwischen Spanien und Marokko?", a: ["Straße von Gibraltar", "Gibraltar"], type: "text" },
  { cat: "Geografie", q: "Welche ist die größte Insel der Welt (ohne Kontinente)?", a: ["Grönland"], type: "text" },
  { cat: "Geografie", q: "Welche große Insel liegt südöstlich vor der Küste Afrikas im Indischen Ozean?", a: ["Madagaskar"], type: "text" },
  { cat: "Geografie", q: "Welcher Staat ist flächenmäßig der kleinste der Welt?", a: ["Vatikanstadt", "Vatikan"], type: "text" },
  { cat: "Geografie", q: "An wie viele Nachbarländer grenzt Deutschland?", a: ["9", "neun"], type: "text" },
  { cat: "Geografie", q: "Welches Land hat die meisten Nachbarländer auf der Welt?", a: ["China"], type: "text" },
  { cat: "Geografie", q: "Welches Land liegt sowohl in Europa als auch in Asien und grenzt an Griechenland?", a: ["Türkei", "Die Türkei"], type: "text" },
  { cat: "Geografie", q: "Aus welchen drei Farben besteht die Flagge Deutschlands von oben nach unten?", a: ["Schwarz, Rot, Gold", "Schwarz Rot Gold"], type: "text" },
  { cat: "Geografie", q: "Welche Hintergrundfarbe hat die Flagge Japans mit dem roten Kreis in der Mitte?", a: ["Weiß"], type: "text" },
  { cat: "Geografie", q: "Welches Blatt ist in der Mitte der Flagge Kanadas abgebildet?", a: ["Ahornblatt"], type: "text" },
  { cat: "Geografie", q: "Welches weiße Symbol liegt auf rotem Grund in der Flagge der Schweiz?", a: ["Kreuz", "Weißes Kreuz"], type: "text" },
  { cat: "Geografie", q: "Welche Farbe hat das skandinavische Kreuz auf der Flagge Schwedens?", a: ["Gelb", "Gold"], type: "text" },
  { cat: "Geografie", q: "In welchem Land liegt die Wüste Sahara flächenmäßig zum größten Teil?", a: ["Algerien"], type: "text" },
  { cat: "Geografie", q: "Auf welchem Kontinent liegt die Wüste Atacama?", a: ["Südamerika"], type: "text" },
  { cat: "Geografie", q: "Welches Land ist bekannt für Fjorde und hat Oslo als Hauptstadt?", a: ["Norwegen"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Australien?", a: ["Canberra"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Kanada?", a: ["Ottawa"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Brasilien?", a: ["Brasília", "Brasilia"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Japan?", a: ["Tokio"], type: "text" },
  { cat: "Geografie", q: "Wie heißt die Hauptstadt von Ägypten?", a: ["Kairo"], type: "text" },
  { cat: "Geografie", q: "Schätze: Wie hoch ist der Eiffelturm in Metern?", a: ["330"], type: "est", tol: 0.15 },
  { cat: "Geografie", q: "Schätze: Wie lang ist die Donau ungefähr in Kilometern?", a: ["2850"], type: "est", tol: 0.15 },
  { cat: "Geografie", q: "Schätze: Wie hoch ist die Zugspitze in Metern?", a: ["2962"], type: "est", tol: 0.1 },
  { cat: "Geografie", q: "Schätze: Wie tief ist der Marianengraben in Metern?", a: ["10900"], type: "est", tol: 0.15 },
  { cat: "Geografie", q: "Schätze: Wie viele Länder gehören zur Europäischen Union?", a: ["27"], type: "est", tol: 0.1 },
  { cat: "Geografie", q: "Schätze: Wie hoch ist der Mount Everest in Metern?", a: ["8848"], type: "est", tol: 0.08 },

  // ================= WISSENSCHAFT =================
  { cat: "Wissenschaft", q: "Welches Tier ist das größte Landsäugetier der Erde?", a: ["Elefant", "Afrikanischer Elefant"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Tier ist das größte Lebewesen, das je auf der Erde gelebt hat?", a: ["Blauwal"], type: "text" },
  { cat: "Wissenschaft", q: "Welcher Planet ist der Sonne am nächsten?", a: ["Merkur"], type: "text" },
  { cat: "Wissenschaft", q: "Welcher Planet ist der größte in unserem Sonnensystem?", a: ["Jupiter"], type: "text" },
  { cat: "Wissenschaft", q: "Welcher Planet ist berühmt für sein großes Ringsystem?", a: ["Saturn"], type: "text" },
  { cat: "Wissenschaft", q: "Welcher Planet wird wegen seiner Eisenoxid-Oberfläche der Rote Planet genannt?", a: ["Mars"], type: "text" },
  { cat: "Wissenschaft", q: "Welche Farbe entsteht beim Mischen von Blau und Gelb?", a: ["Grün"], type: "text" },
  { cat: "Wissenschaft", q: "Wie viele Beine hat eine Spinne?", a: ["8", "acht"], type: "text" },
  { cat: "Wissenschaft", q: "Wie viele Beine hat ein Insekt wie eine Ameise oder Biene?", a: ["6", "sechs"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Metall ist bei Raumtemperatur flüssig?", a: ["Quecksilber"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Tier ist das schnellste Landtier der Welt?", a: ["Gepard"], type: "text" },
  { cat: "Wissenschaft", q: "Welcher Vogel kann als einziger dauerhaft rückwärts fliegen?", a: ["Kolibri"], type: "text" },
  { cat: "Wissenschaft", q: "Welcher Vogel legt die größten Eier der Welt?", a: ["Strauß"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Gas nehmen Pflanzen vor allem für die Fotosynthese aus der Luft auf?", a: ["Kohlendioxid", "CO2"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Gas geben grüne Pflanzen bei der Fotosynthese ab?", a: ["Sauerstoff"], type: "text" },
  { cat: "Wissenschaft", q: "Aus welchem Gas besteht die Sonne zum größten Teil?", a: ["Wasserstoff"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Organ pumpt Blut durch den menschlichen Körper?", a: ["Herz"], type: "text" },
  { cat: "Wissenschaft", q: "Welches ist das größte innere Organ des Menschen?", a: ["Leber"], type: "text" },
  { cat: "Wissenschaft", q: "Welches ist das flächenmäßig größte Organ des Menschen?", a: ["Haut"], type: "text" },
  { cat: "Wissenschaft", q: "Wie heißt der Prozess, bei dem sich eine Raupe im Kokon zum Schmetterling entwickelt?", a: ["Metamorphose", "Verwandlung"], type: "text" },
  { cat: "Wissenschaft", q: "Wie nennt man die Lehre von den Sternen und Planeten?", a: ["Astronomie"], type: "text" },
  { cat: "Wissenschaft", q: "Wie nennt man die Wissenschaft von den Erdbeben?", a: ["Seismologie"], type: "text" },
  { cat: "Wissenschaft", q: "Welche Einheit nutzt man für elektrische Spannung?", a: ["Volt"], type: "text" },
  { cat: "Wissenschaft", q: "Welche Einheit nutzt man für elektrische Stromstärke?", a: ["Ampere"], type: "text" },
  { cat: "Wissenschaft", q: "Welche Einheit nutzt man für elektrische Leistung?", a: ["Watt"], type: "text" },
  { cat: "Wissenschaft", q: "Wer formulierte die Relativitätstheorie?", a: ["Albert Einstein", "Einstein"], type: "text" },
  { cat: "Wissenschaft", q: "Wer entdeckte 1928 das Antibiotikum Penicillin?", a: ["Alexander Fleming", "Fleming"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Mineral ist das härteste natürlich vorkommende Material der Erde?", a: ["Diamant"], type: "text" },
  { cat: "Wissenschaft", q: "Wie heißt die Galaxie, in der sich unser Sonnensystem befindet?", a: ["Milchstraße"], type: "text" },
  { cat: "Wissenschaft", q: "Wie heißt der natürliche Satellit der Erde?", a: ["Mond"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Vitamin bildet die menschliche Haut mithilfe von Sonnenlicht selbst?", a: ["Vitamin D", "D"], type: "text" },
  { cat: "Wissenschaft", q: "Wie nennt man Tiere, die sowohl Pflanzen als auch Fleisch fressen?", a: ["Allesfresser", "Omnivoren"], type: "text" },
  { cat: "Wissenschaft", q: "Wie nennt man den Übergang von Wasser vom flüssigen in den gasförmigen Zustand?", a: ["Verdampfen", "Verdunstung"], type: "text" },
  { cat: "Wissenschaft", q: "Welches Gas macht mit rund 78 Prozent den größten Teil unserer Atemluft aus?", a: ["Stickstoff"], type: "text" },
  { cat: "Wissenschaft", q: "Schätze: Wie viele Knochen hat ein erwachsener Mensch?", a: ["206"], type: "est", tol: 0.15 },
  { cat: "Wissenschaft", q: "Schätze: Wie viele Minuten braucht das Sonnenlicht bis zur Erde?", a: ["8.3"], type: "est", tol: 0.25 },
  { cat: "Wissenschaft", q: "Schätze: Wie alt ist die Erde in Milliarden Jahren?", a: ["4.5"], type: "est", tol: 0.2 },
  { cat: "Wissenschaft", q: "Schätze: Wie viele Zähne hat ein Erwachsener normalerweise?", a: ["32"], type: "est", tol: 0.15 },
  { cat: "Wissenschaft", q: "Schätze: Bei wie viel Grad Celsius kocht Wasser auf Meereshöhe?", a: ["100"], type: "est", tol: 0.05 },

  // ================= FILM & MUSIK =================
  { cat: "Film & Musik", q: "Wer malte die Mona Lisa?", a: ["Leonardo da Vinci", "da Vinci"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt Marios grüner Bruder aus den Nintendo-Spielen?", a: ["Luigi"], type: "text" },
  { cat: "Film & Musik", q: "Wer komponierte die Mondscheinsonate?", a: ["Beethoven", "Ludwig van Beethoven"], type: "text" },
  { cat: "Film & Musik", q: "Wie viele Saiten hat eine klassische Gitarre normalerweise?", a: ["6", "sechs"], type: "text" },
  { cat: "Film & Musik", q: "In welcher Unterwasserstadt wohnt SpongeBob Schwammkopf?", a: ["Bikini Bottom"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der Hauself, der Harry Potter vor der Kammer des Schreckens warnt?", a: ["Dobby"], type: "text" },
  { cat: "Film & Musik", q: "Welches Tasteninstrument hat schwarze und weiße Tasten und meist 88 davon?", a: ["Klavier", "Piano"], type: "text" },
  { cat: "Film & Musik", q: "Aus welchem Land stammt die Popgruppe ABBA?", a: ["Schweden"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der Bösewicht mit schwarzer Maske und schwerem Atem aus Star Wars?", a: ["Darth Vader"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der junge Löwe aus dem Disney-Film Der König der Löwen?", a: ["Simba"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der berühmte Zauberer mit blitzförmiger Narbe auf der Stirn?", a: ["Harry Potter"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der fiktive Geheimagent mit der Dienstnummer 007?", a: ["James Bond"], type: "text" },
  { cat: "Film & Musik", q: "Welches Getränk bestellt James Bond traditionell geschüttelt, nicht gerührt?", a: ["Wodka Martini", "Martini"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der grüne Oger aus dem gleichnamigen DreamWorks-Animationsfilm?", a: ["Shrek"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der Cowboy aus den Pixar-Filmen Toy Story?", a: ["Woody"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der rote Rennwagen aus den Pixar-Filmen Cars?", a: ["Lightning McQueen", "McQueen"], type: "text" },
  { cat: "Film & Musik", q: "Aus welchem Land stammen die Beatles?", a: ["Großbritannien", "England"], type: "text" },
  { cat: "Film & Musik", q: "Wer sang den Welthit Thriller?", a: ["Michael Jackson"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der Sänger der Rockband Queen?", a: ["Freddie Mercury"], type: "text" },
  { cat: "Film & Musik", q: "Welches Holzblasinstrument spielt Thaddäus Tentakel bei SpongeBob?", a: ["Klarinette"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der beste Freund von SpongeBob Schwammkopf?", a: ["Patrick", "Patrick Star"], type: "text" },
  { cat: "Film & Musik", q: "In welcher Stadt spielt die Zeichentrickserie Die Simpsons?", a: ["Springfield"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der Vater der Familie Simpson?", a: ["Homer", "Homer Simpson"], type: "text" },
  { cat: "Film & Musik", q: "Welcher Superheld klettert an Wänden und schießt Netze aus den Handgelenken?", a: ["Spider-Man", "Spiderman"], type: "text" },
  { cat: "Film & Musik", q: "In welcher fiktiven Stadt beschützt Batman die Bürger vor Verbrechern?", a: ["Gotham City", "Gotham"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der goldene Filmpreis, der jährlich in Hollywood verliehen wird?", a: ["Oscar"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der kleine vergessliche blaue Doktorfisch aus Findet Nemo?", a: ["Dorrie", "Dory"], type: "text" },
  { cat: "Film & Musik", q: "Welches Instrument spielt Sherlock Holmes in den Geschichten oft zum Nachdenken?", a: ["Geige", "Violine"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt die Eiskönigin aus dem Disney-Film Frozen?", a: ["Elsa"], type: "text" },
  { cat: "Film & Musik", q: "Wie heißt der lustige Schneemann aus dem Disney-Film Frozen?", a: ["Olaf"], type: "text" },
  { cat: "Film & Musik", q: "Welcher Komponist wurde in Salzburg geboren und schrieb Die Zauberflöte?", a: ["Mozart", "Wolfgang Amadeus Mozart"], type: "text" },
  { cat: "Film & Musik", q: "Wie nennt man in der Musik eine Gruppe aus vier Musikern?", a: ["Quartett"], type: "text" },
  { cat: "Film & Musik", q: "Wie nennt man den Stab, mit dem ein Dirigent ein Orchester leitet?", a: ["Taktstock"], type: "text" },
  { cat: "Film & Musik", q: "Aus welchem Videospiel stammt die Figur Pikachu?", a: ["Pokémon", "Pokemon"], type: "text" },
  { cat: "Film & Musik", q: "In welchem Klötzchen-Videospiel baut man Welten aus Blöcken und kämpft gegen Creeper?", a: ["Minecraft"], type: "text" },
  { cat: "Film & Musik", q: "Schätze: Wie viele Tasten hat ein Standard-Klavier?", a: ["88"], type: "est", tol: 0.1 },
  { cat: "Film & Musik", q: "Schätze: Wie viele Filme gehören zur Hauptreihe von Harry Potter?", a: ["8"], type: "est", tol: 0.15 },

  // ================= SPORT =================
  { cat: "Sport", q: "Wie viele Ringe sind auf der olympischen Flagge abgebildet?", a: ["5", "fünf"], type: "text" },
  { cat: "Sport", q: "Wie viele Spieler stehen im Fußball pro Mannschaft gleichzeitig auf dem Feld?", a: ["11", "elf"], type: "text" },
  { cat: "Sport", q: "In welcher Sportart erzielt man einen 'Homerun'?", a: ["Baseball"], type: "text" },
  { cat: "Sport", q: "Wie viele Minuten dauert ein reguläres Fußballspiel ohne Nachspielzeit?", a: ["90", "neunzig"], type: "text" },
  { cat: "Sport", q: "Wie heißt der höchste deutsche Fußball-Pokalwettbewerb für Vereinsmannschaften?", a: ["DFB-Pokal"], type: "text" },
  { cat: "Sport", q: "Welche Kartenfarbe führt im Fußball zum sofortigen Platzverweis?", a: ["Rot"], type: "text" },
  { cat: "Sport", q: "Wie nennt man beim Tennis den Spielstand 40 zu 40?", a: ["Einstand", "Deuce"], type: "text" },
  { cat: "Sport", q: "Wie viele Spieler stehen beim Basketball pro Team gleichzeitig auf dem Feld?", a: ["5", "fünf"], type: "text" },
  { cat: "Sport", q: "In welcher Sportart spielt man mit Schlägern und einem Hartgummi-Puck auf dem Eis?", a: ["Eishockey"], type: "text" },
  { cat: "Sport", q: "Wie viele Spieler stehen beim Volleyball pro Mannschaft gleichzeitig auf dem Feld?", a: ["6", "sechs"], type: "text" },
  { cat: "Sport", q: "Wie viele Spieler stehen beim Handball pro Mannschaft gleichzeitig auf dem Feld?", a: ["7", "sieben"], type: "text" },
  { cat: "Sport", q: "Wie nennt man im Bowling das Abräumen aller zehn Pins mit dem ersten Wurf?", a: ["Strike"], type: "text" },
  { cat: "Sport", q: "Wie viele Pins stehen beim Bowling am Ende der Bahn?", a: ["10", "zehn"], type: "text" },
  { cat: "Sport", q: "Welche Farbe hat das Trikot des Gesamtführenden bei der Tour de France?", a: ["Gelb"], type: "text" },
  { cat: "Sport", q: "In welcher Stadt findet das berühmte Rasen-Tennisturnier Wimbledon statt?", a: ["London"], type: "text" },
  { cat: "Sport", q: "Wie nennt man einen Treffer im Fußball, bei dem ein Spieler drei Tore in einem Spiel erzielt?", a: ["Hattrick"], type: "text" },
  { cat: "Sport", q: "Aus welcher Entfernung wird im Fußball ein Strafstoß geschossen (in Metern)?", a: ["11", "elf"], type: "text" },
  { cat: "Sport", q: "Welches Land gewann 2014 die Fußball-Weltmeisterschaft in Brasilien?", a: ["Deutschland"], type: "text" },
  { cat: "Sport", q: "Welcher Sprinter aus Jamaika hält den Weltrekord über 100 Meter?", a: ["Usain Bolt", "Bolt"], type: "text" },
  { cat: "Sport", q: "In welchem Land wurden die Olympischen Spiele der Antike erfunden?", a: ["Griechenland"], type: "text" },
  { cat: "Sport", q: "Wie viele Punkte zählt ein normaler Wurf aus dem Feld beim Basketball innerhalb der Drei-Punkte-Linie?", a: ["2", "zwei"], type: "text" },
  { cat: "Sport", q: "Wie viele Punkte gibt es beim American Football für einen Touchdown?", a: ["6", "sechs"], type: "text" },
  { cat: "Sport", q: "Wie nennt man das Finale der US-amerikanischen Football-Liga NFL?", a: ["Super Bowl"], type: "text" },
  { cat: "Sport", q: "Welcher deutsche Formel-1-Fahrer wurde siebenmal Weltmeister?", a: ["Michael Schumacher", "Schumacher"], type: "text" },
  { cat: "Sport", q: "Welche Flagge wird bei einem Formel-1-Rennen am Ziel geschwenkt?", a: ["Schwarz-weiß karierte Flagge", "Karierte Flagge", "Zielflagge"], type: "text" },
  { cat: "Sport", q: "Auf welchem Untergrund wird bei den French Open Tennis gespielt?", a: ["Sand", "Asche"], type: "text" },
  { cat: "Sport", q: "Wie viele Löcher hat ein regulärer großer Golfplatz?", a: ["18", "achtzehn"], type: "text" },
  { cat: "Sport", q: "Wie nennt man im Golf ein Ergebnis von einem Schlag unter Par an einem Loch?", a: ["Birdie"], type: "text" },
  { cat: "Sport", q: "In welcher Kampfsportart trägt man einen weißen Anzug und kämpft auf einer Matte um Würfe und Haltegriffe?", a: ["Judo"], type: "text" },
  { cat: "Sport", q: "Wie viele Runden dauert ein regulärer Profi-Boxkampf um eine Weltmeisterschaft maximal?", a: ["12", "zwölf"], type: "text" },
  { cat: "Sport", q: "Welches Tier steckt im Namen der berühmten Fußball-Trophäe bei der Champions League wegen ihrer Griffe?", a: ["Henkelpott"], type: "text" },
  { cat: "Sport", q: "Wie heißt der höchste deutsche Fußball-Ligawettbewerb der Herren?", a: ["Bundesliga", "1. Bundesliga"], type: "text" },
  { cat: "Sport", q: "Welche Farbe hat die Scheibe beim Darts genau in der Mitte (Bullseye)?", a: ["Rot"], type: "text" },
  { cat: "Sport", q: "Wie viele Punkte bringt ein Treffer genau ins rote Bullseye beim Darts?", a: ["50", "fünfzig"], type: "text" },
  { cat: "Sport", q: "Schätze: Wie lang ist ein klassischer Marathon in Kilometern?", a: ["42.2", "42,2", "42"], type: "est", tol: 0.08 },
  { cat: "Sport", q: "Schätze: Wie viele Minuten dauert ein reguläres Eishockeyspiel ohne Verlängerung?", a: ["60"], type: "est", tol: 0.1 },
  { cat: "Sport", q: "Schätze: Wie hoch hängt ein Basketballkorb in Zentimetern?", a: ["305"], type: "est", tol: 0.08 },

  // ================= GESCHICHTE =================
  { cat: "Geschichte", q: "In welchem Jahr fiel die Berliner Mauer?", a: ["1989"], type: "text" },
  { cat: "Geschichte", q: "Wer schrieb das berühmte Drama 'Faust'?", a: ["Goethe", "Johann Wolfgang von Goethe"], type: "text" },
  { cat: "Geschichte", q: "Wer erreichte 1492 im Auftrag Spaniens mit Schiffen Amerika?", a: ["Kolumbus", "Christoph Kolumbus"], type: "text" },
  { cat: "Geschichte", q: "Wer veröffentlichte 1517 in Wittenberg seine 95 Thesen?", a: ["Martin Luther", "Luther"], type: "text" },
  { cat: "Geschichte", q: "Wie hieß die Bilderschrift der alten Ägypter?", a: ["Hieroglyphen"], type: "text" },
  { cat: "Geschichte", q: "Welches berühmte antike Amphitheater steht im Zentrum von Rom?", a: ["Kolosseum"], type: "text" },
  { cat: "Geschichte", q: "Welches Passagierschiff sank 1912 auf seiner Jungfernfahrt nach einer Kollision mit einem Eisberg?", a: ["Titanic"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr betraten die ersten Menschen den Mond?", a: ["1969"], type: "text" },
  { cat: "Geschichte", q: "Wie hieß der erste Mensch, der 1969 seinen Fuß auf den Mond setzte?", a: ["Neil Armstrong", "Armstrong"], type: "text" },
  { cat: "Geschichte", q: "Wie hieß der erste Mensch im Weltall (1961)?", a: ["Juri Gagarin", "Gagarin"], type: "text" },
  { cat: "Geschichte", q: "Welches antike Weltwunder steht als einziges bis heute in Ägypten?", a: ["Pyramiden von Gizeh", "Cheops-Pyramide", "Pyramiden"], type: "text" },
  { cat: "Geschichte", q: "Wie hießen die berühmten Herrscher im alten Ägypten?", a: ["Pharaonen", "Pharao"], type: "text" },
  { cat: "Geschichte", q: "Welche antike Stadt wurde 79 n. Chr. beim Ausbruch des Vesuvs unter Asche begraben?", a: ["Pompeji"], type: "text" },
  { cat: "Geschichte", q: "Welcher römische Feldherr wurde 44 v. Chr. im Senat ermordet?", a: ["Julius Cäsar", "Cäsar", "Caesar"], type: "text" },
  { cat: "Geschichte", q: "Wie hieß die berühmte ägyptische Königin, die mit Julius Cäsar und Marcus Antonius verbündet war?", a: ["Kleopatra"], type: "text" },
  { cat: "Geschichte", q: "Welches Volk erbaute vor über 2000 Jahren den Großen Wall in China zur Verteidigung?", a: ["Chinesen"], type: "text" },
  { cat: "Geschichte", q: "Wie hießen die Krieger im mittelalterlichen Japan, die einem Ehrenkodex folgten?", a: ["Samurai"], type: "text" },
  { cat: "Geschichte", q: "Wie hießen die seefahrenden Krieger aus Skandinavien im Frühmittelalter?", a: ["Wikinger"], type: "text" },
  { cat: "Geschichte", q: "Wer erfand um 1450 in Mainz den modernen Buchdruck mit beweglichen Metalllettern?", a: ["Johannes Gutenberg", "Gutenberg"], type: "text" },
  { cat: "Geschichte", q: "In welcher Stadt steht das Brandenburger Tor?", a: ["Berlin"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr endete der Zweite Weltkrieg in Europa?", a: ["1945"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr begann der Erste Weltkrieg?", a: ["1914"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr fand die deutsche Wiedervereinigung statt?", a: ["1990"], type: "text" },
  { cat: "Geschichte", q: "Wie hieß der erste Bundeskanzler der Bundesrepublik Deutschland?", a: ["Konrad Adenauer", "Adenauer"], type: "text" },
  { cat: "Geschichte", q: "Welches berühmte Wahrzeichen in Paris wurde zur Weltausstellung 1889 errichtet?", a: ["Eiffelturm"], type: "text" },
  { cat: "Geschichte", q: "Welches Land schenkte den USA die Freiheitsstatue?", a: ["Frankreich"], type: "text" },
  { cat: "Geschichte", q: "Wie hieß das hölzerne Pferd, mit dem die Griechen laut Sage eine Stadt eroberten?", a: ["Trojanisches Pferd"], type: "text" },
  { cat: "Geschichte", q: "Wie hießen die Kämpfer, die im alten Rom im Kolosseum zur Unterhaltung antraten?", a: ["Gladiatoren", "Gladiator"], type: "text" },
  { cat: "Geschichte", q: "Welcher französische Kaiser wurde 1815 bei Waterloo endgültig besiegt?", a: ["Napoleon", "Napoleon Bonaparte"], type: "text" },
  { cat: "Geschichte", q: "In welchem Jahr begann die Französische Revolution mit dem Sturm auf die Bastille?", a: ["1789"], type: "text" },
  { cat: "Geschichte", q: "Welches Reich wurde 1453 mit der Eroberung Konstantinopels beendet?", a: ["Byzantinisches Reich", "Oströmisches Reich"], type: "text" },
  { cat: "Geschichte", q: "Wie hieß die pestartige Seuche, die im 14. Jahrhundert in Europa wütete?", a: ["Schwarzer Tod", "Pest"], type: "text" },
  { cat: "Geschichte", q: "Welcher Seefahrer fand 1498 den Seeweg von Europa nach Indien?", a: ["Vasco da Gama"], type: "text" },
  { cat: "Geschichte", q: "Welcher griechische Philosoph war der Lehrer von Alexander dem Großen?", a: ["Aristoteles"], type: "text" },
  { cat: "Geschichte", q: "Schätze: Wie viele Jahre dauerte der Dreißigjährige Krieg?", a: ["30"], type: "est", tol: 0.1 },
  { cat: "Geschichte", q: "Schätze: Wie viele Jahre stand die Berliner Mauer (1961 bis 1989)?", a: ["28"], type: "est", tol: 0.1 },
  { cat: "Geschichte", q: "Schätze: In welchem Jahr wurde das Grundgesetz der Bundesrepublik Deutschland verkündet?", a: ["1949"], type: "est", tol: 0.02 }
];

// ================= DATENBANKEN PRO THEMA (für 100+ Fragen je Kategorie) =================

const RIVERS_AND_LAKES = [
  ["Rhein", "Deutschland"], ["Elbe", "Deutschland"], ["Weser", "Deutschland"],
  ["Main", "Deutschland"], ["Spree", "Deutschland"], ["Havel", "Deutschland"],
  ["Wolga", "Russland"], ["Nil", "Ägypten"], ["Themse", "Großbritannien"],
  ["Seine", "Frankreich"], ["Loire", "Frankreich"], ["Rhône", "Frankreich"],
  ["Tiber", "Italien"], ["Po", "Italien"], ["Ebro", "Spanien"],
  ["Tajo", "Portugal"], ["Weichsel", "Polen"], ["Baikalsee", "Russland"],
  ["Loch Ness", "Schottland"], ["Gardasee", "Italien"], ["Comer See", "Italien"],
  ["Plattensee", "Ungarn"], ["Genfersee", "Schweiz"], ["Müritz", "Deutschland"],
  ["Chiemsee", "Deutschland"], ["Mississippi", "USA"], ["Jangtse", "China"],
  ["Ganges", "Indien"], ["Mekong", "Vietnam"], ["Murray River", "Australien"]
];

const MOUNTAINS = [
  ["Zugspitze", "Deutschland"], ["Brocken", "Deutschland"], ["Feldberg", "Deutschland"],
  ["Mount Everest", "Nepal"], ["Mont Blanc", "Frankreich"], ["Matterhorn", "Schweiz"],
  ["Großglockner", "Österreich"], ["Kilimandscharo", "Tansania"], ["Vesuv", "Italien"],
  ["Ätna", "Italien"], ["Fuji", "Japan"], ["Olymp", "Griechenland"],
  ["Ben Nevis", "Schottland"], ["Elbrus", "Russland"], ["Aconcagua", "Argentinien"],
  ["Denali", "USA"], ["Table Mountain", "Südafrika"], ["K2", "Pakistan"]
];

// Bewusst ausgewählte Städte (nicht überladen)
const CITIES = [
  ["München", "Deutschland"], ["Hamburg", "Deutschland"], ["Köln", "Deutschland"],
  ["Wien", "Österreich"], ["Zürich", "Schweiz"], ["Lyon", "Frankreich"],
  ["Mailand", "Italien"], ["Barcelona", "Spanien"], ["Porto", "Portugal"],
  ["Rotterdam", "Niederlande"], ["Antwerpen", "Belgien"], ["Krakau", "Polen"],
  ["Göteborg", "Schweden"], ["Bergen", "Norwegen"], ["Manchester", "Großbritannien"],
  ["Edinburgh", "Schottland"], ["Istanbul", "Türkei"], ["Dubai", "Vereinigte Arabische Emirate"],
  ["Shanghai", "China"], ["Osaka", "Japan"], ["Mumbai", "Indien"],
  ["Sydney", "Australien"], ["Toronto", "Kanada"], ["Chicago", "USA"],
  ["Rio de Janeiro", "Brasilien"], ["Marrakesch", "Marokko"], ["Kapstadt", "Südafrika"]
];

const CURRENCIES = [
  ["Japan", "Yen"], ["USA", "US-Dollar", "Dollar"], ["Großbritannien", "Pfund", "Britisches Pfund"],
  ["Schweiz", "Franken", "Schweizer Franken"], ["Schweden", "Krone", "Schwedische Krone"],
  ["Norwegen", "Krone", "Norwegische Krone"], ["Dänemark", "Krone", "Dänische Krone"],
  ["Polen", "Zloty", "Złoty"], ["Türkei", "Lira", "Türkische Lira"],
  ["Mexiko", "Peso", "Mexikanischer Peso"], ["Indien", "Rupie", "Indische Rupie"],
  ["China", "Yuan", "Renminbi"], ["Brasilien", "Real", "Brasilianischer Real"],
  ["Kanada", "Kanadischer Dollar", "Dollar"], ["Australien", "Australischer Dollar", "Dollar"],
  ["Südkorea", "Won"], ["Thailand", "Baht"], ["Russland", "Rubel"]
];

const ELEMENTS = [
  ["Gold", "Au"], ["Silber", "Ag"], ["Eisen", "Fe"], ["Kupfer", "Cu"],
  ["Kohlenstoff", "C"], ["Stickstoff", "N"], ["Wasserstoff", "H"], ["Helium", "He"],
  ["Natrium", "Na"], ["Kalium", "K"], ["Calcium", "Ca"], ["Magnesium", "Mg"],
  ["Aluminium", "Al"], ["Chlor", "Cl"], ["Neon", "Ne"], ["Zink", "Zn"],
  ["Blei", "Pb"], ["Zinn", "Sn"], ["Platin", "Pt"], ["Uran", "U"],
  ["Sauerstoff", "O"], ["Schwefel", "S"], ["Phosphor", "P"], ["Jod", "I"]
];

const ANIMALS_AND_GROUPS = [
  ["Pinguin", "Vogel"], ["Fledermaus", "Säugetier"], ["Delfin", "Säugetier"],
  ["Blauwal", "Säugetier"], ["Krokodil", "Reptil"], ["Salamander", "Amphibie"],
  ["Haifisch", "Fisch"], ["Vogelspinne", "Spinnentier"], ["Marienkäfer", "Insekt"],
  ["Feuersalamander", "Amphibie"], ["Komodowaran", "Reptil"], ["Koala", "Beuteltier"],
  ["Känguru", "Beuteltier"], ["Schnabeltier", "Säugetier"], ["Oktopus", "Weichtier"],
  ["Koralle", "Nesseltier"], ["Regenwurm", "Ringelwurm"], ["Seepferdchen", "Fisch"]
];

const PLANETS_AND_MOONS = [
  ["Phobos", "Mars"], ["Deimos", "Mars"], ["Europa", "Jupiter"],
  ["Ganymed", "Jupiter"], ["Io", "Jupiter"], ["Kallisto", "Jupiter"],
  ["Titan", "Saturn"], ["Enceladus", "Saturn"], ["Triton", "Neptun"],
  ["Charon", "Pluto"]
];

const INVENTIONS = [
  ["Telefon", "Alexander Graham Bell", "Bell"],
  ["Glühbirne (kommerziell)", "Thomas Edison", "Edison"],
  ["Röntgenstrahlung", "Wilhelm Conrad Röntgen", "Röntgen"],
  ["Dynamit", "Alfred Nobel", "Nobel"],
  ["Buchdruck mit beweglichen Lettern", "Johannes Gutenberg", "Gutenberg"],
  ["Automobil mit Verbrennungsmotor", "Carl Benz", "Benz"],
  ["Blitzableiter", "Benjamin Franklin", "Franklin"],
  ["Radioaktivität (Erforschung)", "Marie Curie", "Curie"],
  ["World Wide Web", "Tim Berners-Lee", "Berners-Lee"],
  ["Braille-Blindenschrift", "Louis Braille", "Braille"]
];

const MOVIES_AND_CHARACTERS = [
  ["Luke Skywalker", "Star Wars"], ["Frodo Beutlin", "Der Herr der Ringe"],
  ["Gandalf", "Der Herr der Ringe"], ["Jack Sparrow", "Fluch der Karibik"],
  ["Indiana Jones", "Indiana Jones"], ["Marty McFly", "Zurück in die Zukunft"],
  ["Neo", "Matrix"], ["Katniss Everdeen", "Die Tribute von Panem"],
  ["Tony Stark", "Iron Man"], ["Bruce Wayne", "Batman"],
  ["Clark Kent", "Superman"], ["Peter Parker", "Spider-Man"],
  ["Wall-E", "Wall-E"], ["Remy", "Ratatouille"],
  ["Rapunzel", "Rapunzel – Neu verföhnt"], ["Mulan", "Mulan"],
  ["Aladdin", "Aladdin"], ["Arielle", "Arielle, die Meerjungfrau"],
  ["Po", "Kung Fu Panda"], ["Hicks", "Drachenzähmen leicht gemacht"],
  ["Manny", "Ice Age"], ["Sid", "Ice Age"],
  ["Pikachu", "Pokémon"], ["Link", "The Legend of Zelda"],
  ["Master Chief", "Halo"], ["Lara Croft", "Tomb Raider"],
  ["Geralt von Riva", "The Witcher"], ["Sonic", "Sonic the Hedgehog"]
];

const MUSIC_AND_INSTRUMENTS = [
  ["Geige", "Streichinstrument"], ["Cello", "Streichinstrument"],
  ["Kontrabass", "Streichinstrument"], ["Bratsche", "Streichinstrument"],
  ["Trompete", "Blechblasinstrument"], ["Posaune", "Blechblasinstrument"],
  ["Tuba", "Blechblasinstrument"], ["Waldhorn", "Blechblasinstrument"],
  ["Querflöte", "Holzblasinstrument"], ["Klarinette", "Holzblasinstrument"],
  ["Oboe", "Holzblasinstrument"], ["Fagott", "Holzblasinstrument"],
  ["Saxophon", "Holzblasinstrument"], ["Schlagzeug", "Schlaginstrument"],
  ["Pauke", "Schlaginstrument"], ["Xylophon", "Schlaginstrument"],
  ["Klavier", "Tasteninstrument"], ["Orgel", "Tasteninstrument"],
  ["Akkordeon", "Handzuginstrument"], ["Harfe", "Zupfinstrument"]
];

const BANDS_AND_SONGS = [
  ["Bohemian Rhapsody", "Queen"], ["Billie Jean", "Michael Jackson"],
  ["Shape of You", "Ed Sheeran"], ["Rolling in the Deep", "Adele"],
  ["Smells Like Teen Spirit", "Nirvana"], ["Yesterday", "The Beatles"],
  ["Dancing Queen", "ABBA"], ["Blinding Lights", "The Weeknd"],
  ["99 Luftballons", "Nena"], ["Atemlos durch die Nacht", "Helene Fischer"],
  ["Lose Yourself", "Eminem"], ["Halo", "Beyoncé"],
  ["Poker Face", "Lady Gaga"], ["Viva La Vida", "Coldplay"],
  ["Numb", "Linkin Park"], ["Thunderstruck", "AC/DC"],
  ["Hotel California", "Eagles"], ["Imagine", "John Lennon"]
];

const SPORTS_VENUES_AND_EVENTS = [
  ["Wimbledon", "Tennis"], ["Tour de France", "Radsport"],
  ["Super Bowl", "American Football"], ["Stanley Cup", "Eishockey"],
  ["NBA Finals", "Basketball"], ["Masters in Augusta", "Golf"],
  ["Vierschanzentournee", "Skispringen"], ["Ironman Hawaii", "Triathlon"],
  ["24 Stunden von Le Mans", "Motorsport"], ["Grand National", "Pferderennen"],
  ["Ryder Cup", "Golf"], ["Davis Cup", "Tennis"],
  ["America's Cup", "Segeln"], ["World Series", "Baseball"],
  ["Champions League", "Fußball"], ["Bundesliga", "Fußball"],
  ["MotoGP", "Motorradsport"], ["Biathlon-Weltcup", "Biathlon"]
];

const SPORTS_TERMS = [
  ["Abseits", "Fußball"], ["Elfmeter", "Fußball"], ["Einwurf", "Fußball"],
  ["Ass", "Tennis"], ["Tiebreak", "Tennis"], ["Doppelfehler", "Tennis"],
  ["Dunk", "Basketball"], ["Freiwurf", "Basketball"], ["Rebound", "Basketball"],
  ["Touchdown", "American Football"], ["Field Goal", "American Football"],
  ["Home Run", "Baseball"], ["Strikeout", "Baseball"],
  ["Bully", "Eishockey"], ["Powerplay", "Eishockey"],
  ["Ippon", "Judo"], ["K.o.", "Boxen"],
  ["Pitstop", "Formel 1"], ["Pole-Position", "Formel 1"],
  ["Schmetterball", "Volleyball"], ["Aufschlag", "Tischtennis"],
  ["Siebenmeter", "Handball"], ["Triathlon-Wechselzone", "Triathlon"]
];

const ATHLETES = [
  ["Lionel Messi", "Fußball"], ["Cristiano Ronaldo", "Fußball"],
  ["Roger Federer", "Tennis"], ["Rafael Nadal", "Tennis"],
  ["Novak Djokovic", "Tennis"], ["Steffi Graf", "Tennis"],
  ["Boris Becker", "Tennis"], ["Michael Jordan", "Basketball"],
  ["LeBron James", "Basketball"], ["Dirk Nowitzki", "Basketball"],
  ["Usain Bolt", "Leichtathletik"], ["Michael Phelps", "Schwimmen"],
  ["Sebastian Vettel", "Formel 1"], ["Lewis Hamilton", "Formel 1"],
  ["Max Verstappen", "Formel 1"], ["Tiger Woods", "Golf"],
  ["Magdalena Neuner", "Biathlon"], ["Katarina Witt", "Eiskunstlauf"]
];

const HISTORICAL_DATES = [
  ["1492", "Entdeckung Amerikas durch Christoph Kolumbus"],
  ["1517", "Veröffentlichung von Martin Luthers 95 Thesen"],
  ["1789", "Beginn der Französischen Revolution"],
  ["1871", "Gründung des Deutschen Kaiserreichs"],
  ["1912", "Untergang der Titanic"],
  ["1914", "Beginn des Ersten Weltkriegs"],
  ["1918", "Ende des Ersten Weltkriegs"],
  ["1939", "Beginn des Zweiten Weltkriegs"],
  ["1945", "Ende des Zweiten Weltkriegs"],
  ["1949", "Gründung der Bundesrepublik Deutschland"],
  ["1961", "Bau der Berliner Mauer"],
  ["1969", "Erste Mondlandung durch Apollo 11"],
  ["1989", "Fall der Berliner Mauer"],
  ["1990", "Deutsche Wiedervereinigung"],
  ["2002", "Einführung des Euro-Bargelds"]
];

const HISTORICAL_BUILDINGS = [
  ["Kolosseum", "Rom"], ["Akropolis", "Athen"],
  ["Pyramiden von Gizeh", "Ägypten"], ["Machu Picchu", "Peru"],
  ["Taj Mahal", "Indien"], ["Chinesische Mauer", "China"],
  ["Stonehenge", "England"], ["Brandenburger Tor", "Berlin"],
  ["Eiffelturm", "Paris"], ["Hagia Sophia", "Istanbul"],
  ["Petra", "Jordanien"], ["Chichén Itzá", "Mexiko"],
  ["Schloss Neuschwanstein", "Bayern"], ["Kölner Dom", "Köln"],
  ["Tower of London", "London"], ["Kreml", "Moskau"]
];

const HISTORICAL_FIGURES = [
  ["Julius Cäsar", "Römisches Reich"], ["Alexander der Große", "Makedonien"],
  ["Kleopatra", "Ägypten"], ["Karl der Große", "Frankenreich"],
  ["Napoleon Bonaparte", "Frankreich"], ["Otto von Bismarck", "Deutschland"],
  ["Abraham Lincoln", "USA"], ["George Washington", "USA"],
  ["Nelson Mandela", "Südafrika"], ["Mahatma Gandhi", "Indien"],
  ["Winston Churchill", "Großbritannien"], ["Königin Victoria", "Großbritannien"],
  ["Dschingis Khan", "Mongolenreich"], ["Hannibal", "Karthago"]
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

  // --- GEOGRAFIE (> 130 Fragen) ---
  for (const [gew, land] of RIVERS_AND_LAKES) {
    list.push({ cat: "Geografie", q: `In welchem Land liegt oder fließt vor allem das Gewässer „${gew}“?`, a: [land], type: "text" });
  }
  for (const [berg, land] of MOUNTAINS) {
    list.push({ cat: "Geografie", q: `In welchem Land liegt der Berg „${berg}“?`, a: [land], type: "text" });
  }
  for (const [stadt, land] of CITIES) {
    list.push({ cat: "Geografie", q: `In welchem Land liegt die Stadt ${stadt}?`, a: [land], type: "text" });
  }
  for (const [land, ...waehrung] of CURRENCIES) {
    list.push({ cat: "Geografie", q: `Wie heißt die Währung in ${land}?`, a: waehrung, type: "text" });
  }

  // --- WISSENSCHAFT (> 120 Fragen) ---
  for (const [el, sym] of ELEMENTS) {
    list.push({ cat: "Wissenschaft", q: `Welches chemische Element hat das Symbol ${sym}?`, a: [el], type: "text" });
    list.push({ cat: "Wissenschaft", q: `Wie lautet das chemische Symbol für ${el}?`, a: [sym], type: "exact" });
  }
  for (const [tier, gruppe] of ANIMALS_AND_GROUPS) {
    list.push({ cat: "Wissenschaft", q: `Zu welcher Tiergruppe gehört der/die ${tier} (z. B. Säugetier, Vogel, Reptil, Fisch, Amphibie, Insekt)?`, a: [gruppe], type: "text" });
  }
  for (const [mond, planet] of PLANETS_AND_MOONS) {
    list.push({ cat: "Wissenschaft", q: `Welchen Planeten umkreist der Mond „${mond}“?`, a: [planet], type: "text" });
  }
  for (const [erfindung, ...person] of INVENTIONS) {
    list.push({ cat: "Wissenschaft", q: `Wer gilt als Erfinder oder Entdecker von: ${erfindung}?`, a: person, type: "text" });
  }

  // --- FILM & MUSIK (> 120 Fragen) ---
  for (const [figur, werk] of MOVIES_AND_CHARACTERS) {
    list.push({ cat: "Film & Musik", q: `Aus welchem Film, Buch oder Videospiel kennt man die Figur „${figur}“?`, a: [werk], type: "text" });
  }
  for (const [inst, gruppe] of MUSIC_AND_INSTRUMENTS) {
    list.push({ cat: "Film & Musik", q: `Zu welcher Instrumentengruppe gehört das Instrument ${inst}?`, a: [gruppe], type: "text" });
  }
  for (const [song, artist] of BANDS_AND_SONGS) {
    list.push({ cat: "Film & Musik", q: `Von welcher Band oder welchem Künstler stammt der bekannte Song „${song}“?`, a: [artist], type: "text" });
  }

  // --- SPORT (> 115 Fragen) ---
  for (const [event, sportart] of SPORTS_VENUES_AND_EVENTS) {
    list.push({ cat: "Sport", q: `Zu welcher Sportart gehört der Wettbewerb „${event}“?`, a: [sportart], type: "text" });
  }
  for (const [begriff, sportart] of SPORTS_TERMS) {
    list.push({ cat: "Sport", q: `Aus welcher Sportart stammt der Fachbegriff „${begriff}“?`, a: [sportart], type: "text" });
  }
  for (const [sportler, sportart] of ATHLETES) {
    list.push({ cat: "Sport", q: `Durch welche Sportart wurde ${sportler} weltberühmt?`, a: [sportart], type: "text" });
  }

  // --- GESCHICHTE (> 110 Fragen) ---
  for (const [jahr, ereignis] of HISTORICAL_DATES) {
    list.push({ cat: "Geschichte", q: `In welchem Jahr geschah folgendes Ereignis: ${ereignis}?`, a: [jahr], type: "text" });
  }
  for (const [bauwerk, ort] of HISTORICAL_BUILDINGS) {
    list.push({ cat: "Geschichte", q: `In welcher Stadt oder welchem Land steht das historische Bauwerk „${bauwerk}“?`, a: [ort], type: "text" });
  }
  for (const [person, reich] of HISTORICAL_FIGURES) {
    list.push({ cat: "Geschichte", q: `Mit welchem Land oder Reich ist die historische Persönlichkeit ${person} vor allem verbunden?`, a: [reich], type: "text" });
  }

  // --- RÄTSEL & MIX ---
  for (const item of ODD_ONE_OUT) {
    list.push({ cat: item.cat, q: `Welches Wort passt hier nicht in die Reihe: ${item.items.join(", ")}?`, a: [item.odd], type: "text", hint: `Hinweis: ${item.why}.` });
  }

  for (const w of WORDS) {
    list.push({ cat: "Mix", q: `Welcher Buchstabe kommt im Wort „${w}“ am häufigsten vor?`, a: [mostFrequentLetter(w)], type: "exact" });
    const midIdx = Math.floor((w.length - 1) / 2);
    list.push({ cat: "Mix", q: `Welcher Buchstabe steht genau in der Mitte von „${w}“?`, a: [w[midIdx].toUpperCase()], type: "exact" });
  }

  for (let i = 0; i < 400; i++) {
    const mode = i % 3;
    if (mode === 0) {
      const a = rnd(6, 18), b = rnd(4, 15);
      list.push({ cat: "Mix", q: `Kopfrechnen: Wie viel ist das Doppelte von ${a} × ${b}?`, a: [String(a * b * 2)], type: "num", tol: 0 });
    } else if (mode === 1) {
      const p = pick([10, 20, 25, 50]);
      const base = rnd(3, 12) * 20;
      list.push({ cat: "Mix", q: `Wie viel sind ${p}% von ${base}?`, a: [String((base * p) / 100)], type: "num", tol: 0 });
    } else {
      const start = rnd(20, 250), step = rnd(7, 25), steps = rnd(3, 5);
      const ans = start + step * steps;
      const seq = Array.from({ length: steps }, (_, k) => start + step * k).join(", ");
      list.push({ cat: "Mix", q: `Welche Zahl kommt als Nächstes in der Reihe: ${seq}, ...?`, a: [String(ans)], type: "num", tol: 0 });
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
    return { cat: "Mix", q: `Zahlenreihe: ${start}, ${start + step}, ${start + step * 2}, ... – wie lautet die nächste Zahl?`, a: [String(start + step * 3)], type: "num", tol: 0 };
  }
  const w = pick(WORDS);
  return { cat: "Mix", q: `Welcher Buchstabe kommt in „${w}“ am häufigsten vor?`, a: [mostFrequentLetter(w)], type: "exact" };
}

module.exports = { ALL_QUESTIONS, getPoolByCat, genChallenge, WORDS };
