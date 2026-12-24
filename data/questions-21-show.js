// Fragen im Stil von „Der Dümmste fliegt“: kurz, offen, eine klare Antwort, viel Alltag. Alle Fragen selbst formuliert.
// Zeile: Thema|Frage|Richtig;weitere richtige|falsch|falsch|falsch|Stufe     (die falschen braucht nur der Modus mit 4 Knöpfen)
const K = { L: "Sprache & Logik", W: "Wissenschaft", N: "Natur & Tiere", G: "Geografie", H: "Geschichte", E: "Essen & Trinken", S: "Sport", F: "Film & Musik", T: "Technik & Games", C: "Comics & Märchen", P: "Promis & Streamer" };
const RAW = `
L|Wie viele Ecken hat ein Stoppschild?|8|6|4|10|1
L|Wie viele Beine haben drei Spinnen zusammen?|24|18|12|30|1
L|Wie viele Beine haben zwei Hunde und ein Huhn zusammen?|10|8|12|6|1
L|Wie viele Minuten hat ein ganzer Tag?|1440|1200|2400|3600|2
L|Wie viele Stunden hat eine Woche?|168|144|120|240|2
L|Wie viele Sekunden stecken in einer Stunde?|3600|360|6000|1440|2
L|Wie viele Monate im Jahr haben 31 Tage?|7|6|5|8|2
L|Wie viele Monate haben mindestens 28 Tage?|12;alle|1|11|7|2
L|Wie viele Wochentage enden auf „tag“?|6|7|5|4|1
L|Wie viele Tage hat ein Schaltjahr?|366|365|364|367|1
L|In welchem Monat gibt es alle vier Jahre einen Tag mehr?|Februar|Januar|März|Dezember|1
L|Wie viele Monate hat ein Quartal?|3|4|6|2|1
L|Wie viele Nullen hat eine Million?|6|5|7|9|1
L|Wie viele Nullen hat eine Milliarde?|9|6|8|12|2
L|Wie viele Nullen hat im Deutschen eine Billion?|12|9|10|15|2
L|Wie viele Buchstaben hat das deutsche Alphabet ohne Umlaute und ß?|26|24|28|30|1
L|Wie nennt man das Alphabet nach seinen ersten drei Buchstaben?|ABC|XYZ|AEI|DEF|1
L|Was ist die Quersumme von 2027?|11|9|13|20|2
L|Wie viel Prozent sind ein Viertel?|25|40|20|75|1
L|Wie viel Prozent sind ein Fünftel?|20|25|5|15|1
L|Welche Zahl ergibt mit sich selbst multipliziert 144?|12|14|11|72|2
L|Wie nennt man das Ergebnis einer Addition?|Summe|Differenz|Produkt|Quotient|2
L|Wie nennt man das Ergebnis einer Multiplikation?|Produkt|Summe|Quotient|Differenz|2
L|Wie nennt man das Ergebnis einer Division?|Quotient|Produkt|Summe|Differenz|2
L|Wie nennt man das Ergebnis einer Subtraktion?|Differenz|Summe|Produkt|Quotient|2
L|Wie heißt bei einem Bruch die Zahl unter dem Strich?|Nenner|Zähler|Teiler|Faktor|2
L|Wie nennt man einen Winkel mit genau 90 Grad?|rechter Winkel;rechter|spitzer Winkel|stumpfer Winkel|gerader Winkel|1
L|Wie groß ist die Summe aller Winkel in einem Dreieck?|180 Grad;180|90 Grad|360 Grad|270 Grad|2
L|Wie viele Flächen hat ein normaler Würfel?|6|8|12|4|1
L|Wie viele Augen hat ein normaler Spielwürfel insgesamt?|21|18|24|36|3
L|Was ergeben die gegenüberliegenden Seiten eines Spielwürfels zusammen?|7|6|8|10|2
L|Was ist das Gegenteil von horizontal?|vertikal;senkrecht|diagonal|parallel|waagerecht|1
L|Was ist das Gegenteil von digital?|analog|virtuell|manuell|elektronisch|1
L|Was ist das Gegenteil von Import?|Export|Transport|Report|Zoll|1
L|Was ist das Gegenteil eines Synonyms?|Antonym|Homonym|Pseudonym|Akronym|2
L|Was ist das Gegenteil eines Optimisten?|Pessimist|Realist|Egoist|Idealist|1
L|Was ist das Gegenteil von Ebbe?|Flut|Sturm|Welle|Strand|1
L|Was ist das Gegenteil von Theorie?|Praxis|Idee|These|Logik|1
L|Was ist das Gegenteil von abstrakt?|konkret|modern|kompliziert|bunt|2
L|Was ist das Gegenteil von introvertiert?|extrovertiert;extravertiert|depressiv|sensibel|arrogant|2
L|Was ist das Gegenteil von Angebot in der Wirtschaft?|Nachfrage|Verkauf|Rabatt|Preis|2
L|Was ist die Mehrzahl von Kaktus?|Kakteen|Kaktusse|Kakti|Kaktanten|1
L|Was ist die Mehrzahl von Globus?|Globen;Globusse|Globi|Globaten|Globanten|2
L|Was ist die Mehrzahl von Lexikon?|Lexika;Lexiken|Lexikone|Lexikanten|Lexiki|2
L|Was ist die Mehrzahl von Praktikum?|Praktika|Praktikas|Praktikums|Praktiken|2
L|Wie viele Buchstaben hat das Wort Banane?|6|5|7|8|1
L|Wie viele Buchstaben hat das Wort Kraftfahrzeug?|13|12|14|11|2
L|Wie viele Silben hat das Wort Schokolade?|4|3|5|6|1
L|Wie viele Silben hat das Wort Universität?|5|4|6|3|2
L|Wie oft kommt der Buchstabe S im Wort Mississippi vor?|4|3|2|5|1
L|Heute ist Mittwoch. Welcher Tag ist in drei Tagen?|Samstag|Freitag|Sonntag|Donnerstag|1
L|Vorgestern war Montag. Welcher Tag ist morgen?|Donnerstag|Mittwoch|Freitag|Dienstag|2
L|Welcher Mann wird kleiner, wenn die Sonne scheint?|Schneemann|Strohmann|Weihnachtsmann|Hampelmann|1
L|Welche Uhr zeigt nachts keine Zeit an?|Sonnenuhr|Sanduhr|Kuckucksuhr|Wanduhr|1
L|Welcher Hahn kann nicht krähen?|Wasserhahn;Zapfhahn;Wetterhahn|Truthahn|Auerhahn|Gockelhahn|1
L|Welche Birne kann man nicht essen?|Glühbirne|Williams Christ|Kochbirne|Nashi-Birne|1
L|Welcher Stuhl hat keine Beine und fährt rauf und runter?|Fahrstuhl|Rollstuhl|Liegestuhl|Schaukelstuhl|1
L|Welcher Schlüssel steht am Anfang jeder Notenzeile?|Violinschlüssel;Notenschlüssel;Bassschlüssel|Schraubenschlüssel|Generalschlüssel|Autoschlüssel|2
L|Welche Brille trägt man nie auf der Nase?|Klobrille;Toilettenbrille|Skibrille|Lesebrille|Taucherbrille|1
L|Welcher Peter lässt sich nicht die Haare schneiden?|Struwwelpeter|Schwarzer Peter|Petersilie|Peter Pan|2
L|Wer freut sich, wenn zwei sich streiten?|der Dritte;Dritte|der Vierte|der Erste|der Klügere|1
L|Wer nicht hören will, muss was?|fühlen|sehen|gehen|schweigen|1
L|Von wo ist noch kein Meister gefallen?|vom Himmel;Himmel|vom Baum|vom Dach|vom Pferd|1
L|Was kommt nach dem Regen, wenn man dem Sprichwort glaubt?|Sonnenschein;Sonne|Schnee|Wind|Gewitter|1
L|Was hat man im Mund, wenn man früh aufsteht?|Gold|Silber|Honig|Zahnpasta|1
L|Was soll man nicht vor dem Abend loben?|den Tag;Tag|den Morgen|das Wetter|den Koch|1
L|Welchen Haushaltsgegenstand frisst man sprichwörtlich, wenn man etwas nicht glaubt?|Besen|Eimer|Teller|Löffel|1
L|Was hat man sprichwörtlich im Keller, wenn man etwas verheimlicht?|Leichen;Leiche|Mäuse|Geld|Kohlen|1
L|Was wirft man sprichwörtlich ins Korn, wenn man aufgibt?|die Flinte;Flinte|den Hut|das Handtuch|die Sense|1
L|Welches Tier kauft man sprichwörtlich im Sack, wenn man nicht genau hinsieht?|Katze|Hund|Huhn|Hase|1
L|Welches Tier bindet man jemandem auf, wenn man ihn anlügt?|Bär;Bären|Wolf|Esel|Affe|1
L|Welches große Tier macht man sprichwörtlich aus einer Mücke?|Elefant;Elefanten|Wal|Giraffe|Nashorn|1
L|Welches Gewürz wächst dort, wohin man lästige Leute wünscht?|Pfeffer|Zimt|Salz|Curry|2
L|Mit welchem Fragewort fragt man nach dem Genitiv?|Wessen|Wem|Wen|Wer|1
L|Mit welchem Fragewort fragt man nach dem Dativ?|Wem|Wen|Wessen|Wer|1
L|Wie heißt der zweite Fall in der deutschen Grammatik?|Genitiv|Dativ|Akkusativ|Nominativ|2
L|Wie heißt der vierte Fall in der deutschen Grammatik?|Akkusativ|Dativ|Genitiv|Nominativ|2
L|Wie lautet die erste Steigerung von „gut“?|besser|guter|am besten|bestens|1
L|Wie lautet die einfache Vergangenheit von „ich gehe“?|ich ging;ging|ich gehte|ich gang|ich bin gegangen|1
L|Wie nennt man ein Wort, das vorwärts und rückwärts gleich gelesen wird?|Palindrom|Anagramm|Synonym|Metapher|2
L|Wie nennt man Wörter, die eine Tätigkeit ausdrücken?|Verben;Verb;Tunwörter;Tuwörter|Adjektive|Nomen|Artikel|1
L|Wie nennt man die Buchstaben A, E, I, O und U?|Vokale;Vokal;Selbstlaute|Konsonanten|Umlaute|Silben|1
L|Wie nennt man eine Folge aus gleichen Anfangslauten wie bei „Fischers Fritz fischt“?|Alliteration;Stabreim|Metapher|Ironie|Reimschema|3
L|Wie nennt man eine Übertreibung als Stilmittel?|Hyperbel|Metapher|Ellipse|Anapher|3
L|Was bedeutet „Ciao“ auf Deutsch?|Tschüss;Hallo;Auf Wiedersehen|Danke|Bitte|Entschuldigung|1
L|Was bedeutet „Gracias“ auf Deutsch?|Danke|Bitte|Hallo|Tschüss|1
L|Was bedeutet das spanische Wort „Amigo“?|Freund|Bruder|Feind|Chef|1
L|Wie sagt man „Liebe“ auf Italienisch?|Amore|Ciao|Bella|Vita|1
L|Wie sagt man „Ja“ auf Russisch?|Da|Njet|Si|Oui|1
L|Was bedeutet das lateinische „Carpe diem“?|Nutze den Tag|Lebe wohl|Friede sei mit dir|Eile mit Weile|2
L|Was heißt „übermorgen“ auf Englisch?|the day after tomorrow|the day before yesterday|over morning|next morning|2
L|Welches Hobby heißt übersetzt „leeres Orchester“?|Karaoke|Origami|Manga|Sudoku|3
L|Wie heißt das Rätsel, bei dem man ein Feld aus 9 mal 9 Kästchen mit Zahlen füllt?|Sudoku|Bingo|Kreuzworträtsel|Domino|1
L|Wie nennt man eine Zahl, die nur durch 1 und sich selbst teilbar ist?|Primzahl|Quadratzahl|Bruchzahl|Dezimalzahl|1
L|Wie nennt man den Tag vor dem Wochenende, wenn der Donnerstag ein Feiertag ist?|Brückentag|Freudentag|Ruhetag|Schalttag|1
W|Wie viele Zähne hat ein Erwachsener normalerweise, Weisheitszähne mitgezählt?|32|28|30|36|1
W|Wie viele Zähne hat ein vollständiges Milchgebiss?|20|24|28|16|2
W|Welches ist das größte Organ des Menschen?|Haut|Leber|Lunge|Herz|1
W|Wie heißt der längste Knochen im menschlichen Körper?|Oberschenkelknochen;Femur;Oberschenkel|Schienbein|Oberarmknochen|Wirbelsäule|2
W|Wo im Körper sitzt der Steigbügel?|im Ohr;Ohr;Mittelohr;Innenohr|im Knie|in der Hand|im Fuß|2
W|In welchem Organ sitzt der Gleichgewichtssinn?|im Ohr;Ohr;Innenohr|im Auge|in der Nase|im Magen|2
W|Welches Organ produziert Insulin?|Bauchspeicheldrüse;Pankreas|Leber|Niere|Milz|2
W|Welche Organe filtern unser Blut und bilden Urin?|Nieren;Niere|Lungen|Leber|Milz|1
W|Welcher Muskel ist für den Schluckauf verantwortlich?|Zwerchfell|Herz|Bizeps|Kiefermuskel|2
W|Wie heißt der farbige Ring im Auge?|Iris;Regenbogenhaut|Pupille|Netzhaut|Linse|2
W|Wie heißt die Hauptschlagader mit Fachbegriff?|Aorta|Vene|Arterie|Kapillare|2
W|Welches Vitamin bildet der Körper mit Hilfe von Sonnenlicht?|Vitamin D;D|Vitamin C|Vitamin A|Vitamin B12|1
W|Welches Vitamin fehlt bei der Seefahrerkrankheit Skorbut?|Vitamin C;C|Vitamin D|Vitamin K|Vitamin E|2
W|Welches Hormon macht uns abends müde?|Melatonin|Adrenalin|Insulin|Testosteron|2
W|Welches Hormon schießt bei Stress und Gefahr ins Blut?|Adrenalin|Melatonin|Insulin|Östrogen|2
W|Wie viele Chromosomen hat eine normale Körperzelle des Menschen?|46|23|48|44|2
W|Welches Geschlechtschromosom haben normalerweise nur Männer?|Y;Y-Chromosom|X|Z|W|1
W|Wie viele klassische Sinne hat der Mensch?|5|4|6|7|1
W|Wie viele Rippenpaare hat ein Mensch normalerweise?|12|10|14|8|3
W|Wie heißt die Verbindung zwischen zwei Nervenzellen?|Synapse|Axon|Sehne|Neuron|3
W|Wie nennt man die Verbindung zwischen Muskel und Knochen?|Sehne|Band|Knorpel|Nerv|2
W|Welcher Körperteil ist beim Tennisarm betroffen?|Ellenbogen;Ellbogen|Handgelenk|Schulter|Knie|2
W|Wie nennt man die Lehre vom Aufbau des Körpers?|Anatomie|Astronomie|Anästhesie|Archäologie|2
W|Mit welchem medizinischen Verfahren spürt man bei einer Operation keine Schmerzen?|Narkose;Anästhesie;Vollnarkose|Hypnose|Röntgen|Impfung|1
W|Wie nennt man eine Lungenentzündung mit Fachbegriff?|Pneumonie|Hepatitis|Arthritis|Gastritis|3
W|Welches Organ ist bei einer Hepatitis entzündet?|Leber|Niere|Lunge|Magen|2
W|Wie heißt der Fachbegriff für die Grippe?|Influenza|Migräne|Pneumonie|Angina|2
W|Wie nennt man die Angst vor Spinnen?|Arachnophobie|Klaustrophobie|Agoraphobie|Akrophobie|2
W|Wie nennt man die Angst vor engen Räumen?|Klaustrophobie;Platzangst|Arachnophobie|Akrophobie|Hydrophobie|2
W|Wie heißt das Syndrom, bei dem Geiseln Sympathie für ihre Entführer entwickeln?|Stockholm-Syndrom;Stockholmsyndrom;Stockholm|Down-Syndrom|Tourette-Syndrom|Lima-Syndrom|2
W|Welcher Stoff im Tabak macht süchtig?|Nikotin|Teer|Koffein|Kohlenmonoxid|1
W|Wie nennt man gefrorenes Wasser?|Eis|Dampf|Nebel|Reif|1
W|Wie nennt man Wasser als Gas?|Wasserdampf;Dampf|Eis|Tau|Schnee|1
W|Bei wie viel Grad Celsius kocht Wasser auf Meereshöhe?|100|90|80|120|1
W|Welches Gas macht den größten Teil unserer Luft aus?|Stickstoff|Sauerstoff|Kohlendioxid|Wasserstoff|2
W|Welches leichte Gas füllt man in schwebende Luftballons?|Helium|Sauerstoff|Stickstoff|Kohlendioxid|1
W|Welches Metall ist bei Zimmertemperatur flüssig?|Quecksilber|Blei|Zink|Silber|1
W|Welches Metall steckt hinter dem Symbol Fe?|Eisen|Blei|Kupfer|Zinn|1
W|Welches Element steckt hinter dem Symbol Cu?|Kupfer|Eisen|Calcium|Chrom|2
W|Welches Element steckt hinter dem Symbol Au?|Gold|Silber|Aluminium|Argon|1
W|Welches Element steckt hinter dem Symbol Pb?|Blei|Platin|Phosphor|Palladium|2
W|Welches ist das erste Element im Periodensystem?|Wasserstoff|Helium|Sauerstoff|Kohlenstoff|1
W|Aus welchem Element besteht ein Diamant?|Kohlenstoff|Silizium|Glas|Gold|2
W|Wie nennt man NaCl im Alltag?|Salz;Kochsalz;Speisesalz|Zucker|Backpulver|Essig|1
W|Wie lautet die chemische Formel von Wasser?|H2O|CO2|O2|NaCl|1
W|Was entsteht, wenn Eisen mit Wasser und Sauerstoff reagiert?|Rost|Stahl|Säure|Asche|1
W|Wie heißt der Vorgang, bei dem Pflanzen mit Licht Sauerstoff herstellen?|Fotosynthese;Photosynthese|Zellteilung|Verdunstung|Gärung|1
W|Welche Farbe entsteht, wenn man Blau und Gelb mischt?|Grün|Orange|Lila|Braun|1
W|Welche Farbe entsteht, wenn man Rot und Blau mischt?|Lila;Violett|Grün|Orange|Braun|1
W|Welche Farbe entsteht, wenn man Rot und Gelb mischt?|Orange|Grün|Lila|Braun|1
W|Welche drei Farben stecken in RGB?|Rot, Grün und Blau;Rot Grün Blau;rot gruen blau|Rot, Gelb und Blau|Rot, Grau und Braun|Rosa, Gelb und Blau|2
W|In welcher Einheit misst man die elektrische Spannung?|Volt|Watt|Ampere|Ohm|1
W|In welcher Einheit misst man den elektrischen Widerstand?|Ohm|Volt|Watt|Joule|2
W|In welcher Einheit misst man die Stromstärke?|Ampere|Volt|Ohm|Hertz|2
W|In welcher Einheit misst man die Lautstärke?|Dezibel|Hertz|Watt|Lumen|1
W|In welcher Einheit misst man die Frequenz?|Hertz|Dezibel|Newton|Pascal|2
W|In welcher Einheit misst man eine Kraft?|Newton|Joule|Watt|Volt|2
W|In welcher Einheit misst man die Schärfe von Chili?|Scoville|Dezibel|Kelvin|Karat|2
W|Nach welcher Skala teilt man Windstärken ein?|Beaufort-Skala;Beaufort;Beaufortskala|Richterskala|Scoville-Skala|Celsius-Skala|3
W|Welches Gerät misst die Temperatur?|Thermometer|Barometer|Tacho|Kompass|1
W|Welches Gerät misst den Luftdruck?|Barometer|Thermometer|Tachometer|Hygrometer|2
W|Welches Gerät zeigt die Himmelsrichtung?|Kompass|Barometer|Lineal|Teleskop|1
W|Welches Gerät zeichnet Erdbeben auf?|Seismograph;Seismograf;Seismometer|Barometer|Tachograph|Oszilloskop|3
W|Mit welchem Gerät schaut man sich Sterne an?|Teleskop;Fernrohr|Mikroskop|Periskop|Stethoskop|1
W|Wie viele Planeten hat unser Sonnensystem?|8|9|7|10|1
W|Welcher Planet ist der Sonne am nächsten?|Merkur|Venus|Mars|Erde|1
W|Welcher Planet ist der größte in unserem Sonnensystem?|Jupiter|Saturn|Neptun|Erde|1
W|Welcher Planet wird der Rote Planet genannt?|Mars|Venus|Jupiter|Merkur|1
W|Welcher Planet ist berühmt für seine Ringe?|Saturn|Mars|Venus|Merkur|1
W|Welcher Himmelskörper verlor 2006 den Status als Planet?|Pluto|Neptun|Ceres|Titan|1
W|Wie heißt der natürliche Satellit der Erde?|Mond|Sonne|Sputnik|Titan|1
W|Was befindet sich im Zentrum unseres Sonnensystems?|Sonne|Erde|Mond|Schwarzes Loch|1
W|Was für ein Himmelskörper ist die Sonne?|Stern|Planet|Mond|Komet|1
W|Wie nennt man die Entstehung des Universums mit englischem Begriff?|Big Bang|Black Hole|Deep Space|Star Wars|1
W|Wie lange braucht das Licht von der Sonne zur Erde ungefähr?|8 Minuten;8;acht Minuten|1 Sekunde|1 Stunde|1 Tag|2
W|Was misst man in Lichtjahren?|Entfernung;Entfernungen;Strecke;Distanz|Zeit|Helligkeit|Gewicht|2
W|Wie heißt die kleinste Einheit eines chemischen Elements?|Atom|Molekül|Zelle|Kristall|2
W|Wie heißen die negativ geladenen Teilchen in der Hülle eines Atoms?|Elektronen;Elektron|Protonen|Neutronen|Quarks|2
W|Welche drei Aggregatzustände lernt man in der Schule?|fest, flüssig, gasförmig;fest flüssig und gasförmig;fest flüssig gasförmig|heiß, warm, kalt|hart, weich, zäh|leicht, mittel, schwer|1
W|Wer entwickelte die Relativitätstheorie?|Albert Einstein;Einstein|Isaac Newton|Stephen Hawking|Galileo Galilei|1
W|Wofür steht das E in Einsteins Formel E = mc²?|Energie|Erde|Einheit|Elektron|1
W|Was fiel Isaac Newton der Legende nach auf den Kopf?|Apfel;ein Apfel|Stein|Kokosnuss|Buch|1
W|Was rief Archimedes, als er in der Badewanne eine Entdeckung machte?|Heureka;Eureka|Halleluja|Hosianna|Carpe diem|2
W|Wie nennt man jemanden, der Vögel erforscht?|Ornithologe;Vogelkundler|Zoologe|Botaniker|Geologe|2
W|Wie nennt man jemanden, der das Wetter erforscht?|Meteorologe|Metrologe|Astrologe|Geologe|1
W|Wie nennt man jemanden, der Gesteine erforscht?|Geologe|Biologe|Archäologe|Theologe|2
W|Wie nennt man jemanden, der Landkarten erstellt?|Kartograf;Kartograph|Geologe|Architekt|Kalligraf|2
W|Wie nennt man jemanden, der alte Kulturen ausgräbt?|Archäologe|Anthropologe|Architekt|Antiquar|1
W|Wie heißt die Wissenschaft vom Verhalten und Erleben des Menschen?|Psychologie|Philosophie|Soziologie|Physiologie|1
W|Wie heißt die Wissenschaft von den Pflanzen?|Botanik|Zoologie|Genetik|Geologie|2
W|Wie nennt man eine optische Täuschung in der Wüste?|Fata Morgana;Luftspiegelung|Halluzination|Polarlicht|Oase|1
W|Wie nennt man Regen, der zu Eiskörnern gefroren ist?|Hagel|Tau|Nebel|Reif|1
W|Wie nennt man flüssiges Gestein, das aus einem Vulkan austritt?|Lava|Magma|Asche|Basalt|1
W|Wie nennt man flüssiges Gestein im Inneren der Erde?|Magma|Lava|Granit|Geysir|2
W|Wie heißt der Tropfstein, der von der Decke hängt?|Stalaktit|Stalagmit|Monolith|Granit|3
W|Wie heißt die Linie, an der sich Himmel und Erde zu berühren scheinen?|Horizont|Äquator|Zenit|Meridian|1
W|Wie heißt der längste Tag des Jahres?|Sommersonnenwende;Sonnenwende;Mittsommer|Tagundnachtgleiche|Wintersonnenwende|Johannisnacht|2
W|In welche Himmelsrichtung geht die Sonne unter?|Westen|Osten|Norden|Süden|1
W|Aus welcher Himmelsrichtung kommt der Ostwind?|Osten|Westen|Norden|Süden|1
W|Welche Naturkatastrophe entsteht oft durch ein Seebeben?|Tsunami|Tornado|Lawine|Sandsturm|1
W|Welches Tier war als erstes Säugetier in einer Umlaufbahn um die Erde?|Hund;Hündin;Laika|Affe|Katze|Maus|2
W|Wie viele Millisekunden hat eine Sekunde?|1000|100|60|10000|1
W|Wie viele Meter hat ein Kilometer?|1000|100|10000|500|1
W|Wie viele Zentimeter hat ein Dezimeter?|10|100|1|1000|1
W|Wie viele Quadratmeter hat ein Hektar?|10000|1000|100|100000|3
W|Wie viele Gramm hat ein Pfund bei uns im Alltag?|500|1000|250|100|1
W|Wie viele Kilogramm hat eine Tonne?|1000|100|10000|500|1
W|Welche Blutgruppe gilt als Universalspender?|0 negativ;0;Null;0-;Null negativ|AB positiv|A negativ|B positiv|2
W|Welches Organ pumpt das Blut durch den Körper?|Herz|Lunge|Leber|Milz|1
N|Wie viele Beine hat eine Biene?|6|8|4|10|1
N|Wie viele Beine hat ein Käfer?|6|8|4|10|1
N|Wie viele Beine hat ein Hummer, die Scheren mitgezählt?|10|8|6|12|3
N|Wie viele Herzen hat ein Oktopus?|3|1|2|8|1
N|Wie viele Arme hat ein Oktopus?|8|6|10|12|1
N|Wie viele Mägen hat eine Kuh?|4|2|3|1|1
N|Wie viele Augen haben die meisten Spinnen?|8|2|4|6|2
N|Welche Farbe hat das Blut von Tintenfischen?|Blau|Rot|Grün|Schwarz|2
N|Welche Farbe hat das Fell eines Eisbären von Weitem?|Weiß|Braun|Schwarz|Grau|1
N|Welche Farbe hat die Haut eines Eisbären unter dem Fell?|Schwarz|Weiß|Rosa|Grau|3
N|Welches Tier hat den längsten Hals?|Giraffe|Strauß|Kamel|Schwan|1
N|Welches Tier ist das schnellste an Land?|Gepard|Löwe|Pferd|Antilope|1
N|Welches Tier ist das langsamste Säugetier?|Faultier|Koala|Igel|Panda|1
N|Welches ist das größte Landtier der Erde?|Elefant;Afrikanischer Elefant|Giraffe|Nashorn|Flusspferd|1
N|Welches ist das größte Nagetier der Welt?|Capybara;Wasserschwein|Biber|Murmeltier|Bisamratte|2
N|Welches ist das größte Reptil der Welt?|Leistenkrokodil;Salzwasserkrokodil;Krokodil|Komodowaran|Anakonda|Riesenschildkröte|2
N|Welches Säugetier kann aktiv fliegen?|Fledermaus;Flughund|Pinguin|Flughörnchen|Koala|1
N|Welches Säugetier legt Eier und hat einen Schnabel?|Schnabeltier|Biber|Ameisenbär|Otter|1
N|Bei welchem Meerestier bringen die Männchen die Jungen zur Welt?|Seepferdchen;Seepferd|Delfin|Krake|Clownfisch|1
N|Welcher Vogel kann rückwärts fliegen?|Kolibri|Specht|Schwalbe|Falke|1
N|Welcher Vogel legt die größten Eier?|Strauß|Emu|Adler|Gans|1
N|Welcher Vogel klopft Löcher in Bäume?|Specht|Kuckuck|Star|Rabe|1
N|Welcher Vogel legt seine Eier in fremde Nester?|Kuckuck|Elster|Amsel|Storch|1
N|Welcher Vogel klaut angeblich gern glänzende Sachen?|Elster|Eule|Möwe|Taube|1
N|Welcher Vogel ist im freien Fall der schnellste der Welt?|Wanderfalke;Falke|Adler|Kolibri|Mauersegler|2
N|Welcher Vogel bringt der Legende nach die Babys?|Storch|Reiher|Kranich|Schwan|1
N|Welcher Vogel steht für den Frieden?|Taube;Friedenstaube|Adler|Eule|Schwan|1
N|Welcher Vogel steht für Weisheit?|Eule|Rabe|Pfau|Papagei|1
N|Welcher Vogel kann seinen Kopf besonders weit nach hinten drehen?|Eule;Uhu|Huhn|Pinguin|Papagei|1
N|Welches Tier baut Dämme aus Holz?|Biber|Otter|Dachs|Marder|1
N|Welches Tier baut Waben aus sechs Ecken?|Biene;Bienen;Wespe|Ameise|Spinne|Termite|1
N|Welches Tier kann seine Augen unabhängig voneinander bewegen?|Chamäleon|Gecko|Frosch|Eule|2
N|Welches Tier wirft bei Gefahr seinen Schwanz ab?|Eidechse;Gecko|Schlange|Maus|Frosch|1
N|Welches Tier frisst fast nur Bambus?|Panda;Großer Panda|Koala|Gorilla|Elefant|1
N|Welches Tier frisst fast nur Eukalyptusblätter?|Koala|Panda|Känguru|Faultier|1
N|Welches Tier wird in Indien von vielen Menschen als heilig verehrt?|Kuh|Hund|Pferd|Schwein|1
N|Welches Tier schwimmt zum Laichen flussaufwärts?|Lachs|Karpfen|Hai|Hecht|2
N|Welcher Fisch bläst sich bei Gefahr auf?|Kugelfisch|Clownfisch|Rochen|Stör|1
N|In welchem Meerestier versteckt sich der Clownfisch?|Seeanemone;Anemone|Koralle|Qualle|Muschel|1
N|Welches Tier lässt nachts seinen Hinterleib leuchten?|Glühwürmchen;Leuchtkäfer|Mücke|Motte|Libelle|1
N|Welche Schlange heißt auch Brillenschlange?|Kobra|Python|Kreuzotter|Boa|2
N|Womit nehmen Schlangen Gerüche auf?|Zunge|Schwanz|Haut|Ohren|2
N|Welches Tier hat einen Beutel für sein Junges?|Känguru;Koala|Giraffe|Biber|Lama|1
N|Welches Tier tötet weltweit die meisten Menschen?|Mücke;Stechmücke;Moskito|Hai|Löwe|Schlange|2
N|Welches Tier trägt sein Haus auf dem Rücken?|Schnecke;Schildkröte|Igel|Käfer|Krabbe|1
N|Aus welchem Tier entsteht ein Schmetterling?|Raupe|Larve der Biene|Kaulquappe|Regenwurm|1
N|Aus einer Kaulquappe wird welches Tier?|Frosch;Kröte|Fisch|Eidechse|Libelle|1
N|Wie heißt eine männliche Biene?|Drohne|Hummel|Königin|Wespe|2
N|Wie heißt eine männliche Katze?|Kater|Rüde|Bock|Hengst|1
N|Wie heißt ein männlicher Hund?|Rüde|Kater|Bock|Eber|1
N|Wie heißt ein weibliches Pferd?|Stute|Kuh|Hengst|Wallach|1
N|Wie heißt ein weiblicher Fuchs?|Fähe|Ricke|Bache|Sau|3
N|Wie heißt ein weibliches Schaf?|Aue;Zibbe|Ricke|Bache|Stute|3
N|Wie nennt man ein weißes Pferd?|Schimmel|Rappe|Fuchs|Falbe|1
N|Wie nennt man ein schwarzes Pferd?|Rappe|Schimmel|Fuchs|Schecke|2
N|Wie nennt man das Junge einer Ziege?|Zicklein;Kitz;Zickel;Geißlein|Lamm|Fohlen|Ferkel|2
N|Wie nennt man das Junge eines Schafs?|Lamm|Kitz|Kalb|Fohlen|1
N|Wie nennt man das Junge eines Pferdes?|Fohlen;Füllen|Kalb|Lamm|Welpe|1
N|Wie nennt man das Junge eines Wildschweins?|Frischling|Ferkel|Kitz|Welpe|2
N|Wie nennt man die Haare von Schweinen?|Borsten;Borste|Wolle|Federn|Stacheln|2
N|Wie nennt man eine Gruppe von Wölfen?|Rudel|Herde|Schwarm|Schule|1
N|Wie nennt man eine Gruppe von Fischen?|Schwarm;Fischschwarm|Rudel|Herde|Meute|1
N|Wie nennt man eine Gruppe von Delfinen?|Schule|Rudel|Herde|Kolonie|2
N|Wie nennt man das Nest eines Adlers?|Horst|Bau|Kobel|Höhle|2
N|Wie nennt man das Nest eines Eichhörnchens?|Kobel|Horst|Bau|Stock|3
N|Wie nennt man die Kreuzung aus Löwe und Tigerin?|Liger|Leopon|Panther|Luchs|2
N|Wie nennt man die Kreuzung aus Eselhengst und Pferdestute?|Maultier|Maulesel|Pony|Zebroid|2
N|Welches Wappentier hat Deutschland?|Adler;Bundesadler|Löwe|Bär|Falke|1
N|Welches Tier ist auf dem Wappen von Berlin?|Bär|Adler|Löwe|Hahn|1
N|Welches Tier ist das Nationaltier Schottlands?|Einhorn|Schaf|Löwe|Hirsch|2
N|Welches Tier steht für die Börse, wenn die Kurse steigen?|Bulle;Stier|Bär|Adler|Hai|2
N|Welche Tiere halten beim Schlafen im Wasser Händchen?|Otter;Seeotter|Robben|Biber|Pinguine|2
N|Wie überwintert ein Igel?|er hält Winterschlaf;Winterschlaf|er fliegt nach Süden|er bleibt wach|er taucht ab|1
N|Wie nennt man Vögel, die im Winter in den Süden fliegen?|Zugvögel;Zugvogel|Raubvögel|Singvögel|Standvögel|1
N|An welchem Baum wachsen Eicheln?|Eiche|Buche|Ahorn|Kastanie|1
N|Welcher Baum trägt im Herbst stachelige Früchte, aus denen Kinder Männchen basteln?|Kastanie;Kastanienbaum|Eiche|Birke|Tanne|1
N|Welcher Baum hat eine weiß-schwarze Rinde?|Birke|Buche|Eiche|Kiefer|1
N|Welches Blatt ziert die Flagge von Kanada?|Ahornblatt;Ahorn|Eichenblatt|Kleeblatt|Hanfblatt|1
N|Wie viele Blätter hat ein Glücksklee?|4|3|5|6|1
N|Welche Blume steht für die Niederlande?|Tulpe|Rose|Sonnenblume|Nelke|1
N|Welche Blume dreht sich nach der Sonne?|Sonnenblume|Tulpe|Rose|Lilie|1
N|Welche Alpenblume mit weißen Sternblüten steht unter Naturschutz?|Edelweiß|Enzian|Alpenveilchen|Krokus|1
N|Wie nennt man die klebrige Flüssigkeit, die aus der Rinde von Nadelbäumen quillt?|Harz|Honig|Nektar|Latex|1
N|Aus welcher Pflanze gewinnt man Baumwolle?|Baumwollpflanze;Baumwolle;Baumwollstrauch|Flachs|Hanf|Bambus|2
N|Welche Pflanze brennt, wenn man sie anfasst?|Brennnessel;Brennessel|Distel|Klee|Löwenzahn|1
N|Welche Blume wird im Verblühen zur Pusteblume?|Löwenzahn|Gänseblümchen|Tulpe|Klatschmohn|1
N|Welche Tiere sind die heute lebenden Nachfahren der Dinosaurier?|Vögel;Vogel|Säugetiere|Fische|Frösche|2
N|Welcher Dinosaurier hatte sehr kurze Arme und riesige Zähne?|Tyrannosaurus Rex;T-Rex;Tyrannosaurus|Triceratops|Stegosaurus|Diplodocus|1
N|Welcher Dinosaurier hatte drei Hörner im Gesicht?|Triceratops|T-Rex|Stegosaurus|Velociraptor|1
G|Wie viele Kontinente gibt es nach dem gängigen Modell?|7|5|6|8|1
G|Wie heißt der größte Ozean der Erde?|Pazifik;Pazifischer Ozean|Atlantik|Indischer Ozean|Arktischer Ozean|1
G|Welcher Ozean liegt zwischen Europa und Amerika?|Atlantik;Atlantischer Ozean|Pazifik|Indischer Ozean|Arktischer Ozean|1
G|In welchem Ozean liegt Hawaii?|Pazifik;Pazifischer Ozean|Atlantik|Indischer Ozean|Arktischer Ozean|1
G|In welchem Ozean liegt Madagaskar?|Indischer Ozean;Indik|Pazifik|Atlantik|Arktischer Ozean|2
G|Welcher Kontinent ist der größte?|Asien|Afrika|Nordamerika|Europa|1
G|Welcher Kontinent ist der kleinste?|Australien;Ozeanien|Europa|Antarktis|Südamerika|1
G|Welcher Kontinent hat die meisten Länder?|Afrika|Asien|Europa|Südamerika|2
G|Auf welchem Kontinent gibt es keine Staaten?|Antarktis;Antarktika|Australien|Afrika|Südamerika|1
G|Wie heißt die größte Insel der Welt?|Grönland|Madagaskar|Island|Borneo|1
G|Zu welchem Staat gehört Grönland politisch?|Dänemark|Norwegen|Kanada|Island|2
G|Zu welchem Land gehört Mallorca?|Spanien|Italien|Portugal|Griechenland|1
G|Zu welchem Land gehört die Inselgruppe der Kanaren?|Spanien|Portugal|Marokko|Italien|1
G|Welches ist das kleinste Land der Welt?|Vatikanstadt;Vatikan|Monaco|San Marino|Malta|1
G|Welches ist das flächenmäßig größte Land der Welt?|Russland|Kanada|China|USA|1
G|Welches Land nennt man das Land der aufgehenden Sonne?|Japan|China|Thailand|Südkorea|1
G|Welches Land sieht auf der Karte aus wie ein Stiefel?|Italien|Griechenland|Portugal|Kroatien|1
G|Welches Land hat eine Nationalflagge, die nicht viereckig ist?|Nepal|Bhutan|Schweiz|Katar|2
G|Welches Land hat eine quadratische Flagge mit weißem Kreuz?|Schweiz|Dänemark|Schweden|Norwegen|1
G|Welche Farbe hat das Kreuz auf der schwedischen Flagge?|Gelb;Gold|Weiß|Blau|Rot|1
G|Wie viele Sterne hat die Flagge der USA?|50|48|52|13|1
G|Wie viele Sterne hat die Flagge der Europäischen Union?|12|15|27|10|2
G|Wofür stehen die Sterne auf der Flagge der USA?|Bundesstaaten;Staaten;die 50 Bundesstaaten|Präsidenten|Gründerväter|Kriege|1
G|Welche Stadt wird „Big Apple“ genannt?|New York;New York City|Los Angeles|London|Chicago|1
G|Welche Stadt wird die Ewige Stadt genannt?|Rom|Athen|Paris|Jerusalem|1
G|Welche Stadt wird die Stadt der Liebe genannt?|Paris|Venedig|Rom|Verona|1
G|Welche Stadt liegt auf zwei Kontinenten?|Istanbul|Kairo|Moskau|Athen|2
G|In welcher Stadt steht der Eiffelturm?|Paris|London|Rom|Brüssel|1
G|In welcher Stadt steht das Kolosseum?|Rom|Athen|Neapel|Mailand|1
G|In welcher Stadt steht der Big Ben?|London|Dublin|New York|Edinburgh|1
G|In welcher Stadt hängt die Mona Lisa?|Paris|Rom|Florenz|London|1
G|In welcher Stadt steht die Freiheitsstatue?|New York;New York City|Washington|Los Angeles|Boston|1
G|Welches Land schenkte den USA die Freiheitsstatue?|Frankreich|Großbritannien|Italien|Spanien|2
G|Welcher Fluss fließt durch Paris?|Seine|Loire|Rhein|Rhone|1
G|Welcher Fluss fließt durch London?|Themse|Seine|Severn|Donau|1
G|Welcher Fluss fließt durch Köln?|Rhein|Main|Elbe|Mosel|1
G|Welcher Fluss fließt durch Dresden?|Elbe|Oder|Saale|Donau|1
G|Welcher Fluss fließt durch München?|Isar|Donau|Inn|Lech|2
G|Welcher Fluss fließt durch Wien?|Donau|Inn|Elbe|Rhein|1
G|Welches Gebirge trennt Europa von Asien?|Ural;Uralgebirge|Alpen|Himalaya|Anden|2
G|In welchem Gebirge steht der Mount Everest?|Himalaya;Himalaja|Anden|Alpen|Rocky Mountains|1
G|Wie heißt der höchste Berg Deutschlands?|Zugspitze|Watzmann|Brocken|Feldberg|1
G|Wie heißt der höchste Berg Afrikas?|Kilimandscharo;Kilimanjaro|Mount Kenya|Atlas|Tafelberg|1
G|Welcher Kanal verbindet das Mittelmeer mit dem Roten Meer?|Suezkanal;Sueskanal|Panamakanal|Ärmelkanal|Nord-Ostsee-Kanal|1
G|Welcher Kanal verbindet Atlantik und Pazifik?|Panamakanal|Suezkanal|Ärmelkanal|Kaiserkanal|1
G|Welche beiden Länder trennt der Ärmelkanal?|England und Frankreich;Frankreich und England;Großbritannien und Frankreich;Frankreich und Großbritannien|Spanien und Marokko|Dänemark und Schweden|Irland und Island|2
G|Wie viele Bundesländer hat Deutschland?|16|15|17|14|1
G|Wie viele Bundesländer hat Österreich?|9|8|10|16|2
G|Welches deutsche Bundesland ist das größte?|Bayern|Niedersachsen|Nordrhein-Westfalen|Brandenburg|1
G|Welches deutsche Bundesland ist das kleinste?|Bremen|Hamburg|Berlin|Saarland|1
G|Welches deutsche Bundesland hat die meisten Einwohner?|Nordrhein-Westfalen;NRW|Bayern|Berlin|Hessen|2
G|Wie viele Stadtstaaten hat Deutschland?|3|2|4|1|1
G|An wie viele Länder grenzt Deutschland?|9|8|7|10|2
G|Wie heißt die Hauptstadt von Bayern?|München|Nürnberg|Augsburg|Regensburg|1
G|Welche Stadt war vor Berlin Regierungssitz der Bundesrepublik?|Bonn|Frankfurt|Köln|Hamburg|1
G|In welcher deutschen Stadt steht die Porta Nigra?|Trier|Köln|Mainz|Aachen|2
G|In welcher deutschen Stadt steht die berühmte Frauenkirche am Neumarkt?|Dresden|Leipzig|Weimar|Erfurt|2
G|In welcher deutschen Stadt fährt eine Schwebebahn über dem Fluss?|Wuppertal|Dortmund|Kassel|Essen|2
G|In welcher deutschen Stadt ist die Reeperbahn?|Hamburg|Berlin|Köln|Bremen|1
G|In welcher deutschen Stadt sitzt Volkswagen?|Wolfsburg|Stuttgart|Hannover|Ingolstadt|1
G|In welcher deutschen Stadt sitzt die Europäische Zentralbank?|Frankfurt;Frankfurt am Main|Berlin|Bonn|München|2
G|In welcher Stadt ist Schalke ein Stadtteil?|Gelsenkirchen|Dortmund|Bochum|Essen|2
G|In welcher Stadt findet das Oktoberfest statt?|München|Stuttgart|Nürnberg|Köln|1
G|In welchem Monat beginnt das Oktoberfest?|September|Oktober|November|August|1
G|Mit welchem Wort nennt man in Berlin einen Laden, der bis spät in die Nacht offen hat?|Späti;Spätkauf|Kiosk|Büdchen|Trinkhalle|1
G|In welchem Land steht das Taj Mahal?|Indien|Pakistan|Iran|Bangladesch|1
G|In welchem Land stehen die Pyramiden von Gizeh?|Ägypten|Mexiko|Sudan|Irak|1
G|In welchem Land liegt Tschernobyl?|Ukraine|Russland|Belarus|Polen|1
G|In welchem Land liegt die Region Transsilvanien?|Rumänien|Ungarn|Bulgarien|Serbien|2
G|In welchem Bundesstaat der USA liegt San Francisco?|Kalifornien|Florida|Texas|Nevada|1
G|Welcher Bundesstaat der USA liegt am weitesten im Norden?|Alaska|Maine|Washington|Montana|1
G|Welche Sprache spricht man in Brasilien?|Portugiesisch|Spanisch|Brasilianisch|Englisch|1
G|Welche Sprache spricht man in Argentinien?|Spanisch|Portugiesisch|Argentinisch|Italienisch|1
G|Welche Sprache spricht man in Österreich?|Deutsch|Österreichisch|Ungarisch|Italienisch|1
G|Mit welcher Währung bezahlt man in Japan?|Yen|Yuan|Won|Dollar|1
G|Mit welcher Währung bezahlt man in der Schweiz?|Franken;Schweizer Franken|Euro|Mark|Krone|1
G|Mit welcher Währung bezahlt man in Großbritannien?|Pfund;Pfund Sterling;britisches Pfund|Euro|Dollar|Krone|1
G|Mit welcher Währung bezahlt man in Indien?|Rupie;Indische Rupie|Yen|Baht|Dinar|2
G|Mit welcher Währung bezahlt man in Russland?|Rubel|Zloty|Lira|Krone|1
G|Welche deutsche Insel ist die größte?|Rügen|Sylt|Usedom|Fehmarn|1
G|Wie heißt der größte See, der ganz in Deutschland liegt?|Müritz|Bodensee|Chiemsee|Starnberger See|3
G|Welches Meer ist so salzig, dass man darin oben schwimmt?|Totes Meer|Rotes Meer|Schwarzes Meer|Ostsee|1
G|Wie heißt der tiefste See der Welt?|Baikalsee|Bodensee|Viktoriasee|Loch Ness|2
G|Wie heißt die größte heiße Wüste der Welt?|Sahara|Gobi|Kalahari|Atacama|1
G|Wie nennt man einen Bewohner von Monaco?|Monegasse;Monegassin|Monacaner|Monaker|Monesier|3
G|Wie nennt man einen Bewohner von Hamburg?|Hamburger;Hanseat|Hamburgener|Burger|Fischkopp|1
`;
module.exports = (api) => RAW.trim().split("\n").map((l) => { const [k, q, a, ...r] = l.split("|"), lvl = +r.pop(); return { cat: K[k], q, a: a.split(";"), d: r, type: "text", lvl, fixed: true, show: true }; });
module.exports.K = K;
