const express=require("express"),http=require("http"),{Server}=require("socket.io");
const app=express(),srv=http.createServer(app),io=new Server(srv);
app.use(express.static(__dirname+"/public"));
const KEY=process.env.ANTHROPIC_API_KEY,MODEL=process.env.CLAUDE_MODEL||"claude-haiku-5-5",TTS=process.env.OPENAI_API_KEY;
const COL=["#7c3aed","#db2777","#f59e0b","#16a34a","#0ea5e9","#ef4444","#14b8a6","#64748b"],JT=["pass","hint","time"];
const sleep=ms=>new Promise(r=>setTimeout(r,ms)),pick=a=>a[Math.random()*a.length|0],shuf=a=>[...a].sort(()=>Math.random()-.5),rnd=(a,b)=>a+(Math.random()*(b-a+1)|0);

const BASE=[
  // ================= GEOGRAFIE =================
  {cat:"Geografie",q:"Wie heißt die Hauptstadt von Australien?",a:["Canberra"],type:"text"},
  {cat:"Geografie",q:"Wie heißt die Hauptstadt von Kanada?",a:["Ottawa"],type:"text"},
  {cat:"Geografie",q:"Wie heißt die Hauptstadt der Schweiz (Bundesstadt)?",a:["Bern"],type:"text"},
  {cat:"Geografie",q:"Wie heißt die Hauptstadt von Brasilien?",a:["Brasília","Brasilia"],type:"text"},
  {cat:"Geografie",q:"Wie heißt die Hauptstadt der Türkei?",a:["Ankara"],type:"text"},
  {cat:"Geografie",q:"Wie heißt die Hauptstadt von Japan?",a:["Tokio","Tokyo"],type:"text"},
  {cat:"Geografie",q:"Wie heißt die Hauptstadt von Ägypten?",a:["Kairo"],type:"text"},
  {cat:"Geografie",q:"Wie heißt die Hauptstadt von Schweden?",a:["Stockholm"],type:"text"},
  {cat:"Geografie",q:"Wie heißt die Hauptstadt von Norwegen?",a:["Oslo"],type:"text"},
  {cat:"Geografie",q:"Wie heißt die Hauptstadt von Griechenland?",a:["Athen"],type:"text"},
  {cat:"Geografie",q:"Wie heißt die Hauptstadt von Irland?",a:["Dublin"],type:"text"},
  {cat:"Geografie",q:"Wie heißt die Hauptstadt von Portugal?",a:["Lissabon"],type:"text"},
  {cat:"Geografie",q:"Auf welchem Kontinent liegt Ägypten größtenteils?",a:["Afrika"],type:"text"},
  {cat:"Geografie",q:"Auf welchem Kontinent liegt die Atacama-Wüste?",a:["Südamerika"],type:"text"},
  {cat:"Geografie",q:"Welcher Ozean liegt zwischen Europa und Amerika?",a:["Atlantik","Atlantischer Ozean"],type:"text"},
  {cat:"Geografie",q:"Welcher Ozean ist der größte der Erde?",a:["Pazifik","Pazifischer Ozean"],type:"text"},
  {cat:"Geografie",q:"Welches Land hat die Form eines Stiefels?",a:["Italien"],type:"text"},
  {cat:"Geografie",q:"An wie viele Länder grenzt Deutschland?",a:["9","neun"],type:"text"},
  {cat:"Geografie",q:"Welches Land hat die meisten Nachbarländer auf der Welt?",a:["China"],type:"text"},
  {cat:"Geografie",q:"Welches Gebirge trennt Frankreich und Spanien?",a:["Pyrenäen"],type:"text"},
  {cat:"Geografie",q:"Welches Gebirge erstreckt sich über Deutschland, Österreich, die Schweiz und Italien?",a:["Alpen"],type:"text"},
  {cat:"Geografie",q:"Welcher Fluss fließt durch London?",a:["Themse"],type:"text"},
  {cat:"Geografie",q:"Welcher Fluss fließt durch Paris?",a:["Seine"],type:"text"},
  {cat:"Geografie",q:"Welcher Fluss fließt durch Rom?",a:["Tiber"],type:"text"},
  {cat:"Geografie",q:"Welcher Fluss fließt durch die meisten Länder Europas?",a:["Donau"],type:"text"},
  {cat:"Geografie",q:"Wie heißt der längste Fluss Deutschlands?",a:["Rhein"],type:"text"},
  {cat:"Geografie",q:"Wie heißt der tiefste Süßwassersee der Erde in Sibirien?",a:["Baikalsee"],type:"text"},
  {cat:"Geografie",q:"Welcher Kanal verbindet das Mittelmeer mit dem Roten Meer?",a:["Suezkanal"],type:"text"},
  {cat:"Geografie",q:"Welcher Kanal verbindet Atlantik und Pazifik in Mittelamerika?",a:["Panamakanal"],type:"text"},
  {cat:"Geografie",q:"Wie heißt die Meerenge zwischen Spanien und Marokko?",a:["Straße von Gibraltar","Gibraltar"],type:"text"},
  {cat:"Geografie",q:"Welche ist die größte Insel der Welt (ohne Kontinente)?",a:["Grönland"],type:"text"},
  {cat:"Geografie",q:"Welche große Insel liegt südöstlich von Afrika im Indischen Ozean?",a:["Madagaskar"],type:"text"},
  {cat:"Geografie",q:"Welcher Staat ist flächenmäßig der kleinste der Welt?",a:["Vatikanstadt","Vatikan"],type:"text"},
  {cat:"Geografie",q:"Wie viele Bundesländer hat Deutschland?",a:["16","sechzehn"],type:"text"},
  {cat:"Geografie",q:"Welches Bundesland ist flächenmäßig das größte in Deutschland?",a:["Bayern"],type:"text"},
  {cat:"Geografie",q:"Welche Farbe hat das Kreuz auf der Schweizer Flagge?",a:["Weiß"],type:"text"},
  {cat:"Geografie",q:"Welches Blatt ist in der Mitte der Flagge Kanadas abgebildet?",a:["Ahornblatt"],type:"text"},
  {cat:"Geografie",q:"Schätze: Wie hoch ist der Eiffelturm in Metern?",a:["330"],type:"est",tol:.15},
  {cat:"Geografie",q:"Schätze: Wie viele Länder gehören zur EU?",a:["27"],type:"est",tol:.12},
  {cat:"Geografie",q:"Schätze: Wie hoch ist der Mount Everest in Metern?",a:["8849","8848"],type:"est",tol:.08},
  {cat:"Geografie",q:"Schätze: Wie lang ist die Donau ungefähr in Kilometern?",a:["2850"],type:"est",tol:.15},
  {cat:"Geografie",q:"Schätze: Wie lang ist der Rhein in Kilometern?",a:["1230"],type:"est",tol:.15},
  {cat:"Geografie",q:"Schätze: Wie hoch ist die Zugspitze in Metern?",a:["2962"],type:"est",tol:.12},
  {cat:"Geografie",q:"Schätze: Wie tief ist der Marianengraben in Metern?",a:["10900"],type:"est",tol:.15},
  {cat:"Geografie",q:"Schätze: Wie lang ist der Äquator in Kilometern?",a:["40075"],type:"est",tol:.1},

  // ================= WISSENSCHAFT =================
  {cat:"Wissenschaft",q:"Welcher Planet ist der Sonne am nächsten?",a:["Merkur"],type:"text"},
  {cat:"Wissenschaft",q:"Welcher Planet ist der größte in unserem Sonnensystem?",a:["Jupiter"],type:"text"},
  {cat:"Wissenschaft",q:"Welcher Planet ist berühmt für sein großes Ringsystem?",a:["Saturn"],type:"text"},
  {cat:"Wissenschaft",q:"Welcher Planet wird oft der Rote Planet genannt?",a:["Mars"],type:"text"},
  {cat:"Wissenschaft",q:"Wie viele Beine hat eine Spinne?",a:["8","acht"],type:"text"},
  {cat:"Wissenschaft",q:"Wie viele Beine hat ein Insekt wie eine Biene oder Ameise?",a:["6","sechs"],type:"text"},
  {cat:"Wissenschaft",q:"Welches Tier ist das größte Landsäugetier?",a:["Elefant"],type:"text"},
  {cat:"Wissenschaft",q:"Welches Tier ist das größte Säugetier der Erde?",a:["Blauwal"],type:"text"},
  {cat:"Wissenschaft",q:"Welches Tier ist das schnellste Landtier der Welt?",a:["Gepard"],type:"text"},
  {cat:"Wissenschaft",q:"Welcher Vogel kann als einziger dauerhaft rückwärts fliegen?",a:["Kolibri"],type:"text"},
  {cat:"Wissenschaft",q:"Welcher Vogel legt die größten Eier der Welt?",a:["Strauß"],type:"text"},
  {cat:"Wissenschaft",q:"Zu welcher Tiergruppe gehört ein Pinguin?",a:["Vögel","Vogel"],type:"text"},
  {cat:"Wissenschaft",q:"Zu welcher Tiergruppe gehört eine Fledermaus?",a:["Säugetiere","Säugetier"],type:"text"},
  {cat:"Wissenschaft",q:"Welches Metall ist bei Raumtemperatur flüssig?",a:["Quecksilber"],type:"text"},
  {cat:"Wissenschaft",q:"Was ist das chemische Symbol für Gold?",a:["Au"],type:"text"},
  {cat:"Wissenschaft",q:"Welches Element hat das Symbol O?",a:["Sauerstoff"],type:"text"},
  {cat:"Wissenschaft",q:"Welches Gas nehmen Pflanzen vor allem für die Fotosynthese auf?",a:["Kohlendioxid","CO2"],type:"text"},
  {cat:"Wissenschaft",q:"Welches Gas geben grüne Pflanzen bei der Fotosynthese ab?",a:["Sauerstoff"],type:"text"},
  {cat:"Wissenschaft",q:"Welches Gas macht mit rund 78 % den größten Teil unserer Atemluft aus?",a:["Stickstoff"],type:"text"},
  {cat:"Wissenschaft",q:"Wie viele Zähne hat ein Erwachsener normalerweise?",a:["32","zweiunddreißig"],type:"text"},
  {cat:"Wissenschaft",q:"Welches ist das flächenmäßig größte Organ des Menschen?",a:["Haut"],type:"text"},
  {cat:"Wissenschaft",q:"Welches ist das größte innere Organ des Menschen?",a:["Leber"],type:"text"},
  {cat:"Wissenschaft",q:"Wie nennt man Tiere, die sowohl Pflanzen als auch Fleisch fressen?",a:["Allesfresser","Omnivoren"],type:"text"},
  {cat:"Wissenschaft",q:"Wie nennt man die Wissenschaft von den Erdbeben?",a:["Seismologie"],type:"text"},
  {cat:"Wissenschaft",q:"In welcher Einheit misst man elektrische Spannung?",a:["Volt"],type:"text"},
  {cat:"Wissenschaft",q:"In welcher Einheit misst man elektrische Stromstärke?",a:["Ampere"],type:"text"},
  {cat:"Wissenschaft",q:"In welcher Einheit misst man elektrische Leistung?",a:["Watt"],type:"text"},
  {cat:"Wissenschaft",q:"Wer formulierte die Relativitätstheorie?",a:["Albert Einstein","Einstein"],type:"text"},
  {cat:"Wissenschaft",q:"Wer entdeckte 1928 das Antibiotikum Penicillin?",a:["Alexander Fleming","Fleming"],type:"text"},
  {cat:"Wissenschaft",q:"Welches Mineral ist das härteste natürlich vorkommende Material der Erde?",a:["Diamant"],type:"text"},
  {cat:"Wissenschaft",q:"Welches Vitamin bildet die menschliche Haut mit Sonnenlicht selbst?",a:["Vitamin D","D"],type:"text"},
  {cat:"Wissenschaft",q:"Wie nennt man Wasser im festen Zustand?",a:["Eis"],type:"text"},
  {cat:"Wissenschaft",q:"Bei wie viel Grad Celsius gefriert reines Wasser auf Meereshöhe?",a:["0","null"],type:"text"},
  {cat:"Wissenschaft",q:"Schätze: Wie viele Knochen hat ein erwachsener Mensch?",a:["206"],type:"est",tol:.15},
  {cat:"Wissenschaft",q:"Schätze: Wie viele Minuten braucht das Sonnenlicht bis zur Erde?",a:["8.3","8"],type:"est",tol:.25},
  {cat:"Wissenschaft",q:"Schätze: Wie alt ist die Erde in Milliarden Jahren?",a:["4.5","4,5"],type:"est",tol:.2},

  // ================= FILM & MUSIK =================
  {cat:"Film & Musik",q:"Wie heißt Marios Bruder im Videospiel?",a:["Luigi"],type:"text"},
  {cat:"Film & Musik",q:"In welcher Unterwasserstadt wohnt SpongeBob Schwammkopf?",a:["Bikini Bottom"],type:"text"},
  {cat:"Film & Musik",q:"Wie heißt der beste Freund von SpongeBob Schwammkopf?",a:["Patrick","Patrick Star"],type:"text"},
  {cat:"Film & Musik",q:"Welches Holzblasinstrument spielt Thaddäus Tentakel bei SpongeBob?",a:["Klarinette"],type:"text"},
  {cat:"Film & Musik",q:"Wie heißt der Hauself, der Harry Potter warnt?",a:["Dobby"],type:"text"},
  {cat:"Film & Musik",q:"Wie heißt der Vater der Familie Simpson?",a:["Homer","Homer Simpson"],type:"text"},
  {cat:"Film & Musik",q:"In welcher Stadt spielt die Serie 'Die Simpsons'?",a:["Springfield"],type:"text"},
  {cat:"Film & Musik",q:"Wie heißt der Bösewicht mit schwarzer Maske aus Star Wars?",a:["Darth Vader"],type:"text"},
  {cat:"Film & Musik",q:"Wie heißt der kleine grüne Jedi-Meister aus Star Wars?",a:["Yoda"],type:"text"},
  {cat:"Film & Musik",q:"Aus welchem Land stammt die Popgruppe ABBA?",a:["Schweden"],type:"text"},
  {cat:"Film & Musik",q:"Aus welchem Land stammen die Beatles?",a:["Großbritannien","England"],type:"text"},
  {cat:"Film & Musik",q:"Wer sang den Welthit 'Thriller'?",a:["Michael Jackson"],type:"text"},
  {cat:"Film & Musik",q:"Wie hieß der Sänger der Rockband Queen?",a:["Freddie Mercury"],type:"text"},
  {cat:"Film & Musik",q:"Wer komponierte die Mondscheinsonate?",a:["Beethoven","Ludwig van Beethoven"],type:"text"},
  {cat:"Film & Musik",q:"Welcher Komponist wurde in Salzburg geboren und schrieb 'Die Zauberflöte'?",a:["Mozart","Wolfgang Amadeus Mozart"],type:"text"},
  {cat:"Film & Musik",q:"Wie viele Saiten hat eine normale Gitarre?",a:["6","sechs"],type:"text"},
  {cat:"Film & Musik",q:"Wie viele Tasten hat ein Standard-Klavier meistens?",a:["88","achtundachtzig"],type:"text"},
  {cat:"Film & Musik",q:"Wie nennt man in der Musik eine Gruppe aus vier Musikern?",a:["Quartett"],type:"text"},
  {cat:"Film & Musik",q:"Wie nennt man den Stab, mit dem ein Dirigent ein Orchester leitet?",a:["Taktstock"],type:"text"},
  {cat:"Film & Musik",q:"Wer malte die Mona Lisa?",a:["Leonardo da Vinci","da Vinci"],type:"text"},
  {cat:"Film & Musik",q:"Wie heißt der lustige Schneemann aus dem Disney-Film 'Frozen'?",a:["Olaf"],type:"text"},
  {cat:"Film & Musik",q:"In welcher fiktiven Stadt beschützt Batman die Bürger?",a:["Gotham City","Gotham"],type:"text"},
  {cat:"Film & Musik",q:"Welcher Superheld klettert an Wänden und schießt Netze?",a:["Spider-Man","Spiderman"],type:"text"},
  {cat:"Film & Musik",q:"Aus welchem Videospiel stammt die Figur Pikachu?",a:["Pokémon","Pokemon"],type:"text"},
  {cat:"Film & Musik",q:"Wie heißt die Hauptfigur aus 'The Legend of Zelda'?",a:["Link"],type:"text"},
  {cat:"Film & Musik",q:"Welches Wesen ist Shrek?",a:["Oger"],type:"text"},
  {cat:"Film & Musik",q:"Wie heißt der goldene Filmpreis in Hollywood?",a:["Oscar"],type:"text"},
  {cat:"Film & Musik",q:"Wie heißt der Kapitän der Nautilus bei Jules Verne?",a:["Nemo","Kapitän Nemo"],type:"text"},
  {cat:"Film & Musik",q:"Schätze: Wie viele Filme gehören zur Hauptreihe von Harry Potter?",a:["8"],type:"est",tol:.15},
  {cat:"Film & Musik",q:"Schätze: Wie viele Tasten hat ein Klavier?",a:["88"],type:"est",tol:.12},

  // ================= SPORT =================
  {cat:"Sport",q:"Wie viele Ringe hat die olympische Flagge?",a:["5","fünf"],type:"text"},
  {cat:"Sport",q:"Wie viele Spieler stehen beim Fußball pro Mannschaft auf dem Feld?",a:["11","elf"],type:"text"},
  {cat:"Sport",q:"Wie viele Spieler stehen beim Basketball pro Mannschaft auf dem Feld?",a:["5","fünf"],type:"text"},
  {cat:"Sport",q:"Wie viele Spieler stehen beim Volleyball pro Mannschaft auf dem Feld?",a:["6","sechs"],type:"text"},
  {cat:"Sport",q:"Wie viele Spieler stehen beim Handball pro Mannschaft auf dem Feld?",a:["7","sieben"],type:"text"},
  {cat:"Sport",q:"Wie viele Minuten dauert ein reguläres Fußballspiel ohne Nachspielzeit?",a:["90","neunzig"],type:"text"},
  {cat:"Sport",q:"Aus welcher Entfernung (in Metern) wird im Fußball ein Strafstoß geschossen?",a:["11","elf"],type:"text"},
  {cat:"Sport",q:"Wie nennt man es im Fußball, wenn ein Spieler drei Tore in einem Spiel erzielt?",a:["Hattrick"],type:"text"},
  {cat:"Sport",q:"Welche Kartenfarbe führt im Fußball zum sofortigen Platzverweis?",a:["Rot"],type:"text"},
  {cat:"Sport",q:"Welche Farbe hat das Trikot des Gesamtführenden bei der Tour de France?",a:["Gelb"],type:"text"},
  {cat:"Sport",q:"In welcher Sportart erzielt man einen 'Homerun'?",a:["Baseball"],type:"text"},
  {cat:"Sport",q:"In welcher Sportart räumt man mit einem 'Strike' alle Pins ab?",a:["Bowling"],type:"text"},
  {cat:"Sport",q:"Wie viele Pins stehen beim Bowling am Ende der Bahn?",a:["10","zehn"],type:"text"},
  {cat:"Sport",q:"Wie nennt man beim Tennis den Spielstand 40 zu 40?",a:["Einstand","Deuce"],type:"text"},
  {cat:"Sport",q:"Auf welchem Untergrund wird bei den French Open Tennis gespielt?",a:["Sand","Asche","Sandplatz"],type:"text"},
  {cat:"Sport",q:"Welches Land gewann 2014 die Fußball-Weltmeisterschaft?",a:["Deutschland"],type:"text"},
  {cat:"Sport",q:"Welcher Sprinter aus Jamaika hält den 100-Meter-Weltrekord?",a:["Usain Bolt","Bolt"],type:"text"},
  {cat:"Sport",q:"Wie viele Punkte bringt ein Treffer genau ins rote Bullseye beim Darts?",a:["50","fünfzig"],type:"text"},
  {cat:"Sport",q:"Wie viele Punkte gibt es beim American Football für einen Touchdown?",a:["6","sechs"],type:"text"},
  {cat:"Sport",q:"Wie nennt man das Finale der US-amerikanischen Football-Liga NFL?",a:["Super Bowl"],type:"text"},
  {cat:"Sport",q:"In welchem Land wurden die Olympischen Spiele der Antike erfunden?",a:["Griechenland"],type:"text"},
  {cat:"Sport",q:"Welcher deutsche Formel-1-Fahrer wurde siebenmal Weltmeister?",a:["Michael Schumacher","Schumacher"],type:"text"},
  {cat:"Sport",q:"Wie viele Löcher hat ein regulärer großer Golfplatz?",a:["18","achtzehn"],type:"text"},
  {cat:"Sport",q:"Wie nennt man im Golf ein Ergebnis von einem Schlag unter Par?",a:["Birdie"],type:"text"},
  {cat:"Sport",q:"In welcher Stadt findet das Tennisturnier Wimbledon statt?",a:["London"],type:"text"},
  {cat:"Sport",q:"Wie viele Runden dauert ein regulärer Profi-WM-Boxkampf maximal?",a:["12","zwölf"],type:"text"},
  {cat:"Sport",q:"Schätze: Wie lang ist ein klassischer Marathon in Kilometern?",a:["42.2","42,2","42"],type:"est",tol:.08},
  {cat:"Sport",q:"Schätze: Wie hoch hängt ein Basketballkorb in Zentimetern?",a:["305"],type:"est",tol:.08},
  {cat:"Sport",q:"Schätze: Wie viele Minuten dauert ein reguläres Eishockeyspiel ohne Verlängerung?",a:["60"],type:"est",tol:.12},

  // ================= GESCHICHTE =================
  {cat:"Geschichte",q:"In welchem Jahr fiel die Berliner Mauer?",a:["1989"],type:"text"},
  {cat:"Geschichte",q:"In welchem Jahr fand die deutsche Wiedervereinigung statt?",a:["1990"],type:"text"},
  {cat:"Geschichte",q:"In welchem Jahr wurde das Grundgesetz verkündet?",a:["1949"],type:"text"},
  {cat:"Geschichte",q:"In welchem Jahr endete der Zweite Weltkrieg in Europa?",a:["1945"],type:"text"},
  {cat:"Geschichte",q:"In welchem Jahr begann der Erste Weltkrieg?",a:["1914"],type:"text"},
  {cat:"Geschichte",q:"In welchem Jahr begann die Französische Revolution?",a:["1789"],type:"text"},
  {cat:"Geschichte",q:"In welchem Jahr betraten die ersten Menschen den Mond?",a:["1969"],type:"text"},
  {cat:"Geschichte",q:"Wie hieß der erste Mensch, der 1969 den Mond betrat?",a:["Neil Armstrong","Armstrong"],type:"text"},
  {cat:"Geschichte",q:"Wie hieß der erste Mensch im Weltall (1961)?",a:["Juri Gagarin","Gagarin"],type:"text"},
  {cat:"Geschichte",q:"Welches Passagierschiff sank 1912 nach einem Eisberg-Zusammenstoß?",a:["Titanic"],type:"text"},
  {cat:"Geschichte",q:"Wer entdeckte 1492 Amerika?",a:["Kolumbus","Christoph Kolumbus"],type:"text"},
  {cat:"Geschichte",q:"Wer veröffentlichte 1517 in Wittenberg seine 95 Thesen?",a:["Martin Luther","Luther"],type:"text"},
  {cat:"Geschichte",q:"Wer schrieb Faust?",a:["Goethe","Johann Wolfgang von Goethe"],type:"text"},
  {cat:"Geschichte",q:"Wie hieß der erste Bundeskanzler der Bundesrepublik Deutschland?",a:["Konrad Adenauer","Adenauer"],type:"text"},
  {cat:"Geschichte",q:"Welches Land schenkte den USA die Freiheitsstatue?",a:["Frankreich"],type:"text"},
  {cat:"Geschichte",q:"Wie hießen die Herrscher im alten Ägypten?",a:["Pharaonen","Pharao"],type:"text"},
  {cat:"Geschichte",q:"Wie hieß die Bilderschrift der alten Ägypter?",a:["Hieroglyphen"],type:"text"},
  {cat:"Geschichte",q:"Welche antike Stadt wurde 79 n. Chr. beim Ausbruch des Vesuvs verschüttet?",a:["Pompeji"],type:"text"},
  {cat:"Geschichte",q:"Welcher römische Feldherr wurde 44 v. Chr. ermordet?",a:["Julius Cäsar","Cäsar","Caesar"],type:"text"},
  {cat:"Geschichte",q:"Wie hieß das hölzerne Pferd aus der Sage um Troja?",a:["Trojanisches Pferd"],type:"text"},
  {cat:"Geschichte",q:"Wer erfand um 1450 in Mainz den Buchdruck mit beweglichen Lettern?",a:["Johannes Gutenberg","Gutenberg"],type:"text"},
  {cat:"Geschichte",q:"Welcher französische Kaiser wurde 1815 bei Waterloo besiegt?",a:["Napoleon","Napoleon Bonaparte"],type:"text"},
  {cat:"Geschichte",q:"Schätze: Wie viele Jahre dauerte der Dreißigjährige Krieg?",a:["30"],type:"est",tol:.12},
  {cat:"Geschichte",q:"Schätze: Wie viele Jahre stand die Berliner Mauer (1961–1989)?",a:["28"],type:"est",tol:.12},

  // ================= SPRACHE & LOGIK =================
  {cat:"Sprache & Logik",q:"Wie viele Kontinente gibt es?",a:["7","sieben"],type:"text"},
  {cat:"Sprache & Logik",q:"Wie viele Farben hat ein Regenbogen?",a:["7","sieben"],type:"text"},
  {cat:"Sprache & Logik",q:"Wie viele Monate im Jahr haben 28 Tage?",a:["12","alle","zwölf"],type:"text"},
  {cat:"Sprache & Logik",q:"Was ist das Gegenteil von 'optimistisch'?",a:["pessimistisch"],type:"text"},
  {cat:"Sprache & Logik",q:"Wie nennt man ein Wort, das vorwärts und rückwärts gleich gelesen wird?",a:["Palindrom"],type:"text"},
  {cat:"Sprache & Logik",q:"Wie viele Sekunden hat eine halbe Stunde?",a:["1800"],type:"text"},
  {cat:"Sprache & Logik",q:"Wie viele Minuten hat ein Tag?",a:["1440"],type:"text"},
  {cat:"Sprache & Logik",q:"Was ist schwerer: ein Kilo Federn oder ein Kilo Blei?",a:["Gleich schwer","Beides gleich schwer","Keins"],type:"text"},
  {cat:"Sprache & Logik",q:"Du überholst im Rennen den Zweiten. Auf welchem Platz bist du jetzt?",a:["Zweiter","2","2."],type:"text"},
  {cat:"Sprache & Logik",q:"Wie viele Ecken hat ein Würfel?",a:["8","acht"],type:"text"},
  {cat:"Sprache & Logik",q:"Wie viele Kanten hat ein Würfel?",a:["12","zwölf"],type:"text"},
  {cat:"Sprache & Logik",q:"Wie viele Seiten hat ein Sechseck?",a:["6","sechs"],type:"text"},
  {cat:"Sprache & Logik",q:"Welcher Wochentag kommt zwei Tage nach Donnerstag?",a:["Samstag","Sonnabend"],type:"text"},
  {cat:"Sprache & Logik",q:"Wie viele Nullen hat eine Milliarde?",a:["9","neun"],type:"text"},
  {cat:"Sprache & Logik",q:"Wie viel Prozent sind die Hälfte von 50 Prozent?",a:["25","25%","25 Prozent"],type:"text"},
  {cat:"Sprache & Logik",q:"Was ergibt 15 % von 200?",a:["30","dreißig"],type:"text"},
  {cat:"Sprache & Logik",q:"In einer Schale liegen 3 Äpfel und du nimmst 2 davon weg. Wie viele Äpfel hast du?",a:["2","zwei"],type:"text"}
];

