// Paket 14: leichte Fragen für alle (auch für Kinder), mit festen falschen Antworten.
// Zeile: Kategorie|Frage|Richtig|Falsch1|Falsch2|Falsch3|Stufe
const RAW = `
Natur & Tiere|Wie nennt man ein Baby von der Katze?|Kätzchen|Welpe|Küken|Fohlen|1
Natur & Tiere|Wie nennt man ein Baby vom Hund?|Welpe|Kätzchen|Lamm|Kalb|1
Natur & Tiere|Wie nennt man ein Baby vom Pferd?|Fohlen|Kalb|Lamm|Ferkel|1
Natur & Tiere|Wie nennt man ein Baby vom Schaf?|Lamm|Fohlen|Zicklein|Kalb|1
Natur & Tiere|Wie nennt man ein Baby von der Kuh?|Kalb|Fohlen|Ferkel|Lamm|1
Natur & Tiere|Wie nennt man ein Baby vom Schwein?|Ferkel|Kalb|Lamm|Küken|1
Natur & Tiere|Wie nennt man ein Baby vom Huhn?|Küken|Ferkel|Welpe|Kälbchen|1
Natur & Tiere|Welches Tier macht Honig?|Biene|Fliege|Ameise|Mücke|1
Natur & Tiere|Welches Tier macht „Muh“?|Kuh|Schaf|Schwein|Pferd|1
Natur & Tiere|Welches Tier macht „Mäh“?|Schaf|Kuh|Hund|Katze|1
Natur & Tiere|Welches Tier macht „Quak“?|Ente|Hahn|Katze|Pferd|1
Natur & Tiere|Welches Tier macht „Wau“?|Hund|Katze|Maus|Vogel|1
Natur & Tiere|Welches Tier macht „Miau“?|Katze|Hund|Schaf|Ente|1
Natur & Tiere|Welches Tier kann am schnellsten rennen?|Gepard|Löwe|Pferd|Hase|1
Natur & Tiere|Welches ist das größte Tier der Welt?|Blauwal|Elefant|Giraffe|Hai|1
Natur & Tiere|Welches ist das größte Landtier?|Elefant|Giraffe|Nashorn|Bär|1
Natur & Tiere|Welches Tier hat einen sehr langen Hals?|Giraffe|Elefant|Kamel|Zebra|1
Natur & Tiere|Welches Tier hat schwarze und weiße Streifen?|Zebra|Tiger|Giraffe|Pferd|1
Natur & Tiere|Welches Tier trägt sein Haus auf dem Rücken?|Schnecke|Igel|Käfer|Krebs|1
Natur & Tiere|Welches Tier kann nicht fliegen, ist aber ein Vogel?|Pinguin|Taube|Möwe|Storch|1
Natur & Tiere|Wie viele Beine hat eine Spinne?|8|6|4|10|1
Natur & Tiere|Wie viele Beine hat ein Insekt?|6|4|8|10|1
Natur & Tiere|Was frisst ein Panda am liebsten?|Bambus|Fisch|Gras|Fleisch|1
Natur & Tiere|Was frisst ein Eichhörnchen gern?|Nüsse|Fisch|Fleisch|Gras|1
Natur & Tiere|Wo wohnt ein Eisbär?|In der Arktis|In der Wüste|Im Dschungel|In der Savanne|1
Natur & Tiere|Was wird aus einer Raupe?|Schmetterling|Biene|Käfer|Fliege|1
Natur & Tiere|Was wird aus einer Kaulquappe?|Frosch|Fisch|Eidechse|Schlange|1
Natur & Tiere|Welches Tier legt Eier?|Huhn|Kuh|Katze|Hund|1
Natur & Tiere|Welches Tier lebt im Wasser und hat Flossen?|Fisch|Hase|Vogel|Igel|1
Natur & Tiere|Wie nennt man ein männliches Huhn?|Hahn|Erpel|Kater|Bulle|1
Natur & Tiere|Wie nennt man eine männliche Ente?|Erpel|Hahn|Gänserich|Kater|2
Natur & Tiere|Welches Tier schläft im Winter oft einen langen Winterschlaf?|Igel|Hund|Katze|Pferd|1
Natur & Tiere|Welche Jahreszeit kommt nach dem Winter?|Frühling|Sommer|Herbst|Winter|1
Natur & Tiere|Welche Farbe hat Gras?|Grün|Blau|Gelb|Rot|1
Natur & Tiere|Welcher Baum behält im Winter seine Nadeln?|Tanne|Eiche|Birke|Buche|1
Natur & Tiere|Was brauchen Pflanzen zum Wachsen?|Wasser und Licht|Nur Salz|Nur Zucker|Nur Eis|1
Natur & Tiere|Welche Blume hat gelbe Blütenblätter und folgt der Sonne?|Sonnenblume|Rose|Tulpe|Veilchen|1
Natur & Tiere|Wie heißt das Tier, das Eier im Nest ausbrütet und zwitschert?|Vogel|Fisch|Hase|Käfer|1
Natur & Tiere|Welcher Vogel bringt in Märchen die Babys?|Storch|Rabe|Spatz|Eule|1
Natur & Tiere|Welches Tier hat einen Rüssel?|Elefant|Giraffe|Nilpferd|Krokodil|1
Natur & Tiere|Welches Tier hat einen Stachelpanzer und rollt sich zusammen?|Igel|Hase|Maus|Fuchs|1
Natur & Tiere|Welches Tier lebt im Bau unter der Erde und hat lange Ohren?|Kaninchen|Pferd|Reh|Schwein|1
Natur & Tiere|Welches Tier hat einen Höcker auf dem Rücken?|Kamel|Pferd|Esel|Lama|1
Natur & Tiere|Wie heißt der König der Tiere?|Löwe|Tiger|Bär|Elefant|1
Natur & Tiere|Welches Tier ist der beste Freund des Menschen?|Hund|Katze|Pferd|Hase|1
Natur & Tiere|Wie nennt man Tiere, die nur Pflanzen fressen?|Pflanzenfresser|Fleischfresser|Allesfresser|Insektenfresser|1
Natur & Tiere|Wie nennt man Tiere, die nur Fleisch fressen?|Fleischfresser|Pflanzenfresser|Allesfresser|Vegetarier|1
Natur & Tiere|Welches Tier spinnt ein Netz?|Spinne|Fliege|Käfer|Ameise|1
Natur & Tiere|Welches Insekt leuchtet nachts im Dunkeln?|Glühwürmchen|Biene|Mücke|Marienkäfer|1
Natur & Tiere|Welches Tier hat acht Arme?|Krake|Seestern|Krebs|Qualle|1
Natur & Tiere|Welches Meerestier hat eine große Rückenflosse und scharfe Zähne?|Hai|Seestern|Seepferdchen|Qualle|1
Natur & Tiere|Welcher Vogel kann rückwärts fliegen und ist ganz winzig?|Kolibri|Spatz|Taube|Meise|2
Essen & Trinken|Aus welchem Tier wird Milch gewonnen?|Kuh|Pferd|Huhn|Schwein|1
Essen & Trinken|Woraus wird Brot gebacken?|Mehl|Zucker|Honig|Eiern|1
Essen & Trinken|Woraus wird Pommes gemacht?|Kartoffeln|Karotten|Reis|Mais|1
Essen & Trinken|Woraus macht man Popcorn?|Mais|Reis|Weizen|Erbsen|1
Essen & Trinken|Welches Obst ist gelb und krumm?|Banane|Zitrone|Birne|Ananas|1
Essen & Trinken|Welche Frucht ist sauer und gelb?|Zitrone|Banane|Orange|Melone|1
Essen & Trinken|Welches Gemüse ist orange und gut für die Augen?|Karotte|Gurke|Paprika|Salat|1
Essen & Trinken|Welches Gemüse macht beim Schneiden Tränen?|Zwiebel|Gurke|Karotte|Tomate|1
Essen & Trinken|Was ist Pizza traditionell belegt mit?|Käse und Tomatensoße|Marmelade|Schokolade|Honig|1
Essen & Trinken|Aus welchem Land kommt die Pizza?|Italien|Frankreich|Spanien|Griechenland|1
Essen & Trinken|Aus welchem Land kommt Sushi?|Japan|China|Korea|Thailand|1
Essen & Trinken|Aus welchem Land kommt der Döner Kebab ursprünglich?|Türkei|Italien|Griechenland|Spanien|1
Essen & Trinken|Aus welchem Land kommen Spaghetti Bolognese?|Italien|Deutschland|Frankreich|Österreich|1
Essen & Trinken|Welches Getränk wird aus Orangen gepresst?|Orangensaft|Apfelsaft|Milch|Cola|1
Essen & Trinken|Was kommt auf ein Brot, wenn man Frühstück macht und es süß mag?|Marmelade|Senf|Ketchup|Pfeffer|1
Essen & Trinken|Woraus wird Schokolade gemacht?|Kakaobohnen|Kaffeebohnen|Erdnüssen|Mais|1
Essen & Trinken|Was isst man oft zu Ostern?|Eier|Lebkuchen|Weihnachtsgans|Kürbissuppe|1
Essen & Trinken|Was isst man oft zu Weihnachten, das nach Gewürzen duftet?|Lebkuchen|Eistorte|Melone|Zuckerwatte|1
Essen & Trinken|Welches Getränk ist durchsichtig und kommt aus dem Hahn?|Wasser|Milch|Saft|Cola|1
Essen & Trinken|Wie nennt man ein Essen am Morgen?|Frühstück|Mittagessen|Abendbrot|Nachtisch|1
Essen & Trinken|Wie nennt man das Essen am Abend?|Abendessen|Frühstück|Mittagessen|Pausenbrot|1
Essen & Trinken|Wie nennt man die süße Speise nach dem Essen?|Nachtisch|Vorspeise|Hauptgang|Beilage|1
Essen & Trinken|Welche Beere ist rot und hat außen kleine Kerne?|Erdbeere|Heidelbeere|Brombeere|Stachelbeere|1
Essen & Trinken|Welche Beere ist blau und färbt den Mund?|Heidelbeere|Himbeere|Erdbeere|Johannisbeere|1
Essen & Trinken|Welche Frucht hat grüne Haut, ist innen rot und hat schwarze Kerne?|Wassermelone|Kiwi|Gurke|Zitrone|1
Essen & Trinken|Welches Tier liefert Eier zum Frühstück?|Huhn|Kuh|Schwein|Schaf|1
Essen & Trinken|Was ist Joghurt?|Ein Milchprodukt|Ein Gemüse|Ein Fleisch|Ein Getreide|1
Essen & Trinken|Aus was wird Käse gemacht?|Milch|Eiern|Mehl|Kartoffeln|1
Essen & Trinken|Aus was wird Butter gemacht?|Sahne|Käse|Eiern|Mehl|1
Essen & Trinken|Welches weiße Gewürz steht oft neben dem Pfeffer?|Salz|Paprika|Zimt|Curry|1
Geografie|In welchem Land liegt Berlin?|Deutschland|Österreich|Schweiz|Polen|1
Geografie|Wie heißt die Hauptstadt von Deutschland?|Berlin|München|Hamburg|Köln|1
Geografie|Wie heißt die Hauptstadt von Frankreich?|Paris|Lyon|Nizza|Marseille|1
Geografie|Wie heißt die Hauptstadt von England?|London|Manchester|Liverpool|Oxford|1
Geografie|Wie heißt die Hauptstadt von Italien?|Rom|Mailand|Venedig|Neapel|1
Geografie|Wie heißt die Hauptstadt von Spanien?|Madrid|Barcelona|Sevilla|Valencia|1
Geografie|Wie heißt die Hauptstadt von Österreich?|Wien|Salzburg|Graz|Innsbruck|1
Geografie|Wie heißt die Hauptstadt der Schweiz?|Bern|Zürich|Genf|Basel|2
Geografie|Wie heißt die Hauptstadt von Griechenland?|Athen|Rom|Sparta|Thessaloniki|1
Geografie|Auf welchem Kontinent liegt Deutschland?|Europa|Asien|Afrika|Amerika|1
Geografie|Auf welchem Kontinent liegt Ägypten?|Afrika|Asien|Europa|Südamerika|1
Geografie|Auf welchem Kontinent liegt Brasilien?|Südamerika|Afrika|Asien|Europa|1
Geografie|Auf welchem Kontinent leben die meisten Menschen?|Asien|Europa|Afrika|Amerika|1
Geografie|Wie viele Kontinente gibt es (nach der gängigen Zählung)?|7|5|6|8|1
Geografie|Welcher Ozean ist der größte?|Pazifik|Atlantik|Indischer Ozean|Arktischer Ozean|1
Geografie|An welches Meer grenzt Deutschland im Norden?|Nordsee und Ostsee|Mittelmeer|Schwarzes Meer|Rotes Meer|1
Geografie|Welcher große Fluss fließt durch Köln?|Rhein|Elbe|Donau|Weser|2
Geografie|Welcher Fluss fließt durch Berlin?|Spree|Rhein|Elbe|Main|2
Geografie|Welche Insel in der Ostsee ist die größte Deutschlands?|Rügen|Sylt|Fehmarn|Usedom|2
Geografie|In welchem Land steht die Freiheitsstatue?|USA|Kanada|Frankreich|England|1
Geografie|In welcher Stadt steht der Big Ben?|London|Paris|Dublin|Edinburgh|1
Geografie|In welchem Land stehen die Pyramiden von Gizeh?|Ägypten|Mexiko|Marokko|Griechenland|1
Geografie|In welchem Land steht die Chinesische Mauer?|China|Japan|Indien|Mongolei|1
Geografie|In welchem Land steht der Schiefe Turm von Pisa?|Italien|Spanien|Frankreich|Österreich|1
Geografie|Wie heißt die Hauptstadt von Japan?|Tokio|Peking|Seoul|Osaka|1
Geografie|Wie heißt die Hauptstadt von den USA?|Washington, D.C.|New York|Los Angeles|Chicago|1
Geografie|Welches Land ist das größte der Erde?|Russland|China|USA|Kanada|1
Geografie|Welcher Kontinent ist ganz von Eis bedeckt?|Antarktis|Arktis|Grönland|Australien|1
Geografie|Wo liegt der Nordpol?|In der Arktis|In der Antarktis|In Afrika|In Asien|1
Geografie|In welchem Land leben Kängurus in der Wildnis?|Australien|Neuseeland|Südafrika|Indien|1
Geografie|Welches ist die größte Wüste der Erde, die heiß ist?|Sahara|Gobi|Kalahari|Namib|2
Geografie|Wie heißt das Gebirge im Süden von Deutschland, Österreich und der Schweiz?|Alpen|Anden|Pyrenäen|Karpaten|1
Geografie|Welcher Berg in den Alpen ist der höchste?|Mont Blanc|Zugspitze|Matterhorn|Großglockner|2
Geografie|Welche deutsche Stadt ist bekannt für Hafen und Reeperbahn?|Hamburg|Bremen|Kiel|Lübeck|1
Geografie|Welche deutsche Stadt ist bekannt für Oktoberfest?|München|Nürnberg|Stuttgart|Augsburg|1
Geografie|Welche Stadt in Deutschland hat den berühmten Dom am Rhein?|Köln|Bonn|Mainz|Trier|1
Wissenschaft|Wie viele Tage hat eine Woche?|7|5|6|8|1
Wissenschaft|Wie viele Monate hat ein Jahr?|12|10|11|13|1
Wissenschaft|Wie viele Minuten hat eine Stunde?|60|100|30|120|1
Wissenschaft|Wie viele Sekunden hat eine Minute?|60|100|30|90|1
Wissenschaft|Wie viele Stunden hat ein Tag?|24|12|48|20|1
Wissenschaft|Wie viele Tage hat ein normales Jahr?|365|360|366|364|1
Wissenschaft|Der wievielte Planet von der Sonne aus ist die Erde?|3|2|4|5|1
Wissenschaft|Welcher Planet ist der größte in unserem Sonnensystem?|Jupiter|Saturn|Erde|Neptun|1
Wissenschaft|Welcher Planet hat Ringe?|Saturn|Mars|Venus|Merkur|1
Wissenschaft|Welcher Planet ist der rote Planet?|Mars|Venus|Jupiter|Merkur|1
Wissenschaft|Wie nennt man den Stern, um den die Erde kreist?|Sonne|Mond|Mars|Polarstern|1
Wissenschaft|Was umkreist die Erde?|Der Mond|Die Sonne|Der Mars|Der Jupiter|1
Wissenschaft|Wie viele Planeten hat unser Sonnensystem?|8|9|7|10|1
Wissenschaft|Was ist H₂O?|Wasser|Sauerstoff|Salz|Zucker|1
Wissenschaft|Bei wie viel Grad Celsius gefriert Wasser?|0|10|-10|100|1
Wissenschaft|Bei wie viel Grad Celsius kocht Wasser?|100|50|80|200|1
Wissenschaft|Was atmen wir ein, damit wir leben?|Sauerstoff|Stickstoff|Helium|Wasserstoff|1
Wissenschaft|Wie viele Zähne hat ein Erwachsener normalerweise?|32|20|28|40|2
Wissenschaft|Wie viele Finger hat ein Mensch an beiden Händen?|10|8|12|9|1
Wissenschaft|Welches Organ pumpt das Blut durch den Körper?|Herz|Lunge|Magen|Leber|1
Wissenschaft|Mit welchem Organ atmen wir?|Lunge|Herz|Magen|Niere|1
Wissenschaft|Wie nennt man die Knochen im Körper zusammen?|Skelett|Muskel|Haut|Organ|1
Wissenschaft|Welche Sinne hat der Mensch?|Sehen, Hören, Riechen, Schmecken, Fühlen|Nur Sehen und Hören|Nur Riechen|Nur Fühlen|1
Wissenschaft|Womit hört man?|Mit den Ohren|Mit der Nase|Mit den Augen|Mit dem Mund|1
Wissenschaft|Was zeigt ein Thermometer an?|Die Temperatur|Die Zeit|Das Gewicht|Die Länge|1
Wissenschaft|Was zeigt eine Uhr an?|Die Zeit|Die Temperatur|Das Gewicht|Den Luftdruck|1
Wissenschaft|Wie nennt man Wasser, das gefroren ist?|Eis|Dampf|Wolke|Nebel|1
Wissenschaft|Was entsteht, wenn Wasser kocht und verdampft?|Wasserdampf|Eis|Schnee|Staub|1
Wissenschaft|Welche Farben hat ein Regenbogen im Ganzen?|7|3|5|10|1
Wissenschaft|Welche Farbe entsteht, wenn man Blau und Gelb mischt?|Grün|Orange|Lila|Braun|1
Wissenschaft|Welche Farbe entsteht, wenn man Rot und Gelb mischt?|Orange|Grün|Lila|Braun|1
Wissenschaft|Welche Farbe entsteht, wenn man Rot und Blau mischt?|Lila|Grün|Orange|Gelb|1
Wissenschaft|Was zieht Dinge zur Erde und lässt einen Apfel fallen?|Die Schwerkraft|Der Wind|Der Magnet|Die Sonne|1
Wissenschaft|Welches Metall zieht ein Magnet an?|Eisen|Gold|Kupfer|Aluminium|2
Wissenschaft|Welches Tier ist ein Säugetier?|Delfin|Hai|Forelle|Thunfisch|2
Wissenschaft|Wie nennt man das Wissenschaftsgebiet über Tiere?|Zoologie|Botanik|Geologie|Astronomie|2
Wissenschaft|Wie nennt man das Wissenschaftsgebiet über Pflanzen?|Botanik|Zoologie|Geologie|Chemie|2
Geschichte|Wer trug im Mittelalter eine Rüstung und kämpfte mit Schwert und Lanze?|Ritter|Pirat|Cowboy|Pharao|1
Geschichte|Wie nennt man die Herrscher im alten Ägypten?|Pharaonen|Kaiser|Könige|Sultane|1
Geschichte|Wer entdeckte 1492 Amerika (aus europäischer Sicht)?|Christoph Kolumbus|Marco Polo|Vasco da Gama|Magellan|1
Geschichte|In welchem Jahrhundert leben wir heute?|21. Jahrhundert|20. Jahrhundert|19. Jahrhundert|22. Jahrhundert|1
Geschichte|Wie hießen die Seeräuber, die Schiffe überfielen?|Piraten|Ritter|Römer|Cowboys|1
Geschichte|Welches Volk baute die Pyramiden in Gizeh?|Die Ägypter|Die Römer|Die Griechen|Die Wikinger|1
Geschichte|Welches Volk hatte Gladiatoren im Kolosseum?|Die Römer|Die Wikinger|Die Ägypter|Die Maya|1
Geschichte|Wie hießen die Krieger aus dem Norden mit den Drachenbooten?|Wikinger|Römer|Ritter|Mongolen|1
Geschichte|Wer erfand den Buchdruck mit beweglichen Buchstaben?|Johannes Gutenberg|Albert Einstein|Karl Benz|Thomas Edison|2
Geschichte|Wer baute das erste Auto mit Benzinmotor?|Carl Benz|Rudolf Diesel|Henry Ford|Gottlieb Dunlop|2
Geschichte|Welche Stadt war einst durch eine Mauer in Ost und West geteilt?|Berlin|München|Hamburg|Dresden|1
Geschichte|In welchem Jahr wurde Deutschland wiedervereinigt?|1990|1989|1961|2000|2
Geschichte|Seit wann gibt es den Euro als Bargeld in Deutschland?|2002|1990|1999|2010|2
Geschichte|Welche Zeit nennt man das „Mittelalter“?|Die Zeit mit Rittern und Burgen|Die Zeit der Dinosaurier|Die Zeit der Raumfahrt|Die Zeit der Handys|1
Geschichte|Wann lebten die Dinosaurier?|Vor vielen Millionen Jahren|Vor 100 Jahren|Vor 1000 Jahren|Vor 10 Jahren|1
Geschichte|Wer war Cleopatra?|Eine Königin von Ägypten|Eine Kaiserin von Rom|Eine griechische Göttin|Eine Piratin|2
Geschichte|Wer war der erste Mensch auf dem Mond?|Neil Armstrong|Buzz Aldrin|Juri Gagarin|Alan Shepard|1
Geschichte|Wer war der erste Mensch im Weltall?|Juri Gagarin|Neil Armstrong|Buzz Aldrin|John Glenn|2
Film & Musik|Wie heißt der Zauberlehrling mit der Blitznarbe?|Harry Potter|Percy Jackson|Tim Struppi|Peter Pan|1
Film & Musik|Wie heißt der grüne Oger im gleichnamigen Film?|Shrek|Hulk|Grinch|Gollum|1
Film & Musik|Wie heißt der Löwe, der im Film „Der König der Löwen“ König wird?|Simba|Mufasa|Scar|Nala|1
Film & Musik|Wie heißt die Eiskönigin im Film „Die Eiskönigin“?|Elsa|Anna|Olaf|Belle|1
Film & Musik|Wie heißt der Schneemann in „Die Eiskönigin“?|Olaf|Kristoff|Sven|Hans|1
Film & Musik|Wie heißt die Prinzessin im Film „Die Schöne und das Biest“?|Belle|Elsa|Aurora|Jasmin|1
Film & Musik|Wie heißt das kleine gelbe Wesen, das in Scharen auftritt, in „Ich – Einfach unverbesserlich“?|Minions|Smurfs|Teletubbies|Sandmännchen|1
Film & Musik|Wie heißt der Roboter im Pixar-Film, der Müll aufräumt?|WALL·E|R2-D2|Baymax|C-3PO|2
Film & Musik|Wie heißt die Hauptfigur im Film „Toy Story“, die ein Cowboy ist?|Woody|Buzz|Rex|Hamm|1
Film & Musik|Wie heißt der Astronaut-Spielzeug-Held in „Toy Story“?|Buzz Lightyear|Woody|Rex|Slinky|1
Film & Musik|Wie heißt der blaue Fisch mit schlechtem Gedächtnis in „Findet Nemo“?|Dorie|Nemo|Marlin|Bruce|1
Film & Musik|Wie heißt das Mädchen, das in ein Wunderland fällt?|Alice|Dorothy|Heidi|Gretel|1
Film & Musik|Wie heißt das Mädchen, das mit Toto in das Land Oz wirbelt?|Dorothy|Alice|Heidi|Pippi|2
Film & Musik|Wie heißt das Mädchen mit den roten Zöpfen und dem Pferd Kleiner Onkel?|Pippi Langstrumpf|Heidi|Lotta|Ronja|1
Film & Musik|Wie heißt das Mädchen in den Bergen mit dem Großvater, dem „Alm-Öhi“?|Heidi|Pippi|Gretel|Ronja|1
Film & Musik|Wie viele Saiten hat eine normale Gitarre?|6|4|8|12|1
Film & Musik|Wie viele Tasten hat ein Klavier?|88|52|66|100|2
Film & Musik|Welches Instrument spielt man mit Schlägeln und es macht „Bum Bum“?|Schlagzeug|Geige|Flöte|Harfe|1
Film & Musik|Welches Instrument hat schwarze und weiße Tasten?|Klavier|Gitarre|Trompete|Geige|1
Film & Musik|Welches Instrument spielt man mit einem Bogen?|Geige|Gitarre|Flöte|Klavier|1
Film & Musik|Wie nennt man eine Person, die ein Lied singt?|Sänger|Maler|Bäcker|Koch|1
Film & Musik|Welches Lied singt man zum Geburtstag?|Happy Birthday|Stille Nacht|Alle meine Entchen|O Tannenbaum|1
Film & Musik|Welches Lied singt man oft zu Weihnachten?|Stille Nacht|Happy Birthday|Alle meine Entchen|Hänschen klein|1
Film & Musik|Wer hat die Zauberflöte komponiert?|Mozart|Bach|Beethoven|Schubert|2
Sport|Wie viele Spieler hat eine Fußballmannschaft auf dem Feld?|11|9|10|12|1
Sport|Wie viele Spieler hat eine Basketballmannschaft auf dem Feld?|5|6|7|11|2
Sport|Wie viele Spieler hat eine Volleyballmannschaft auf dem Feld?|6|5|7|11|2
Sport|Wie nennt man das Ziel, in das man beim Basketball wirft?|Korb|Netz|Kasten|Eimer|1
Sport|Mit welchem Gerät spielt man Tennis?|Schläger|Stock|Keule|Hand|1
Sport|Was zeigt der Schiedsrichter im Fußball bei einem schweren Foul?|Rote Karte|Blaue Karte|Grüne Karte|Weiße Karte|1
Sport|Wie nennt man einen Sportler, der im Tor steht?|Torwart|Stürmer|Trainer|Schiedsrichter|1
Sport|Wo findet Schwimmen statt?|Im Schwimmbad|Auf dem Eis|Im Wald|Auf der Wiese|1
Sport|Was braucht man zum Skifahren?|Ski|Schlittschuhe|Fahrrad|Inliner|1
Sport|Welche Farbe hat die Medaille für den ersten Platz?|Gold|Silber|Bronze|Rot|1
Sport|Wie oft finden die Olympischen Sommerspiele statt?|Alle 4 Jahre|Jedes Jahr|Alle 2 Jahre|Alle 10 Jahre|1
Sport|Welches Land hat die Olympischen Spiele erfunden?|Griechenland|Italien|Frankreich|Ägypten|2
Sport|Wie heißt der Sport, bei dem man auf Pferden reitet und über Hindernisse springt?|Reiten|Segeln|Rudern|Tennis|1
Sport|Wie nennt man den Sport, bei dem man mit einem Schläger und einem kleinen Ball über eine niedrige Tischplatte spielt?|Tischtennis|Tennis|Badminton|Hockey|1
Sport|Auf welchem Untergrund spielt man Eishockey?|Eis|Gras|Sand|Parkett|1
Sport|Was braucht man zum Radfahren?|Fahrrad|Skateboard|Kajak|Pferd|1
Sport|Wie viele Ringe sind im Olympia-Zeichen?|5|4|6|7|1
Sport|Wie heißt der deutsche Fußballverein aus München, der oft Meister wird?|FC Bayern München|Borussia Dortmund|Hamburger SV|Werder Bremen|1
Sport|Wie heißt der Fußballverein aus Dortmund?|Borussia Dortmund|FC Schalke 04|Eintracht Frankfurt|VfB Stuttgart|1
Sport|Was passiert bei einem Elfmeter?|Ein Schuss aufs Tor aus kurzer Entfernung|Ein Einwurf|Ein Anstoß|Ein Eckball|1
Technik & Games|Womit schaut man Filme auf dem Sofa?|Fernseher|Backofen|Kühlschrank|Staubsauger|1
Technik & Games|Womit telefoniert man heute meistens unterwegs?|Handy|Radio|Schreibmaschine|Toaster|1
Technik & Games|Wie nennt man ein Gerät, mit dem man tippen und im Internet surfen kann?|Computer|Mixer|Toaster|Wecker|1
Technik & Games|Womit bewegt man den Zeiger auf dem Computer?|Maus|Tastatur|Bildschirm|Drucker|1
Technik & Games|Womit tippt man Buchstaben am Computer?|Tastatur|Maus|Lautsprecher|Kamera|1
Technik & Games|Was macht ein Drucker?|Er druckt aus|Er singt|Er kocht|Er wäscht|1
Technik & Games|Was ist WLAN?|Drahtloses Internet|Ein Kabel|Ein Spiel|Ein Radio|1
Technik & Games|Wie heißt die Figur im Spiel Minecraft, die explodiert?|Creeper|Zombie|Skelett|Enderman|1
Technik & Games|Wie heißt der blaue Igel, der in Videospielen sehr schnell ist?|Sonic|Mario|Link|Pac-Man|1
Technik & Games|Wie heißt der Klempner mit roter Mütze in einem berühmten Videospiel?|Mario|Luigi|Wario|Link|1
Technik & Games|Wie heißt Marios Bruder in grüner Kleidung?|Luigi|Wario|Toad|Yoshi|1
Technik & Games|Wie heißt das gelbe Pokémon, das Blitze macht?|Pikachu|Glumanda|Bisasam|Schiggy|1
Technik & Games|Wie heißt das Spiel, bei dem man Steine zu Reihen stapelt, damit sie verschwinden?|Tetris|Pac-Man|Snake|Pong|1
Technik & Games|Wie nennt man ein Spiel, das man auf dem Handy spielt?|App|Buch|Brief|Kartenspiel|1
Technik & Games|Wie heißt das beliebte Spiel, in dem man in einer Welt aus Klötzen baut und überlebt?|Minecraft|Tetris|FIFA|Pong|1
Technik & Games|Welches Fahrzeug fährt auf Schienen?|Zug|Bus|Auto|Traktor|1
Technik & Games|Welches Fahrzeug fliegt in der Luft und hat Rotoren?|Hubschrauber|Auto|Zug|Schiff|1
Technik & Games|Womit fährt man unter Wasser?|U-Boot|Bus|Fahrrad|Zug|1
Technik & Games|Wie heißt ein Fahrzeug mit zwei Rädern, bei dem man tritt?|Fahrrad|Auto|Bus|Zug|1
Technik & Games|Was braucht ein Auto zum Fahren (meistens)?|Benzin oder Strom|Wasser|Sand|Salz|1
Technik & Games|Was leuchtet in der Lampe, wenn man den Schalter drückt?|Glühbirne|Schraube|Kabel|Batterie|1
Technik & Games|Wofür braucht man ein Ladekabel?|Zum Laden des Akkus|Zum Kochen|Zum Schneiden|Zum Malen|1
Sprache & Logik|Wie heißt der erste Buchstabe im Alphabet?|A|B|Z|E|1
Sprache & Logik|Wie viele Buchstaben hat das deutsche Alphabet (ohne Umlaute und ß)?|26|24|28|30|1
Sprache & Logik|Welcher Buchstabe kommt nach B?|C|A|D|E|1
Sprache & Logik|Was ist das Gegenteil von „groß“?|Klein|Dick|Lang|Alt|1
Sprache & Logik|Was ist das Gegenteil von „heiß“?|Kalt|Warm|Nass|Hell|1
Sprache & Logik|Was ist das Gegenteil von „hell“?|Dunkel|Laut|Schwer|Klein|1
Sprache & Logik|Was ist das Gegenteil von „laut“?|Leise|Schnell|Dick|Alt|1
Sprache & Logik|Was ist das Gegenteil von „schnell“?|Langsam|Leise|Klein|Kalt|1
Sprache & Logik|Was ist das Gegenteil von „oben“?|Unten|Links|Vorne|Hinten|1
Sprache & Logik|Was ist das Gegenteil von „Tag“?|Nacht|Morgen|Abend|Woche|1
Sprache & Logik|Was ist das Gegenteil von „leicht“ (beim Gewicht)?|Schwer|Dünn|Klein|Kurz|1
Sprache & Logik|Wie heißt die Mehrzahl von „Haus“?|Häuser|Hause|Hausen|Häusern|1
Sprache & Logik|Wie heißt die Mehrzahl von „Kind“?|Kinder|Kinde|Kinds|Kindern|1
Sprache & Logik|Wie heißt die Mehrzahl von „Maus“?|Mäuse|Mause|Mäusen|Mausen|1
Sprache & Logik|Wie heißt die Mehrzahl von „Buch“?|Bücher|Buchs|Büchen|Buche|1
Sprache & Logik|Wie heißt ein Wort, das einen Menschen, ein Tier oder eine Sache nennt?|Nomen|Verb|Adjektiv|Artikel|1
Sprache & Logik|Welches Wort ist ein Verb (Tunwort)?|Laufen|Haus|Blau|Tisch|1
Sprache & Logik|Welches Wort ist ein Adjektiv (Wiewort)?|Schön|Springen|Auto|Hund|1
Sprache & Logik|Was reimt sich auf „Haus“?|Maus|Hund|Tisch|Baum|1
Sprache & Logik|Was reimt sich auf „Katze“?|Tatze|Hund|Maus|Fisch|1
Sprache & Logik|Was ist 5 + 5?|10|55|15|25|1
Sprache & Logik|Was ist 3 × 3?|9|6|12|33|1
Sprache & Logik|Was ist 10 − 4?|6|5|7|14|1
Sprache & Logik|Was ist 20 geteilt durch 4?|5|4|10|16|1
Sprache & Logik|Was ist 7 + 8?|15|14|16|13|1
Sprache & Logik|Was ist 6 × 7?|42|36|48|49|2
Sprache & Logik|Was ist 12 × 12?|144|124|122|156|2
Sprache & Logik|Wie viele Ecken hat ein Dreieck?|3|4|5|6|1
Sprache & Logik|Wie viele Ecken hat ein Quadrat?|4|3|5|6|1
Sprache & Logik|Wie viele Seiten hat ein Sechseck?|6|5|7|8|1
Sprache & Logik|Welche Zahl kommt nach 99?|100|98|101|909|1
Sprache & Logik|Welche Zahl ist größer: 15 oder 51?|51|15|Beide gleich|Keine|1
Sprache & Logik|Was wiegt mehr: ein Kilo Federn oder ein Kilo Steine?|Beides gleich viel|Federn|Steine|Federn, weil sie größer sind|1
Sprache & Logik|Was ist die Hälfte von 50?|25|20|30|10|1
Sprache & Logik|Welche Zahl fehlt: 2, 4, 6, ?, 10?|8|7|9|12|1
Sprache & Logik|Welche Zahl fehlt: 5, 10, 15, ?, 25?|20|18|22|30|1
Comics & Märchen|Wie heißt der Hund von Mickey Mouse?|Pluto|Goofy|Bello|Rex|1
Comics & Märchen|Wie heißt die Freundin von Micky Maus?|Minnie|Daisy|Mia|Lilly|1
Comics & Märchen|Wie heißt der Erpel mit blauer Matrosenjacke, der oft schimpft?|Donald Duck|Dagobert Duck|Daniel Düsentrieb|Gustav Gans|1
Comics & Märchen|Wie heißt der reichste Erpel von Entenhausen?|Dagobert Duck|Donald Duck|Gustav Gans|Onkel Willi|1
Comics & Märchen|Wie heißt der gelbe Schwamm, der in einer Ananas unter dem Meer wohnt?|SpongeBob|Patrick|Thaddäus|Mr. Krabs|1
Comics & Märchen|Wie heißt der rosa Seestern, der SpongeBobs bester Freund ist?|Patrick|Thaddäus|Sandy|Gary|1
Comics & Märchen|Wie heißt der Bär im Dschungelbuch, der gern „Probier’s mal mit Gemütlichkeit“ singt?|Balu|Baghira|Kaa|Shir Khan|1
Comics & Märchen|Wie heißt der Junge im Dschungelbuch?|Mogli|Tarzan|Peter|Tom|1
Comics & Märchen|Wie heißen die Brüder, die Märchen gesammelt haben?|Brüder Grimm|Gebrüder Wright|Brüder Lumière|Gebrüder Warner|1
Comics & Märchen|Was verlor Aschenputtel auf der Treppe?|Einen Schuh|Eine Krone|Einen Handschuh|Einen Ring|1
Comics & Märchen|Mit was stach sich Dornröschen und schlief ein?|Mit einer Spindel|Mit einer Gabel|Mit einem Messer|Mit einer Rose|1
Comics & Märchen|Was gab die böse Königin Schneewittchen zu essen?|Einen vergifteten Apfel|Einen Kuchen|Eine Birne|Ein Brot|1
Comics & Märchen|Wie viele kleine Schweinchen bauen sich im Märchen Häuser?|3|2|4|5|1
Comics & Märchen|Was wird aus dem Frosch, wenn er geküsst wird (im Märchen)?|Ein Prinz|Ein Hase|Ein Hund|Ein Vogel|1
Comics & Märchen|Wie heißt der graue Zauberer in „Der Herr der Ringe“?|Gandalf|Merlin|Dumbledore|Elrond|2
Comics & Märchen|Wie heißt Harry Potters bester Freund?|Ron Weasley|Draco Malfoy|Neville Longbottom|Cedric Diggory|1
Comics & Märchen|Wie heißt die Schule, in die Harry Potter geht?|Hogwarts|Beauxbatons|Durmstrang|Ilvermorny|1
Comics & Märchen|Wie heißt der blaue Superheld mit rotem Umhang und dem „S“ auf der Brust?|Superman|Batman|Flash|Aquaman|1
Comics & Märchen|Was sind die Schlümpfe?|Kleine blaue Wesen|Hasen|Zwerge aus Stein|Roboter|1
Comics & Märchen|Wie heißt der Freund von Biene Maja, ein Grashüpfer?|Flip|Willi|Max|Kurt|2
`;
module.exports = () => RAW.trim().split("\n").map((l) => {
  const p = l.split("|"); if (p.length < 7) return null;
  const [cat, q, a, d1, d2, d3, lv] = p;
  return { cat, q, a: [a], d: [d1, d2, d3], lvl: +lv || 1, type: "text" };
}).filter(Boolean);
