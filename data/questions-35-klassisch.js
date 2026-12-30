// Klare Quizfragen statt Rätsel (Tausch vom 30.12.2026): kurz, normal formuliert, eine eindeutige Antwort.
// Zeile: Thema+Stufe|Richtig;auch richtig|Frage|falsch;falsch;falsch
module.exports = (api) => [
...api.neu({ cat: "Geografie", t: "G" }, `
G1|Brasilien|In welchem Land liegt der größte Teil des Amazonas-Regenwalds?|Peru;Kolumbien;Venezuela
G2|Vatikanstadt;Vatikan|Welcher Staat liegt komplett innerhalb der Stadt Rom?|San Marino;Monaco;Malta
G3|Lesotho|Welches Land ist komplett von Südafrika umschlossen?|Eswatini;Botsuana;Simbabwe
G2|Chile|Welches Land ist über 4.000 Kilometer lang, aber im Schnitt nur 180 breit?|Argentinien;Norwegen;Vietnam
G2|Istanbul|Welche Millionenstadt liegt auf zwei Kontinenten?|Kairo;Athen;Moskau
G3|Lagos|Wie heißt die größte Stadt Nigerias?|Abuja;Accra;Nairobi
G2|Toronto|Wie heißt die größte Stadt Kanadas?|Montreal;Vancouver;Ottawa
G2|Sydney|Wie heißt die größte Stadt Australiens?|Canberra;Perth;Brisbane
G3|Auckland|Wie heißt die größte Stadt Neuseelands?|Wellington;Christchurch;Hamilton
G3|Casablanca|Wie heißt die größte Stadt Marokkos?|Marrakesch;Rabat;Tanger
G2|São Paulo;Sao Paulo|Wie heißt die größte Stadt Brasiliens?|Rio de Janeiro;Salvador;Brasília
G3|Rotterdam|In welcher Stadt liegt der größte Hafen Europas?|Hamburg;Antwerpen;Marseille
G3|Paraguay|Welches Land in Südamerika hat neben Bolivien keinen Zugang zum Meer?|Uruguay;Ecuador;Suriname
G4|Liechtenstein|Welches Land in Europa ist nur von Binnenstaaten umgeben?|Luxemburg;Andorra;San Marino
G4|Usbekistan|Welches Land in Asien ist nur von Binnenstaaten umgeben?|Kirgisistan;Tadschikistan;Afghanistan
G2|New York;New York City|In welcher Stadt liegt der Stadtteil Brooklyn?|Boston;Chicago;London
G3|Rio de Janeiro;Rio|In welcher Stadt liegt der Strand Ipanema?|Lissabon;Buenos Aires;Miami
G2|Hawaii|Welcher US-Bundesstaat besteht nur aus Inseln?|Florida;Alaska;Maine
G2|Alaska|Welcher US-Bundesstaat hat die größte Fläche?|Texas;Kalifornien;Montana
G3|Rhode Island|Welcher US-Bundesstaat hat die kleinste Fläche?|Delaware;Connecticut;Hawaii
G2|Kalifornien|In welchem US-Bundesstaat liegt das Silicon Valley?|Texas;Nevada;Washington
G2|Nevada|In welchem US-Bundesstaat liegt Las Vegas?|Arizona;Kalifornien;Utah
G3|Québec;Quebec|In welcher kanadischen Provinz spricht die Mehrheit Französisch?|Ontario;Alberta;Manitoba
G3|Tasmanien|Wie heißt die große Insel südlich von Australien?|Neuguinea;Borneo;Fidschi
G4|Dschibuti|Welches kleine Land liegt zwischen Eritrea, Äthiopien und Somalia?|Burundi;Ruanda;Togo
G3|Madagaskar|Welcher Inselstaat liegt östlich von Mosambik?|Sri Lanka;Malediven;Kap Verde
G2|Sizilien|Welche ist die größte Insel im Mittelmeer?|Sardinien;Zypern;Kreta
G2|Mallorca|Welche ist die größte Insel der Balearen?|Ibiza;Menorca;Formentera
G3|Teneriffa|Welche ist die größte Insel der Kanaren?|Gran Canaria;Fuerteventura;Lanzarote
G2|Kreta|Welche ist die größte griechische Insel?|Rhodos;Korfu;Euböa
H1|Pazifik;Pazifischer Ozean;Stiller Ozean|Welcher Ozean liegt zwischen Asien und Amerika?|Atlantik;Indischer Ozean;Arktischer Ozean
H2|Bodensee|An welchem See treffen sich Deutschland, Österreich und die Schweiz?|Chiemsee;Genfer See;Königssee
H2|Ärmelkanal|Welches Gewässer liegt zwischen England und Frankreich?|Irische See;Ostsee;Skagerrak
H3|Baikalsee|Welcher See ist der tiefste der Erde?|Tanganjikasee;Titicacasee;Loch Ness
H2|Totes Meer|In welchem Gewässer kann man wegen des Salzes kaum untergehen?|Rotes Meer;Schwarzes Meer;Kaspisches Meer
H3|Weichsel|Welcher Fluss fließt durch Warschau und Krakau?|Oder;Moldau;Memel
H2|Ätna|Welcher Vulkan steht auf Sizilien?|Vesuv;Teide;Stromboli
H3|Teide|Wie heißt der höchste Berg Spaniens?|Mulhacén;Aneto;Ätna
H3|Ben Nevis|Wie heißt der höchste Berg Großbritanniens?|Snowdon;Scafell Pike;Slieve Donard
H3|Großglockner|Wie heißt der höchste Berg Österreichs?|Wildspitze;Zugspitze;Ortler
H4|Triglav|Wie heißt der höchste Berg Sloweniens?|Dinara;Musala;Rysy
H3|Gobi;Wüste Gobi|Welche Wüste liegt in der Mongolei und in China?|Sahara;Atacama;Kalahari
H3|Atacama;Atacama-Wüste|Welche Wüste in Chile gilt als trockenste der Erde?|Gobi;Namib;Mojave
H3|Pyrenäen|Welches Gebirge trennt Frankreich von Spanien?|Vogesen;Alpen;Karpaten
H2|Harz|In welchem Gebirge liegt der Brocken?|Eifel;Rhön;Thüringer Wald
I2|Helgoland|Wie heißt die einzige deutsche Hochseeinsel?|Sylt;Borkum;Norderney
I3|Trier|Welche Stadt gilt als älteste Deutschlands?|Köln;Mainz;Augsburg
I2|Potsdam|In welcher Stadt steht Schloss Sanssouci?|Berlin;Dresden;Schwerin
I3|Füssen;Schwangau|Bei welcher Stadt im Allgäu steht Schloss Neuschwanstein?|Kempten;Oberstdorf;Garmisch-Partenkirchen
I2|Stuttgart|In welcher Stadt haben Porsche und Mercedes ihren Sitz?|München;Wolfsburg;Ingolstadt
I2|Hamburg|In welcher Stadt liegt die Reeperbahn?|Bremen;Berlin;Kiel
I3|Kiel|In welcher Stadt findet das größte Segelfest der Welt statt?|Rostock;Lübeck;Flensburg
I2|Leipzig|In welcher Stadt findet im März die bekannte Buchmesse statt?|Köln;Hannover;Dresden
I3|Karlsruhe|In welcher Stadt sitzt das Bundesverfassungsgericht?|Kassel;Leipzig;Bonn
w2|Granada|In welcher spanischen Stadt steht die Alhambra?|Sevilla;Córdoba;Valencia
w3|Mexiko|In welchem Land steht die Maya-Pyramide von Chichén Itzá?|Guatemala;Peru;Honduras
w3|Florenz|In welcher Stadt steht Michelangelos David?|Rom;Venedig;Mailand
w3|Sagrada Familia;Sagrada Família|Welche Kirche in Barcelona ist seit 1882 im Bau?|Notre-Dame;Petersdom;Markusdom
w2|Freiheitsstatue|Welches Geschenk Frankreichs steht im Hafen von New York?|Brooklyn Bridge;Empire State Building;Ellis Island
w2|Golden Gate Bridge;Golden Gate|Wie heißt die berühmte rote Brücke in San Francisco?|Brooklyn Bridge;Tower Bridge;Bay Bridge
`),
...api.neu({ cat: "Geschichte", t: "K" }, `
K3|Theodor Heuss;Heuss|Wer war der erste deutsche Bundespräsident?|Konrad Adenauer;Heinrich Lübke;Gustav Heinemann
K2|Dallas|In welcher Stadt wurde John F. Kennedy erschossen?|Washington;Memphis;Los Angeles
K3|Memphis|In welcher Stadt wurde Martin Luther King erschossen?|Atlanta;Dallas;Chicago
K3|Theater;Ford-Theater;Fords Theater|An welcher Art von Ort wurde Abraham Lincoln erschossen?|Bahnhof;Kirche;Hotel
K2|Hiroshima|Auf welche Stadt fiel die erste im Krieg eingesetzte Atombombe?|Nagasaki;Tokio;Kyoto
K2|Japan|Welches Land griff 1941 Pearl Harbor an?|Deutschland;China;Sowjetunion
K2|Normandie|In welcher Region landeten die Alliierten am D-Day?|Bretagne;Flandern;Provence
K3|Sarajevo|In welcher Stadt fiel 1914 das Attentat auf Franz Ferdinand?|Belgrad;Wien;Zagreb
K3|Southampton|Von welcher englischen Stadt aus startete die Titanic?|Liverpool;London;Dover
K3|Rosa Parks|Welche Frau weigerte sich 1955 in Alabama, ihren Sitzplatz im Bus aufzugeben?|Harriet Tubman;Maya Angelou;Angela Davis
K3|Großbritannien;England;Vereinigtes Königreich|Von welchem Land wurde Indien 1947 unabhängig?|Frankreich;Portugal;Niederlande
K3|Napoleon Bonaparte;Napoleon|Wer krönte sich 1804 selbst zum Kaiser der Franzosen?|Ludwig XVI.;Robespierre;Karl der Große
K3|Alaska|Welches Gebiet kauften die USA 1867 von Russland?|Hawaii;Louisiana;Kanada
K3|Russland|Welches Land verlor 1905 einen Krieg gegen Japan?|China;USA;Großbritannien
K2|2001|In welchem Jahr geschahen die Anschläge vom 11. September?|2000;2003;1999
K3|Anne Frank|Welches Mädchen schrieb im Versteck in Amsterdam ein Tagebuch?|Sophie Scholl;Astrid Lindgren;Edith Stein
K3|Sophie Scholl;Scholl|Welche Studentin der „Weißen Rose“ wurde 1943 hingerichtet?|Anne Frank;Rosa Luxemburg;Clara Zetkin
K4|Claus von Stauffenberg;Stauffenberg|Wer legte am 20. Juli 1944 die Bombe im Führerhauptquartier?|Georg Elser;Erwin Rommel;Wilhelm Canaris
K3|Michail Gorbatschow;Gorbatschow|Wer war der letzte Staatschef der Sowjetunion?|Boris Jelzin;Leonid Breschnew;Nikita Chruschtschow
K4|Weimar|In welcher Stadt wurde 1919 die erste demokratische Verfassung Deutschlands beschlossen?|Berlin;Frankfurt;Bonn
J2|Kolosseum;Colosseum|In welchem Bauwerk kämpften in Rom die Gladiatoren?|Pantheon;Circus Maximus;Forum Romanum
J2|Tutanchamun|Wessen Grab fand Howard Carter 1922 fast unberührt?|Ramses II.;Cheops;Echnaton
J2|Papyrus|Worauf schrieben die alten Ägypter?|Pergament;Seide;Birkenrinde
J3|Aachen|In welcher Stadt ist Karl der Große begraben?|Köln;Rom;Speyer
J3|Jeanne d’Arc;Johanna von Orléans;Jeanne dArc;Johanna von Orleans|Welche junge Frau führte die Franzosen gegen England und wurde verbrannt?|Marie Antoinette;Katharina von Medici;Eleonore von Aquitanien
J2|Leif Eriksson;Leif Erikson;Erikson|Welcher Wikinger erreichte lange vor Kolumbus Amerika?|Ragnar Lodbrok;Erik der Rote;Harald Blauzahn
J3|Sparta|Welche griechische Stadt war für ihre harten Krieger bekannt?|Athen;Korinth;Theben
J3|Hannibal|Wer zog mit Kriegselefanten über die Alpen?|Alexander der Große;Spartacus;Xerxes
J3|Alexander der Große;Alexander|Wer eroberte als junger König aus Makedonien das Perserreich?|Leonidas;Perikles;Julius Cäsar
J4|Nero|Welcher Kaiser regierte beim großen Brand Roms im Jahr 64?|Caligula;Augustus;Trajan
J3|Limes|Wie hieß der Grenzwall der Römer in Germanien?|Hadrianswall;Akropolis;Aquädukt
L2|Guillotine|Mit welchem Gerät wurde Marie Antoinette hingerichtet?|Galgen;Schwert;Scheiterhaufen
L2|Charles III.;König Charles;Charles;Charles III|Wer wurde 2022 König von Großbritannien?|Prinz William;Prinz Harry;Prinz Andrew
L3|70|Wie viele Jahre saß Elisabeth II. ungefähr auf dem Thron?|50;60;82
L2|Joachim Gauck;Gauck|Wer war direkt vor Frank-Walter Steinmeier Bundespräsident?|Christian Wulff;Horst Köhler;Johannes Rau
L3|Gerhard Schröder;Schröder|Wer war direkt vor Angela Merkel Bundeskanzler?|Helmut Kohl;Helmut Schmidt;Willy Brandt
L3|Ronald Reagan;Reagan|Welcher US-Präsident war vorher Schauspieler?|Jimmy Carter;Gerald Ford;Harry Truman
L3|18|Ab wie viel Jahren darf man bei der Bundestagswahl wählen?|16;21;17
`),
...api.neu({ cat: "Wissenschaft", t: "E" }, `
E2|Helium|Welches Gas macht Ballons leicht und die Stimme hoch?|Sauerstoff;Stickstoff;Argon
E3|Bronze|Welche Legierung entsteht aus Kupfer und Zinn?|Messing;Stahl;Amalgam
E3|Messing|Welche Legierung entsteht aus Kupfer und Zink?|Bronze;Stahl;Neusilber
E2|Rost|Wie nennt man das rotbraune Zeug auf altem Eisen?|Patina;Schimmel;Kalk
E3|Patina|Wie heißt die grüne Schicht auf alten Kupferdächern?|Rost;Moos;Emaille
E4|Hygrometer|Womit misst man die Luftfeuchtigkeit?|Barometer;Manometer;Voltmeter
E3|Seismograf;Seismograph;Seismometer|Womit misst man Erdbeben?|Barometer;Oszilloskop;Sextant
E3|7|Welchen pH-Wert hat reines Wasser?|0;14;5
E3|Schall|Was breitet sich in Luft mit rund 340 Metern pro Sekunde aus?|Licht;Wärme;Strom
E4|Kondensation;kondensieren|Wie heißt es, wenn aus Wasserdampf wieder Wasser wird?|Verdunstung;Sublimation;Destillation
D3|Steigbügel|Welcher ist der kleinste Knochen im menschlichen Körper?|Hammer;Amboss;Kniescheibe
D3|20|Wie viele Milchzähne hat ein Kind?|24;28;16
D2|Leber|Welches Organ baut den Alkohol ab?|Magen;Niere;Milz
D3|Bauchspeicheldrüse;Pankreas|Welches Organ produziert das Insulin?|Schilddrüse;Leber;Milz
D2|0 negativ;Null negativ;0-;O negativ|Welche Blutgruppe passt im Notfall für fast alle Empfänger?|AB positiv;A positiv;B negativ
D3|Eisen|Welches Metall steckt im roten Blutfarbstoff?|Kupfer;Zink;Magnesium
D3|Kardiologe;Kardiologin|Wie nennt man einen Facharzt fürs Herz?|Neurologe;Urologe;Orthopäde
D3|Dermatologe;Dermatologin;Hautarzt|Wie nennt man einen Facharzt für die Haut?|Kardiologe;Radiologe;Internist
D4|Onkologe;Onkologin|Wie nennt man einen Facharzt für Krebserkrankungen?|Pathologe;Urologe;Neurologe
C1|Jupiter|Welcher ist der größte Planet unseres Sonnensystems?|Saturn;Neptun;Uranus
C2|Venus|Welcher Planet ist der heißeste?|Merkur;Mars;Jupiter
C3|Ganymed|Welcher ist der größte Mond im Sonnensystem?|Titan;Europa;Io
F2|Thomas Edison;Edison|Wer machte die Glühbirne alltagstauglich?|Nikola Tesla;Alexander Graham Bell;James Watt
F3|Otto Lilienthal;Lilienthal|Welcher deutsche Flugpionier stürzte 1896 tödlich ab?|Graf Zeppelin;Hugo Junkers;Claude Dornier
F4|Edward Jenner;Jenner|Wer entwickelte 1796 die Impfung gegen Pocken?|Louis Pasteur;Robert Koch;Joseph Lister
F2|Levi Strauss|Welcher Auswanderer aus Bayern machte die Jeans berühmt?|Hugo Boss;Adi Dassler;Karl Lagerfeld
`),
...api.neu({ cat: "Natur & Tiere", t: "A" }, `
A2|Kolibri|Welcher Vogel kann in der Luft stehen und rückwärts fliegen?|Schwalbe;Specht;Mauersegler
A2|Eukalyptus|Welche Blätter frisst der Koala fast ausschließlich?|Bambus;Akazie;Farn
A3|Schwarze Witwe|Welche giftige Spinne trägt oft eine rote Sanduhr am Bauch?|Vogelspinne;Kreuzspinne;Tarantel
A3|Trampeltier|Wie heißt das Kamel mit zwei Höckern?|Dromedar;Lama;Guanako
A2|Maultier;Maulesel;Muli|Was entsteht, wenn man Pferd und Esel kreuzt?|Zebra;Pony;Fohlen
A3|Aal|Welcher schlangenförmige Fisch laicht in der Sargassosee?|Forelle;Zander;Barsch
A3|Axolotl|Welcher mexikanische Lurch kann ganze Beine nachwachsen lassen?|Feuersalamander;Gecko;Bergmolch
A2|Kreuzotter|Welche Giftschlange kommt in Deutschland am häufigsten vor?|Ringelnatter;Kobra;Blindschleiche
A3|Eidechsen;Eidechse;Echsen;Echse|Zu welcher Tiergruppe gehört die Blindschleiche?|Schlangen;Würmer;Lurche
A2|Dalmatiner|Welche Hunderasse ist weiß mit schwarzen Punkten?|Dobermann;Beagle;Boxer
A3|Chihuahua|Welche Hunderasse gilt als kleinste der Welt?|Yorkshire Terrier;Mops;Zwergpinscher
A2|Bernhardiner|Welche Hunderasse suchte in den Alpen nach Lawinenopfern?|Husky;Schäferhund;Dackel
A2|Antarktis;Südpol|Wo leben Kaiserpinguine?|Arktis;Grönland;Alaska
B2|Fliegenpilz|Welcher Giftpilz hat einen roten Hut mit weißen Punkten?|Knollenblätterpilz;Steinpilz;Pfifferling
B3|Holunder|Aus welchen Blüten macht man den Sirup für den Cocktail Hugo?|Lavendel;Jasmin;Rosen
B2|Lavendel|Für welche lila Pflanze ist die Provence berühmt?|Flieder;Veilchen;Heide
B2|Chlorophyll|Welcher Stoff macht die Blätter grün?|Karotin;Hämoglobin;Melanin
B3|Bernstein|Welches fossile Harz findet man an der Ostsee?|Perle;Rubin;Koralle
B2|Gewitter|Was fürchtet jemand mit Astraphobie?|Spinnen;Höhe;Dunkelheit
B3|Hurrikan;Hurrican|Wie heißt ein Wirbelsturm im Atlantik?|Taifun;Tornado;Monsun
B3|Föhn|Wie heißt der warme Fallwind in den Alpen?|Mistral;Passat;Bora
B4|Mistral|Wie heißt der kalte Wind im französischen Rhonetal?|Föhn;Schirokko;Passat
`),
...api.neu({ cat: "Film & Musik", t: "P" }, `
P1|Titanic|In welchem Film spielten Leonardo DiCaprio und Kate Winslet ein Liebespaar?|Inception;Romeo und Julia;Avatar
P2|Margot Robbie|Welche Schauspielerin spielte 2023 die Barbie?|Emma Stone;Scarlett Johansson;Anne Hathaway
P2|Ryan Gosling;Gosling|Welcher Schauspieler spielte 2023 den Ken?|Ryan Reynolds;Chris Evans;Zac Efron
P1|Johnny Depp;Depp|Wer spielte Captain Jack Sparrow?|Orlando Bloom;Brad Pitt;Tom Cruise
P2|Tom Hanks;Hanks|Wer spielte die Hauptrolle in „Forrest Gump“?|Tom Cruise;Robin Williams;Kevin Costner
P2|Tom Cruise;Cruise|Wer spielt die Hauptrolle in „Top Gun“?|Val Kilmer;Tom Hanks;Brad Pitt
P2|Macaulay Culkin;Culkin|Wer spielte Kevin in „Kevin allein zu Haus“?|Daniel Radcliffe;Elijah Wood;Haley Joel Osment
P2|Bruce Willis;Willis|Wer spielte John McClane in „Stirb langsam“?|Mel Gibson;Nicolas Cage;Kurt Russell
P3|Joaquin Phoenix;Phoenix|Wer spielte 2019 die Hauptrolle in „Joker“?|Heath Ledger;Jared Leto;Christian Bale
P2|Will Smith;Smith|Wer spielte den Dschinni in der „Aladdin“-Neuverfilmung von 2019?|Dwayne Johnson;Eddie Murphy;Jamie Foxx
P2|Sean Connery;Connery|Wer spielte James Bond im ersten Kinofilm?|Roger Moore;Timothy Dalton;George Lazenby
P3|Good Bye, Lenin!;Good Bye Lenin;Goodbye Lenin|In welchem Film spielt ein Sohn seiner Mutter vor, dass es die DDR noch gibt?|Das Leben der Anderen;Sonnenallee;Barbara
P2|Hobbits;Hobbit|Zu welchem Volk gehört Frodo in „Der Herr der Ringe“?|Elben;Zwerge;Orks
P2|Neuseeland|In welchem Land wurde „Der Herr der Ringe“ gedreht?|Irland;Kanada;Island
P2|Nemo|Wie heißt der verlorene Clownfisch bei Pixar?|Marlin;Dorie;Flipper
P2|Oscar;Academy Award|Wie heißt der wichtigste Filmpreis der USA?|Emmy;Grammy;Tony Award
Q2|Walter White|Wie heißt der Chemielehrer in „Breaking Bad“?|Jesse Pinkman;Saul Goodman;Hank Schrader
Q2|Hawkins|In welcher Kleinstadt spielt „Stranger Things“?|Springfield;Riverdale;Twin Peaks
Q2|Haus des Geldes;La Casa de Papel;Money Heist|In welcher Serie tragen Bankräuber rote Overalls und Dalí-Masken?|Lupin;Narcos;Elite
Q3|Pablo Escobar;Escobar|Um welchen Drogenboss geht es am Anfang von „Narcos“?|El Chapo;Al Capone;Tony Montana
Q2|Peaky Blinders|In welcher Serie führt Thomas Shelby eine Gang in Birmingham an?|Sherlock;Boardwalk Empire;Vikings
Q2|Baker Street|In welcher Londoner Straße wohnt Sherlock Holmes?|Oxford Street;Abbey Road;Downing Street
Q2|Dieter Bohlen;Bohlen|Wer saß als Einziger fast in allen DSDS-Staffeln in der Jury?|Pietro Lombardi;Bruce Darnell;Xavier Naidoo
R2|Freddie Mercury;Mercury|Wer war der Sänger von Queen?|Brian May;Mick Jagger;David Bowie
R2|Kurt Cobain;Cobain|Wer war der Sänger von Nirvana?|Dave Grohl;Eddie Vedder;Chris Cornell
R2|Herbert Grönemeyer;Grönemeyer|Wer sang „Bochum“ und „Mensch“?|Marius Müller-Westernhagen;Udo Lindenberg;Peter Maffay
R2|Lena Meyer-Landrut;Lena|Wer gewann 2010 den Eurovision Song Contest für Deutschland?|Nicole;Stefan Raab;Michael Schulte
R3|Nicole|Wer gewann 1982 den Eurovision Song Contest für Deutschland?|Lena;Nena;Katja Ebstein
R3|Satellite|Mit welchem Lied gewann Lena den Eurovision Song Contest?|Taken by a Stranger;Stardust;Not a Second
R2|Stefan Raab;Raab|Wer sang „Wadde hadde dudde da“?|Guildo Horn;Helge Schneider;Otto Waalkes
R2|Adele|Wer sang „Rolling in the Deep“ und „Hello“?|Amy Winehouse;Dua Lipa;Sia
R3|Luis Fonsi;Fonsi|Wer sang 2017 mit Daddy Yankee „Despacito“?|Enrique Iglesias;Maluma;J Balvin
R2|6|Wie viele Saiten hat eine normale E-Gitarre?|4;5;8
R3|4|Wie viele Saiten hat ein normaler E-Bass?|5;6;3
a2|Salzburg|In welcher Stadt wurde Mozart geboren?|Wien;Graz;Bonn
a3|Bonn|In welcher Stadt wurde Beethoven geboren?|Wien;Leipzig;Köln
a3|Salvador Dalí;Dali;Dalí|Wer malte die zerfließenden Uhren?|Pablo Picasso;René Magritte;Joan Miró
a3|Gustav Klimt;Klimt|Wer malte „Der Kuss“?|Edvard Munch;Egon Schiele;Claude Monet
a2|Louvre|In welchem Museum hängt die Mona Lisa?|Prado;Uffizien;British Museum
`),
...api.neu({ cat: "Sport", t: "O" }, `
N2|Kylian Mbappé;Mbappe;Mbappé|Wer schoss im WM-Finale 2022 drei Tore?|Lionel Messi;Ángel Di María;Olivier Giroud
N2|Xabi Alonso;Alonso|Wer trainierte Leverkusen beim Meistertitel 2024?|Jürgen Klopp;Thomas Tuchel;Julian Nagelsmann
N3|Robert Lewandowski;Lewandowski|Wer schoss in einer Bundesliga-Saison 41 Tore?|Gerd Müller;Harry Kane;Erling Haaland
N3|Gerd Müller;Müller|Welcher Stürmer hieß „Bomber der Nation“?|Uwe Seeler;Rudi Völler;Karl-Heinz Rummenigge
N2|Franz Beckenbauer;Beckenbauer|Wen nannte man „den Kaiser“?|Uwe Seeler;Günter Netzer;Lothar Matthäus
N2|Signal Iduna Park;Westfalenstadion|Wie heißt das größte Fußballstadion Deutschlands?|Allianz Arena;Olympiastadion;Veltins-Arena
N2|Portugal|Für welches Land spielt Cristiano Ronaldo?|Spanien;Brasilien;Italien
N2|Norwegen|Für welches Land spielt Erling Haaland?|Schweden;Dänemark;England
N3|Leicester City;Leicester|Welcher Außenseiter wurde 2016 englischer Meister?|Aston Villa;Everton;West Ham United
N3|Griechenland|Welcher Außenseiter wurde 2004 Fußball-Europameister?|Portugal;Tschechien;Dänemark
O2|6|Wie viele Spieler pro Team stehen beim Volleyball auf dem Feld?|5;7;8
O3|6|Wie viele Spieler pro Team stehen beim Eishockey mit Torwart auf dem Eis?|5;7;8
O2|Jamaika|Aus welchem Land kommt Usain Bolt?|USA;Kenia;Trinidad und Tobago
O2|Steffi Graf;Graf|Welche Deutsche gewann 1988 den Golden Slam im Tennis?|Angelique Kerber;Sabine Lisicki;Anke Huber
O2|Boris Becker;Becker|Welcher Deutsche gewann mit 17 Jahren Wimbledon?|Michael Stich;Tommy Haas;Alexander Zverev
O3|Wimbledon|Welches Grand-Slam-Turnier wird auf Rasen gespielt?|French Open;US Open;Australian Open
O2|Dirk Nowitzki;Nowitzki|Welcher Deutsche wurde 2011 mit Dallas NBA-Meister?|Dennis Schröder;Detlef Schrempf;Franz Wagner
O2|Dennis Schröder;Schröder|Wer war 2023 Kapitän der deutschen Basketball-Weltmeister?|Franz Wagner;Dirk Nowitzki;Daniel Theis
O2|Chicago Bulls;Bulls|Mit welchem Team wurde Michael Jordan sechsmal NBA-Meister?|Los Angeles Lakers;Boston Celtics;Miami Heat
O3|Nico Rosberg;Rosberg|Welcher Deutsche wurde 2016 Formel-1-Weltmeister?|Sebastian Vettel;Nico Hülkenberg;Mick Schumacher
O2|Muhammad Ali;Ali;Cassius Clay|Welcher Boxer hieß früher Cassius Clay?|Mike Tyson;Joe Frazier;George Foreman
O2|Gelbes Trikot|Was trägt der Führende bei der Tour de France?|Grünes Trikot;Rosa Trikot;Weißes Trikot
O3|Rosa Trikot|Was trägt der Führende beim Giro d’Italia?|Gelbes Trikot;Rotes Trikot;Blaues Trikot
O2|501|Bei welcher Punktzahl startet ein Leg bei der Darts-WM?|301;701;1000
O2|300|Wie viele Punkte hat ein perfektes Spiel beim Bowling?|200;250;500
O2|Schwimmen|Womit beginnt ein Triathlon?|Radfahren;Laufen;Rudern
O3|Hole-in-one;Hole in one;Ass|Wie nennt man es beim Golf, wenn der Abschlag direkt im Loch landet?|Birdie;Eagle;Bogey
`),
...api.neu({ cat: "Essen & Trinken", t: "T" }, `
T1|Kichererbsen;Kichererbse|Woraus macht man Hummus?|Linsen;Bohnen;Auberginen
T2|Avocado|Woraus macht man Guacamole?|Gurke;Spinat;Zucchini
T2|Hartweizen;Hartweizengrieß|Aus welchem Getreide macht man klassische italienische Nudeln?|Roggen;Hafer;Dinkel
T2|Chinakohl|Aus welchem Gemüse macht man meistens Kimchi?|Rettich;Spinat;Lauch
T2|Löffelbiskuit;Löffelbiskuits|Welches Gebäck liegt im Tiramisu?|Butterkeks;Zwieback;Amarettini
T3|Eigelb;Ei;Eier|Womit wird eine echte Carbonara cremig?|Sahne;Mehl;Frischkäse
T3|Guanciale|Welcher Speck gehört in eine echte Carbonara?|Bacon;Serrano;Prosciutto
T2|Paella|Welches spanische Reisgericht kocht man in einer großen flachen Pfanne?|Risotto;Pilaw;Jambalaya
T3|Rote Bete;Rote Beete;Rote Rübe|Welches Gemüse macht Borschtsch rot?|Tomate;Paprika;Rotkohl
T2|Käsefondue;Fondue|In welches Schweizer Gericht taucht man Brot an langen Gabeln?|Raclette;Rösti;Älplermagronen
T2|Poutine|Welches kanadische Gericht besteht aus Pommes, Käse und Bratensoße?|Nachos;Chili Cheese;Mac and Cheese
T3|Haggis|Welches schottische Gericht wird aus Schafsinnereien gemacht?|Black Pudding;Shepherd’s Pie;Stovies
T3|Ceviche|Welches peruanische Gericht besteht aus rohem Fisch in Limettensaft?|Sashimi;Empanada;Carpaccio
T3|Sashimi|Wie heißt roher Fisch in Scheiben ganz ohne Reis?|Nigiri;Maki;Tempura
T2|Kabeljau|Welcher Fisch heißt in der Ostsee Dorsch?|Hering;Scholle;Seelachs
T2|Hering|Aus welchem Fisch macht man Rollmops?|Makrele;Sardine;Lachs
T2|Labskaus|Welches norddeutsche Seemannsgericht wird mit Pökelfleisch gemacht?|Grünkohl;Pannfisch;Birnen, Bohnen und Speck
T2|Konrad Adenauer|Welcher Bundeskanzler ließ sich eine Sojawurst patentieren?|Helmut Kohl;Ludwig Erhard;Willy Brandt
T3|Curry|Welches gelbe Pulver ist in Wahrheit eine Mischung aus vielen Gewürzen?|Kurkuma;Safran;Senf
T3|Capsaicin|Welcher Stoff macht Chilis scharf?|Koffein;Menthol;Piperin
T2|Honig|Welches Lebensmittel verdirbt praktisch nie?|Milch;Mehl;Butter
T2|Erdbeere|Welche Frucht trägt ihre Kerne außen?|Himbeere;Kiwi;Feige
T2|Kakaobohnen;Kakao;Kakaobohne|Woraus macht man Schokolade?|Kaffeebohnen;Haselnüsse;Datteln
U2|Trauben;Weintrauben;Weintraube|Woraus macht man Champagner?|Äpfel;Birnen;Gerste
U2|Reis|Woraus macht man Sake?|Weizen;Soja;Mais
U2|Mojito|Welcher Cocktail besteht aus Rum, Minze, Limette und Soda?|Caipirinha;Margarita;Daiquiri
U3|Cachaça;Cachaca|Welcher Schnaps gehört in einen Caipirinha?|Wodka;Tequila;Gin
U2|Orangensaft|Was gehört neben Wodka in einen Screwdriver?|Tomatensaft;Cola;Ananassaft
U2|Chai|Welcher indische Tee wird mit Milch und Gewürzen gekocht?|Matcha;Rooibos;Earl Grey
U2|Atlanta|In welcher Stadt wurde Coca-Cola erfunden?|New York;Chicago;Boston
`),
...api.neu({ cat: "Technik & Games", t: "W" }, `
W3|Tim Cook;Cook|Wer wurde 2011 Nachfolger von Steve Jobs bei Apple?|Steve Wozniak;Jony Ive;Craig Federighi
W2|2007|In welchem Jahr stellte Apple das erste iPhone vor?|2005;2010;2003
W2|ByteDance|Welche chinesische Firma steckt hinter TikTok?|Tencent;Alibaba;Huawei
W2|X|Wie heißt Twitter seit 2023?|Threads;Mastodon;Bluesky
W2|Elon Musk;Musk|Wer kaufte 2022 Twitter?|Jeff Bezos;Mark Zuckerberg;Bill Gates
W3|Schweiz|In welchem Land steht der Hauptsitz des CERN?|Frankreich;Deutschland;Belgien
W3|Konrad Zuse;Zuse|Welcher Deutsche baute 1941 den ersten funktionsfähigen programmgesteuerten Computer?|Werner von Siemens;Carl Friedrich Gauß;Manfred von Ardenne
W3|Enigma|Wie hieß die Verschlüsselungsmaschine der Wehrmacht?|Colossus;Eniac;Bombe
W3|Alan Turing;Turing|Welcher Brite half entscheidend, die Enigma zu knacken?|Stephen Hawking;Charles Babbage;Ian Fleming
W2|Concorde|Wie hieß das berühmte Überschall-Passagierflugzeug?|Jumbo;Dreamliner;Caravelle
W3|Airbus A380;A380|Wie heißt das größte Passagierflugzeug der Welt?|Boeing 747;Boeing 777;Airbus A350
W3|TGV|Wie heißt der französische Hochgeschwindigkeitszug?|ICE;AVE;Thalys
W3|SpaceX|Welche Firma baut die Rakete Falcon 9?|Blue Origin;Boeing;NASA
b2|Schweden|Aus welchem Land kommt IKEA?|Dänemark;Finnland;Norwegen
b2|Dänemark|Aus welchem Land kommt Lego?|Schweden;Deutschland;Niederlande
b2|Südkorea|Aus welchem Land kommt Samsung?|Japan;China;Taiwan
b2|Japan|Aus welchem Land kommen Sony und Nintendo?|Südkorea;China;USA
b2|Finnland|Aus welchem Land kommt Nokia?|Schweden;Norwegen;Dänemark
b2|Schweiz|Aus welchem Land kommt die Uhrenmarke Rolex?|Frankreich;Deutschland;Italien
b3|Spanien|Aus welchem Land kommt die Modekette Zara?|Italien;Schweden;Frankreich
b2|Schweden|Aus welchem Land kommt H&M?|Dänemark;Niederlande;Spanien
b2|Herzogenaurach|Aus welcher Kleinstadt kommen Adidas und Puma?|Metzingen;Ansbach;Erlangen
b3|Tschechien|Aus welchem Land kommt die Automarke Škoda?|Polen;Slowakei;Rumänien
b3|Rumänien|Aus welchem Land kommt die Automarke Dacia?|Bulgarien;Tschechien;Ungarn
b3|Volvo|Welche Automarke stammt aus Göteborg?|Saab;Skoda;Seat
b3|Hans Riegel|Welcher Gründer aus Bonn steckt hinter dem Namen Haribo?|Hans Richter;Harald Bode;Heinrich Ritter
V2|Epic Games;Epic|Welche Firma entwickelte Fortnite?|Mojang;Activision;Riot Games
V2|Riot Games;Riot|Welche Firma entwickelte „League of Legends“?|Blizzard;Valve;Epic Games
V2|Pikachu|Welches gelbe Pokémon begleitet Ash?|Glumanda;Mauzi;Evoli
V3|Glurak|Zu welchem Pokémon wird Glumanda am Ende?|Glutexo;Turtok;Dragoran
V3|Enderdrache|Wie heißt der Endgegner in Minecraft?|Wither;Warden;Creeper
V3|Tetris|Welches Spiel erfand der Russe Alexei Paschitnow?|Pac-Man;Snake;Minesweeper
V2|Pac-Man;Pacman|Welche gelbe Spielfigur flieht vor bunten Geistern?|Sonic;Kirby;Q*bert
V2|FIFA|Wie hieß das Spiel „EA Sports FC“ früher?|PES;NBA 2K;Madden
`),
...api.neu({ cat: "Sprache & Logik", t: "e" }, `
c2|Dativ|Wie heißt der dritte Fall?|Akkusativ;Genitiv;Nominativ
c2|Verb;Verben;Tuwort;Zeitwort|Wie heißt die Wortart von „laufen“ und „essen“?|Adjektiv;Nomen;Artikel
c2|Adjektiv;Adjektive;Eigenschaftswort;Wiewort|Wie heißt die Wortart von „schön“ und „groß“?|Verb;Pronomen;Präposition
c4|Metapher|Wie nennt man ein sprachliches Bild wie „Wüstenschiff“?|Ironie;Alliteration;Reim
c4|Alliteration|Wie nennt man mehrere Wörter mit demselben Anfangslaut hintereinander?|Metapher;Reim;Anapher
r2|Danke|Was bedeutet das englische „Thanks“ auf Deutsch?|Bitte;Entschuldigung;Hallo
r2|Danke|Was bedeutet das italienische „Grazie“?|Bitte;Guten Tag;Prost
r2|Danke|Was bedeutet das japanische „Arigato“?|Hallo;Tschüss;Bitte
r3|Prost|Was bedeutet das spanische „Salud“ beim Anstoßen?|Guten Appetit;Danke;Gute Nacht
r3|Guten Tag;Guten Morgen;Hallo|Was bedeutet das französische „Bonjour“?|Gute Nacht;Danke;Auf Wiedersehen
r3|Hakuna Matata|Welcher Satz aus „Der König der Löwen“ heißt auf Swahili „Es gibt keine Probleme“?|Carpe diem;Akuna Kenia;Simba Safari
t3|Mandarin;Chinesisch;Hochchinesisch|Welche Sprache hat weltweit die meisten Muttersprachler?|Englisch;Spanisch;Hindi
t2|Yen|Wie heißt die Währung in Japan?|Yuan;Won;Baht
t3|Forint|Wie heißt die Währung in Ungarn?|Zloty;Leu;Lew
t3|Schilling|Wie hieß die Währung in Österreich vor dem Euro?|Franken;Krone;Mark
t3|Peseta;Peseten|Wie hieß die Währung in Spanien vor dem Euro?|Lira;Escudo;Drachme
t3|Drachme;Drachmen|Wie hieß die Währung in Griechenland vor dem Euro?|Dinar;Lira;Denar
e1|Polizei|Wen erreicht man in Deutschland unter 110?|Feuerwehr;Rettungsdienst;Giftnotruf
e1|112|Unter welcher Nummer erreicht man in ganz Europa den Notruf?|110;911;115
e2|TÜV;TÜV-Plakette;HU;Hauptuntersuchung|Was muss ein Auto in Deutschland alle zwei Jahre bestehen?|Inspektion;Ölwechsel;Abgassteuer
e2|50|Wie schnell darf man in Deutschland innerorts höchstens fahren, wenn nichts anderes dasteht?|30;60;70
e2|100|Wie schnell darf ein Auto in Deutschland auf der Landstraße höchstens fahren?|80;120;130
e2|130|Welche Richtgeschwindigkeit gilt auf deutschen Autobahnen?|120;100;150
e2|0,5;0,5 Promille;0.5|Ab wie viel Promille droht Autofahrern über 21 ein Bußgeld?|1,1;0,3;0,8
d2|360|Wie viele Grad hat ein voller Kreis?|180;90;400
d2|Pi;π|Welche Zahl beginnt mit 3,14159?|e;Phi;Wurzel 2
d2|2|Welche ist die einzige gerade Primzahl?|1;4;6
d3|11|Welche Primzahl kommt direkt nach 7?|9;13;8
d2|32|Wie viele Karten hat ein Skatblatt?|52;36;24
d2|3|Wie viele Spieler braucht man für Skat?|2;4;5
`),
...api.neu({ cat: "Comics & Märchen", t: "X" }, `
X2|Clark Kent|Wie heißt Superman im normalen Leben?|Bruce Wayne;Peter Parker;Barry Allen
X2|Kryptonit|Welches grüne Gestein schwächt Superman?|Vibranium;Adamantium;Smaragd
X3|Wakanda|Aus welchem fiktiven Land kommt Black Panther?|Zamunda;Asgard;Latveria
X2|Thanos|Welcher Bösewicht löscht mit einem Fingerschnippen das halbe Universum aus?|Loki;Ultron;Joker
X2|Gryffindor|In welchem Haus ist Harry Potter?|Slytherin;Hufflepuff;Ravenclaw
X2|Dobby|Wie heißt der Hauself, den Harry Potter befreit?|Kreacher;Winky;Griphook
X2|Chewbacca;Chewie|Wie heißt der Wookiee an der Seite von Han Solo?|Yoda;Jabba;Grogu
X2|Millennium Falke;Millennium Falcon;Rasender Falke|Wie heißt das Raumschiff von Han Solo?|Enterprise;Todesstern;Nautilus
X2|Lichtschwert|Mit welcher Waffe kämpfen Jedi?|Laserpistole;Bogen;Dreizack
Y1|Bart|Wie heißt der Sohn von Homer Simpson?|Milhouse;Ned;Moe
Y2|Ananas|In welcher Frucht wohnt SpongeBob?|Melone;Kürbis;Kokosnuss
Y2|Obelix|Wer fiel als Kind in den Zaubertrank?|Asterix;Miraculix;Troubadix
Y2|Miraculix|Wie heißt der Druide bei Asterix?|Majestix;Troubadix;Verleihnix
Y2|Entenhausen|In welcher Stadt lebt Donald Duck?|Springfield;Bikini Bottom;Mausdorf
Y2|Dagobert Duck;Dagobert;Onkel Dagobert|Welche Ente badet am liebsten in ihrem Geld?|Donald Duck;Gustav Gans;Daniel Düsentrieb
Y2|Struppi|Wie heißt der weiße Hund von Tim?|Idefix;Snoopy;Rantanplan
Y3|Rantanplan|Wie heißt der dümmste Hund im Wilden Westen von Lucky Luke?|Jolly Jumper;Idefix;Struppi
Z1|Wolf|Wer frisst die Großmutter von Rotkäppchen?|Bär;Hexe;Fuchs
Z2|Rumpelstilzchen|Wer kann im Märchen Stroh zu Gold spinnen?|Rapunzel;Frau Holle;Aschenputtel
Z2|Frau Holle|Wer schüttelt im Märchen die Betten, damit es schneit?|Schneekönigin;Dornröschen;Goldmarie
Z2|Bremen|In welche Stadt wollen Esel, Hund, Katze und Hahn im Märchen?|Hameln;Hamburg;Köln
Z2|Hameln|Aus welcher Stadt lockte der Rattenfänger die Kinder?|Bremen;Göttingen;Kassel
Z2|Herr Nilsson;Nilsson|Wie heißt der Affe von Pippi Langstrumpf?|Kleiner Onkel;King Louie;Rafiki
Z3|Karl May;May|Wer schrieb die Winnetou-Romane?|Jules Verne;Theodor Storm;James Fenimore Cooper
Z3|Jules Verne;Verne|Wer schrieb „In 80 Tagen um die Welt“?|H. G. Wells;Victor Hugo;Mark Twain
Z3|Moby Dick|Welchen weißen Wal jagt Kapitän Ahab?|Free Willy;Flipper;Leviathan
M2|Odin;Wotan|Wer ist der oberste Gott der Wikinger?|Thor;Loki;Balder
M2|David|Wer besiegte Goliath?|Samson;Saul;Salomo
M3|30|Für wie viele Silberlinge wurde Jesus verraten?|10;50;100
M2|Excalibur|Wie heißt das Schwert von König Artus?|Balmung;Durendal;Mjölnir
M3|Ikarus|Wer flog in der Sage mit Wachsflügeln zu nah an die Sonne?|Dädalus;Orpheus;Theseus
M3|Medusa|Welche Sagengestalt hatte Schlangen als Haare?|Kirke;Hydra;Sphinx
M3|Minotaurus|Welches Wesen lebte im Labyrinth auf Kreta?|Zentaur;Zyklop;Hydra
M3|Siegfried|Welcher Held badete im Drachenblut?|Hagen;Beowulf;Parzival
`),
...api.neu({ cat: "Promis & Streamer", t: "S" }, `
S2|Heidi Klum;Klum|Wer moderiert „Germany’s Next Topmodel“?|Barbara Schöneberger;Lena Gercke;Sylvie Meis
S2|Tom Kaulitz;Kaulitz|Mit welchem Tokio-Hotel-Musiker ist Heidi Klum verheiratet?|Bill Kaulitz;Gustav Schäfer;Georg Listing
S2|Meghan Markle;Meghan|Wen heiratete Prinz Harry 2018?|Kate Middleton;Emma Watson;Pippa Middleton
S2|Kate Middleton;Kate;Catherine|Wie heißt die Frau von Prinz William?|Meghan Markle;Camilla;Diana
S2|Diana;Prinzessin Diana;Lady Di;Lady Diana|Wie hieß die Mutter von Prinz William und Prinz Harry?|Camilla;Anne;Margaret
S2|Paris|In welcher Stadt verunglückte Prinzessin Diana 1997?|London;Rom;Monaco
S2|Victoria;Victoria Beckham;Posh Spice|Wie heißt die Frau von David Beckham mit Vornamen?|Emma;Geri;Melanie
S2|Beyoncé;Beyonce|Mit welcher Sängerin ist Jay-Z verheiratet?|Rihanna;Alicia Keys;Mariah Carey
S2|Kanada|Aus welchem Land stammt Justin Bieber?|USA;England;Australien
S2|Kolumbien|Aus welchem Land stammt Shakira?|Spanien;Mexiko;Brasilien
S2|Oprah Winfrey;Oprah|Welche Amerikanerin wurde mit ihrer Talkshow Milliardärin?|Ellen DeGeneres;Whoopi Goldberg;Tyra Banks
S3|Karl Lagerfeld;Lagerfeld|Welcher Deutsche war Jahrzehnte Chefdesigner bei Chanel?|Wolfgang Joop;Jil Sander;Hugo Boss
S2|Knossi;Jens Knossalla|Welcher Streamer trägt gern eine Krone und nennt sich König des Internets?|MontanaBlack;Trymacs;Papaplatte
S2|Buxtehude|Aus welcher Stadt kommt MontanaBlack?|Hamburg;Bremen;Stade
S2|Joko Winterscheidt;Joko;Winterscheidt|Mit wem tritt Klaas Heufer-Umlauf seit Jahren im Fernsehen auf?|Jan Böhmermann;Olli Schulz;Matthias Opdenhövel
S3|Hape Kerkeling;Kerkeling|Wer spielte Horst Schlämmer?|Otto Waalkes;Anke Engelke;Bastian Pastewka
S2|Otto Waalkes;Otto|Welcher Komiker aus Emden zeichnet Ottifanten?|Loriot;Mike Krüger;Dieter Hallervorden
S3|Loriot;Vicco von Bülow|Wie nannte sich der Humorist Vicco von Bülow?|Otto;Heinz Erhardt;Janosch
S2|Greta Thunberg;Thunberg|Welche Schwedin startete „Fridays for Future“?|Luisa Neubauer;Malala Yousafzai;Carola Rackete
S3|Malala Yousafzai;Malala|Wer bekam mit 17 Jahren den Friedensnobelpreis?|Greta Thunberg;Mutter Teresa;Anne Frank
`),
];
