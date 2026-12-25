// Knifflige Fragen für die hohen Felder im Quiz-Board (400 und 500 Punkte), dazu Internet-Endungen.
// Zeile: Thema+Stufe|Frage|Richtig;weitere richtige|falsch;falsch;falsch|Englisch|richtig|falsch   (ohne Englisch: nur im deutschen Spiel)
const CAT = { B: "Natur & Tiere", D: "Wissenschaft", K: "Geschichte", J: "Geschichte", L: "Geschichte", S: "Promis & Streamer", Y: "Comics & Märchen", Q: "Film & Musik", U: "Essen & Trinken", W: "Technik & Games", c: "Sprache & Logik", s: "Sprache & Logik", d: "Sprache & Logik", e: "Sprache & Logik", v: "Geografie" };
const RAW = `
B4|Wie heißt die Lehre von den Pilzen?|Mykologie|Botanik;Zoologie;Virologie|What is the study of fungi called?|mycology|botany;zoology;virology
B4|In welchem Teil der Pflanzenzelle findet die Fotosynthese statt?|Chloroplasten;Chloroplast|Zellkern;Mitochondrien;Zellwand|In which part of a plant cell does photosynthesis happen?|chloroplasts;chloroplast|nucleus;mitochondria;cell wall
B5|Wie heißt das Gewebe, das in Pflanzen Wasser nach oben leitet?|Xylem;Holzteil|Phloem;Kambium;Plasma|What is the tissue called that carries water up through a plant?|xylem|phloem;cambium;plasma
B5|Welche Pflanze hat die größte einzelne Blüte der Welt?|Rafflesia;Rafflesie;Riesenrafflesie|Titanenwurz;Sonnenblume;Riesenseerose|Which plant has the largest single flower in the world?|Rafflesia;corpse lily|titan arum;sunflower;giant water lily
B4|Wie heißt der Urkontinent, in dem früher alle Erdteile zusammenhingen?|Pangäa;Pangaea|Gondwana;Laurasia;Atlantis|What was the supercontinent called in which all land was once joined?|Pangaea;Pangea|Gondwana;Laurasia;Atlantis
B5|Wie heißt die Altersbestimmung von Holz mithilfe der Jahresringe?|Dendrochronologie|Radiologie;Stratigrafie;Seismologie|What is dating wood by its growth rings called?|dendrochronology|radiology;stratigraphy;seismology
B4|Wie nennt man Boden, der das ganze Jahr über gefroren bleibt?|Permafrost;Permafrostboden;Dauerfrostboden|Packeis;Gletscher;Raureif|What do you call ground that stays frozen all year round?|permafrost|pack ice;glacier;hoarfrost
B4|Welcher Baum mit fächerförmigen Blättern gilt als lebendes Fossil?|Ginkgo;Gingko;Ginko|Ahorn;Platane;Akazie|Which tree with fan-shaped leaves is called a living fossil?|ginkgo;gingko|maple;plane tree;acacia
B5|Aus welcher Blume stammt der Herzwirkstoff Digitalis?|Fingerhut;Roter Fingerhut|Maiglöckchen;Mohn;Arnika|Which flower does the heart drug digitalis come from?|foxglove|lily of the valley;poppy;arnica
D4|Wie lautet der Fachbegriff für Blutarmut?|Anämie|Leukämie;Hämophilie;Sepsis|What is the medical term for having too few red blood cells?|anaemia;anemia|leukaemia;haemophilia;sepsis
D5|Welcher Knochen heißt mit Fachbegriff Clavicula?|Schlüsselbein|Schulterblatt;Brustbein;Kniescheibe|Which bone is the clavicle?|collarbone|shoulder blade;breastbone;kneecap
D5|Welcher Knochen heißt mit Fachbegriff Patella?|Kniescheibe|Schlüsselbein;Wadenbein;Elle|Which bone is the patella?|kneecap|collarbone;calf bone;ulna
D4|Wie heißen die roten Blutkörperchen mit Fachbegriff?|Erythrozyten;Erythrocyten|Leukozyten;Thrombozyten;Lymphozyten|What is the scientific name for red blood cells?|erythrocytes;erythrocyte|leukocytes;thrombocytes;lymphocytes
D5|Welcher Teil des Gehirns ist nach dem Seepferdchen benannt?|Hippocampus|Amygdala;Hypophyse;Thalamus|Which part of the brain is named after the seahorse?|hippocampus|amygdala;pituitary gland;thalamus
D5|Wie lautet der Fachbegriff für Kurzsichtigkeit?|Myopie|Hyperopie;Katarakt;Glaukom|What is the medical term for short-sightedness?|myopia|hyperopia;cataract;glaucoma
D4|Wie heißt die Angst vor Höhe mit Fachbegriff?|Akrophobie|Agoraphobie;Klaustrophobie;Arachnophobie|What is the fear of heights called?|acrophobia|agoraphobia;claustrophobia;arachnophobia
J4|Bei welchem Ort besiegten die Athener 490 v. Chr. die Perser?|Marathon|Salamis;Thermopylen;Troja|Where did the Athenians defeat the Persians in 490 BC?|Marathon|Salamis;Thermopylae;Troy
J5|Welcher König von Babylon ist für seine Gesetzessammlung berühmt?|Hammurapi;Hammurabi|Nebukadnezar;Gilgamesch;Dareios|Which king of Babylon is famous for his code of laws?|Hammurabi|Nebuchadnezzar;Gilgamesh;Darius
J5|Wer war der letzte weströmische Kaiser?|Romulus Augustulus;Romulus Augustus|Nero;Konstantin;Justinian|Who was the last Western Roman emperor?|Romulus Augustulus;Romulus Augustus|Nero;Constantine;Justinian
J4|Wie hieß der Marktplatz im alten Athen?|Agora|Akropolis;Forum;Kolosseum|What was the marketplace in ancient Athens called?|agora|acropolis;forum;colosseum
J5|Zu welcher Burg ging König Heinrich IV. 1077 als Büßer?|Canossa|Wartburg;Hohenzollern;Avignon|To which castle did King Henry IV walk as a penitent in 1077?|Canossa|Wartburg;Hohenzollern;Avignon
J4|Bei welchem Ort siegte Wilhelm der Eroberer 1066?|Hastings|Agincourt;Waterloo;Crécy|Where did William the Conqueror win in 1066?|Hastings|Agincourt;Waterloo;Crécy
J5|Wie heißt das berühmte englische Dokument von 1215, das die Macht des Königs begrenzte?|Magna Carta;Magna Charta|Bill of Rights;Goldene Bulle;Domesday Book|What is the famous English document of 1215 that limited the king's power?|Magna Carta;Magna Charta|Bill of Rights;Golden Bull;Domesday Book
J4|Welchen Fluss überschritt Cäsar 49 v. Chr. und begann so den Bürgerkrieg?|Rubikon;Rubicon|Tiber;Po;Rhein|Which river did Caesar cross in 49 BC to start a civil war?|Rubicon|Tiber;Po;Rhine
K5|In welcher Schlacht besiegte Preußen 1866 Österreich?|Königgrätz;Schlacht bei Königgrätz;Sadowa|Sedan;Leipzig;Austerlitz|In which battle did Prussia defeat Austria in 1866?|Königgrätz;Koniggratz;Sadowa|Sedan;Leipzig;Austerlitz
K4|Unter welchem Namen wurde Josef Dschugaschwili bekannt?|Stalin;Josef Stalin|Lenin;Trotzki;Rasputin|By what name did Joseph Dzhugashvili become known?|Stalin;Joseph Stalin;Josef Stalin|Lenin;Trotsky;Rasputin
K5|Wer war der letzte Schah des Iran?|Mohammad Reza Pahlavi;Reza Pahlavi;Pahlavi|Ruhollah Chomeini;Saddam Hussein;Haile Selassie|Who was the last Shah of Iran?|Mohammad Reza Pahlavi;Reza Pahlavi;Pahlavi|Ruhollah Khomeini;Saddam Hussein;Haile Selassie
K4|Wie lautete der Deckname für den deutschen Angriff auf die Sowjetunion 1941?|Barbarossa;Unternehmen Barbarossa;Operation Barbarossa|Overlord;Seelöwe;Weserübung|What was the code name for the German attack on the Soviet Union in 1941?|Barbarossa;Operation Barbarossa|Overlord;Sea Lion;Weserübung
K5|Welcher US-Präsident kaufte 1803 Louisiana von Frankreich?|Thomas Jefferson;Jefferson|George Washington;Abraham Lincoln;John Adams|Which US president bought Louisiana from France in 1803?|Thomas Jefferson;Jefferson|George Washington;Abraham Lincoln;John Adams
K4|Wer war der erste Präsident der Türkei?|Atatürk;Mustafa Kemal Atatürk;Kemal Atatürk;Mustafa Kemal|Recep Tayyip Erdoğan;Süleyman der Prächtige;İsmet İnönü|Who was the first president of Turkey?|Atatürk;Mustafa Kemal Atatürk;Kemal Atatürk;Mustafa Kemal|Recep Tayyip Erdoğan;Suleiman the Magnificent;İsmet İnönü
K5|In welcher Stadt teilten Spanien und Portugal 1494 per Vertrag die Neue Welt auf?|Tordesillas|Madrid;Lissabon;Sevilla|In which town did Spain and Portugal sign the 1494 treaty dividing the New World?|Tordesillas|Madrid;Lisbon;Seville
L4|Wie heißt das Parlament von Israel?|Knesset|Duma;Sejm;Riksdag|What is the parliament of Israel called?|Knesset|Duma;Sejm;Riksdag
L4|Wie heißt das Unterhaus des russischen Parlaments?|Duma;Staatsduma|Knesset;Sejm;Kreml|What is the lower house of the Russian parliament called?|Duma;State Duma|Knesset;Sejm;Kremlin
L5|Wie heißt das Parlament von Dänemark?|Folketing|Storting;Riksdag;Althing|What is the parliament of Denmark called?|Folketing;Folketinget|Storting;Riksdag;Althing
L5|Wie heißt das Parlament von Island?|Althing;Althingi|Folketing;Storting;Riksdag|What is the parliament of Iceland called?|Althing;Althingi|Folketing;Storting;Riksdag
L4|In welcher Stadt sitzt der Internationale Gerichtshof?|Den Haag;Haag|Genf;Brüssel;Straßburg|In which city is the International Court of Justice?|The Hague;Hague;Den Haag|Geneva;Brussels;Strasbourg
L5|Wie viele Sitze hat der US-Senat?|100|50;435;538|How many seats does the US Senate have?|100|50;435;538
L4|Wie viele ständige Mitglieder hat der UN-Sicherheitsrat?|5|7;10;15|How many permanent members does the UN Security Council have?|5|7;10;15
L5|Wer war der erste Generalsekretär der Vereinten Nationen?|Trygve Lie;Lie|Kofi Annan;Dag Hammarskjöld;Kurt Waldheim|Who was the first Secretary-General of the United Nations?|Trygve Lie;Lie|Kofi Annan;Dag Hammarskjöld;Kurt Waldheim
S5|Welcher Schauspieler heißt eigentlich Thomas Mapother?|Tom Cruise|Tom Hanks;Brad Pitt;Johnny Depp|Which actor was born Thomas Mapother?|Tom Cruise|Tom Hanks;Brad Pitt;Johnny Depp
S5|Welche Sängerin heißt eigentlich Katheryn Hudson?|Katy Perry|Lady Gaga;Pink;Kesha|Which singer was born Katheryn Hudson?|Katy Perry|Lady Gaga;Pink;Kesha
S4|Welcher Musiker hieß ursprünglich Reginald Dwight?|Elton John|David Bowie;Phil Collins;Rod Stewart|Which musician was born Reginald Dwight?|Elton John|David Bowie;Phil Collins;Rod Stewart
S5|Welcher Musiker heißt eigentlich Gordon Sumner?|Sting|Bono;Seal;Moby|Which musician was born Gordon Sumner?|Sting|Bono;Seal;Moby
S4|Welche Filmlegende hieß ursprünglich Norma Jeane?|Marilyn Monroe|Audrey Hepburn;Grace Kelly;Marlene Dietrich|Which film legend was born Norma Jeane?|Marilyn Monroe|Audrey Hepburn;Grace Kelly;Marlene Dietrich
S4|Welcher Sänger hieß ursprünglich Farrokh Bulsara?|Freddie Mercury|George Michael;Prince;Elton John|Which singer was born Farrokh Bulsara?|Freddie Mercury|George Michael;Prince;Elton John
S5|Welcher Sänger heißt eigentlich Paul Hewson?|Bono|Sting;Mick Jagger;Chris Martin|Which singer's real name is Paul Hewson?|Bono|Sting;Mick Jagger;Chris Martin
S5|Welcher Schauspieler heißt eigentlich Mark Sinclair?|Vin Diesel|Dwayne Johnson;Jason Statham;Bruce Willis|Which actor's real name is Mark Sinclair?|Vin Diesel|Dwayne Johnson;Jason Statham;Bruce Willis
S4|Welcher Rapper heißt eigentlich Calvin Broadus?|Snoop Dogg;Snoop|Ice Cube;50 Cent;Dr. Dre|Which rapper's real name is Calvin Broadus?|Snoop Dogg;Snoop|Ice Cube;50 Cent;Dr. Dre
S4|Welcher deutsche YouTuber heißt eigentlich Erik Range?|Gronkh|Rezo;PietSmiet;Unge
S3|Welche berühmte Mutter managte die Karrieren von Kim, Khloé und Kourtney?|Kris Jenner;Kris;Kris Kardashian|Caitlyn Jenner;Paris Hilton;Tina Knowles|Which famous mother managed the careers of Kim, Khloé and Kourtney?|Kris Jenner;Kris;Kris Kardashian|Caitlyn Jenner;Paris Hilton;Tina Knowles
Y4|Wer ist der Erfinder der Simpsons?|Matt Groening;Groening|Seth MacFarlane;Walt Disney;Trey Parker|Who created The Simpsons?|Matt Groening;Groening|Seth MacFarlane;Walt Disney;Trey Parker
Y5|Wer zeichnete die Peanuts mit Snoopy?|Charles M. Schulz;Charles Schulz;Schulz|Jim Davis;Carl Barks;Matt Groening|Who drew Peanuts with Snoopy?|Charles M. Schulz;Charles Schulz;Schulz|Jim Davis;Carl Barks;Matt Groening
Y5|Unter welchem Künstlernamen erschien „Tim und Struppi“?|Hergé;Herge|Peyo;Uderzo;Morris|Under which pen name was Tintin published?|Hergé;Herge|Peyo;Uderzo;Morris
Y5|Welcher Zeichner erfand die Schlümpfe?|Peyo|Hergé;Morris;Uderzo|Which cartoonist created the Smurfs?|Peyo|Hergé;Morris;Uderzo
Y4|Wer war der Zeichner von Asterix?|Albert Uderzo;Uderzo|Hergé;Peyo;Morris|Who drew Asterix?|Albert Uderzo;Uderzo|Hergé;Peyo;Morris
Y4|Wer erfand Dragon Ball?|Akira Toriyama;Toriyama|Eiichiro Oda;Masashi Kishimoto;Hayao Miyazaki|Who created Dragon Ball?|Akira Toriyama;Toriyama|Eiichiro Oda;Masashi Kishimoto;Hayao Miyazaki
Y5|Wer erfand One Piece?|Eiichiro Oda;Oda|Akira Toriyama;Masashi Kishimoto;Tite Kubo|Who created One Piece?|Eiichiro Oda;Oda|Akira Toriyama;Masashi Kishimoto;Tite Kubo
Y4|Wie heißt die Katze von Gargamel?|Azrael|Garfield;Luzifer;Sylvester|What is Gargamel's cat called?|Azrael|Garfield;Lucifer;Sylvester
Y4|Mit welchem Kurzfilm wurde Micky Maus 1928 berühmt?|Steamboat Willie|Fantasia;Bambi;Dumbo|Which 1928 short film made Mickey Mouse famous?|Steamboat Willie|Fantasia;Bambi;Dumbo
Y5|In welchem US-Bundesstaat liegt South Park?|Colorado|Texas;Kansas;Nevada|In which US state is South Park?|Colorado|Texas;Kansas;Nevada
Y3|Wie heißt die Familie in „Family Guy“ mit Nachnamen?|Griffin|Simpson;Smith;Belcher|What is the surname of the family in Family Guy?|Griffin|Simpson;Smith;Belcher
Q3|Welchen Decknamen benutzt Walter White in „Breaking Bad“?|Heisenberg|Einstein;Oppenheimer;Mendel|What alias does Walter White use in Breaking Bad?|Heisenberg|Einstein;Oppenheimer;Mendel
Q5|Wie heißt die Hähnchenkette in „Breaking Bad“?|Los Pollos Hermanos;Pollos Hermanos|Big Kahuna Burger;Krosse Krabbe;Dunder Mifflin|What is the chicken chain in Breaking Bad called?|Los Pollos Hermanos;Pollos Hermanos|Big Kahuna Burger;Krusty Krab;Dunder Mifflin
Q5|Wie heißt die Papierfirma in „The Office“ aus den USA?|Dunder Mifflin|Initech;Wayne Enterprises;Stark Industries|What is the paper company in the US version of The Office?|Dunder Mifflin|Initech;Wayne Enterprises;Stark Industries
Q4|Wie heißt das Café in „Friends“?|Central Perk|MacLaren's;Cheers;Café Nervosa|What is the coffee shop in Friends called?|Central Perk|MacLaren's;Cheers;Café Nervosa
Q5|Wie heißt die Stammkneipe in „How I Met Your Mother“?|MacLaren's;MacLaren’s;MacLarens;MacLaren's Pub;McLarens|Central Perk;Cheers;Moe's|What is the bar in How I Met Your Mother called?|MacLaren's;MacLarens;MacLaren's Pub;McLarens|Central Perk;Cheers;Moe's
Q4|Welche Familie hat in „Game of Thrones“ einen Löwen im Wappen?|Lannister;Lennister|Stark;Targaryen;Baratheon|Which family has a lion as its sigil in Game of Thrones?|Lannister|Stark;Targaryen;Baratheon
Q4|Auf welchem Kontinent liegt in „Game of Thrones“ Königsmund?|Westeros|Essos;Mittelerde;Narnia|On which continent is King's Landing in Game of Thrones?|Westeros|Essos;Middle-earth;Narnia
Q4|Wie heißt Dr. House mit Vornamen?|Gregory;Greg|James;Robert;Eric|What is Dr. House's first name?|Gregory;Greg|James;Robert;Eric
Q4|In welcher Stadt spielt die Serie „Dexter“ hauptsächlich?|Miami|Los Angeles;Boston;Chicago|In which city is the series Dexter mainly set?|Miami|Los Angeles;Boston;Chicago
Q4|Wie heißt „Baby Yoda“ aus „The Mandalorian“ wirklich?|Grogu|Din Djarin;Ahsoka;Ewok|What is Baby Yoda's real name in The Mandalorian?|Grogu|Din Djarin;Ahsoka;Ewok
Q5|In welcher Kleinstadt spielt die deutsche Serie „Dark“?|Winden|Hawkins;Schwarzwald;Finsterau|In which small town is the German series Dark set?|Winden|Hawkins;Black Forest;Finsterau
Q4|In welcher Stadt spielt „Peaky Blinders“?|Birmingham|London;Manchester;Liverpool|In which city is Peaky Blinders set?|Birmingham|London;Manchester;Liverpool
Q5|Welche Nummer trägt die Hauptfigur in der ersten Staffel „Squid Game“?|456|001;067;218|What number does the main character wear in the first season of Squid Game?|456|001;067;218
Q3|Wie wird der Anführer der Bande in „Haus des Geldes“ genannt?|Professor;Der Professor;El Profesor|Berlin;Tokio;Denver|What is the leader of the gang in Money Heist called?|Professor;The Professor;El Profesor|Berlin;Tokyo;Denver
Q4|Wie heißt der Kommissar im „Tatort“ aus Münster mit Nachnamen?|Thiel;Frank Thiel|Boerne;Borowski;Schimanski
U4|Welche Spirituose ist die Basis des Cocktails Manhattan?|Whiskey;Whisky;Rye;Bourbon|Gin;Rum;Wodka|What spirit is the base of a Manhattan cocktail?|whiskey;whisky;rye;bourbon|gin;rum;vodka
U4|Welcher Cocktail besteht aus Wodka, Kaffeelikör und Sahne?|White Russian;Weißer Russe|Black Russian;Mudslide;Moscow Mule|Which cocktail is made of vodka, coffee liqueur and cream?|White Russian|Black Russian;Espresso Martini;Moscow Mule
U3|Welcher Likör färbt Cocktails blau?|Blue Curaçao;Curaçao;Blue Curacao;Curacao|Amaretto;Campari;Limoncello|Which liqueur turns cocktails blue?|Blue Curaçao;Curaçao;Blue Curacao;Curacao|amaretto;Campari;limoncello
U5|Aus welcher Rebsorte wird Chablis gemacht?|Chardonnay|Riesling;Merlot;Silvaner|Which grape is Chablis made from?|Chardonnay|Riesling;Merlot;Silvaner
U4|Aus welcher Frucht wird Calvados gebrannt?|Apfel;Äpfel;Äpfeln|Birne;Pflaume;Kirsche|Which fruit is Calvados made from?|apple;apples|pear;plum;cherry
U5|Wie heißt neben Arabica die zweite wichtige Kaffeebohnensorte?|Robusta;Canephora|Java;Colombia;Mokka|What is the second major type of coffee bean besides Arabica?|Robusta;Canephora|Java;Colombia;Mocha
U5|Was war Dom Pérignon, nach dem der Champagner heißt, von Beruf?|Mönch;Benediktinermönch|Winzer;Arzt;Koch|What was Dom Pérignon, after whom the champagne is named?|a monk;monk|a farmer;a doctor;a cook
U4|In welchem mexikanischen Schnaps schwimmt manchmal eine Raupe?|Mezcal;Mescal;Meskal|Pisco;Cachaça;Grappa|Which Mexican spirit is sometimes sold with a worm in it?|mezcal;mescal|pisco;cachaça;grappa
U4|Wie heißt eine Sektflasche mit 1,5 Litern?|Magnum;Magnumflasche|Piccolo;Jeroboam;Nebukadnezar|What do you call a 1.5-litre bottle of champagne?|magnum|piccolo;jeroboam;nebuchadnezzar
U5|Welche Zutat macht Tonic Water bitter?|Chinin|Hopfen;Koffein;Wermut|What makes tonic water bitter?|quinine|hops;caffeine;wormwood
W4|Wer gilt als erste Programmiererin der Geschichte?|Ada Lovelace;Lovelace;Ada|Marie Curie;Grace Hopper;Hedy Lamarr|Who is seen as the first computer programmer in history?|Ada Lovelace;Lovelace;Ada|Marie Curie;Grace Hopper;Hedy Lamarr
W5|Wie hieß der Vorläufer des Internets aus den USA?|Arpanet;Arpa-Net|Teletext;Usenet;Ethernet|What was the US forerunner of the internet called?|Arpanet|Teletext;Usenet;Ethernet
W4|Wie heißt der zweite berühmte Steve, der Apple mitgründete, mit Nachnamen?|Wozniak;Steve Wozniak|Ballmer;Cook;Gates|What is the surname of the other famous Steve who co-founded Apple?|Wozniak;Steve Wozniak|Ballmer;Cook;Gates
W5|Welche Dezimalzahl ist hexadezimal FF?|255|256;128;511|Which decimal number is FF in hexadecimal?|255|256;128;511
W4|Wie heißt der Mutterkonzern von Google?|Alphabet|Meta;Oracle;Amazon|What is Google's parent company called?|Alphabet|Meta;Oracle;Amazon
W5|Welche Portnummer nutzt HTTPS normalerweise?|443|80;21;8080|Which port number does HTTPS normally use?|443|80;21;8080
W4|In welchem Land wurde der QR-Code erfunden?|Japan|USA;Südkorea;Deutschland|In which country was the QR code invented?|Japan|USA;South Korea;Germany
W5|Wer entwickelte die Programmiersprache C++?|Bjarne Stroustrup;Stroustrup|Dennis Ritchie;James Gosling;Linus Torvalds|Who developed the programming language C++?|Bjarne Stroustrup;Stroustrup|Dennis Ritchie;James Gosling;Linus Torvalds
W4|Welche Sprache benutzt man für Abfragen in Datenbanken?|SQL|HTML;CSS;Python|Which language is used to query databases?|SQL|HTML;CSS;Python
c5|Welches Stilmittel steckt in „bittersüß“ oder „Hassliebe“?|Oxymoron|Alliteration;Hyperbel;Reim|Which figure of speech is "bittersweet"?|oxymoron|alliteration;hyperbole;rhyme
c4|Welches Stilmittel ist „Die Sonne lacht“?|Personifikation;Vermenschlichung;Personifizierung|Alliteration;Ironie;Reim|Which figure of speech is "the sun is smiling"?|personification|alliteration;irony;rhyme
c4|Wie heißt die Zeitform „Ich hatte gesehen“?|Plusquamperfekt;Vorvergangenheit|Perfekt;Präteritum;Futur II
c5|Wie heißt ein Satz, in dem jeder Buchstabe des Alphabets vorkommt?|Pangramm|Anagramm;Palindrom;Akrostichon|What do you call a sentence that uses every letter of the alphabet?|pangram|anagram;palindrome;acrostic
c4|Wie heißt ein Wort, das durch Umstellen der Buchstaben eines anderen entsteht?|Anagramm|Palindrom;Akronym;Synonym|What do you call a word made by rearranging the letters of another?|anagram|palindrome;acronym;synonym
c5|Wie heißt die Lehre von der Herkunft der Wörter?|Etymologie|Syntax;Semantik;Phonetik|What is the study of the origin of words called?|etymology|syntax;semantics;phonetics
c4|Wie heißen lautmalerische Wörter wie „Kuckuck“ mit Fachbegriff?|Onomatopoesie;Onomatopoetika;Onomatopöie|Alliteration;Metapher;Hyperbel|What are sound words like "buzz" or "cuckoo" called?|onomatopoeia|alliteration;metaphor;hyperbole
c5|Wie heißt die kleine Welle über dem spanischen ñ?|Tilde|Cedille;Trema;Zirkumflex|What is the little wave above the Spanish ñ called?|tilde|cedilla;diaeresis;circumflex
c3|Zu welcher Wortart gehören „und“, „oder“ und „aber“?|Konjunktion;Konjunktionen;Bindewort;Bindewörter|Präpositionen;Adverbien;Pronomen
c3|Zu welcher Wortart gehören „auf“, „unter“ und „neben“?|Präposition;Präpositionen;Verhältniswort;Verhältniswörter|Konjunktionen;Adjektive;Pronomen
s4|Was ist laut Redensart der Vater des Gedankens?|der Wunsch;Wunsch|der Zufall;der Hunger;der Zweifel
s4|Was ist laut Sprichwort die Mutter der Porzellankiste?|Vorsicht;die Vorsicht|Geduld;Ordnung;Eile
s4|Wovon ist Müßiggang laut Sprichwort der Anfang?|aller Laster;Laster;von allen Lastern;allen Lastern|aller Freude;aller Weisheit;aller Kunst
s3|Was kommt laut Sprichwort vor dem Fall?|Hochmut;Der Hochmut|Übermut;Schwindel;Leichtsinn
s3|Vor welche Tiere soll man sprichwörtlich keine Perlen werfen?|Säue;Schweine;die Säue|Hunde;Hühner;Esel
s4|Welche Tiere muss man sprichwörtlich nicht nach Athen tragen?|Eulen|Tauben;Raben;Schafe
s4|Was soll man sprichwörtlich nicht mit dem Bade ausschütten?|das Kind;Kind|die Seife;das Wasser;den Schwamm
s4|Wobei soll der Schuster laut Sprichwort bleiben?|bei seinem Leisten;Leisten;bei seinen Leisten;seinem Leisten|bei seinem Hammer;bei seinem Leder;bei seinem Meister
s3|Wer steckt sprichwörtlich im Detail?|der Teufel;Teufel|der Wurm;der Gott;der Fuchs
s5|Wohin geht der Krug so lange, bis er bricht?|zum Brunnen;Brunnen;zu Wasser;zum Wasser;Wasser|zum Markt;in den Keller;zum Wirt
s5|Was frisst der Teufel laut Sprichwort in der Not?|Fliegen|Asche;Brot;Mäuse
s5|Wen beißen laut Sprichwort die Hunde?|den Letzten;Letzten;der Letzte;die Letzten|den Dieb;den Briefträger;den Ersten
s5|Was singe ich laut Sprichwort für den, dessen Brot ich esse?|sein Lied;Lied;dessen Lied;ein Lied|ein Gebet;sein Gedicht;ein Ständchen
s5|Was ist laut Redensart geduldig?|Papier;das Papier|das Wasser;der Esel;der Stein
s5|Was ist laut Sprichwort dem Menschen näher als der Rock?|das Hemd;Hemd|die Hose;der Hut;die Haut
s3|Womit fängt man laut Sprichwort Mäuse?|mit Speck;Speck|mit Käse;mit Brot;mit Honig
s2|Welcher Vogel macht allein noch keinen Sommer?|Schwalbe|Storch;Amsel;Lerche
s2|Was scheut laut Sprichwort das gebrannte Kind?|das Feuer;Feuer|das Wasser;den Ofen;den Herd
d5|Wie viele Flächen hat ein Dodekaeder?|12|10;20;8|How many faces does a dodecahedron have?|12|10;20;8
d5|Wie heißt der Körper mit 20 gleichen Dreiecken als Flächen?|Ikosaeder|Oktaeder;Tetraeder;Dodekaeder|What is the solid with 20 equal triangular faces called?|icosahedron|octahedron;tetrahedron;dodecahedron
d4|Wie lautet die erste Primzahl über 100?|101|103;107;109|What is the first prime number above 100?|101|103;107;109
d4|Was ist die Summe aller Zahlen von 1 bis 100?|5050|5000;1010;10100|What is the sum of all numbers from 1 to 100?|5050|5000;1010;10100
d4|Was ist 17 mal 17?|289|279;299;269|What is 17 times 17?|289|279;299;269
d4|Was ist 5 Fakultät, also 5 mal 4 mal 3 mal 2 mal 1?|120|60;100;150|What is 5 factorial, 5 times 4 times 3 times 2 times 1?|120|60;100;150
d5|Wie viele Primzahlen gibt es zwischen 1 und 20?|8|7;9;10|How many prime numbers are there between 1 and 20?|8|7;9;10
d5|Wie viel Grad ergeben alle Winkel eines Fünfecks zusammen?|540|360;720;450|How many degrees do all the angles of a pentagon add up to?|540|360;720;450
d5|Wie viele Sekunden hat ein Tag?|86400;86.400|84600;36000;90000|How many seconds are in a day?|86400;86,400|84600;36000;90000
d4|Was ist die Wurzel aus 625?|25|35;15;65|What is the square root of 625?|25|35;15;65
d5|Was ist 1000 minus 7 mal 77?|461|539;451;471|What is 1000 minus 7 times 77?|461|539;451;471
d5|Wie heißt die längste Seite im rechtwinkligen Dreieck?|Hypotenuse|Kathete;Tangente;Diagonale|What is the longest side of a right-angled triangle called?|hypotenuse|leg;tangent;diagonal
e4|Welches Material verarbeitet ein Kürschner?|Pelz;Pelze;Fell;Felle|Holz;Glas;Zinn|What material does a furrier work with?|fur;furs|wood;glass;tin
e4|Was stellt ein Böttcher her?|Fässer;Fass;Holzfässer;Bottiche|Boote;Schuhe;Körbe|What does a cooper make?|barrels;barrel;casks|boats;shoes;baskets
e4|Wie heißt jemand, der Briefmarken sammelt?|Philatelist|Numismatiker;Philosoph;Bibliothekar|What do you call someone who collects stamps?|philatelist|numismatist;philosopher;librarian
e5|Was sammelt ein Numismatiker?|Münzen;Münze|Briefmarken;Schmetterlinge;Bierdeckel|What does a numismatist collect?|coins;coin|stamps;butterflies;beer mats
e4|Um welchen Körperteil kümmert sich ein Podologe?|Füße;Fuß;die Füße|Hände;Ohren;Haare|Which part of the body does a podiatrist look after?|feet;foot|hands;ears;hair
e5|Welche Tiere erforscht ein Entomologe?|Insekten;Insekt|Vögel;Fische;Schlangen|Which animals does an entomologist study?|insects;insect;bugs|birds;fish;snakes
e4|Welche Krankheit behandelt ein Onkologe?|Krebs|Diabetes;Rheuma;Asthma|Which disease does an oncologist treat?|cancer|diabetes;rheumatism;asthma
e5|Wie viele Millimeter ist ein DIN-A4-Blatt breit?|210|297;200;148|How many millimetres wide is a sheet of A4 paper?|210|297;200;148
e4|Wie heißt der Jeansstoff, der nach der Stadt Nîmes benannt ist?|Denim|Cord;Leinen;Flanell|What is the jeans fabric named after the city of Nîmes?|denim|corduroy;linen;flannel
e5|Nach welchem Adelshaus heißt ein bekannter Krawattenknoten?|Windsor;Windsorknoten|Habsburg;Tudor;Bourbon|Which royal house gave its name to a famous tie knot?|Windsor|Habsburg;Tudor;Bourbon
e3|Welcher Beruf beglaubigt Hauskäufe und Testamente?|Notar;Notarin|Richter;Makler;Steuerberater
e3|Wie viel Prozent beträgt in Deutschland die normale Mehrwertsteuer?|19|7;16;21
e3|Welche Papiergröße entsteht, wenn man ein A4-Blatt in der Mitte faltet?|A5;DIN A5|A3;A6;A2|Which paper size do you get when you fold an A4 sheet in half?|A5|A3;A6;A2
e3|Wie heißt jemand, der beruflich Kaffee zubereitet?|Barista|Sommelier;Concierge;Butler|What do you call someone who makes coffee for a living?|barista|sommelier;concierge;butler
e5|Wie heißt jemand, der Särge trägt und Beerdigungen organisiert?|Bestatter;Bestatterin|Küster;Kürschner;Steinmetz
v2|Welches Land hat die Internet-Endung .ch?|Schweiz;die Schweiz|China;Chile;Tschechien|Which country has the internet ending .ch?|Switzerland|China;Chile;Czechia
v1|Welches Land hat die Internet-Endung .at?|Österreich|Australien;Belgien;Andorra|Which country has the internet ending .at?|Austria|Australia;Belgium;Andorra
v2|Welches Land hat die Internet-Endung .es?|Spanien|Estland;Schweden;El Salvador|Which country has the internet ending .es?|Spain|Estonia;Sweden;El Salvador
v2|Welches Land hat die Internet-Endung .se?|Schweden|Serbien;Schweiz;Senegal|Which country has the internet ending .se?|Sweden|Serbia;Switzerland;Senegal
v1|Welches Land hat die Internet-Endung .it?|Italien|Island;Israel;Irland|Which country has the internet ending .it?|Italy|Iceland;Israel;Ireland
v3|Welches Land hat die Internet-Endung .ie?|Irland|Italien;Island;Indien|Which country has the internet ending .ie?|Ireland|Italy;Iceland;India
v3|Welches Land hat die Internet-Endung .nz?|Neuseeland|Niederlande;Norwegen;Namibia|Which country has the internet ending .nz?|New Zealand|Netherlands;Norway;Namibia
v3|Welches Land hat die Internet-Endung .ua?|Ukraine;die Ukraine|Uganda;Uruguay;Usbekistan|Which country has the internet ending .ua?|Ukraine|Uganda;Uruguay;Uzbekistan
v4|Welches Land hat die Internet-Endung .is?|Island|Israel;Irland;Italien|Which country has the internet ending .is?|Iceland|Israel;Ireland;Italy
v4|Welches Land hat die Internet-Endung .hr?|Kroatien|Ungarn;Honduras;Haiti|Which country has the internet ending .hr?|Croatia|Hungary;Honduras;Haiti
v4|Welches Land hat die Internet-Endung .lv?|Lettland|Litauen;Luxemburg;Liechtenstein|Which country has the internet ending .lv?|Latvia|Lithuania;Luxembourg;Liechtenstein
v5|Welches Land hat die Internet-Endung .za?|Südafrika|Sambia;Simbabwe;Tansania|Which country has the internet ending .za?|South Africa|Zambia;Zimbabwe;Tanzania
v5|Welches Land hat die Internet-Endung .ee?|Estland|Ägypten;Äthiopien;Ecuador|Which country has the internet ending .ee?|Estonia|Egypt;Ethiopia;Ecuador
v5|Welches Land hat die Internet-Endung .tv?|Tuvalu|Tansania;Taiwan;Vietnam|Which country has the internet ending .tv?|Tuvalu|Tanzania;Taiwan;Vietnam
v5|Welches Land hat die Internet-Endung .ma?|Marokko|Madagaskar;Malta;Malaysia|Which country has the internet ending .ma?|Morocco|Madagascar;Malta;Malaysia
v5|Welches Land hat die Internet-Endung .lk?|Sri Lanka|Libyen;Liberia;Libanon|Which country has the internet ending .lk?|Sri Lanka|Libya;Liberia;Lebanon
v5|Welches Land hat die Internet-Endung .kh?|Kambodscha|Kasachstan;Kenia;Kirgisistan|Which country has the internet ending .kh?|Cambodia|Kazakhstan;Kenya;Kyrgyzstan
`;
const rows = RAW.trim().split("\n").map((l) => l.split("|"));
module.exports = () => rows.map((p) => ({ cat: CAT[p[0][0]], q: p[1], a: p[2].split(";"), d: p[3].split(";"), type: "text", lvl: [1, 1, 2, 3, 3][p[0][1] - 1], show: true, ...(p[0][0] === "v" ? { f: "endung" } : {}) }));
module.exports.rows = rows;
