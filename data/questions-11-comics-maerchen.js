// Comics & Märchen: Kinderbücher, Märchen, Superhelden, Cartoons, Mythologie, Fabelwesen.
// Werk|Autor|Stufe
const BUECHER = `
Hänsel und Gretel|die Brüder Grimm|1
Schneewittchen|die Brüder Grimm|1
Aschenputtel|die Brüder Grimm|1
Rumpelstilzchen|die Brüder Grimm|1
Die Bremer Stadtmusikanten|die Brüder Grimm|1
Der gestiefelte Kater|Charles Perrault|3
Dornröschen (französische Fassung)|Charles Perrault|3
Die kleine Meerjungfrau|Hans Christian Andersen|1
Das hässliche Entlein|Hans Christian Andersen|1
Des Kaisers neue Kleider|Hans Christian Andersen|2
Die Schneekönigin|Hans Christian Andersen|2
Das Mädchen mit den Schwefelhölzern|Hans Christian Andersen|2
Die Prinzessin auf der Erbse|Hans Christian Andersen|2
Däumelinchen|Hans Christian Andersen|3
Der standhafte Zinnsoldat|Hans Christian Andersen|3
Pinocchio|Carlo Collodi|2
Peter Pan|J. M. Barrie|2
Alice im Wunderland|Lewis Carroll|1
Der kleine Prinz|Antoine de Saint-Exupéry|1
Pippi Langstrumpf|Astrid Lindgren|1
Michel aus Lönneberga|Astrid Lindgren|2
Ronja Räubertochter|Astrid Lindgren|2
Die Brüder Löwenherz|Astrid Lindgren|3
Heidi|Johanna Spyri|1
Die Biene Maja|Waldemar Bonsels|2
Jim Knopf und Lukas der Lokomotivführer|Michael Ende|2
Momo|Michael Ende|2
Die unendliche Geschichte|Michael Ende|1
Das Dschungelbuch|Rudyard Kipling|1
Der Zauberer von Oz|L. Frank Baum|2
Der Hobbit|J. R. R. Tolkien|1
Die Chroniken von Narnia|C. S. Lewis|2
Harry Potter|J. K. Rowling|1
Die Tribute von Panem|Suzanne Collins|2
Max und Moritz|Wilhelm Busch|1
Der Struwwelpeter|Heinrich Hoffmann|2
Der Räuber Hotzenplotz|Otfried Preußler|1
Die kleine Hexe|Otfried Preußler|2
Krabat|Otfried Preußler|3
Emil und die Detektive|Erich Kästner|2
Das doppelte Lottchen|Erich Kästner|3
Die Schatzinsel|Robert Louis Stevenson|2
Robinson Crusoe|Daniel Defoe|2
Die Abenteuer des Tom Sawyer|Mark Twain|2
Gullivers Reisen|Jonathan Swift|3
Moby Dick|Herman Melville|2
Der Graf von Monte Christo|Alexandre Dumas|3
Die drei Musketiere|Alexandre Dumas|2
Oliver Twist|Charles Dickens|3
Eine Weihnachtsgeschichte|Charles Dickens|2
Frankenstein|Mary Shelley|2
Dracula|Bram Stoker|2
Die Verwandlung|Franz Kafka|3
Faust|Johann Wolfgang von Goethe|2
Die Leiden des jungen Werthers|Johann Wolfgang von Goethe|3
Wilhelm Tell|Friedrich Schiller|2
Die Räuber|Friedrich Schiller|3
Der Sandmann|E. T. A. Hoffmann|3
Der Zauberlehrling|Johann Wolfgang von Goethe|3
Das Parfum|Patrick Süskind|3
Der Vorleser|Bernhard Schlink|3
Tintenherz|Cornelia Funke|3
Die Wolf-Chroniken? Kein Titel|n.n.|0
Percy Jackson|Rick Riordan|3
Der Herr der Ringe|J. R. R. Tolkien|1
Die Verbotene Stadt (Kinderkrimi)? n. n.|n.n.|0
Der Hund von Baskerville|Arthur Conan Doyle|2
Das Känguru-Manifest|Marc-Uwe Kling|3
1984|George Orwell|2
Die Farm der Tiere|George Orwell|2
Pu der Bär|A. A. Milne|2
Mary Poppins|P. L. Travers|3
Wo die wilden Kerle wohnen|Maurice Sendak|3
Die kleine Raupe Nimmersatt|Eric Carle|1
Der Grüffelo|Julia Donaldson|1
Das Sams|Paul Maar|2
Der Wind in den Weiden|Kenneth Grahame|3
`;
const MAERCHEN = `
Wie viele Zwerge leben bei Schneewittchen?|7|sieben|1
Welches Obst isst Schneewittchen, das vergiftet ist?|Apfel|1
Wie lautet der berühmte Spruch der bösen Königin zum Spiegel? „Spieglein, Spieglein an der …“|Wand|1
Wie viele Jahre schläft Dornröschen?|100|hundert|1
Woran sticht sich Dornröschen?|Spindel|an einer Spindel|1
Welches Kleidungsstück verliert Aschenputtel auf der Treppe?|Schuh|Schuh|goldener Schuh|1
Welches Tier verwandelt sich in Aschenputtels Kutsche (in der Disney-Version)?|Kürbis|Kürbis|1
Aus welchem Material ist Aschenputtels Kleid beim Ball?|Gold und Silber|2
Was verbirgt sich in der Hütte der Hexe in Hänsel und Gretel (gemacht aus Lebkuchen)?|Knusperhäuschen|Lebkuchenhaus|1
Wie heißt die Hexe, die Hänsel und Gretel essen will, in Hänsel und Gretel, was knuspert am Häuschen?|Knusper|Knusperhexe|3
Welche Farbe hat das Käppchen von Rotkäppchen?|Rot|1
Wer wartet im Bett der Großmutter auf Rotkäppchen?|Der Wolf|Wolf|1
Wie viele Geißlein hat die Mutter im Märchen „Der Wolf und die sieben Geißlein“?|7|sieben|1
In welchem Versteck überlebt das jüngste Geißlein?|Uhrenkasten|Uhrkasten|3
Welches Tier ist kein Bremer Stadtmusikant: Esel, Hund, Katze, Hahn oder Pferd?|Pferd|2
Wohin wollen die Bremer Stadtmusikanten?|Bremen|1
Wie viele Tiere sind die Bremer Stadtmusikanten?|4|vier|2
Wie heißen die zwei Brüder, die das Märchenbuch „Kinder- und Hausmärchen“ sammelten?|Jacob und Wilhelm Grimm|Jacob und Wilhelm|1
Was muss der Frosch im Märchen „Der Froschkönig“ tun, damit er zum Prinzen wird? (Nach dem Märchen der Brüder Grimm)|Er wird an die Wand geworfen|An die Wand geworfen|3
Was verliert die Prinzessin im Märchen „Der Froschkönig“ im Brunnen?|Goldene Kugel|goldene Kugel|2
Wie heißt der kleine Mann, der Stroh zu Gold spinnt?|Rumpelstilzchen|1
Was muss die Müllerstochter bei Rumpelstilzchen erraten?|Seinen Namen|Name|1
Was lässt Rapunzel aus dem Turm hinunter?|Ihr Haar|Haare|Haar|1
Wie nennt man die Frau, die ihre Betten schüttelt, damit es schneit?|Frau Holle|1
Was tut Goldmarie bei Frau Holle zuerst (Brot, Äpfel)?|Brot aus dem Ofen holen|Brot|3
Was kommt auf die Pechmarie am Ende?|Pech|2
Was lässt die Prinzessin im Märchen nicht schlafen (Andersen)?|Erbse|Eine Erbse|1
Was steckt hinter „Der Kaiser ist nackt“ im Märchen Andersens?|Des Kaisers neue Kleider|2
Welches Tier ist das „hässliche Entlein“ am Ende?|Schwan|1
Wie heißt der Junge, der in der „Schneekönigin“ von einem Eissplitter getroffen wird?|Kai|3
Wie heißt das Mädchen, das ihn sucht?|Gerda|3
Was bekommt Hans im Märchen „Hans im Glück“ zuerst als Lohn?|Goldklumpen|Gold|2
Was ruft das tapfere Schneiderlein: „Sieben auf einen …“?|Streich|1
Was schenken die Sterne dem Mädchen im Märchen „Sterntaler“?|Taler|Goldtaler|1
Was bekommt der Müllerssohn im Märchen vom gestiefelten Kater?|Stiefel|Stiefel für den Kater|2
In welcher Stadt steht die berühmte Statue der „Kleinen Meerjungfrau“?|Kopenhagen|1
Wie heißt die Hexe in „Hänsel und Gretel“, die mit Süßigkeiten lockt?|Die Hexe|1
Wie heißt das Land von Alice, in dem sie dem Kaninchen folgt?|Wunderland|1
Wie heißt das Mädchen, das nach Oz geschleudert wird?|Dorothy|1
Wie heißt der Hund von Dorothy?|Toto|2
Wer begleitet Dorothy auf dem gelben Backsteinweg (u. a.: Vogelscheuche, Blechmann und …)?|Der feige Löwe|Löwe|2
Wie heißt der Held in „Der kleine Prinz“, der von einem fernen Asteroiden stammt?|Der kleine Prinz|2
Welches Tier zähmt der kleine Prinz?|Fuchs|1
Wie heißt der grüne Junge in „Peter Pan“, der nie erwachsen wird?|Peter Pan|1
Wie heißt die Fee in „Peter Pan“?|Tinkerbell|Glöckchen|1
Wie heißt der Gegenspieler von Peter Pan?|Captain Hook|Käpt’n Hook|Kapitän Hook|1
Wie heißt das Land von Peter Pan?|Nimmerland|Neverland|1
Wie heißt Pippi Langstrumpfs Pferd?|Kleiner Onkel|2
Wie heißt Pippi Langstrumpfs Affe?|Herr Nilsson|2
Wie heißt Pippis Haus?|Villa Kunterbunt|1
Wie heißen Pippis Nachbarskinder?|Annika und Tommy|Tommy und Annika|2
Wie heißt der Junge mit dem Trollhut in „Michel aus Lönneberga“, der Streiche spielt?|Michel|1
Wie heißt die Katze in Michel Endes „Momo“, die Momo begleitet?|Kassiopeia|3
Wie heißt der Drache in „Jim Knopf“, der ein halber ist?|Nepomuk|3
Wie heißt die Lokomotive von Lukas?|Emma|2
Wie heißt der Kater in „Der gestiefelte Kater“?|Gestiefelter Kater|3
Wie heißt der Bär in der Kinderbuchreihe von A. A. Milne?|Winnie Puuh|Pu der Bär|1
Wie heißt der Esel bei Winnie Puuh?|I-Aah|I-Ah|2
Wie heißt das Ferkel bei Winnie Puuh?|Ferkel|1
Wie heißt der Tiger bei Winnie Puuh?|Tigger|2
Wie heißt Winnie Puuhs Menschenfreund?|Christopher Robin|2
Welche Frucht isst die kleine Raupe Nimmersatt am Samstag?|Torte|Schokoladenkuchen|3
In was verwandelt sich die kleine Raupe Nimmersatt am Ende?|Schmetterling|1
Welches Tier ist der Grüffelo?|Ein Monster|Monster|2
Wie heißt der Räuber, der Großmutters Kaffeemühle stiehlt?|Hotzenplotz|1
Wie heißt der Wachtmeister im Räuber Hotzenplotz?|Dimpfelmoser|3
Wie heißt der Junge, der Hotzenplotz fangen hilft, mit Freund Seppel?|Kasperl|Kasper|3
Wie heißt die Buchreihe über drei Detektive Justus, Peter und …?|Die drei ???|Bob|1
Wie heißt der dritte Detektiv der drei ???, neben Justus und Peter?|Bob Andrews|Bob|2
Wie heißt der Kater im „Sams“ von Paul Maar? Nein: Wie heißt der Mann, bei dem das Sams einzieht?|Herr Taschenbier|3
Wie viele Brüder Löwenherz hat die Geschichte (zwei Brüder)? Wie heißen sie?|Karl und Jonathan|3
`;
const ALTER = `
Superman|Clark Kent|1
Batman|Bruce Wayne|1
Spider-Man|Peter Parker|1
Iron Man|Tony Stark|1
Hulk|Bruce Banner|2
Wonder Woman|Diana Prince|2
Black Panther|T’Challa|2
Captain America|Steve Rogers|2
Flash|Barry Allen|3
Aquaman|Arthur Curry|3
Daredevil|Matt Murdock|3
Black Widow|Natasha Romanoff|3
Wolverine|Logan|Wolverine|3
Professor X|Charles Xavier|3
Catwoman|Selina Kyle|3
Robin (erster)|Dick Grayson|3
Hawkeye|Clint Barton|3
Ant-Man|Scott Lang|3
Doctor Strange|Stephen Strange|2
Deadpool|Wade Wilson|2
Green Lantern|Hal Jordan|3
Batgirl|Barbara Gordon|3
Miles Morales|Spider-Man (Miles)|3
Thor|Donner und Hammer|3
`;
const CARTOON = `
Wie heißt der Vater der Simpsons?|Homer|Homer Simpson|1
Wie heißt die Mutter der Simpsons?|Marge|1
Wie heißt der Sohn der Simpsons?|Bart|1
Wie heißt die Tochter der Simpsons, die Saxofon spielt?|Lisa|1
Wie heißt das Baby der Simpsons?|Maggie|1
Wie heißt der Nachbar von Homer, der oft „Hallo-diddly-Hallo“ sagt?|Ned Flanders|Flanders|2
Wie heißt der Kneipenwirt bei den Simpsons?|Moe|Moe Szyslak|2
Wie heißt der böse Kraftwerkbesitzer bei den Simpsons?|Mr. Burns|Burns|1
Wie heißt der Clown bei den Simpsons?|Krusty|Krusty der Clown|2
Welches Bier trinkt Homer Simpson?|Duff|Duff Beer|2
Was ruft Homer Simpson, wenn ihm etwas misslingt?|D’oh|Doh|2
Wie heißt der kleine gelbe Schwamm in Bikini Bottom?|SpongeBob Schwammkopf|SpongeBob|1
Wie heißt SpongeBobs bester Freund, ein Seestern?|Patrick|Patrick Star|1
Wie heißt SpongeBobs Nachbar, der Tintenfisch?|Thaddäus Tentakel|Thaddäus|1
Wie heißt der geizige Besitzer der Krossen Krabbe?|Mr. Krabs|Herr Krabs|2
Wie heißt der Hase, der „Was ist los, Doc?“ sagt?|Bugs Bunny|1
Wie heißt die schwarze Ente bei den Looney Tunes?|Daffy Duck|2
Wie heißt der Vogel, der immer vor dem Kojoten wegrennt?|Road Runner|Wile E. Coyote|2
Welches Duo besteht aus einer Katze und einer Maus, die sich ständig jagen?|Tom und Jerry|1
Welches Tier ist Garfield?|Kater|Katze|1
Welches Essen liebt Garfield?|Lasagne|1
Wie heißt Garfields Besitzer?|Jon Arbuckle|Jon|3
Wie heißt der Beagle aus den Peanuts?|Snoopy|1
Wie heißt der Besitzer von Snoopy?|Charlie Brown|1
Wie heißt Mickys Freundin?|Minnie|Minnie Maus|1
Wie heißen Donald Ducks Neffen (die drei)?|Tick, Trick und Track|Tick Trick Track|1
Wie heißt Donalds reicher Onkel?|Dagobert Duck|1
Wie heißt die Stadt, in der Donald Duck wohnt?|Entenhausen|1
Wie heißt der Hund bei Micky Maus, der nicht spricht?|Pluto|1
Wie heißt der tollpatschige Freund von Micky Maus mit großen Ohren?|Goofy|1
Wie heißt der kleine Held aus Gallien, der den Zaubertrank trinkt?|Asterix|1
Wie heißt Asterix’ dicker Freund, der in den Zaubertrank gefallen ist?|Obelix|1
Wie heißt der Hund von Obelix?|Idefix|1
Wie heißt der Druide in Asterix?|Miraculix|1
Wie heißt der Barde im Dorf von Asterix, den keiner singen hören will?|Troubadix|2
Wie heißt der Häuptling im Dorf von Asterix?|Majestix|2
Was trägt Obelix für Hinkelsteine?|Hinkelsteine|Hinkelstein|1
Wie heißt das Pferd von Lucky Luke?|Jolly Jumper|1
Wie heißen die vier Verbrecher-Brüder, die Lucky Luke jagt?|Dalton-Brüder|Daltons|1
Wer ist „der Mann, der schneller schießt als sein Schatten“?|Lucky Luke|1
Wie heißt der Reporter mit der Haartolle, der mit seinem Hund Abenteuer erlebt?|Tim|Tim und Struppi|1
Wie heißt Tims weißer Hund?|Struppi|1
Wie heißt der trinkfreudige Kapitän bei Tim und Struppi?|Kapitän Haddock|Haddock|2
Welche Farbe haben die Schlümpfe?|Blau|1
Wie heißt der Zauberer, der die Schlümpfe fangen will?|Gargamel|1
Wie heißt der Anführer der Schlümpfe?|Papa Schlumpf|1
Wie heißt der kleine Sioux-Junge, der mit Tieren sprechen kann?|Yakari|1
Wie heißt Yakaris Pferd?|Kleiner Donner|2
Wie heißt der kleine Wikinger mit den schlauen Ideen?|Wickie|1
Wie heißt das Pumuckl-Idol? Wie heißt sein Meister?|Meister Eder|1
Wie heißt der blaue Bär, der sich Geschichten ausdenkt?|Käpt’n Blaubär|1
Wie heißt die junge Hexe mit dem Besen, die „Hex-hex!“ sagt?|Bibi Blocksberg|Bibi|1
Wie heißt der Elefant, der „Törööö“ macht?|Benjamin Blümchen|1
Wie heißt das kleine Schwein, das gerne in Pfützen springt (britische Serie)?|Peppa Wutz|Peppa Pig|1
Wie heißt der Chef der Hunde bei Paw Patrol?|Ryder|2
Wie heißt der Hund, der Polizist bei Paw Patrol ist?|Chase|2
Wie heißt der blaue Hund aus der australischen Kinderserie mit Schwester Bingo?|Bluey|2
Wie heißt der Held von Dragon Ball mit orangefarbenem Anzug?|Son Goku|Goku|1
Wie heißt der Held von One Piece mit dem Strohhut?|Ruffy|Monkey D. Ruffy|2
Wie heißt der Held von Naruto?|Naruto Uzumaki|Naruto|1
Wie heißt das berühmte Anime-Studio hinter „Chihiros Reise ins Zauberland“?|Studio Ghibli|Ghibli|3
Wie heißt das große freundliche Waldwesen in „Mein Nachbar Totoro“?|Totoro|2
Wie heißt der böse Pinguin in „Pinguine aus Madagascar“, die Gruppe? Wie heißt der Anführer?|Skipper|3
Wie heißt der gelbe Vogel in „Looney Tunes“, der „Ich glaub, ich seh’ ein Pussy-Cat“ sagt?|Tweety|2
Wie heißt der Kater, der Tweety jagt?|Sylvester|3
Wie heißt der sprechende Kürbis-Charakter bei Nightmare Before Christmas?|Jack Skellington|3
Wie heißt der Löwe, der in der Serie „Zoomania“? Wie heißt der Fuchs?|Nick Wilde|3
Wie heißt der Superheld im roten Anzug mit dem Netz und dem Namen Peter Parker?|Spider-Man|1
`;
const MYTHEN = `
Zeus|Göttervater der Griechen|1
Poseidon|Gott des Meeres|1
Hades|Gott der Unterwelt|1
Athene|Göttin der Weisheit|1
Apollon|Gott des Lichts und der Musik|2
Artemis|Göttin der Jagd|2
Ares|Gott des Krieges|2
Aphrodite|Göttin der Liebe|1
Hermes|Götterbote|2
Dionysos|Gott des Weins|2
Hephaistos|Gott der Schmiede|3
Hera|Göttin der Ehe|2
Demeter|Göttin der Ernte|3
Odin|Göttervater der Nordmänner|2
Thor (nordisch)|Gott des Donners|1
Loki|Gott der Streiche|2
Freya|Göttin der Liebe und Fruchtbarkeit (nordisch)|3
Anubis|Gott der Mumifizierung (Ägypten)|2
Ra|Sonnengott (Ägypten)|2
Osiris|Gott der Toten (Ägypten)|3
Isis|Göttin der Magie (Ägypten)|3
Jupiter|Göttervater der Römer|1
Mars|Kriegsgott der Römer|1
Venus|Liebesgöttin der Römer|1
Neptun|Meeresgott der Römer|1
Merkur|Götterbote der Römer|2
Minerva|Göttin der Weisheit der Römer|2
Diana|Jagdgöttin der Römer|2
`;
const WESEN = `
Welches Fabelwesen speit Feuer und hütet oft Schätze?|Drache|1
Welches Fabelwesen hat ein Horn auf der Stirn?|Einhorn|1
Welcher Vogel entsteht der Sage nach neu aus der Asche?|Phönix|1
Welches Fabelwesen trinkt Blut und fürchtet Knoblauch und Sonnenlicht?|Vampir|1
Welches Wesen verwandelt sich bei Vollmond?|Werwolf|1
Welches Fabelwesen hat einen Fischschwanz?|Meerjungfrau|Nixe|1
Welches Wesen lebt unter Brücken und verlangt Zoll?|Troll|2
Welches Wesen hat nur ein Auge mitten auf der Stirn?|Zyklop|Kyklop|2
Welches Wesen mit Oberkörper eines Menschen und Unterkörper eines Pferdes?|Zentaur|Kentaur|2
Welches Wesen hat Schlangenhaare und versteinert mit dem Blick?|Medusa|2
Welches geflügelte Pferd gehört in der Mythologie Perseus?|Pegasus|2
Welches Wesen im Labyrinth auf Kreta hat einen Stierkopf?|Minotaurus|2
Welches Wesen stellt Rätsel und frisst Falschantwortende (Ägypten/Theben)?|Sphinx|2
Welches Wesen formte der Rabbi Löw aus Lehm in Prag?|Golem|3
Welches Wesen ist halb Adler, halb Löwe?|Greif|3
Welches Seeungeheuer zieht Schiffe in die Tiefe?|Kraken|Kraken|2
Welches Wesen lebt im Himalaya und wird „Schneemensch“ genannt?|Yeti|1
Welches Monster soll im Loch Ness leben?|Nessie|1
Wie nennt man weibliche Kriegerinnen in der Nordischen Mythologie?|Walküren|Walküre|3
Wie heißt der Weltenbaum in der nordischen Mythologie?|Yggdrasil|3
Wie nennt man den Himmel der gefallenen Krieger bei den Nordmännern?|Walhalla|2
Wie heißt der Hammer von Thor?|Mjölnir|2
Wie heißt der Berg der griechischen Götter?|Olymp|1
Wie heißt der Held, der zwölf Aufgaben lösen musste?|Herkules|Herakles|1
Wie heißt der Held, der zehn Jahre irrte, bevor er heimkehrte (Homer)?|Odysseus|1
Wie heißt der Held, der nur an der Ferse verwundbar war?|Achilles|1
Wie heißt der Held, der das Goldene Vlies sucht (mit der Argo)?|Jason|3
Wie nennt man die Geschichte der Irrfahrt des Odysseus von Homer?|Odyssee|1
Wie heißt der Fluss der Unterwelt, den Charon überquert?|Styx|3
Wie heißt der dreiköpfige Hund, der die Unterwelt bewacht?|Kerberos|Zerberus|2
Was bringt der Held Prometheus der Menschheit?|Feuer|2
Was öffnete Pandora der Sage nach, aus dem alles Unglück kam?|Büchse|Die Büchse der Pandora|Büchse der Pandora|2
Wie heißt die Stadt, vor der das Trojanische Pferd stand?|Troja|1
Wie nennt man die griechischen Göttinnen der Weisheit, Musik und Künste (neun Schwestern)?|Musen|3
Wie heißt der Gott der Römer für Meer?|Neptun|1
Wie heißt der Fabelwesen-Vogel, dessen Name „Schwan“ in Wagners Oper vorkommt (Lohengrin)?|Schwan|3
Wie nennt man ein Wesen, das halb Mensch, halb Ziege ist?|Faun|Satyr|3
Wie nennt man kleine Wesen, die in der Erde Schätze hüten?|Zwerge|Zwerg|1
Wie nennt man kleine Naturgeister, die oft Streiche spielen und im Haus wohnen?|Kobolde|Kobold|2
Wie nennt man Elfen, die in Wäldern leben und Flügel haben?|Elfen|Elfe|1
Wie heißt das Fabelwesen in Harry Potter, das mit dem Blick tötet und in der Kammer lebt?|Basilisk|2
Wie nennt man in Harry Potter nicht-magische Menschen?|Muggel|1
Wie heißt in Harry Potter der Zug nach Hogwarts?|Hogwarts-Express|1
Wie heißt der Zauberstab-Spruch zum Entwaffnen in Harry Potter?|Expelliarmus|3
`;
module.exports = (api) => {
  const out = [];
  const L = (t) => t.trim().split("\n").map((l) => l.split("|"));
  const B = L(BUECHER).filter((x) => x[2] !== "0" && x.length === 3);
  for (const [w, a, lv] of B) out.push(api.T("Comics & Märchen", `Wer schrieb ${/^(Der|Die|Das|Harry|Pu|Pippi|Heidi|Momo|Pinocchio|Peter|Alice|Hänsel|Schneewittchen|Aschenputtel|Rumpelstilzchen|Max|Krabat|Faust|Frankenstein|Dracula|Percy|Tintenherz|Moby|Robinson|Gullivers|Oliver|Eine|Michel|Ronja|Jim|Mary|Wo|1984|Däumelinchen|Dornröschen)/.test(w) ? "" : ""}„${w.replace(/ \(.*\)/, "")}“?`, a.includes("Brüder Grimm") ? [a, "Brüder Grimm", "Grimm", "Jacob und Wilhelm Grimm"] : a, { lvl: +lv, g: "autor", f: "buch-autor" }));
  api.extra("autor", ["Astrid Lindgren", "Erich Kästner", "Michael Ende", "Otfried Preußler", "Hans Christian Andersen", "die Brüder Grimm", "Wilhelm Busch", "Roald Dahl", "J. K. Rowling", "J. R. R. Tolkien", "C. S. Lewis", "Lewis Carroll", "Mark Twain", "Charles Dickens", "Jules Verne", "Johann Wolfgang von Goethe", "Friedrich Schiller", "Franz Kafka", "Thomas Mann", "Paul Maar", "Cornelia Funke", "Janosch", "Ottfried Preußler", "Karl May"]);
  for (const l of L(MAERCHEN)) {
    if (l.length < 3) continue;
    const lv = +l[l.length - 1], q = l[0], a = l.slice(1, -1);
    if (/\?.*\?/.test(q) || /Nein:|Kein Titel/.test(q) || /Wie heißt das Pumuckl-Idol/.test(q)) continue;
    out.push(api.T("Comics & Märchen", q, a, { lvl: lv, f: "maerchen", ...(/^\d+$/.test(a[0]) ? { type: "num", tol: 0 } : {}) }));
  }
  const AL = L(ALTER).filter((x) => x.length === 3);
  for (const [h, a, lv] of AL) {
    if (h === "Thor" || h === "Miles Morales") continue;
    out.push(api.T("Comics & Märchen", `Wie lautet der bürgerliche Name von ${h.replace(/ \(.*\)/, "")}?`, a, { lvl: +lv, g: "alterego", f: "alterego" }));
    out.push(api.T("Comics & Märchen", `Welche Superheldenfigur steckt hinter dem Namen ${a}?`, h.replace(/ \(.*\)/, ""), { lvl: Math.min(3, +lv + 1), g: "held", f: "alterego-rev" }));
  }
  api.extra("alterego", ["Clark Kent", "Bruce Wayne", "Peter Parker", "Tony Stark", "Bruce Banner", "Diana Prince", "Steve Rogers", "Barry Allen", "Matt Murdock", "Selina Kyle", "Dick Grayson", "Scott Lang", "Reed Richards", "Hal Jordan", "Oliver Queen", "Lois Lane", "Harvey Dent", "Jean Grey", "Natasha Romanoff", "Clint Barton"]);
  api.extra("held", ["Superman", "Batman", "Spider-Man", "Iron Man", "Hulk", "Wonder Woman", "Captain America", "Flash", "Aquaman", "Daredevil", "Catwoman", "Robin", "Green Lantern", "Thor", "Black Panther", "Wolverine"]);
  for (const l of L(CARTOON)) {
    if (l.length < 3) continue;
    const lv = +l[l.length - 1], q = l[0], a = l.slice(1, -1);
    if (/\?.*\?/.test(q)) continue;
    out.push(api.T("Comics & Märchen", q, a, { lvl: lv, f: /Simpsons|Homer|Marge|Bart|Lisa|Maggie|Moe|Burns|Krusty|Duff/.test(q) ? "simpsons" : /Asterix|Obelix|Idefix|Miraculix|Troubadix|Majestix|Hinkelstein/.test(q) ? "asterix" : /Lucky Luke|Jolly Jumper|Dalton/.test(q) ? "luckyluke" : /Micky|Minnie|Donald|Dagobert|Entenhausen|Goofy|Pluto|Tick/.test(q) ? "disney-comic" : /Anime|One Piece|Naruto|Dragon Ball|Ghibli|Totoro/.test(q) ? "anime" : "cartoon-sonst", ...(/^\d+$/.test(a[0]) ? { type: "num", tol: 0 } : {}) }));
  }
  const MY = L(MYTHEN);
  for (const [n, b, lv] of MY) {
    const name = n.replace(/ \(.*\)/, "");
    out.push(api.T("Comics & Märchen", `${/\(nordisch\)/.test(n) ? "In der nordischen Mythologie: " : /Ägypten|\(Ägypten\)/.test(b) ? "In der ägyptischen Mythologie: " : ""}Wofür ist ${name} zuständig oder bekannt?`.replace("In der ägyptischen Mythologie: Wofür", "In der ägyptischen Mythologie: Wofür").replace(/ \(.*\)/, ""), b, { lvl: +lv, f: "mythen-wofuer", d: MY.map((x) => x[1]).filter((x) => x !== b && !/(Römer)/.test(b) === !/(Römer)/.test(x)).slice(0, 25) }));
  }
  const ROM = [["Zeus", "Jupiter"], ["Hera", "Juno"], ["Poseidon", "Neptun"], ["Ares", "Mars"], ["Aphrodite", "Venus"], ["Hermes", "Merkur"], ["Athene", "Minerva"], ["Artemis", "Diana"], ["Hades", "Pluto"], ["Dionysos", "Bacchus"], ["Demeter", "Ceres"], ["Hephaistos", "Vulkan"], ["Eros", "Amor"]];
  for (const [gr, ro] of ROM) {
    out.push(api.T("Comics & Märchen", `Wie heißt der römische Name des griechischen Gottes bzw. der Göttin ${gr}?`, ro, { lvl: 2, g: "roem-gott", f: "roem-gott" }));
    out.push(api.T("Comics & Märchen", `Wie heißt der griechische Name des römischen Gottes bzw. der Göttin ${ro}?`, gr, { lvl: 3, g: "griech-gott", f: "griech-gott" }));
  }
  api.extra("roem-gott", ["Jupiter", "Juno", "Neptun", "Mars", "Venus", "Merkur", "Minerva", "Diana", "Pluto", "Bacchus", "Ceres", "Vulkan", "Amor", "Saturn", "Apollo", "Janus"]);
  api.extra("griech-gott", ["Zeus", "Hera", "Poseidon", "Ares", "Aphrodite", "Hermes", "Athene", "Artemis", "Hades", "Dionysos", "Demeter", "Hephaistos", "Eros", "Apollon", "Kronos", "Helios"]);
  for (const l of L(WESEN)) {
    if (l.length < 3) continue;
    const lv = +l[l.length - 1], q = l[0], a = l.slice(1, -1);
    if (/\?.*\?/.test(q)) continue;
    out.push(api.T("Comics & Märchen", q, a, { lvl: lv, f: /Harry Potter|Hogwarts|Muggel|Basilisk|Expelliarmus/.test(q) ? "harry-potter" : /Held|Odyssee|Achilles|Jason|Herkules|Odysseus|Olymp|Styx|Kerberos|Prometheus|Pandora|Troja|Musen/.test(q) ? "griechen" : "fabelwesen", ...(/^\d+$/.test(a[0]) ? { type: "num", tol: 0 } : {}) }));
  }
  for (const x of out) if (x && !x.g && x.f && x.type !== "num") x.g = x.f;
  return out;
};