const CAPITALS=[
  ["Frankreich","Paris"],["Spanien","Madrid"],["Italien","Rom"],
  ["Portugal","Lissabon"],["Österreich","Wien"],["Polen","Warschau"],
  ["Schweden","Stockholm"],["Norwegen","Oslo"],["Finnland","Helsinki"],
  ["Griechenland","Athen"],["Ägypten","Kairo"],["Japan","Tokio","Tokyo"],
  ["Südkorea","Seoul"],["Argentinien","Buenos Aires"],["Mexiko","Mexiko-Stadt"],
  ["Australien","Canberra"],["Kanada","Ottawa"],["Schweiz","Bern"],
  ["Türkei","Ankara"],["Irland","Dublin"]
];
const CURRENCIES=[
  ["Japan","Yen"],["USA","Dollar","US-Dollar"],["Großbritannien","Pfund","Britisches Pfund"],
  ["Schweiz","Franken","Schweizer Franken"],["Polen","Zloty","Złoty"],
  ["Türkei","Lira","Türkische Lira"],["Indien","Rupie","Indische Rupie"],
  ["Schweden","Krone","Schwedische Krone"],["Norwegen","Krone","Norwegische Krone"],
  ["Dänemark","Krone","Dänische Krone"],["Brasilien","Real","Brasilianischer Real"]
];
const ELEMENTS=[
  ["Gold","Au"],["Silber","Ag"],["Eisen","Fe"],["Kupfer","Cu"],
  ["Sauerstoff","O"],["Wasserstoff","H"],["Kohlenstoff","C"],
  ["Natrium","Na"],["Kalium","K"],["Helium","He"],["Blei","Pb"]
];

