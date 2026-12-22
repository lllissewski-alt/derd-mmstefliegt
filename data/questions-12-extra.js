// Zusätzliche handgeschriebene Fragen mit festen falschen Antworten.
// Zeile: Kategorie|Frage|Richtig|Falsch1|Falsch2|Falsch3|Stufe
const RAW = `
Geografie|Welcher Kontinent ist der kleinste der Erde?|Australien/Ozeanien|Europa|Antarktis|Südamerika|1
Geografie|In welchem Land steht der Eiffelturm?|Frankreich|Belgien|Italien|Spanien|1
Geografie|Welches Meer liegt zwischen Italien und Kroatien?|Adria|Ägäis|Schwarzes Meer|Ostsee|2
Geografie|Wie heißt die Hauptstadt von Kanada?|Ottawa|Toronto|Vancouver|Montreal|2
Geografie|Wie heißt die Hauptstadt von Australien?|Canberra|Sydney|Melbourne|Perth|2
Geografie|Durch welche Stadt fließt die Seine?|Paris|London|Rom|Madrid|1
Geografie|Durch welche Stadt fließt die Themse?|London|Paris|Dublin|Edinburgh|1
Geografie|Welcher Fluss fließt durch Wien?|Donau|Rhein|Elbe|Isar|2
Geografie|Welche Insel gehört zu Spanien und ist bei Urlaubern sehr beliebt?|Mallorca|Kreta|Korsika|Malta|1
Geografie|Auf welcher Insel liegt die Stadt Palermo?|Sizilien|Sardinien|Korsika|Kreta|2
Geografie|Welches Land hat die Form eines Stiefels?|Italien|Spanien|Griechenland|Portugal|1
Geografie|In welchem Land liegt Barcelona?|Spanien|Portugal|Italien|Frankreich|1
Geografie|Welches ist die Hauptstadt von Portugal?|Lissabon|Porto|Madrid|Faro|1
Geografie|Welcher Ozean liegt zwischen Europa und Amerika?|Atlantik|Pazifik|Indischer Ozean|Arktischer Ozean|1
Geografie|Welches Land ist bekannt für Fjorde und Wikinger?|Norwegen|Portugal|Ungarn|Österreich|1
Geografie|Wie heißt der höchste Berg Deutschlands?|Zugspitze|Watzmann|Feldberg|Brocken|2
Geografie|In welchem Bundesland liegt München?|Bayern|Baden-Württemberg|Hessen|Sachsen|1
Geografie|In welchem Bundesland liegt Dresden?|Sachsen|Thüringen|Brandenburg|Sachsen-Anhalt|2
Geografie|Welche deutsche Stadt ist für ihren Dom und das Kölsch bekannt?|Köln|Düsseldorf|Bonn|Aachen|1
Geografie|Welche Stadt ist die Hauptstadt von Brandenburg?|Potsdam|Cottbus|Frankfurt (Oder)|Brandenburg an der Havel|2
Geografie|Welches Land hat die Hauptstadt Wien?|Österreich|Ungarn|Tschechien|Schweiz|1
Geografie|In welchem Land liegt die Stadt Venedig?|Italien|Griechenland|Kroatien|Frankreich|1
Geografie|Welcher Berg ist der höchste der Welt?|Mount Everest|K2|Mont Blanc|Kilimandscharo|1
Geografie|Welches Land liegt im Norden direkt an Deutschland?|Dänemark|Schweden|Niederlande|Polen|1
Geografie|Welches Land hat Warschau als Hauptstadt?|Polen|Tschechien|Ungarn|Slowakei|1
Geografie|Wie heißt die Hauptstadt der Niederlande?|Amsterdam|Den Haag|Rotterdam|Utrecht|2
Geografie|Welcher Wüstenstaat hat die Hauptstadt Riad?|Saudi-Arabien|Irak|Jordanien|Oman|2
Geografie|In welchem Land liegt der Ayers Rock (Uluru)?|Australien|Neuseeland|Südafrika|Indien|1
Geografie|Welches Land ist der Heimatort der Kängurus?|Australien|Neuseeland|Südafrika|Brasilien|1
Wissenschaft|Wie viele Planeten hat unser Sonnensystem?|8|7|9|10|1
Wissenschaft|Wie nennt man Wasser im festen Zustand?|Eis|Dampf|Nebel|Tau|1
Wissenschaft|Welches Organ pumpt das Blut durch den Körper?|Herz|Lunge|Leber|Magen|1
Wissenschaft|Welches Organ nutzt man zum Atmen?|Lunge|Herz|Niere|Milz|1
Wissenschaft|Wie viele Knochen hat ein erwachsener Mensch ungefähr?|206|106|306|406|3
Wissenschaft|Bei wie vielen Grad Celsius gefriert Wasser normalerweise?|0|10|-10|100|1
Wissenschaft|Bei wie vielen Grad Celsius kocht Wasser normalerweise auf Meereshöhe?|100|90|120|80|1
Wissenschaft|Welche Farbe hat Chlorophyll?|Grün|Rot|Gelb|Blau|1
Wissenschaft|Wie heißt der Stern, um den die Erde kreist?|Sonne|Sirius|Polarstern|Mond|1
Wissenschaft|Wie heißt der natürliche Satellit der Erde?|Mond|Mars|Phobos|Titan|1
Wissenschaft|Welches Metall zieht ein Magnet besonders stark an?|Eisen|Gold|Aluminium|Kupfer|1
Wissenschaft|Wie nennt man die Wissenschaft von den Pflanzen?|Botanik|Zoologie|Geologie|Chemie|1
Wissenschaft|Was misst ein Thermometer?|Temperatur|Luftdruck|Windstärke|Luftfeuchtigkeit|1
Wissenschaft|Welches Gas brauchen Feuer und Menschen zum Brennen und Atmen?|Sauerstoff|Stickstoff|Helium|Wasserstoff|1
Wissenschaft|Wie heißt das chemische Symbol für Wasserstoff?|H|W|Ha|Hy|1
Wissenschaft|Wie heißt das chemische Symbol für Sauerstoff?|O|S|Sa|Ox|1
Wissenschaft|Wie heißt das chemische Symbol für Gold?|Au|Go|Ag|Gd|2
Wissenschaft|Wie heißt das chemische Symbol für Silber?|Ag|Si|Au|Sb|2
Wissenschaft|Wie heißt das chemische Symbol für Eisen?|Fe|Ei|Ir|Es|2
Wissenschaft|Wie heißt das chemische Symbol für Natrium?|Na|N|Nt|Ni|2
Wissenschaft|Welche Farbe hat ein Regenbogen oben (außen)?|Rot|Violett|Grün|Blau|2
Wissenschaft|Wie nennt man die Anziehungskraft zwischen Himmelskörpern?|Gravitation|Magnetismus|Reibung|Trägheit|2
Wissenschaft|Wie heißt die Hauptschlagader des Körpers?|Aorta|Hohlvene|Lungenvene|Speiseröhre|3
Wissenschaft|Wie heißt die Einheit der Kraft?|Newton|Joule|Watt|Pascal|2
Wissenschaft|Wie heißt die Einheit der elektrischen Spannung?|Volt|Ampere|Watt|Ohm|2
Wissenschaft|Welches Edelgas füllt oft Luftballons, damit sie schweben?|Helium|Neon|Argon|Sauerstoff|1
Geschichte|In welchem Jahr fiel die Berliner Mauer?|1989|1961|1990|1979|1
Geschichte|In welchem Jahr begann der Zweite Weltkrieg?|1939|1914|1933|1945|1
Geschichte|In welchem Jahr endete der Zweite Weltkrieg in Europa?|1945|1939|1949|1918|1
Geschichte|In welchem Jahr wurde Deutschland wiedervereinigt?|1990|1989|1991|1985|1
Geschichte|Welches Volk baute die Pyramiden von Gizeh?|Ägypter|Römer|Griechen|Perser|1
Geschichte|Welche Stadt zerstörte 79 n. Chr. der Ausbruch des Vesuv?|Pompeji|Rom|Athen|Karthago|2
Geschichte|Wer war der erste Bundeskanzler der Bundesrepublik Deutschland?|Konrad Adenauer|Willy Brandt|Helmut Kohl|Ludwig Erhard|2
Geschichte|Welcher Bundeskanzler führte Deutschland von 1998 bis 2005?|Gerhard Schröder|Helmut Kohl|Angela Merkel|Helmut Schmidt|2
Geschichte|Wer war von 2005 bis 2021 Bundeskanzlerin?|Angela Merkel|Annalena Baerbock|Ursula von der Leyen|Heidi Klum|1
Geschichte|Welcher Kaiser ließ die Chinesische Mauer verbinden (erster Kaiser Chinas)?|Qin Shihuangdi|Kublai Khan|Puyi|Mao Zedong|3
Geschichte|Wer überquerte 1927 als Erster allein den Atlantik im Flugzeug?|Charles Lindbergh|Amelia Earhart|Otto Lilienthal|Howard Hughes|3
Geschichte|Wer erfand um 1450 in Europa den Buchdruck mit beweglichen Lettern?|Johannes Gutenberg|Martin Luther|Albrecht Dürer|Leonardo da Vinci|2
Geschichte|Wer entdeckte 1928 das Penicillin?|Alexander Fleming|Louis Pasteur|Robert Koch|Marie Curie|2
Geschichte|Welche Stadt war im Altertum das Zentrum des Römischen Reiches?|Rom|Athen|Konstantinopel|Karthago|1
Geschichte|Wie nannte man die Kaiser im alten Ägypten?|Pharaonen|Sultane|Zaren|Kalifen|1
Geschichte|Wer war Julius Cäsar?|Römischer Feldherr und Politiker|Griechischer Philosoph|Ägyptischer Pharao|Persischer König|2
Geschichte|Welche Epoche folgt auf die Steinzeit?|Bronzezeit|Eiszeit|Neuzeit|Renaissance|2
Geschichte|Welcher Sturm auf ein Gefängnis in Paris gilt als Beginn der Französischen Revolution?|Sturm auf die Bastille|Sturm auf den Louvre|Sturm auf Versailles|Sturm auf Notre-Dame|2
Geschichte|Wer war „Der Sonnenkönig“?|Ludwig XIV.|Napoleon|Ludwig XVI.|Karl der Große|2
Film & Musik|Welche Band sang „We Will Rock You“?|Queen|The Beatles|ABBA|Oasis|1
Film & Musik|Wie heißt der Zeichentrickfilm über die Eisprinzessin Elsa?|Die Eiskönigin|Vaiana|Rapunzel|Arielle|1
Film & Musik|Welcher Sänger ist als „King of Pop“ bekannt?|Michael Jackson|Elvis Presley|Prince|Justin Bieber|1
Film & Musik|Wer spielt in „Pirates of the Caribbean“ den Captain Jack Sparrow?|Johnny Depp|Orlando Bloom|Brad Pitt|Tom Cruise|1
Film & Musik|In welchem Film kommt die Figur Simba vor?|Der König der Löwen|Madagascar|Das Dschungelbuch|Bambi|1
Film & Musik|Wie heißt der Film über den Zauberlehrling mit der Narbe auf der Stirn?|Harry Potter|Percy Jackson|Der Hobbit|Eragon|1
Film & Musik|Wie viele Saiten hat eine klassische Geige?|4|6|3|5|2
Film & Musik|Wie viele Saiten hat eine normale Gitarre?|6|4|8|12|1
Film & Musik|Wie viele Tasten hat ein Klavier normalerweise?|88|66|100|76|3
Film & Musik|Welcher Komponist wurde im Alter taub und schrieb trotzdem die 9. Sinfonie?|Beethoven|Mozart|Bach|Wagner|1
Film & Musik|Welcher Film erzählt von einem Mädchen im Land der Hexen und Munchkins mit roten Schuhen?|Der Zauberer von Oz|Alice im Wunderland|Mary Poppins|Peter Pan|2
Film & Musik|Welches Tier ist Nemo in „Findet Nemo“?|Clownfisch|Hai|Delfin|Schildkröte|1
Film & Musik|Welche Sängerin hatte den Hit „Shake It Off“?|Taylor Swift|Adele|Rihanna|Katy Perry|1
Film & Musik|Welcher Sänger hatte den Hit „Shape of You“?|Ed Sheeran|Justin Bieber|Bruno Mars|Harry Styles|1
Film & Musik|Wie heißt die Hauptfigur in „Shrek“, die ein grüner Oger ist?|Shrek|Fiona|Esel|Lord Farquaad|1
Film & Musik|Welcher Regisseur drehte „Jurassic Park“ und „E.T.“?|Steven Spielberg|George Lucas|James Cameron|Tim Burton|2
Film & Musik|Welcher Regisseur drehte „Titanic“ und „Avatar“?|James Cameron|Steven Spielberg|Ridley Scott|Peter Jackson|2
Film & Musik|Welche Band sang „Bohemian Rhapsody“?|Queen|Led Zeppelin|Pink Floyd|The Who|1
Film & Musik|Welcher Rapper veröffentlichte „Lose Yourself“?|Eminem|Jay-Z|Drake|Snoop Dogg|2
Film & Musik|Wie heißt das Musical über den Löwen auf der Bühne mit Elton-John-Songs?|Der König der Löwen|Tarzan|Mamma Mia|Hair|2
Sport|Wie viele Spieler hat eine Fußballmannschaft auf dem Feld?|11|10|9|12|1
Sport|Wie lang dauert ein normales Fußballspiel ohne Nachspielzeit?|90 Minuten|60 Minuten|80 Minuten|100 Minuten|1
Sport|Wie viele Ringe hat das Olympia-Symbol?|5|4|6|7|1
Sport|In welcher Sportart gewinnt man Wimbledon?|Tennis|Golf|Cricket|Rugby|1
Sport|Aus wie vielen Spielern besteht ein Basketballteam auf dem Feld?|5|6|7|4|2
Sport|Wie viele Spieler stehen beim Volleyball pro Team auf dem Feld?|6|5|7|8|2
Sport|Wie lang ist ein Marathon ungefähr?|42 Kilometer|21 Kilometer|50 Kilometer|35 Kilometer|2
Sport|Welche Farbe hat die Karte für eine Verwarnung beim Fußball?|Gelb|Rot|Grün|Blau|1
Sport|Welcher Verein ist aus Dortmund?|Borussia Dortmund|FC Schalke 04|Bayer Leverkusen|VfB Stuttgart|1
Sport|Welcher Verein spielt in Gelsenkirchen?|FC Schalke 04|Borussia Dortmund|VfL Bochum|Fortuna Düsseldorf|2
Sport|Aus welcher Stadt kommt der Verein Werder?|Bremen|Hamburg|Hannover|Kiel|2
Sport|In welcher Stadt spielt der FC St. Pauli?|Hamburg|Bremen|Kiel|Rostock|2
Sport|In welchem Land fand die Fußball-WM 2014 statt?|Brasilien|Russland|Südafrika|Katar|2
Sport|In welchem Land fand die Fußball-WM 2022 statt?|Katar|Russland|Brasilien|Frankreich|2
Sport|Welche Nation gewann die WM 2018?|Frankreich|Kroatien|Deutschland|Brasilien|2
Sport|Wie heißt die Sportart mit Schläger, Netz und einem gelben Filzball?|Tennis|Badminton|Squash|Tischtennis|1
Sport|Wie nennt man die Sportart, bei der man mit einem Bogen auf eine Scheibe schießt?|Bogenschießen|Dart|Fechten|Sportschießen|1
Sport|Wie nennt man den Sport, bei dem man von einer hohen Plattform ins Wasser springt?|Turmspringen|Freistilschwimmen|Wasserball|Synchronschwimmen|2
Sport|Welcher Läufer ist als „Blitz“ bekannt?|Usain Bolt|Carl Lewis|Justin Gatlin|Tyson Gay|1
Sport|Wie viele Punkte zählt ein Touchdown im American Football?|6|3|7|5|3
Sprache & Logik|Was kommt als Nächstes: 2, 4, 6, 8, …?|10|9|12|11|1
Sprache & Logik|Was kommt als Nächstes: 1, 3, 5, 7, …?|9|8|10|11|1
Sprache & Logik|Was kommt als Nächstes: 5, 10, 15, 20, …?|25|30|22|24|1
Sprache & Logik|Was kommt als Nächstes: 1, 2, 4, 8, …?|16|12|14|10|2
Sprache & Logik|Wie viele Minuten hat eine Stunde?|60|100|30|120|1
Sprache & Logik|Wie viele Sekunden hat eine Minute?|60|100|30|120|1
Sprache & Logik|Wie viele Tage hat eine Woche?|7|5|6|8|1
Sprache & Logik|Wie viele Monate hat ein Jahr?|12|10|11|13|1
Sprache & Logik|Welcher Monat ist der kürzeste?|Februar|Januar|April|Juni|1
Sprache & Logik|Wie viele Ecken hat ein Würfel?|8|6|12|4|2
Sprache & Logik|Wie viele Kanten hat ein Würfel?|12|8|6|10|3
Sprache & Logik|Wie viele Seiten hat ein Sechseck?|6|5|8|7|1
Sprache & Logik|Was ist größer: 0,5 oder 0,25?|0,5|0,25|Gleich groß|Nicht vergleichbar|1
Sprache & Logik|Wie viel ist die Hälfte von 150?|75|50|65|70|1
Sprache & Logik|Wie viel ist ein Viertel von 200?|50|25|40|100|1
Sprache & Logik|Wie viel sind 7 mal 8?|56|54|58|48|1
Sprache & Logik|Wie viel sind 9 mal 9?|81|72|99|90|1
Sprache & Logik|Wie viel sind 12 mal 12?|144|124|122|132|2
Sprache & Logik|Wie viel ist die Wurzel aus 81?|9|8|7|11|2
Sprache & Logik|Welches Wort ist ein Nomen?|Tisch|laufen|schnell|und|1
Sprache & Logik|Welches Wort ist ein Verb?|laufen|Tisch|schnell|und|1
Sprache & Logik|Welches Wort ist ein Adjektiv?|schnell|laufen|Tisch|und|1
Sprache & Logik|Wie heißt die Mehrzahl von „Apfel“?|Äpfel|Apfels|Apfeln|Apfele|1
Sprache & Logik|Wie heißt das Gegenteil von „oben“?|unten|links|hinten|draußen|1
Sprache & Logik|Wie heißt das Gegenteil von „heiß“?|kalt|nass|trocken|warm|1
Sprache & Logik|Wie heißt das Gegenteil von „groß“?|klein|dick|lang|kurz|1
Natur & Tiere|Welches Tier bellt?|Hund|Katze|Pferd|Kuh|1
Natur & Tiere|Welches Tier macht „Muh“?|Kuh|Pferd|Schaf|Schwein|1
Natur & Tiere|Welches Tier macht „Miau“?|Katze|Hund|Maus|Hase|1
Natur & Tiere|Welches Tier ist das größte Landtier?|Elefant|Giraffe|Nashorn|Bär|1
Natur & Tiere|Welches Tier ist das schnellste Landtier?|Gepard|Löwe|Pferd|Antilope|1
Natur & Tiere|Wie viele Beine hat eine Spinne?|8|6|10|4|1
Natur & Tiere|Wie viele Beine hat ein Insekt?|6|8|4|10|1
Natur & Tiere|Welches Tier legt Eier?|Huhn|Kuh|Schaf|Hase|1
Natur & Tiere|Welcher Vogel kann nicht fliegen und lebt in der Antarktis?|Pinguin|Möwe|Albatros|Strauß|1
Natur & Tiere|Welches Tier ist der „König der Tiere“?|Löwe|Tiger|Bär|Wolf|1
Natur & Tiere|Welches Tier hat einen langen Hals und lebt in Afrika?|Giraffe|Elefant|Nashorn|Zebra|1
Natur & Tiere|Welches Tier ist als „Meister Lampe“ bekannt?|Hase|Fuchs|Dachs|Igel|2
Natur & Tiere|Welches Tier ist als „Reineke“ in Fabeln bekannt?|Fuchs|Wolf|Bär|Hase|3
Natur & Tiere|Wovon ernährt sich ein Koala?|Eukalyptus|Bambus|Gras|Früchten|2
Natur & Tiere|Wie nennt man das Junge einer Katze?|Kätzchen|Welpe|Fohlen|Küken|1
Natur & Tiere|Wie nennt man das Junge eines Hundes?|Welpe|Kitz|Lamm|Fohlen|1
Natur & Tiere|Wie nennt man das Junge einer Kuh?|Kalb|Ferkel|Lamm|Fohlen|1
Natur & Tiere|Wie nennt man das Junge eines Frosches?|Kaulquappe|Raupe|Welpe|Kitz|1
Natur & Tiere|Welches Tier schwimmt im Meer und hat acht Arme?|Oktopus|Seestern|Qualle|Hai|1
Natur & Tiere|Welcher Baum hat Nadeln und wird zu Weihnachten geschmückt?|Tanne|Eiche|Birke|Linde|1
Natur & Tiere|Welche Blume ist das Symbol der Niederlande?|Tulpe|Rose|Lilie|Sonnenblume|1
Natur & Tiere|Welches Tier gibt uns Wolle?|Schaf|Kuh|Schwein|Pferd|1
Essen & Trinken|Aus welchem Land stammt Sushi?|Japan|China|Thailand|Korea|1
Essen & Trinken|Aus welchem Land stammt die Pizza?|Italien|Griechenland|Spanien|Frankreich|1
Essen & Trinken|Aus welchem Land stammt der Gouda?|Niederlande|Deutschland|Schweiz|Frankreich|1
Essen & Trinken|Aus welchem Land stammt der Camembert?|Frankreich|Italien|Schweiz|Belgien|2
Essen & Trinken|Aus welchem Land stammt Paella?|Spanien|Mexiko|Italien|Portugal|1
Essen & Trinken|Aus welchem Land stammen Tacos?|Mexiko|Spanien|Argentinien|Kuba|1
Essen & Trinken|Aus welcher Frucht wird Apfelsaft gemacht?|Apfel|Birne|Quitte|Pflaume|1
Essen & Trinken|Welches Getränk wird aus Hopfen und Malz gebraut?|Bier|Wein|Saft|Limonade|1
Essen & Trinken|Welches Gemüse ist orange und gut für die Augen?|Karotte|Gurke|Zucchini|Brokkoli|1
Essen & Trinken|Welches Obst ist gelb und krumm?|Banane|Zitrone|Ananas|Mango|1
Essen & Trinken|Welche Frucht ist außen grün und innen rot mit schwarzen Kernen?|Wassermelone|Kiwi|Avocado|Honigmelone|1
Essen & Trinken|Welches Gewürz ist weiß und wird zum Würzen von Suppen genutzt?|Salz|Zucker|Mehl|Backpulver|1
Essen & Trinken|Woraus macht man Pommes frites?|Kartoffeln|Reis|Karotten|Mais|1
Essen & Trinken|Woraus besteht Brot hauptsächlich?|Mehl|Zucker|Reis|Salz|1
Essen & Trinken|Wie heißt die italienische Nudelsorte in langen dünnen Fäden?|Spaghetti|Penne|Farfalle|Lasagne|1
Essen & Trinken|Wie heißt der Wurstklassiker in Brötchen aus den USA?|Hotdog|Burger|Sandwich|Wrap|1
Essen & Trinken|Welches Getränk ist schwarz und enthält Koffein, wird oft morgens getrunken?|Kaffee|Tee|Kakao|Cola|1
Essen & Trinken|Welches Getränk ist in Deutschland als „Spezi“ bekannt (Mix aus Cola und …)?|Orangenlimonade|Apfelsaft|Zitronenlimonade|Bier|2
Essen & Trinken|Woraus wird Käse hergestellt?|Milch|Mehl|Soja|Eiern|1
Essen & Trinken|Was braucht man zum Backen, damit ein Kuchen locker wird?|Backpulver|Zucker|Salz|Mehl|1
Technik & Games|Wie heißt die Prinzessin aus „The Legend of Zelda“?|Zelda|Link|Peach|Samus|1
Technik & Games|Wie heißt das Spiel, in dem man Blöcke baut und Creeper trifft?|Minecraft|Roblox|Terraria|Fortnite|1
Technik & Games|Wie heißt die Spielkonsole von Sony?|PlayStation|Xbox|Switch|Wii|1
Technik & Games|Wie heißt die Spielkonsole von Microsoft?|Xbox|PlayStation|Switch|Wii|1
Technik & Games|Welche Firma stellt das iPhone her?|Apple|Samsung|Google|Huawei|1
Technik & Games|Welche Firma stellt Galaxy-Smartphones her?|Samsung|Apple|Sony|Nokia|1
Technik & Games|Wofür steht die Abkürzung USB?|Universal Serial Bus|United System Board|Ultra Speed Byte|Universal Storage Box|2
Technik & Games|Wofür steht WLAN?|Wireless Local Area Network|Wide Line Access Net|Wired Local Area Node|Web Link And Network|2
Technik & Games|Wofür steht die Abkürzung KI?|Künstliche Intelligenz|Kleine Informatik|Kluge Internet-Idee|Kabel-Internet|1
Technik & Games|Wie heißt die Suchmaschine mit dem bunten Namen G-o-o-g-l-e?|Google|Bing|Yahoo|Ecosia|1
Technik & Games|Mit welcher Taste schaltet man bei der Tastatur Großbuchstaben ein?|Umschalttaste (Shift)|Leertaste|Eingabetaste|Escape|1
Technik & Games|Welche Spielfigur frisst in Pac-Man Punkte und Geister?|Pac-Man|Sonic|Mario|Kirby|1
Technik & Games|Wie heißt der rote Vogel-Held in einem Handyspiel, der Schweine jagt?|Angry Birds|Flappy Bird|Subway Surfers|Temple Run|2
Technik & Games|Wie heißt der Spielstil „Alle gegen alle, nur einer bleibt übrig“?|Battle Royale|Tower Defense|Rennspiel|Aufbauspiel|2
Technik & Games|Wie nennt man ein Spiel, das man im Internet mit anderen spielt?|Online-Spiel|Offline-Spiel|Kartenspiel|Brettspiel|1
Technik & Games|Wie heißt das Spiel mit Raumschiff-Crew und Verrätern (Impostor)?|Among Us|Fall Guys|Roblox|Brawl Stars|2
Technik & Games|Was ist ein Passwort?|Geheimes Wort zum Anmelden|Name eines Spiels|Teil einer Tastatur|Art von Virus|1
Technik & Games|Welches Gerät misst man in Megapixel?|Kamera|Lautsprecher|Akku|Bildschirmhalterung|2
Comics & Märchen|Wie heißt das Märchenmädchen mit dem roten Umhang, das dem Wolf begegnet?|Rotkäppchen|Schneewittchen|Aschenputtel|Rapunzel|1
Comics & Märchen|Wie viele Zwerge hat Schneewittchen?|7|5|9|12|1
Comics & Märchen|Wie heißt das Mädchen mit dem sehr langen Haar im Turm?|Rapunzel|Aschenputtel|Dornröschen|Gretel|1
Comics & Märchen|Wie lange schläft Dornröschen?|100 Jahre|10 Jahre|50 Jahre|1 Jahr|1
Comics & Märchen|Wie viele Bremer Stadtmusikanten gibt es?|4|3|5|6|2
Comics & Märchen|Wer wohnt in einem Pfefferkuchenhaus und lockt Kinder an?|Hexe|Riese|Zwerg|Fee|1
Comics & Märchen|Wie heißt der Schurke mit dem Haken in „Peter Pan“?|Käpt’n Hook|Blackbeard|Käpt’n Iglo|Long John Silver|1
Comics & Märchen|Wie heißt der kleine Junge, der nicht erwachsen werden will?|Peter Pan|Pinocchio|Oliver Twist|Tom Sawyer|1
Comics & Märchen|Wessen Nase wächst, wenn er lügt?|Pinocchio|Peter Pan|Hänsel|Aladdin|1
Comics & Märchen|Wie heißt der Superheld mit dem Schild und dem Stern?|Captain America|Iron Man|Thor|Hulk|1
Comics & Märchen|Wie heißt der Superheld, der im Netz zwischen Hochhäusern schwingt?|Spider-Man|Batman|Superman|Flash|1
Comics & Märchen|Wie heißt der grüne Superheld, der eigentlich Bruce Banner ist?|Hulk|Thor|Hawkeye|Ant-Man|1
Comics & Märchen|Wie heißt der dunkle Ritter von Gotham?|Batman|Superman|Daredevil|Green Lantern|1
Comics & Märchen|Wie heißt die Amazone mit dem Lasso der Wahrheit?|Wonder Woman|Supergirl|Catwoman|Batgirl|2
Comics & Märchen|Wie heißt die Katze, die Montage hasst und Lasagne liebt?|Garfield|Tom|Felix|Kater Karlo|1
Comics & Märchen|Wie heißt die Maus, die ständig von Kater Tom gejagt wird?|Jerry|Micky|Speedy|Stuart|1
Comics & Märchen|Wie heißt der Vater der gelben Familie aus Springfield?|Homer Simpson|Peter Griffin|Fred Feuerstein|Stan Smith|1
Comics & Märchen|Wie heißt der Vater der Familie Feuerstein?|Fred|Barney|Wilma|Dino|2
Comics & Märchen|Wie heißt der Kapitän mit der Spinatdose?|Popeye|Käpt’n Blaubär|Jack Sparrow|Käpt’n Iglo|2
`;
module.exports = () => RAW.trim().split("\n").map((l) => {
  const p = l.split("|"); if (p.length < 7) return null;
  const [cat, q, a, d1, d2, d3, lv] = p;
  return { cat, q, a: [a], d: [d1, d2, d3], lvl: +lv || 2, type: "text" };
}).filter(Boolean);
