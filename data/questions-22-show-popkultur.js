// Fragen im Stil von „Der Dümmste fliegt“, Teil 2: Geschichte, Essen, Sport, Film, Musik, Games, Marken, Abkürzungen, Kennzeichen.
// Zeile: Thema|Frage|Richtig;weitere richtige|falsch|falsch|falsch|Stufe
const { K } = require("./questions-21-show");
const RAW = `
H|In welchem Jahr begann der Zweite Weltkrieg?|1939|1914|1945|1933|1
H|In welchem Jahr endete der Zweite Weltkrieg?|1945|1939|1949|1918|1
H|In welchem Jahr begann der Erste Weltkrieg?|1914|1918|1939|1871|1
H|In welchem Jahr endete der Erste Weltkrieg?|1918|1914|1945|1923|2
H|In welchem Jahr fiel die Berliner Mauer?|1989|1961|1990|1985|1
H|In welchem Jahr wurde Deutschland wiedervereinigt?|1990|1989|1991|1949|1
H|An welchem Datum ist der Tag der Deutschen Einheit?|3. Oktober;3.10.;dritter Oktober;3 Oktober|9. November|1. Mai|24. Dezember|1
H|In welchem Jahr begann die Französische Revolution?|1789|1848|1689|1815|2
H|In welchem Jahr kam Kolumbus in Amerika an?|1492|1592|1392|1776|1
H|Welches Schiff sank 1912 nach dem Zusammenstoß mit einem Eisberg?|Titanic|Lusitania|Bismarck|Gustloff|1
H|In welchem Ozean sank die Titanic?|Atlantik;Atlantischer Ozean;Nordatlantik|Pazifik|Indischer Ozean|Arktischer Ozean|1
H|Wer war der erste Bundeskanzler der Bundesrepublik?|Konrad Adenauer;Adenauer|Ludwig Erhard|Willy Brandt|Helmut Kohl|1
H|Wer war der zweite Bundeskanzler der Bundesrepublik?|Ludwig Erhard;Erhard|Konrad Adenauer|Willy Brandt|Helmut Schmidt|3
H|In welchem Jahr wurde Angela Merkel Bundeskanzlerin?|2005|2001|2009|1998|2
H|Wer war der erste Mensch auf dem Mond?|Neil Armstrong;Armstrong|Buzz Aldrin|Juri Gagarin|John Glenn|1
H|Wofür ist Juri Gagarin berühmt?|erster Mensch im All;erster Mensch im Weltraum;er war der erste Mensch im All|erster Mensch auf dem Mond|erster Flug über den Atlantik|erste Weltumsegelung|2
H|Wer war der erste Präsident der USA?|George Washington;Washington|Abraham Lincoln|Thomas Jefferson|John Adams|1
H|Welcher US-Präsident wurde 1963 in Dallas erschossen?|John F. Kennedy;Kennedy;JFK|Abraham Lincoln|Richard Nixon|Ronald Reagan|1
H|Welcher Kaiser der Franzosen verlor 1815 bei Waterloo?|Napoleon;Napoleon Bonaparte|Ludwig XIV.|Karl der Große|Cäsar|1
H|Welcher französische König hieß Sonnenkönig?|Ludwig XIV.;Ludwig der Vierzehnte;Ludwig 14|Ludwig XVI.|Karl der Große|Napoleon|2
H|Wer schlug der Überlieferung nach 95 Thesen an eine Kirchentür?|Martin Luther;Luther|Johannes Calvin|Thomas Müntzer|Jan Hus|1
H|Wer erfand in Mainz den Buchdruck mit beweglichen Lettern?|Johannes Gutenberg;Gutenberg|Martin Luther|Carl Benz|Albrecht Dürer|1
H|Wer baute das erste Auto mit Benzinmotor?|Carl Benz;Karl Benz;Benz|Henry Ford|Rudolf Diesel|Ferdinand Porsche|1
H|Wer malte die Mona Lisa?|Leonardo da Vinci|Michelangelo|Vincent van Gogh|Pablo Picasso|1
H|Welcher Maler schnitt sich ein Stück Ohr ab?|Vincent van Gogh;van Gogh|Pablo Picasso|Claude Monet|Salvador Dalí|1
H|Wer bekam als erste Frau einen Nobelpreis?|Marie Curie;Curie|Mutter Teresa|Bertha von Suttner|Lise Meitner|2
H|Wie heißt die Verfassung von Deutschland?|Grundgesetz|Bundesgesetz|Strafgesetzbuch|Reichsverfassung|1
H|Welches Wort fehlt: Die … des Menschen ist unantastbar?|Würde|Freiheit|Ehre|Wohnung|1
H|Wie viele Jahre dauert normalerweise eine Wahlperiode des Bundestags?|4|5|6|3|1
H|Wie viele Jahre dauert die Amtszeit des Bundespräsidenten?|5|4|6|7|2
H|Was ist das höchste Amt im deutschen Staat?|Bundespräsident|Bundeskanzler|Bundestagspräsident|Verfassungsrichter|2
H|Wie heißt die gesetzgebende Gewalt mit Fachbegriff?|Legislative|Exekutive|Judikative|Souverän|2
H|Wie heißt die richterliche Gewalt mit Fachbegriff?|Judikative|Legislative|Exekutive|Administrative|2
H|Ab wie vielen Jahren ist man in Deutschland volljährig?|18|16|21|17|1
H|Welche Farben hat die deutsche Flagge von oben nach unten?|Schwarz, Rot, Gold;schwarz rot gold;schwarz rot gelb|Gold, Rot, Schwarz|Schwarz, Gelb, Rot|Rot, Schwarz, Gold|1
H|Wie hieß das bekannteste Auto der DDR?|Trabant;Trabi|Lada|Käfer|Wartburg|1
H|Wie nannte man die Geheimpolizei der DDR kurz?|Stasi|Gestapo|KGB|BND|1
H|Wie nannte man in Berlin die Flugzeuge, die 1948 Lebensmittel brachten?|Rosinenbomber|Brotflieger|Zuckerjets|Luftboten|2
H|Welcher Vulkan verschüttete im Jahr 79 die Stadt Pompeji?|Vesuv|Ätna|Stromboli|Krakatau|1
H|Wie hießen die Herrscher im alten Ägypten?|Pharaonen;Pharao|Kaiser|Zaren|Sultane|1
H|Wie heißen die Schriftzeichen der alten Ägypter?|Hieroglyphen|Runen|Keilschrift|Kyrillisch|1
H|Von welchem Pharao stammt die berühmte goldene Totenmaske?|Tutanchamun|Ramses II.|Cheops|Echnaton|2
H|Wer gründete der Sage nach die Stadt Rom?|Romulus;Romulus und Remus|Julius Cäsar|Augustus|Nero|2
H|Welches Holztier brachte Troja den Untergang?|Pferd;Trojanisches Pferd|Stier|Löwe|Hund|1
H|Welche Sprache sprach man im alten Rom?|Latein|Italienisch|Griechisch|Römisch|1
H|Wie viele Weltwunder der Antike gab es?|7|5|10|12|1
H|Welches antike Weltwunder steht heute noch?|Cheops-Pyramide;Pyramiden von Gizeh;Pyramiden;die Pyramiden|Koloss von Rhodos|Leuchtturm von Alexandria|Hängende Gärten|2
H|In welcher Epoche lebten die Ritter?|Mittelalter|Antike|Barock|Steinzeit|1
H|Wie nannte man die Pest im Mittelalter?|Schwarzer Tod;der Schwarze Tod|Roter Tod|Weißer Tod|Grauer Tod|1
H|Wie viele Jahre dauerte der Dreißigjährige Krieg?|30|33|28|100|1
H|Wie lange dauerte der Hundertjährige Krieg wirklich?|116 Jahre;116|100 Jahre|99 Jahre|108 Jahre|3
H|In welchem Jahr wurde in Deutschland der Euro als Bargeld eingeführt?|2002|1999|2000|2005|1
H|Womit bezahlte man in Deutschland vor dem Euro?|D-Mark;Mark;Deutsche Mark;DM|Taler|Schilling|Gulden|1
H|Wie viele Gebote brachte Moses vom Berg mit?|10|12|7|3|1
H|Wer baute in der Bibel eine Arche?|Noah|Moses|Abraham|David|1
H|Wer teilte in der Bibel das Meer?|Moses|Noah|Jesus|Josef|1
H|Wie heißen in der Bibel die ersten beiden Menschen?|Adam und Eva;Eva und Adam|Kain und Abel|Maria und Josef|Samson und Delila|1
H|In welcher Stadt wurde Jesus der Bibel nach geboren?|Bethlehem|Nazareth|Jerusalem|Jericho|1
H|Wer verriet in der Bibel Jesus für Silberstücke?|Judas;Judas Iskariot|Petrus|Paulus|Thomas|1
H|Wie viele Apostel hatte Jesus?|12|10|7|13|1
H|Wie heißen die beiden Teile der Bibel?|Altes und Neues Testament;altes testament und neues testament|Tora und Koran|Genesis und Exodus|Psalmen und Briefe|1
H|Wie heißt das heilige Buch des Islam?|Koran|Bibel|Tora|Veda|1
H|Zu welcher Stadt pilgern Muslime?|Mekka|Medina|Jerusalem|Kairo|1
H|Wie heißt das Gotteshaus der Muslime?|Moschee|Synagoge|Tempel|Pagode|1
H|Wie heißt das Gotteshaus der Juden?|Synagoge|Moschee|Kapelle|Tempelberg|1
H|Wer ist der höchste Gott der alten Griechen?|Zeus|Poseidon|Hades|Apollo|1
H|Wie heißt der griechische Gott der Meere?|Poseidon|Zeus|Neptun|Hermes|1
H|Wie heißt der griechische Gott der Unterwelt?|Hades|Ares|Zeus|Kronos|1
H|Was passiert, wenn man Medusa ins Gesicht sieht?|man wird zu Stein;versteinert;Stein|man wird blind|man schläft ein|man verliebt sich|1
H|Wie heißt das geflügelte Pferd der griechischen Sage?|Pegasus|Zentaur|Bucephalus|Fury|1
H|Welcher nordische Gott schwingt einen Hammer?|Thor|Odin|Loki|Balder|1
H|An welcher Körperstelle war Achilles verwundbar?|Ferse;Achillesferse|Herz|Hals|Knie|1
E|Aus welcher Hülsenfrucht macht man Hummus?|Kichererbsen;Kichererbse|Linsen|Bohnen|Erbsen|1
E|Aus welcher Frucht macht man Guacamole?|Avocado|Gurke|Limette|Kiwi|1
E|Aus welcher Nuss-Art macht man Marzipan?|Mandeln;Mandel|Haselnuss|Walnuss|Cashew|1
E|Aus welcher Bohne macht man Tofu?|Sojabohne;Soja|Kidneybohne|Kaffeebohne|Ackerbohne|1
E|Aus welchem Getreide macht man Popcorn?|Mais|Reis|Weizen|Hafer|1
E|Aus welchem Gemüse macht man Sauerkraut?|Weißkohl;Kohl;Spitzkohl|Salat|Rotkohl|Chinakohl|1
E|Aus welchem Gemüse macht man Pommes?|Kartoffeln;Kartoffel|Karotten|Pastinaken|Rüben|1
E|Welches Gemüse nennt man auch Erdäpfel?|Kartoffeln;Kartoffel|Rüben|Radieschen|Zwiebeln|1
E|Aus welcher Frucht werden Rosinen gemacht?|Weintrauben;Trauben;Traube;Weintraube|Pflaumen|Feigen|Kirschen|1
E|Welche Nuss steckt in Nutella?|Haselnuss;Haselnüsse|Erdnuss|Walnuss|Mandel|1
E|Wie heißt der Hersteller von Nutella?|Ferrero|Nestlé|Milka|Lindt|1
E|Welcher Frischkäse gehört klassisch ins Tiramisu?|Mascarpone|Ricotta|Mozzarella|Feta|2
E|Welche zwei Zutaten braucht man für eine Mehlschwitze?|Butter und Mehl;Mehl und Butter;Fett und Mehl;Mehl und Fett|Milch und Mehl|Eier und Mehl|Öl und Salz|2
E|Wie heißt das Algenblatt, das um Sushi gewickelt wird?|Nori;Nori-Blatt|Wasabi|Tofu|Miso|2
E|Welche scharfe grüne Paste gibt es zu Sushi?|Wasabi|Pesto|Guacamole|Senf|1
E|Aus welchem Land kommt Sushi, wie wir es kennen?|Japan|China|Korea|Thailand|1
E|Aus welchem Land kommt die Pizza?|Italien|USA|Griechenland|Spanien|1
E|Wie heißt eine zusammengeklappte Pizza?|Calzone|Margherita|Focaccia|Piadina|1
E|Womit ist eine Pizza Tonno belegt?|Thunfisch|Schinken|Salami|Pilze|1
E|Womit ist eine Pizza Prosciutto belegt?|Schinken|Thunfisch|Ananas|Spinat|1
E|Womit ist eine Pizza Funghi belegt?|Pilze;Champignons;Pilzen|Schinken|Thunfisch|Oliven|1
E|Welche umstrittene Frucht liegt auf einer Pizza Hawaii?|Ananas|Banane|Mango|Pfirsich|1
E|Aus welcher Milch wird echter Feta hauptsächlich gemacht?|Schafsmilch;Schaf;Schafmilch|Kuhmilch|Ziegenmilch|Büffelmilch|2
E|Was erhält man, wenn man Apfelsaft mit Sprudel mischt?|Apfelschorle;Apfelsaftschorle;Schorle|Cidre|Limonade|Radler|1
E|Was erhält man, wenn man Bier mit Zitronenlimonade mischt?|Radler;Alster;Alsterwasser|Schorle|Diesel|Weizen|1
E|Welche Spirituose gehört in einen Irish Coffee?|Whiskey;Whisky;irischer Whiskey|Rum|Wodka|Gin|1
E|Welche Spirituose gehört in einen Mojito?|Rum;weißer Rum|Wodka|Gin|Tequila|1
E|Welcher Saft gehört in eine Bloody Mary?|Tomatensaft;Tomate|Kirschsaft|Orangensaft|Blutorangensaft|2
E|Aus welchem Land kommt Tequila?|Mexiko|Spanien|Kuba|Brasilien|1
E|Aus welcher Pflanze macht man Tequila?|Agave;blaue Agave|Kaktus|Zuckerrohr|Mais|2
E|Welches alkoholische Getränk macht man aus vergorenen Trauben?|Wein|Bier|Rum|Wodka|1
E|Wie nennt man jemanden, der Wein anbaut?|Winzer;Weinbauer|Sommelier|Brauer|Imker|1
E|Wie nennt man im Restaurant den Experten für Wein?|Sommelier;Sommelière|Winzer|Barista|Maître|2
E|Wie nennt man jemanden, der Bienen für Honig hält?|Imker|Winzer|Gärtner|Jäger|1
E|Was bestellt man, wenn man einen Drink „on the rocks“ will?|mit Eis;Eis;Eiswürfel;mit Eiswürfeln|ohne Eis|warm|mit Zitrone|1
E|Wie nennt man den Schaum auf dem Bier?|Blume;Schaumkrone;Krone|Rose|Sahne|Welle|2
E|Welches Gewürz ist das teuerste der Welt?|Safran|Vanille|Zimt|Pfeffer|1
E|Welches Gewürz wird aus Baumrinde gemacht?|Zimt|Pfeffer|Muskat|Nelke|2
E|Welches Gewürz färbt Currypulver gelb?|Kurkuma|Safran|Paprika|Ingwer|2
E|Welches Gewürz wächst an einer Orchidee?|Vanille|Zimt|Safran|Anis|3
E|Wie heißt die rohe, hauchdünn geschnittene Rindfleisch-Vorspeise aus Italien?|Carpaccio|Antipasti|Bruschetta|Saltimbocca|2
E|Welches Fleisch gehört in ein echtes Wiener Schnitzel?|Kalb;Kalbfleisch|Schwein|Huhn|Pute|1
E|Aus welchem Fisch gewinnt man echten Kaviar?|Stör|Lachs|Thunfisch|Karpfen|2
E|Welches Obst hat Sorten wie Granny Smith und Pink Lady?|Apfel;Äpfel|Birne|Kirsche|Pflaume|1
E|Welches Obst ist außen braun und pelzig und innen grün?|Kiwi|Feige|Kokosnuss|Avocado|1
E|Welche Frucht hat drei Keimlöcher und eine sehr harte Schale?|Kokosnuss|Melone|Ananas|Walnuss|1
E|Welche Frucht stinkt so stark, dass sie in manchen Hotels verboten ist?|Durian|Mango|Papaya|Litschi|2
E|Welches Getränk enthält Taurin und verleiht angeblich Flügel?|Red Bull|Cola|Sprite|Club-Mate|1
E|Welche Getränkemarke prägte mit Werbung das Bild vom rot-weißen Weihnachtsmann?|Coca-Cola;Cola;Coca Cola|Pepsi|Fanta|Sprite|1
E|Wie heißt das italienische Wort für Eis?|Gelato|Ghiaccio|Dolce|Panna|2
E|Wie nennt man die Körper-Energie im Essen, die viele beim Abnehmen zählen?|Kalorien;Kilokalorien|Vitamine|Proteine|Minerale|1
E|Welche Wurst isst man in Bayern traditionell vor 12 Uhr mittags?|Weißwurst|Bratwurst|Leberkäse|Bierwurst|1
E|Wie nennt man rohes Schweinehack auf Brötchen?|Mett;Mettbrötchen;Hackepeter|Tatar|Leberwurst|Sülze|1
E|Welches Fast Food mit Fladenbrot wurde in Berlin richtig berühmt?|Döner;Döner Kebab|Burger|Hotdog|Pizza|1
E|Auf welcher Seite des Tellers liegt normalerweise das Messer?|rechts|links|oben|darunter|1
S|Wie viele Spieler stehen beim Fußball pro Team auf dem Feld?|11|10|12|9|1
S|Wie viele Spieler stehen beim Handball pro Team auf dem Feld?|7|6|8|11|1
S|Wie viele Spieler stehen beim Basketball pro Team auf dem Feld?|5|6|7|4|1
S|Wie viele Spieler stehen beim Volleyball pro Team auf dem Feld?|6|5|7|8|1
S|Wie viele Minuten dauert ein Fußballspiel ohne Nachspielzeit?|90|80|60|100|1
S|Was kommt beim Fußball nach der 45. Minute?|Halbzeit;Halbzeitpause;Pause|Elfmeterschießen|Verlängerung|Siegerehrung|1
S|Aus wie vielen Metern schießt man einen Strafstoß?|11|9|16|12|1
S|Wie oft wurde Deutschland bis 2014 Fußballweltmeister der Männer?|4|3|5|2|1
S|Wer schoss 2014 das Siegtor im WM-Finale für Deutschland?|Mario Götze;Götze|Thomas Müller|Miroslav Klose|Toni Kroos|1
S|Welcher Verein ist Rekordmeister der Bundesliga?|FC Bayern München;Bayern München;Bayern;FC Bayern|Borussia Dortmund|Hamburger SV|Werder Bremen|1
S|Welcher Verein hat die meisten Champions-League-Titel?|Real Madrid;Real|FC Barcelona|FC Bayern München|AC Mailand|1
S|Wie heißt das Spiel zwischen Real Madrid und dem FC Barcelona?|El Clásico;Clasico;El Clasico|Derby della Madonnina|Old Firm|Superclásico|1
S|Wie heißt die spanische Fußballliga?|La Liga;LaLiga;Primera División|Serie A|Ligue 1|Premier League|1
S|Welchen Spitznamen hatte Franz Beckenbauer?|Der Kaiser;Kaiser|Der Bomber|Der König|Der Titan|1
S|Welcher Fußballer traf 1986 mit der „Hand Gottes“?|Diego Maradona;Maradona|Pelé|Lionel Messi|Zinédine Zidane|2
S|Welche Farbe zeigt der Schiedsrichter bei einem Platzverweis?|Rot;Rote Karte|Gelb|Grün|Blau|1
S|Wie viele Löcher hat eine komplette Golfrunde?|18|9|12|20|1
S|Wie nennt man die kleinen Vertiefungen auf einem Golfball?|Dimples;Dimple|Bunker|Spikes|Holes|3
S|Wie viele Punkte bringt ein Freiwurf beim Basketball?|1|2|3|0|1
S|Wie viele Punkte bringt ein Touchdown?|6|7|3|5|2
S|Welche Sportart spielt man beim Super Bowl?|American Football;Football|Baseball|Basketball|Bowling|1
S|Was wirft man beim Bowling, wenn alle Pins mit dem ersten Wurf fallen?|Strike|Spare|Gutter|Split|1
S|Wie nennt man es, wenn beim Bowling alle Pins erst mit dem zweiten Wurf fallen?|Spare|Strike|Double|Turkey|2
S|Wie viele Pins stehen beim Bowling auf der Bahn?|10|9|12|8|1
S|Wie heißt die Mitte der Dartscheibe?|Bullseye;Bull|Double|Triple|Spot|1
S|Wie viele Punkte bringt das Bullseye beim Dart?|50|25|100|60|2
S|Wie viele Punkte kann man beim Dart mit drei Pfeilen höchstens werfen?|180|150|170|200|1
S|Welche Zahl steht beim Billard auf der schwarzen Kugel?|8|1|9|15|1
S|Wie viele Felder hat ein Schachbrett?|64|32|81|100|1
S|Mit wie vielen Figuren beginnt eine Schachpartie insgesamt?|32|16|64|24|2
S|Welche Schachfigur steht zu Beginn in den Ecken?|Turm|Läufer|Springer|König|1
S|Welche Schachfigur zieht nur diagonal?|Läufer|Turm|Springer|Bauer|1
S|Welche Schachfigur kann über andere springen?|Springer;Pferd|Läufer|Dame|Turm|1
S|Welcher Gegenstand gleitet beim Curling übers Eis?|Stein;Curlingstein|Puck|Besen|Ball|1
S|Was ist die Scheibe beim Eishockey?|Puck|Ball|Disc|Stein|1
S|Wie heißt der Ball beim Badminton?|Federball;Shuttlecock|Tennisball|Softball|Pingpongball|1
S|Welche Farbe haben Tennisbälle meistens?|Gelb;Neongelb;Gelbgrün|Weiß|Rot|Orange|1
S|Auf welchem Untergrund spielt man in Wimbledon?|Rasen;Gras|Sand|Hartplatz|Teppich|1
S|Welche drei Disziplinen gehören zum Triathlon?|Schwimmen, Radfahren, Laufen;schwimmen radfahren und laufen;schwimmen radfahren laufen;schwimmen rad fahren laufen|Laufen, Springen, Werfen|Rudern, Reiten, Laufen|Schwimmen, Schießen, Fechten|1
S|Wie viele Kilometer lang ist ein Marathon ungefähr?|42;42,195;42,2|21|50|36|1
S|Wie heißt das bekannteste Radrennen Frankreichs?|Tour de France|Giro d’Italia|Vuelta|Paris-Dakar|1
S|Welche Farbe hat das Trikot des Führenden bei der Tour de France?|Gelb|Grün|Rosa|Weiß|1
S|Wie viele Ringe hat das Olympia-Logo?|5|4|6|7|1
S|Wofür stehen die Ringe beim Olympia-Logo?|Kontinente;die Kontinente;fünf Kontinente|Sportarten|Götter|Medaillen|1
S|Alle wie viele Jahre finden Olympische Sommerspiele statt?|4|2|5|3|1
S|In welcher Sportart benutzt man ein Florett?|Fechten|Reiten|Rudern|Golf|1
S|In welcher Sportart wurde Boris Becker berühmt?|Tennis|Fußball|Golf|Formel 1|1
S|In welcher Sportart wurde Michael Schumacher Weltmeister?|Formel 1;Motorsport|Rallye|Motorrad|Bobfahren|1
S|In welcher Sportart wurde Dirk Nowitzki berühmt?|Basketball|Handball|Volleyball|Fußball|1
S|Welchen Boxer nannte man Iron Mike?|Mike Tyson;Tyson|Muhammad Ali|Rocky Balboa|Evander Holyfield|1
S|Welche Farbe hat der höchste Schülergürtel beim Judo, bevor Schwarz kommt?|Braun|Blau|Grün|Rot|2
F|Welche Zahl trägt James Bond als Codename?|007;7;null null sieben|008|006|911|1
F|Wer spielte Captain Jack Sparrow in „Fluch der Karibik“?|Johnny Depp;Depp|Orlando Bloom|Brad Pitt|Tom Cruise|1
F|Wie heißt die Zauberschule von Harry Potter?|Hogwarts|Durmstrang|Narnia|Beauxbatons|1
F|Wie heißen die beiden besten Freunde von Harry Potter?|Ron und Hermine;Hermine und Ron;Ron Weasley und Hermine Granger|Draco und Dobby|Fred und George|Neville und Luna|1
F|Wie heißt Lord Voldemort mit bürgerlichem Namen?|Tom Riddle;Tom Vorlost Riddle;Riddle|Draco Malfoy|Severus Snape|Sirius Black|2
F|Wer schrieb die Harry-Potter-Bücher?|J. K. Rowling;Rowling;Joanne K. Rowling;JK Rowling|Cornelia Funke|J. R. R. Tolkien|Stephenie Meyer|1
F|Welcher Superheld heißt eigentlich Bruce Wayne?|Batman|Superman|Iron Man|Spider-Man|1
F|Welcher Superheld heißt eigentlich Peter Parker?|Spider-Man;Spiderman|Batman|Ant-Man|Deadpool|1
F|Welcher Superheld heißt eigentlich Clark Kent?|Superman|Batman|Flash|Thor|1
F|Welche Farbe hat die Haut von Hulk?|Grün|Blau|Rot|Lila|1
F|Wer spielt Iron Man in den Marvel-Filmen?|Robert Downey Jr.;Robert Downey Junior;Robert Downey|Chris Evans|Chris Hemsworth|Mark Ruffalo|1
F|Aus welchem Fantasie-Metall ist der Schild von Captain America?|Vibranium|Adamantium|Kryptonit|Mithril|2
F|Wer ist der Vater von Luke Skywalker?|Darth Vader;Anakin Skywalker;Anakin|Obi-Wan Kenobi|Yoda|Han Solo|1
F|Welche Farbe hat das Lichtschwert von Darth Vader?|Rot|Blau|Grün|Lila|1
F|Wie heißt der kleine grüne Jedi-Meister?|Yoda;Meister Yoda|Chewbacca|R2-D2|Jabba|1
F|In welcher Stadt leben die Simpsons?|Springfield|Quahog|South Park|Bikini Bottom|1
F|Welche Farbe hat die Haut der Simpsons?|Gelb|Orange|Rosa|Blau|1
F|Wie heißt der Hund bei „Family Guy“?|Brian|Stewie|Snoopy|Scooby|1
F|Wie heißt der Seestern bei SpongeBob?|Patrick;Patrick Star|Thaddäus|Sandy|Gary|1
F|Wie heißt der mürrische Nachbar von SpongeBob?|Thaddäus;Thaddäus Tentakel;Thadeus|Patrick|Mr. Krabs|Plankton|1
F|Wie heißt die Schnecke von SpongeBob?|Gary|Larry|Patrick|Turbo|1
F|Wie heißt das Restaurant, in dem SpongeBob arbeitet?|Krosse Krabbe|Abfalleimer|Goldene Muschel|Fischbude|1
F|In welcher Stadt spielt die Serie „Friends“?|New York;New York City|Los Angeles|Boston|Chicago|1
F|Welches Fach unterrichtet Walter White in „Breaking Bad“?|Chemie|Physik|Biologie|Mathe|1
F|In welcher Serie kommen Jon Snow und Daenerys Targaryen vor?|Game of Thrones|Vikings|The Witcher|Outlander|1
F|In welcher Serie kämpfen verschuldete Menschen in Kinderspielen um viel Geld?|Squid Game|Money Heist|Dark|Alice im Wunderland|1
F|Welche Tiere sind Timon und Pumbaa?|Erdmännchen und Warzenschwein;Warzenschwein und Erdmännchen|Affe und Schwein|Hyäne und Löwe|Otter und Nilpferd|1
F|Welches Lied singen Timon und Pumbaa, das „Keine Sorgen“ bedeutet?|Hakuna Matata|Der ewige Kreis|Probier’s mal mit Gemütlichkeit|Let It Go|1
F|Was für ein Fisch ist Nemo?|Clownfisch|Goldfisch|Doktorfisch|Kugelfisch|1
F|Wie heißt die Ratte in „Ratatouille“?|Remy|Emile|Splinter|Jerry|2
F|Wie heißt der Cowboy in „Toy Story“?|Woody|Buzz|Rex|Andy|1
F|Wie heißt der blaue Freund von Lilo?|Stitch|Sulley|Dory|Genie|1
F|Welche Nummer hat das Disney-Experiment Stitch?|626|101|007|404|3
F|Wie heißt der Schneemann in „Die Eiskönigin“?|Olaf|Sven|Kristoff|Hans|1
F|Mit welchem Körperteil kann Dumbo fliegen?|Ohren;Ohr;mit den Ohren|Rüssel|Schwanz|Flügel|1
F|Was für ein Tier ist Balu im Dschungelbuch?|Bär;Bären|Affe|Tiger|Panther|1
F|Was für ein Tier ist Kaa im Dschungelbuch?|Schlange;Python;Tigerpython|Tiger|Affe|Wolf|1
F|Welches Essen teilen sich Susi und Strolch?|Spaghetti;Nudeln|Pizza|Knochen|Wurst|1
F|Wie viele Dalmatiner sucht Cruella de Vil im bekannten Disney-Film?|101|99|100|111|1
F|Wer moderierte jahrzehntelang „Wer wird Millionär?“?|Günther Jauch;Jauch|Thomas Gottschalk|Stefan Raab|Kai Pflaume|1
F|Wer wurde mit „Wetten, dass..?“ zur Fernsehlegende?|Thomas Gottschalk;Gottschalk|Günther Jauch|Harald Schmidt|Hape Kerkeling|1
F|Wer moderiert „Bares für Rares“?|Horst Lichter;Lichter|Tim Mälzer|Johann Lafer|Kai Pflaume|1
F|Welche Castingshow mit Dieter Bohlen startete 2002?|DSDS;Deutschland sucht den Superstar|Popstars|The Voice|X Factor|1
F|Welche Model-Castingshow moderiert Heidi Klum?|Germany’s Next Topmodel;GNTM;Germanys next Topmodel|Der Bachelor|Das perfekte Model|Shopping Queen|1
F|Welche Blume verteilt der Bachelor?|Rose;Rosen|Tulpe|Lilie|Nelke|1
F|Welcher Sketch mit Butler James läuft jedes Silvester?|Dinner for One|Der kleine Lord|Ekel Alfred|Drei Haselnüsse|1
F|Welche Krimireihe läuft sonntags um 20:15 Uhr im Ersten?|Tatort|Soko|Derrick|Der Alte|1
F|Welche zwei Tiere begleiten die Maus in der „Sendung mit der Maus“?|Elefant und Ente;Ente und Elefant|Hund und Katze|Bär und Vogel|Igel und Hase|1
F|Welche Farbe hat die Maus aus der „Sendung mit der Maus“?|Orange|Grau|Blau|Braun|1
F|Wie heißt der grüne Frosch bei den Muppets und in der Sesamstraße?|Kermit|Grobi|Oscar|Ernie|1
F|Wie heißt der beste Freund von Ernie?|Bert|Grobi|Oscar|Kermit|1
F|Was isst das Monster aus der Sesamstraße am liebsten?|Kekse;Keks;Krümel|Spinat|Kuchen|Schokolade|1
F|Wer gilt als King of Pop?|Michael Jackson;Jackson|Elvis Presley|Prince|Freddie Mercury|1
F|Wer gilt als King of Rock ’n’ Roll?|Elvis Presley;Elvis|Michael Jackson|Chuck Berry|Johnny Cash|1
F|Wer gilt als Queen of Pop?|Madonna|Rihanna|Beyoncé|Cher|1
F|Welche Band sang „Bohemian Rhapsody“?|Queen|The Beatles|ABBA|The Rolling Stones|1
F|In welcher Band sang Freddie Mercury?|Queen|Pink Floyd|The Beatles|Genesis|1
F|Wie viele Mitglieder hatten die Beatles?|4|3|5|6|1
F|Aus welchem Land kommt ABBA?|Schweden|Norwegen|Dänemark|Finnland|1
F|Wie heißt der Sänger von Rammstein?|Till Lindemann;Lindemann|Campino|Farin Urlaub|Peter Maffay|1
F|Wie geht Helene Fischer in ihrem größten Hit durch die Nacht?|atemlos|sorglos|schlaflos|lautlos|1
F|Wie viele Luftballons besingt Nena?|99;neunundneunzig|100|1000|66|1
F|Welche Sängerin trug 2010 ein Kleid aus Fleisch?|Lady Gaga|Katy Perry|Madonna|Miley Cyrus|1
F|Welche Sängerin landet jedes Jahr mit „All I Want for Christmas Is You“ in den Charts?|Mariah Carey|Whitney Houston|Céline Dion|Kylie Minogue|1
F|Welche Sängerin hatte den Hit „Umbrella“?|Rihanna|Beyoncé|Shakira|Adele|1
F|Von welcher Band stammt „Last Christmas“?|Wham!;Wham|Take That|ABBA|Modern Talking|1
F|Wie heißen die Zwillinge aus Tokio Hotel mit Vornamen?|Bill und Tom;Tom und Bill|Max und Moritz|Tim und Tom|Ben und Bill|1
F|Welcher Rapper aus New York ist mit Beyoncé verheiratet?|Jay-Z;JayZ|Kanye West|50 Cent|P. Diddy|1
F|Wie viele Tasten hat ein normales Klavier?|88|76|64|100|2
F|Wie viele Saiten hat eine Geige?|4|6|5|3|1
F|Wie viele Saiten hat eine normale Gitarre?|6|4|5|8|1
F|Wie viele Musiker spielen in einem Quartett?|4|3|5|6|1
F|Wie viele Linien hat ein Notensystem?|5|4|6|7|2
F|Welches Instrument nennt man Königin der Instrumente?|Orgel|Klavier|Geige|Harfe|2
F|Welcher Komponist wurde im Laufe seines Lebens taub?|Ludwig van Beethoven;Beethoven|Wolfgang Amadeus Mozart|Johann Sebastian Bach|Richard Wagner|1
F|Von wem stammt die Oper „Die Zauberflöte“?|Wolfgang Amadeus Mozart;Mozart|Ludwig van Beethoven|Giuseppe Verdi|Richard Wagner|1
F|Wie heißt die tiefste männliche Stimmlage?|Bass|Tenor|Bariton|Alt|2
F|Wie heißt die höchste weibliche Stimmlage?|Sopran|Alt|Mezzosopran|Tenor|2
T|Wie heißt die Standard-Spielfigur in Minecraft?|Steve|Alex|Creeper|Herobrine|1
T|Welches grüne Monster in Minecraft explodiert?|Creeper|Zombie|Enderman|Skelett|1
T|Aus welchem Block baut man in Minecraft ein Netherportal?|Obsidian|Diamant|Bedrock|Netherrack|1
T|Wie viele Diamanten braucht man in Minecraft für eine komplette Rüstung?|24|20|27|32|2
T|Welchen Block kann man in Minecraft im Überlebensmodus nicht abbauen?|Bedrock;Grundgestein|Obsidian|Diamantblock|Eisenblock|1
T|Mit welchem Gegenstand aktiviert man in Minecraft das Endportal?|Enderauge;Auge des Enders;Enderaugen;Eye of Ender|Enderperle|Netherstern|Feuerzeug|2
T|Wie heißt der Endboss von Minecraft im End?|Enderdrache;Enderdragon|Wither|Warden|Ghast|1
T|Wie heißt das Entwicklerstudio von Minecraft?|Mojang;Mojang Studios|Epic Games|Valve|Rockstar|1
T|Wie heißt der Bruder von Super Mario?|Luigi|Wario|Toad|Yoshi|1
T|Wie heißt der grüne Dinosaurier bei Super Mario?|Yoshi|Bowser|Toad|Koopa|1
T|Welchen Beruf hat Super Mario?|Klempner|Tischler|Koch|Elektriker|1
T|Wie heißt der böse Schildkrötenkönig bei Super Mario?|Bowser|Wario|Ganondorf|Donkey Kong|1
T|Welche Farbe hat der Panzer in Mario Kart, der immer den Ersten jagt?|Blau|Rot|Grün|Gelb|1
T|Wie heißt der Held in „The Legend of Zelda“?|Link|Zelda|Ganon|Epona|1
T|Wie heißt die Währung in „The Legend of Zelda“?|Rubine;Rubin|Münzen|Taler|Gil|2
T|Wie heißt die Währung in „Die Sims“?|Simoleons;Simoleon|Dollar|Simcoins|Plumbobs|2
T|Welches Tier ist die Videospielfigur Sonic?|Igel|Maus|Fuchs|Hase|1
T|Welche Farbe hat Sonic?|Blau|Rot|Gelb|Grün|1
T|Wie viele Geister jagen Pac-Man?|4|3|5|6|1
T|Welches Pokémon ist das bekannteste und gelb?|Pikachu|Glumanda|Enton|Mauzi|1
T|Wie viele Pokémon gab es in der ersten Generation?|151|150|100|251|2
T|Wie heißt das Verzeichnis aller Pokémon?|Pokédex;Pokedex|Pokéball|Pokéradar|Pokéliste|1
T|Wie heißen die drei Starter der ersten Pokémon-Generation?|Bisasam, Glumanda, Schiggy;glumanda schiggy bisasam;bisasam schiggy glumanda;schiggy glumanda bisasam;glumanda bisasam schiggy;schiggy bisasam glumanda;bisasam glumanda und schiggy|Pikachu, Raichu, Pichu|Endivie, Feurigel, Karnimani|Geckarbor, Flemmli, Hydropi|1
T|Wie heißt der Trainer mit der Kappe in der Pokémon-Serie?|Ash;Ash Ketchum|Rocko|Gary|James|1
T|In welcher Stadt spielt GTA V?|Los Santos|Vice City|Liberty City|San Fierro|1
T|Wie heißt die an Miami angelehnte Stadt in GTA?|Vice City|Los Santos|Liberty City|Las Venturas|1
T|Welches Studio macht die GTA-Spiele?|Rockstar Games;Rockstar|Ubisoft|EA|Activision|1
T|Aus was für einem Fahrzeug springt man in Fortnite ab?|Bus;Battle Bus;Schlachtbus|Flugzeug|Hubschrauber|Zug|1
T|Wie heißt in „Among Us“ der heimliche Bösewicht?|Impostor;Hochstapler;Betrüger|Crewmate|Ghost|Traitor|1
T|Welches Studio steckt hinter League of Legends und Valorant?|Riot Games;Riot|Blizzard|Valve|Epic Games|1
T|Wie heißt die Netflix-Serie aus der Welt von League of Legends?|Arcane|Castlevania|The Witcher|Dota|2
T|Welcher Teil von Assassin’s Creed handelt von Wikingern?|Valhalla|Odyssey|Origins|Unity|2
T|Wie heißt der Hexer aus „The Witcher“?|Geralt;Geralt von Riva|Ciri|Rittersporn|Vesemir|1
T|Wie heißt die Archäologin aus „Tomb Raider“?|Lara Croft;Lara;Croft|Samus Aran|Jill Valentine|Zelda|1
T|Mit wie vielen Karten spielt man Skat?|32|52|36|24|2
T|Welche Karte ist beim Skat der höchste Bube?|Kreuz-Bube;Kreuzbube;Kreuz|Pik-Bube|Herz-Bube|Karo-Bube|2
T|Wie heißt beim Poker die beste Hand?|Royal Flush|Full House|Vierling|Straight Flush|2
T|Bei welchem Brettspiel kauft man Straßen und baut Hotels?|Monopoly|Catan|Risiko|Cluedo|1
T|Bei welchem Brettspiel tauscht man Holz gegen Lehm und baut Siedlungen?|Catan;Siedler von Catan;Die Siedler von Catan|Monopoly|Carcassonne|Risiko|1
T|Was muss man bei „Uno“ rufen, wenn man nur noch eine Karte hat?|Uno|Stopp|Letzte Karte|Mau|1
T|Wie heißt das Spiel, bei dem man verdeckte Bildpaare findet?|Memory|Domino|Uno|Quartett|1
T|Was trägt der Monopoly-Mann auf dem Kopf?|Zylinder;Hut|Krone|Mütze|Helm|1
T|Wie viele Bits hat ein Byte?|8|4|16|10|1
T|Mit welcher Tastenkombination kopiert man unter Windows?|Strg+C;Strg C;Steuerung C;Ctrl C|Strg+V|Strg+X|Strg+Z|1
T|Mit welcher Tastenkombination macht man unter Windows etwas rückgängig?|Strg+Z;Strg Z;Steuerung Z;Ctrl Z|Strg+Y|Strg+C|Strg+A|1
T|Welche Farbe hat der Hex-Code #000000?|Schwarz|Weiß|Rot|Grau|1
T|Welche Farbe hat der Hex-Code #FFFFFF?|Weiß|Schwarz|Gelb|Grau|2
T|Wie heißt die Suchmaschine von Microsoft?|Bing|Google|Yahoo|Edge|1
T|Welche Firma entwickelt das Betriebssystem iOS?|Apple|Google|Microsoft|Samsung|1
T|Welche Firma entwickelte das Betriebssystem Android weiter und brachte es groß raus?|Google|Apple|Samsung|Nokia|1
T|Zu welchem Konzern gehören WhatsApp und Instagram?|Meta;Facebook|Google|Apple|Amazon|1
T|Welcher Konzern kaufte 2014 die Streaming-Plattform Twitch?|Amazon|Google|Microsoft|Meta|2
T|Wie hieß TikTok bei uns, bevor es 2018 umbenannt wurde?|Musical.ly;Musically|Vine|Periscope|Dubsmash|1
T|Wie heißt der blaue Vogel-Dienst, den Elon Musk in X umbenannte?|Twitter|Facebook|Skype|Tumblr|1
T|Wie heißt das kostenpflichtige Abo bei Discord?|Nitro;Discord Nitro|Prime|Premium|Plus|2
T|Wie heißt die Sprachassistentin von Amazon?|Alexa|Siri|Cortana|Google|1
T|Wie heißt die Sprachassistentin von Apple?|Siri|Alexa|Cortana|Bixby|1
T|Wer gründete Microsoft zusammen mit Paul Allen?|Bill Gates;Gates|Steve Jobs|Elon Musk|Mark Zuckerberg|1
T|Wer stellte 2007 das erste iPhone vor?|Steve Jobs;Jobs|Tim Cook|Bill Gates|Steve Wozniak|1
T|Wer gründete Facebook?|Mark Zuckerberg;Zuckerberg|Elon Musk|Jeff Bezos|Bill Gates|1
T|Wer gründete Amazon?|Jeff Bezos;Bezos|Elon Musk|Jack Ma|Bill Gates|1
T|Welche Farbe hatte der bekannte „Tod“-Bildschirm von Windows?|Blau|Rot|Schwarz|Grün|1
T|Auf welcher Seite ist der Apfel im Apple-Logo angebissen?|rechts|links|oben|unten|2
C|Wie viele Zwerge leben bei Schneewittchen?|7|6|8|12|1
C|Womit wurde Schneewittchen vergiftet?|Apfel;mit einem Apfel|Birne|Kuchen|Wein|1
C|Wie wird Dornröschen geweckt?|durch einen Kuss;Kuss;mit einem Kuss|durch einen Schrei|mit Wasser|mit Musik|1
C|Wie viele Jahre schläft Dornröschen?|100|50|1000|7|1
C|In welches Tier ist der Prinz im Märchen mit der goldenen Kugel verzaubert?|Frosch|Bär|Schwan|Rabe|1
C|Was verliert Aschenputtel auf der Treppe?|Schuh;einen Schuh|Ring|Krone|Kette|1
C|Wer verirrt sich im Wald und findet ein Lebkuchenhaus?|Hänsel und Gretel|Max und Moritz|Brüderchen und Schwesterchen|Schneeweißchen und Rosenrot|1
C|Was soll man für Rumpelstilzchen erraten?|seinen Namen;Name;Namen|sein Alter|sein Gewicht|seine Lieblingsfarbe|1
C|Was lässt Rapunzel aus dem Turm herunter?|ihr Haar;Haare;Haar|eine Leiter|ein Seil|einen Korb|1
C|Welche vier Tiere sind die Bremer Stadtmusikanten?|Esel, Hund, Katze, Hahn;esel hund katze und hahn;hahn katze hund esel|Pferd, Schaf, Hund, Hahn|Esel, Kuh, Maus, Gans|Bär, Wolf, Fuchs, Hase|1
C|Wie viele auf einen Streich schaffte das tapfere Schneiderlein?|7|5|9|12|1
C|Welches Tier legt im Märchen goldene Eier?|Gans;Huhn;Henne|Ente|Schwan|Strauß|1
C|Wer wartet im Bett der Großmutter auf Rotkäppchen?|Wolf;der Wolf|Bär|Fuchs|Hexe|1
C|Was bekommt die Goldmarie bei Frau Holle über den Kopf geschüttet?|Gold|Pech|Federn|Schnee|1
C|Was passiert auf der Erde, wenn Frau Holle ihre Betten ausschüttelt?|es schneit;Schnee|es regnet|es donnert|es stürmt|1
C|Was wächst bei Pinocchio, wenn er lügt?|Nase|Ohren|Füße|Haare|1
C|Wie heißt der beste Freund von Asterix?|Obelix|Idefix|Miraculix|Majestix|1
C|Wie heißt der kleine Hund von Obelix?|Idefix|Asterix|Struppi|Rantanplan|1
C|Wer braut bei Asterix den Zaubertrank?|Miraculix|Majestix|Troubadix|Verleihnix|1
C|Wovor haben die Gallier bei Asterix als Einziges Angst?|dass ihnen der Himmel auf den Kopf fällt;Himmel;der Himmel fällt ihnen auf den Kopf|vor Wildschweinen|vor Römern|vor Piraten|2
C|Welche Farbe haben die Schlümpfe?|Blau|Grün|Rot|Gelb|1
C|Wie heißt der böse Zauberer bei den Schlümpfen?|Gargamel|Merlin|Jafar|Sauron|1
C|Welches Gemüse macht Popeye stark?|Spinat|Brokkoli|Karotten|Mais|1
C|Wie heißt die Freundin von Micky Maus?|Minnie Maus;Minnie;Minni|Daisy|Klarabella|Gundel|1
C|Wie heißt der Hund von Micky Maus?|Pluto|Goofy|Rex|Strolch|1
C|Wie heißen die drei Neffen von Donald Duck?|Tick, Trick und Track;tick trick track|Tim, Tom und Tina|Huey, Lewis und News|Hinz, Kunz und Franz|1
C|Wie heißt der reiche Onkel von Donald Duck?|Dagobert;Dagobert Duck|Gustav Gans|Daniel Düsentrieb|Goofy|1
C|Wie heißt der Hund von Charlie Brown?|Snoopy|Woodstock|Pluto|Scooby|1
C|Wie heißt bei „Tom und Jerry“ die Katze?|Tom|Jerry|Spike|Garfield|1
C|Was isst Kater Garfield am liebsten?|Lasagne|Pizza|Fisch|Spaghetti|1
C|Wie heißt der beste Freund der Biene Maja?|Willi|Flip|Max|Alexander|1
C|Wie heißt der Schreiner, bei dem Pumuckl wohnt?|Meister Eder;Eder|Meister Lampe|Meister Röhrich|Meister Proper|1
C|Bei wem ist 2 mal 3 vier?|Pippi Langstrumpf;Pippi|Heidi|Ronja Räubertochter|Biene Maja|1
C|Wie heißt das Pferd von Pippi Langstrumpf?|Kleiner Onkel|Herr Nilsson|Großer Bruder|Annika|2
C|Welche Farbe hat der Elefant Benjamin Blümchen?|Grau|Rosa|Blau|Braun|1
C|Was ruft Benjamin Blümchen immer?|Töröö;Törööö;Töröh|Hex hex|Juhu|Yabba Dabba Doo|1
C|Wie endet jeder Hexenspruch von Bibi Blocksberg?|Hex hex;hexhex|Hokuspokus|Simsalabim|Abrakadabra|1
C|Wie heißt das Trio aus Justus, Peter und Bob?|Die drei Fragezeichen;Die drei ???;drei Fragezeichen|TKKG|Fünf Freunde|Die Pfefferkörner|1
C|Welcher Detektiv wohnt in der Baker Street?|Sherlock Holmes;Holmes|Hercule Poirot|Inspector Barnaby|James Bond|1
C|Wie heißt die Hauptfigur von „One Piece“ mit dem Strohhut?|Ruffy;Luffy;Monkey D. Ruffy;Monkey D. Luffy|Zorro|Sanji|Lysop|1
C|Wie heißt der Held von „Dragon Ball“?|Son Goku;Goku|Vegeta|Piccolo|Krillin|1
C|Wie nennt man japanische Comics?|Manga;Mangas|Anime|Cosplay|Haiku|1
C|Wie nennt man es, wenn man sich als Film- oder Spielfigur verkleidet?|Cosplay|Karaoke|Manga|Roleplay|1
P|Wie heißt die Währung, mit der man auf Twitch Streamer im Chat anfeuern kann?|Bits|Coins|Stars|Points|2
P|Wie nannten sich die Zwillinge Roman und Heiko auf YouTube?|Die Lochis;Lochis|Tokio Hotel|Apecrime|Y-Titty|1
P|Wofür steht die Abkürzung „LOL“?|laughing out loud;laut lachen;laughing out loudly|lots of luck|love our life|look out loud|1
P|Wofür steht die Abkürzung „AFK“?|away from keyboard;nicht an der Tastatur|all for kids|ask for key|after final kill|1
P|Wofür steht die Abkürzung „VIP“?|very important person|very interesting party|video in progress|very intelligent person|1
P|Wofür steht die Abkürzung „DJ“?|Disc Jockey;Discjockey;Disk Jockey|Dance Junkie|Double Jump|Digital Jazz|1
P|Wofür steht die Abkürzung „CEO“ für einen Firmenchef?|Chief Executive Officer|Company Event Organizer|Central Economy Office|Chief Employee Officer|2
P|Welches Model heiratete 2019 Tom Kaulitz?|Heidi Klum;Klum|Lena Gercke|Helene Fischer|Sylvie Meis|1
P|Wer erfand die Micky Maus?|Walt Disney;Disney|Steven Spielberg|Matt Groening|Stan Lee|1
P|Welcher Modeschöpfer sagte sinngemäß, wer Jogginghosen trägt, habe die Kontrolle über sein Leben verloren?|Karl Lagerfeld;Lagerfeld|Wolfgang Joop|Hugo Boss|Philipp Plein|1
P|Wie hieß die Gründerin von Chanel mit Vornamen, wie man sie kennt?|Coco|Donatella|Miuccia|Vivienne|1
P|Welche Königin regierte Großbritannien 70 Jahre lang bis 2022?|Elizabeth II.;Queen Elizabeth;Elisabeth;Elizabeth|Victoria|Camilla|Diana|1
P|Welcher Schauspieler war auch Gouverneur von Kalifornien?|Arnold Schwarzenegger;Schwarzenegger|Sylvester Stallone|Bruce Willis|Clint Eastwood|1
P|Welcher Schauspieler ist als „The Rock“ bekannt?|Dwayne Johnson;Johnson|Vin Diesel|John Cena|Jason Statham|1
P|Was war „The Rock“ vor seiner Filmkarriere?|Wrestler|Boxer|Koch|Polizist|1
`;
// Marken: Slogans und Logos
const SLOGAN = `Nichts ist unmöglich|Toyota|Honda|Mazda|Opel
Vorsprung durch Technik|Audi|BMW|Bosch|Siemens
Freude am Fahren|BMW|Audi|Porsche|Volvo
Just do it|Nike|Adidas|Puma|Reebok
Impossible is nothing|Adidas|Nike|Puma|Fila
Ich liebe es|McDonald’s;McDonalds;Mc Donalds;Mäcces|Burger King|Subway|KFC
Wohnst du noch oder lebst du schon?|IKEA|Roller|XXXLutz|Höffner
Geiz ist geil|Saturn|MediaMarkt|Aldi|Conrad
Hier bin ich Mensch, hier kauf ich ein|dm;dm-drogerie markt;DM Drogerie|Rossmann|Edeka|Rewe
Wir lieben Lebensmittel|Edeka|Rewe|Lidl|Penny
Quadratisch. Praktisch. Gut.|Ritter Sport|Milka|Lindt|Toblerone
Die zarteste Versuchung, seit es Schokolade gibt|Milka|Ritter Sport|Kinder|Merci
Verleiht Flügel|Red Bull|Monster Energy|Rockstar|Effect
Morgens halb zehn in Deutschland|Knoppers|Hanuta|Duplo|Corny
macht Kinder froh und Erwachsene ebenso|Haribo|Katjes|Trolli|Nimm2
Have a break|KitKat;Kit Kat|Twix|Snickers|Mars
Weil ich es mir wert bin|L’Oréal;Loreal|Nivea|Maybelline|Dove
Auf diese Steine können Sie bauen|Schwäbisch Hall|Sparkasse|Lego|Allianz
Think different|Apple|Microsoft|Samsung|IBM
Wenn’s um die Wurst geht ... nein, wenn’s um Geld geht|Sparkasse|Volksbank|Postbank|Commerzbank`.split("\n").map((l) => l.split("|"));
const LOGO = `ein springendes Pferd|Ferrari;Porsche|Lamborghini|Peugeot|Jaguar
einen Dreizack|Maserati|Bentley|Ferrari|Alfa Romeo
einen Stier|Lamborghini;Red Bull|Ferrari|Porsche|Peugeot
vier Ringe|Audi|Olympia|BMW|Toyota
einen dreizackigen Stern|Mercedes;Mercedes-Benz|Citroën|Opel|Subaru
einen Blitz im Kreis bei deutschen Autos|Opel|Volkswagen|Audi|BMW
ein Krokodil auf Poloshirts|Lacoste|Tommy Hilfiger|Ralph Lauren|Boss
zwei ineinander verschlungene C|Chanel|Gucci|Cartier|Calvin Klein
eine Meerjungfrau in Grün|Starbucks|Subway|Tchibo|Lipton
drei Streifen|Adidas|Nike|Puma|Kappa
einen geschwungenen Haken, der „Swoosh“ heißt|Nike|Adidas|Reebok|Asics
eine lila Kuh|Milka|Lindt|Alpro|Weihenstephan
ein goldenes M|McDonald’s;McDonalds;Mc Donalds|Maggi|Motorola|Metro`.split("\n").map((l) => l.split("|"));
const ABK = `NATO|North Atlantic Treaty Organization;Nordatlantikpakt;Nordatlantikvertrag-Organisation|National Air Transport Office|New Atlantic Trade Organization|North American Travel Office|3
LSF bei Sonnencreme|Lichtschutzfaktor|Luftschutzfilter|Langzeit-Sonnenfett|Leichter Sonnenfilm|1
ABS beim Auto|Antiblockiersystem;Anti-Blockier-System|Automatisches Bremslicht-System|Allrad-Bremsen-Steuerung|Abstandssensor|1
KFZ|Kraftfahrzeug|Kleinfahrzeug|Kurzfahrzeit|Kilometer für Zeit|1
PLZ|Postleitzahl|Platzziffer|Personenlistenzahl|Paketlieferzeit|1
ICE bei der Bahn|Intercity-Express;Intercity Express;InterCityExpress|International Central Express|Innerdeutscher City Express|Ice Cold Express|1
WWW|World Wide Web|World Web Wire|Wide World Watch|Web Without Wires|1
GPS|Global Positioning System|German Police Service|General Power Supply|Global Phone Service|2
USB|Universal Serial Bus|United System Box|Ultra Speed Byte|Universal Storage Base|2
PDF|Portable Document Format|Public Data File|Printed Document File|Personal Data Folder|3
HTML|Hypertext Markup Language|High Tech Modern Language|Home Tool Media Link|Hyper Transfer Main Line|3
UV bei Sonnenstrahlen|Ultraviolett|Unter Vakuum|Ultravisuell|Universale Verbrennung|1
WHO|Weltgesundheitsorganisation;World Health Organization|World Human Office|Welthandelsorganisation|World Help Organization|1
UNO|Vereinte Nationen;United Nations Organization;United Nations|Union Neuer Ordnung|United National Office|Unabhängige Nationen|1
EU|Europäische Union|Einheits-Union|Europa-Unternehmen|Europäische Umwelt|1
EZB|Europäische Zentralbank|Einheitliche Zinsbehörde|Europäische Zollbehörde|Erste Zahlungsbank|1
ZDF|Zweites Deutsches Fernsehen|Zentrales Deutsches Fernsehen|Zeitung des Fernsehens|Zuschauer der Freiheit|1
BVB beim Fußball|Ballspielverein Borussia|Bundesverein Borussia|Ball Verein Berlin|Borussia vom Borsigplatz|2
BMW|Bayerische Motoren Werke;Bayerische Motorenwerke|Berliner Motoren Werke|Bayern Mobil Wagen|Beste Motoren der Welt|1
VW|Volkswagen|Vollwagen|Verkehrswagen|Vier Wagen|1
ADAC|Allgemeiner Deutscher Automobil-Club;Allgemeiner Deutscher Automobilclub|Auto Deutschland Allgemein Club|Aktion Deutscher Auto Clubs|Alle Deutschen Autos Central|2
DLRG|Deutsche Lebens-Rettungs-Gesellschaft;Deutsche Lebensrettungsgesellschaft;Deutsche Lebensrettungs Gesellschaft|Deutsche Luft- und Raumfahrt-Gruppe|Der Lebende Retter Gemeinschaft|Deutsche Lösch- und Rettungsgemeinschaft|2
KO beim Boxen|Knockout;Knock-out;knocked out|Kampf ohne|Kick Off|Keine Option|1
SMS|Short Message Service|Send Me Something|Small Mobile Signal|Schnelle Mitteilung Senden|2
DDR|Deutsche Demokratische Republik|Deutsche Dritte Republik|Demokratischer Deutscher Rat|Deutschland der Regionen|1
BRD|Bundesrepublik Deutschland|Bund Reicher Deutscher|Bundesrat Deutschland|Bayern Rhein Donau|1
FC beim Fußball|Fußballclub;Fußball-Club;Football Club|Freie Clique|Fan Club|Feld Club|1
NPC in Videospielen|Non-Player Character;Non Player Character;non playable character;Nicht-Spieler-Charakter|New Player Connect|No Power Class|Next Point Counter|2
CSD|Christopher Street Day|City Summer Dance|Club Sonntag Disco|Charity Street Day|2
MwSt.|Mehrwertsteuer|Meisterwerkstatt|Mindestwertsteuer|Marktwirtschaftsteuer|1`.split("\n").map((l) => l.split("|"));
const KFZ = "B=Berlin,HH=Hamburg,M=München,K=Köln,F=Frankfurt am Main;Frankfurt,S=Stuttgart,D=Düsseldorf,L=Leipzig,DD=Dresden,H=Hannover,HB=Bremen,P=Potsdam,N=Nürnberg,KI=Kiel,MZ=Mainz,WI=Wiesbaden,EF=Erfurt,MD=Magdeburg,SN=Schwerin,SB=Saarbrücken,DO=Dortmund,E=Essen,BN=Bonn,HRO=Rostock,AC=Aachen,MS=Münster,KA=Karlsruhe,FR=Freiburg,BO=Bochum,HL=Lübeck,W=Wuppertal,WOB=Wolfsburg,J=Jena,A=Augsburg".split(",").map((x) => x.split("="));
const LKZ = "A=Österreich,CH=Schweiz,E=Spanien,I=Italien,F=Frankreich,PL=Polen,NL=Niederlande;Holland,B=Belgien,DK=Dänemark,CZ=Tschechien;Tschechische Republik,S=Schweden,N=Norwegen,P=Portugal,H=Ungarn,GR=Griechenland,TR=Türkei,HR=Kroatien,IRL=Irland,L=Luxemburg,CY=Zypern,FIN=Finnland,IS=Island".split(",").map((x) => x.split("="));
const JOB = `Medikamente verkauft|Apotheker;Apothekerin|Arzt|Drogist|Chemiker
Häuser und Gebäude entwirft|Architekt;Architektin|Maurer|Statiker|Makler
Möbel aus Holz baut|Tischler;Schreiner|Zimmermann|Dachdecker|Förster
im Bus oder Zug die Fahrkarten prüft|Kontrolleur;Schaffner;Fahrkartenkontrolleur;Zugbegleiter|Pilot|Lotse|Spediteur
Schornsteine reinigt|Schornsteinfeger;Kaminkehrer|Dachdecker|Heizer|Klempner
ein Orchester leitet|Dirigent;Dirigentin|Komponist|Regisseur|Intendant
bei einem Film den Schauspielern sagt, was sie tun sollen|Regisseur;Regisseurin|Kameramann|Produzent|Souffleur
gesprochene Sprache live übersetzt|Dolmetscher;Dolmetscherin|Lektor|Logopäde|Moderator
bei Geburten hilft|Hebamme;Geburtshelfer|Krankenschwester|Kinderarzt|Notarzt
im Museum Ausstellungen zusammenstellt|Kurator;Kuratorin|Kellner|Restaurator|Pförtner
kaputte Wasserrohre repariert|Klempner;Installateur|Elektriker|Maurer|Glaser
Pferden Hufeisen anpasst|Hufschmied;Schmied|Sattler|Tierarzt|Jockey
Torten und Pralinen herstellt|Konditor;Konditorin|Metzger|Winzer|Barista
Tote untersucht, um die Todesursache zu finden|Pathologe;Rechtsmediziner;Gerichtsmediziner|Bestatter|Chirurg|Psychologe
Brillen anpasst und verkauft|Optiker;Augenoptiker|Augenarzt|Akustiker|Juwelier
Blumensträuße bindet und verkauft|Florist;Floristin|Gärtner|Förster|Landwirt
ein Flugzeug fliegt|Pilot;Pilotin|Lotse|Steward|Kapitän zur See
Tiere ausstopft|Präparator;Tierpräparator|Metzger|Jäger|Zoologe`.split("\n").map((l) => l.split("|"));