function buildStaticPool(cat){
  const list=BASE.filter(x=>!cat||cat==="Mix"||x.cat===cat);
  const extra=[];
  if(!cat||cat==="Mix"||cat==="Geografie"){
    for(const [country,...caps] of CAPITALS)extra.push({cat:"Geografie",q:`Wie heißt die Hauptstadt von ${country}?`,a:caps,type:"text"});
    for(const [country,...curr] of CURRENCIES)extra.push({cat:"Geografie",q:`Wie heißt die Währung in ${country}?`,a:curr,type:"text"});
  }
  if(!cat||cat==="Mix"||cat==="Wissenschaft"){
    for(const [name,symbol] of ELEMENTS)extra.push({cat:"Wissenschaft",q:`Welches chemische Element hat das Symbol „${symbol}“?`,a:[name],type:"text"});
  }
  const merged=[...list,...extra];
  return shuf(merged.length?merged:BASE);
}

const DUMB=["Pizza","Der Mond","Bayern München","42","Hund","Schnitzel","Napoleon","Ich sag mal Berlin","Mario","WLAN","Kartoffel","Dinosaurier"];
const NAMES=["Lena","Max","Tobi","Jule","Finn","Mia","Ole","Emma","Ben"],AV=["🐸","🐼","🦁","🐙","🦄","🐵","🐧","🤖","👽","🧙","🥷","🦖","🐱","🐶","🐷"];