module.exports = (api) => {
  const out = RAW.trim().split("\n").map((l) => { const [k, q, a, ...r] = l.split("|"), lvl = +r.pop(); return { cat: K[k], q, a: a.split(";"), d: r, type: "text", lvl, fixed: true, show: true }; });
  const add = (cat, f, q, a, d, lvl) => out.push({ cat, q, a: a.split(";"), d, type: "text", lvl, fixed: true, show: true, f });
  for (const [s, a, ...d] of SLOGAN) add("Promis & Streamer", "show-slogan", /^macht Kinder/.test(s) ? "Welche Marke „macht Kinder froh und Erwachsene ebenso“?" : /^Wenn’s/.test(s) ? "Welche Bank wirbt mit „Wenn’s um Geld geht“?" : `Zu welcher Marke gehört der Werbespruch „${s}“?`, a, d, 1);
  for (const [s, a, ...d] of LOGO) add("Promis & Streamer", "show-logo", `Welche Marke hat ${s.replace(/ bei deutschen Autos| auf Poloshirts/, "")} im Logo${/Autos/.test(s) ? " und baut Autos in Rüsselsheim" : /Polo/.test(s) ? " und ist für Poloshirts bekannt" : ""}?`, a, d, 1);
  for (const [s, a, ...r] of ABK) { const lvl = +r.pop(); const [k, ...z] = s.split(" "); add("Sprache & Logik", "show-abk", `Wofür steht die Abkürzung ${k}${z.length ? " " + z.join(" ") : ""}?`, a, r, lvl); }
  const three = (l, i) => [5, 11, 17].map((o) => l[(i + o) % l.length][1].split(";")[0]);
  KFZ.forEach(([k, a], i) => add("Geografie", "show-kfz", `Welche Stadt hat das Kfz-Kennzeichen ${k}?`, a, three(KFZ, i), k.length === 1 || /HH|DD|HB/.test(k) ? 1 : 2));
  LKZ.forEach(([k, a], i) => add("Geografie", "show-land-kfz", `Welches Land hat das Autokennzeichen ${k}?`, a, three(LKZ, i), /^(CH|E|S|N|P|H|HR|IRL|CY|IS|FIN|L)$/.test(k) ? 2 : 1));
  for (const [s, a, ...d] of JOB) add("Sprache & Logik", "show-beruf", `Wie nennt man den Beruf von jemandem, der ${s}?`, a, d, 1);
  return out;
};