function gen(cat="Mix"){
  const a=rnd(4,18),b=rnd(4,12),p=pick([10,20,25,50]),n=rnd(2,8)*20;
  const t=pick([
    [`${a} × ${b}`,a*b],
    [`${rnd(100,450)} + ${rnd(100,450)}`],
    [`${p}% von ${n*5}`,n*5*p/100],
    [`${a*b} ÷ ${b}`,a]
  ]);
  const v=t[1]!==undefined?t[1]:eval(t[0]);
  return{cat:cat==="Mix"?"Sprache & Logik":cat,q:"Rechne: "+t[0],a:[String(v)],type:"num",tol:0};
}

const fold=s=>String(s).toLowerCase().trim().replace(/[.!?]/g,"").replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss");
function lev(a,b){const m=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=m[0];m[0]=i;for(let j=1;j<=b.length;j++){const t=m[j];m[j]=Math.min(m[j]+1,m[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return m[b.length]}
const fuzzy=(a,ans)=>{a=fold(a);return ans.some(r=>{r=fold(r);return r.length<=3?a.split(/\s+/).includes(r):a.includes(r)||lev(a,r)<=Math.floor(r.length/4)})};

async function claude(prompt,max){const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":KEY,"anthropic-version":"2023-06-01"},body:JSON.stringify({model:MODEL,max_tokens:max,messages:[{role:"user",content:prompt}]})});const j=await r.json();return j.content[0].text}

async function judge(Q,a,ai){a=String(a);
if(Q.type==="exact"){const n=s=>fold(s).replace(/[^a-z0-9]/g,"");return n(a)===n(Q.a[0])}
if(Q.type==="num"||Q.type==="est"){const m=a.replace(",",".").match(/-?\d+(\.\d+)?/);if(!m)return false;const v=parseFloat(Q.a[0]);return Math.abs(+m[0]-v)<=Math.abs(v)*(Q.tol||0)+1e-9}
if(!ai||!KEY)return fuzzy(a,Q.a);
try{const t=await claude(`Quizfrage: ${Q.q}\nRichtige Antwort: ${Q.a.join(" / ")}\nAntwort des Spielers: ${a}\nIst die Antwort inhaltlich richtig? Rechtschreib- und Tippfehler, andere Formulierungen und Synonyme sind egal. Antworte nur mit JA oder NEIN.`,5);return /^ja/i.test(t.trim())}catch(e){return fuzzy(a,Q.a)}}

function hintFor(Q){if(Q.hint)return Q.hint;const a=Q.a[0],v=parseFloat(a);
if(Q.type==="num"||Q.type==="est")return `Die Zahl liegt zwischen ${Math.floor(v*.6)} und ${Math.ceil(v*1.5)}.`;
if(a.length===1)return "Es ist ein "+("AEIOUÄÖÜ".includes(a)?"Vokal.":"Konsonant.");
return Q.type==="exact"?`Das Wort beginnt mit „${a[0].toUpperCase()}“ und hat ${a.length} Buchstaben.`:`Die Antwort hat ${a.replace(/ /g,"").length} Buchstaben.`}

async function refill(r){
  if(KEY)try{
    const t=await claude(`Erstelle 20 abwechslungsreiche deutsche Quizfragen (Thema: ${r.set.cat==="Mix"?"gemischtes Wissen":r.set.cat}, leicht bis mittel, ohne Buchstabenzählen oder Rückwärtsbuchstabieren), 14 normale Fragen mit kurzer eindeutiger Antwort und 6 Schätzfragen (t="est", a = eine Zahl, tol = erlaubte Abweichung 0.1 bis 0.25). Gib zu jeder Frage einen kleinen Tipp "h", der die Antwort nicht verrät. Bereits gestellt, nicht wiederholen: ${[...r.seen].slice(-40).join(" | ")}. Nur JSON: [{"q":"...","a":["Antwort","Alternative"],"t":"text","tol":0,"h":"..."}]`,4000);
    r.pool=JSON.parse(t.slice(t.indexOf("["),t.lastIndexOf("]")+1)).map(x=>({cat:r.set.cat,q:x.t==="est"&&!/^Schätze/.test(x.q)?"Schätze: "+x.q:x.q,a:x.a.map(String),type:x.t==="est"?"est":"text",tol:x.tol||.15,hint:x.h}))
  }catch(e){}
  if(!r.pool.length)r.pool=buildStaticPool(r.set.cat);
}

async function nextQ(r){
  for(let i=0;i<40;i++){
    let Q;
    if(Math.random()<.2)Q=gen(r.set.cat);
    else{if(!r.pool.length)await refill(r);Q=r.pool.pop()}
    if(Q&&!r.seen.has(Q.q)){r.seen.add(Q.q);return Q}
  }
  r.seen.clear();
  return gen(r.set.cat);
}

function typo(s){if(s.length<4)return s;const i=1+Math.random()*(s.length-2)|0;return Math.random()<.5?s.slice(0,i)+s.slice(i+1):s.slice(0,i)+s[i]+s.slice(i)}
function botAns(p,Q){const ok=Math.random()<p.skill,v=parseFloat(Q.a[0]);
if(Q.type==="num"||Q.type==="est"){const t=Q.tol||0;if(ok)return String(Math.round(v*(1+(Math.random()*2-1)*t*.8)*100)/100);const d=Math.random()<.5?-1:1;return String(t?Math.round(v*(1+d*(t+.15+Math.random()*.6))):v+d*rnd(1,9))}
if(Q.type==="exact")return ok?Q.a[0]:typo(Q.a[0]);
if(ok){const a=pick(Q.a);return Math.random()<.25?typo(a):a}
const x=Math.random();if(x<.5)return pick(BASE).a[0];if(x<.65)return pick(["Keine Ahnung","Hmm, weiß nicht","Ähm... Dienstag?"]);return pick(DUMB)}

const rooms=new Map();
function mk(pub){let c;do c=Math.random().toString(36).slice(2,6).toUpperCase();while(rooms.has(c));const r={code:c,pub,ps:[],on:false,dead:false,pool:[],seen:new Set(),pend:null,cur:null,timer:null,set:{hearts:3,t:15,per:2,fin:5,cat:"Mix",jok:3}};rooms.set(c,r);return r}
const emit=(r,e,d)=>io.to(r.code).emit(e,d),host=r=>r.ps.find(p=>!p.bot);
const sync=r=>emit(r,"room",{code:r.code,pub:r.pub,on:r.on,host:host(r)?.id,hmax:r.set.hearts,per:r.set.per,t:r.set.t,cat:r.set.cat,ai:!!KEY,tts:!!TTS,ps:r.ps.map(p=>({id:p.id,name:p.name,av:p.av,color:p.color,motto:p.motto,pic:p.pic,h:p.h,dots:p.dots,jk:p.jk,bot:!!p.bot}))});

function join(sock,r,d){if(r.on||r.ps.length>=10)return sock.emit("err","Raum ist voll oder das Spiel läuft schon.");
sock.join(r.code);sock.rm=r;const pic=typeof d.pic==="string"&&d.pic.startsWith("data:image/jpeg;base64,")&&d.pic.length<45000?d.pic:"";
r.ps.push({id:sock.id,name:String(d.name||"Spieler").slice(0,14),av:String(d.av||"🦊").slice(0,4),color:/^#[0-9a-f]{6}$/i.test(d.color)?d.color:"#7c3aed",motto:String(d.motto||"").slice(0,30),pic,h:3,log:[],dots:[],jk:[]});sync(r);
if(r.pub){if(r.ps.length>=10)begin(r,4);else if(!r.timer){r.timer=setTimeout(()=>begin(r,4),20000);emit(r,"count",20)}}}

function drop(sock){const r=sock.rm;if(!r)return;sock.leave(r.code);sock.rm=null;const p=r.ps.find(x=>x.id===sock.id);if(!p)return;
if(!r.on)r.ps=r.ps.filter(x=>x!==p);else{p.bot=true;p.skill=.5}
if(r.pend){r.pend.ids=r.pend.ids.filter(i=>i!==p.id);if(r.pend.ids.every(i=>i in r.pend.got))r.pend.done()}
if(!host(r)){r.dead=true;clearTimeout(r.timer);rooms.delete(r.code);if(r.pend)r.pend.done()}else sync(r)}

function submit(sock,v){const r=sock.rm,w=r&&r.pend;if(!w||!w.ids.includes(sock.id)||sock.id in w.got)return;w.got[sock.id]=v;if(w.ids.every(i=>i in w.got))w.done()}
const ask=(r,ids,ms)=>new Promise(res=>{const got={};let t,end=Date.now()+ms;const done=()=>{clearTimeout(t);r.pend=null;res(got)};t=setTimeout(done,ms);
r.pend={ids,got,done,left:()=>Math.max(0,end-Date.now()),ext:x=>{clearTimeout(t);const l=Math.max(0,end-Date.now())+x;end=Date.now()+l;t=setTimeout(done,l)}}});

function begin(r,min,d){if(r.on||r.dead)return;clearTimeout(r.timer);r.timer=null;
if(d){const c=(v,a,b)=>Math.min(b,Math.max(a,Math.round(+v)||a));r.set={hearts:c(d.hearts,1,5),t:[10,15,20].includes(+d.t)?+d.t:15,per:c(d.per,1,3),fin:+d.fin===10?10:5,cat:String(d.cat||"Mix").slice(0,20),jok:c(d.jok,0,3)}}
r.pool=buildStaticPool(r.set.cat);
const want=Math.max(min,r.ps.length);while(r.ps.length<want){const n=pick(NAMES.filter(x=>!r.ps.some(p=>p.name===x)));const used=r.ps.map(p=>p.av);r.ps.push({id:"bot"+Math.random(),name:n,av:pick(AV.filter(a=>!used.includes(a))),color:pick(COL),motto:"",h:3,log:[],dots:[],jk:[],bot:true,skill:.45+Math.random()*.35})}
r.ps.forEach(p=>{p.h=r.set.hearts;p.jk=p.bot?[]:JT.slice(0,r.set.jok);p.dots=[];p.log=[]});r.on=true;sync(r);play(r).catch(e=>{if(e!=="x")console.error(e)})}

async function play(r){
const T=r.set.t*1000,nap=async ms=>{await sleep(ms);if(r.dead)throw"x"},alive=()=>r.ps.filter(p=>p.h>0),lead=t=>800+t.length*75+(TTS?1200:0);
async function doTurn(p,Q,label,forced){
r.cur={id:p.id,Q,forced:!!forced,fin:false};emit(r,"q",{id:p.id,text:Q.q,label,forced:!!forced});await nap(lead(Q.q));emit(r,"go",{id:p.id,ms:T});
let a;if(p.bot){await nap(2500+Math.random()*(T-5500));a=botAns(p,Q)}else{const g=await ask(r,[p.id],T);if(r.dead)throw"x";a=g[p.id]||"(keine Antwort)"}
emit(r,"stop");
if(a==="__pass__"&&!forced){p.dots.push("s");sync(r);emit(r,"verdict",{id:p.id,name:p.name,pass:1});await nap(2500);const al=alive(),o=al[(al.indexOf(p)+1)%al.length];if(o&&o!==p)await doTurn(o,Q,"Weitergegeben von "+p.name,true);return}
const ok=await judge(Q,a,!p.bot);p.log.push({q:Q.q,a,ok,r:Q.a[0]});p.dots.push(ok?"g":"r");sync(r);
emit(r,"verdict",{id:p.id,name:p.name,a,ok,right:Q.a[0]});await nap(ok?3000:5000)}
let round=0;
while(alive().length>2){round++;const order=alive();order.forEach(p=>{p.log=[];p.dots=[]});sync(r);emit(r,"round",round);await nap(1500);
for(let k=0;k<r.set.per;k++)for(const p of order){if(p.h<1)continue;await doTurn(p,await nextQ(r),"Runde "+round)}
const cand=alive();emit(r,"vote",{ps:cand.map(p=>({id:p.id,wrong:p.log.filter(l=>!l.ok)})),ms:30000});
const humans=cand.filter(p=>!p.bot).map(p=>p.id);const g=humans.length?await ask(r,humans,30000):{};if(r.dead)throw"x";
const tally=Object.fromEntries(cand.map(p=>[p.id,0]));
for(const [id,v] of Object.entries(g))if(v!==id&&id in tally&&v in tally)tally[v]++;
for(const b of cand.filter(p=>p.bot)){const w=cand.filter(x=>x!==b).map(x=>[x,x.log.filter(l=>!l.ok).length+Math.random()*1.2]).sort((x,y)=>y[1]-x[1])[0][0];tally[w.id]++}
const mx=Math.max(...Object.values(tally)),out=pick(cand.filter(p=>tally[p.id]===mx));out.h--;sync(r);
emit(r,"result",{tally:cand.map(p=>({name:p.name,v:tally[p.id]})),out:out.name,dead:out.h<1});await nap(6000)}
const f=alive();f.forEach(p=>p.dots=[]);sync(r);let sc=[0,0],n=0;emit(r,"final",f.map(p=>p.name));await nap(4000);
while(n<r.set.fin||sc[0]===sc[1]){n++;const Q=await nextQ(r);r.cur={id:"all",Q,fin:true};
emit(r,"q",{id:"all",text:Q.q,label:n>r.set.fin?"Stechen":`Finale ${n} von ${r.set.fin}`});await nap(lead(Q.q));emit(r,"go",{id:"all",ms:T});
const hs=f.filter(p=>!p.bot).map(p=>p.id);let g={};if(hs.length)g=await ask(r,hs,T);else await nap(5000);if(r.dead)throw"x";
emit(r,"stop");const res=await Promise.all(f.map(p=>p.bot?judge(Q,botAns(p,Q),false):judge(Q,g[p.id]||"",true)));
res.forEach((x,i)=>{if(x)sc[i]++});
emit(r,"fverdict",{right:Q.a[0],res:f.map((p,i)=>({name:p.name,ok:res[i]})),sc});await nap(6000)}
const w=sc[0]>sc[1]?f[0]:f[1];emit(r,"end",{name:w.name,av:w.av,sc});await nap(8000);
r.ps=r.ps.filter(p=>!p.bot);r.ps.forEach(p=>{p.h=r.set.hearts;p.log=[];p.dots=[];p.jk=[]});r.on=false;r.cur=null;sync(r)}

const cache=new Map(),hits=new Map();setInterval(()=>hits.clear(),60000);
app.get("/tts",async(q,res)=>{const t=String(q.query.t||"").slice(0,300);if(!TTS||!t)return res.sendStatus(404);
const n=(hits.get(q.ip)||0)+1;hits.set(q.ip,n);if(n>150)return res.sendStatus(429);
try{let b=cache.get(t);if(!b){const r=await fetch("https://api.openai.com/v1/audio/speech",{method:"POST",headers:{"content-type":"application/json",authorization:"Bearer "+TTS},body:JSON.stringify({model:process.env.TTS_MODEL||"gpt-4o-mini-tts",voice:process.env.TTS_VOICE||"ash",input:t,instructions:"Sprich Deutsch wie ein charmanter, lebendiger Quizshow-Moderator.",response_format:"mp3"})});if(!r.ok)return res.sendStatus(502);b=Buffer.from(await r.arrayBuffer());cache.set(t,b);if(cache.size>300)cache.delete(cache.keys().next().value)}
res.set("content-type","audio/mpeg").send(b)}catch(e){res.sendStatus(500)}});

io.on("connection",s=>{
s.on("pub",d=>{drop(s);join(s,[...rooms.values()].find(x=>x.pub&&!x.on&&x.ps.length<10)||mk(true),d)});
s.on("create",d=>{drop(s);join(s,mk(false),d)});
s.on("join",d=>{drop(s);const r=rooms.get(String(d.code||"").toUpperCase().trim());if(!r)return s.emit("err","Diesen Raum gibt es nicht.");join(s,r,d)});
s.on("start",d=>{const r=s.rm;if(r&&!r.pub&&host(r)?.id===s.id&&d)begin(r,Math.min(10,Math.max(3,+d.fill||4)),d)});
s.on("answer",v=>{v=String(v).slice(0,200);submit(s,v==="__pass__"?"__pass__":v)});
s.on("vote",v=>submit(s,String(v)));
s.on("joker",t=>{const r=s.rm;if(!r||!r.on||!r.cur||!r.pend)return;const p=r.ps.find(x=>x.id===s.id);
if(!p||!r.pend.ids.includes(s.id)||!p.jk.includes(t)||(!r.cur.fin&&r.cur.id!==s.id)||(t==="pass"&&(r.cur.fin||r.cur.forced)))return;
p.jk=p.jk.filter(x=>x!==t);
if(t==="hint")s.emit("hint",hintFor(r.cur.Q));
if(t==="time"){const left=r.pend.left();r.pend.ext(15000);emit(r,"pause",{ms:15000,left})}
if(t==="pass")submit(s,"__pass__");sync(r)});
s.on("rtc",d=>{const r=s.rm;if(!r||r.pub||!d)return;const to=io.sockets.sockets.get(d.to);if(to&&to.rm===r)to.emit("rtc",{from:s.id,data:d.data})});
s.on("leave",()=>{drop(s);s.emit("left")});s.on("disconnect",()=>drop(s))});

srv.listen(process.env.PORT||3000,()=>console.log("läuft auf Port "+(process.env.PORT||3000)));
