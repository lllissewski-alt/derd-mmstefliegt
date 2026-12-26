// Neues Wissen: knifflige Fragen für Schwer, dazu ein paar mittlere. Zeile: Thema+Stufe|Richtig;auch richtig|Frage|falsch;falsch;falsch
module.exports = (api) => [
...api.neu({ cat: "Geografie", t: "G" }, `
H5|Mauna Kea|Welcher Berg ist vom Meeresboden aus gemessen höher als der Mount Everest?|Kilimandscharo;Fuji;Denali
H5|Chimborazo|Welcher Gipfel in Ecuador ist am weitesten vom Erdmittelpunkt entfernt?|Cotopaxi;Aconcagua;Huascarán
H5|Aralsee|Welcher riesige See in Zentralasien ist durch Baumwollfelder fast ausgetrocknet?|Baikalsee;Balchaschsee;Tschadsee
H5|Drakestraße;Drake-Passage;Drakepassage|Welche stürmische Meerenge liegt zwischen Südamerika und der Antarktis?|Beringstraße;Magellanstraße;Torres-Straße
H5|Bosporus|Welche Meerenge verbindet das Schwarze Meer mit dem Marmarameer?|Dardanellen;Skagerrak;Öresund
H5|Straße von Hormus;Hormus|Durch welche Meerenge fährt ein großer Teil des Öls aus dem Persischen Golf?|Straße von Malakka;Bab al-Mandab;Suezkanal
H4|Beringstraße|Welche Meerenge trennt Russland von Alaska?|Davisstraße;Drakestraße;Dardanellen
H5|Elbrus|Welcher Berg im Kaukasus ist der höchste Russlands?|Ararat;Kasbek;Narodnaja
H5|Lhotse|Welcher Achttausender ist direkt mit dem Mount Everest verbunden?|K2;Nanga Parbat;Annapurna
H5|Lena;Jenissei;Ob|Nenne einen der drei großen sibirischen Ströme zum Nordpolarmeer.|Wolga;Amur;Don
G5|Nusantara|Wie heißt die neue Hauptstadt, die Indonesien auf Borneo baut?|Surabaya;Bandung;Medan
G5|Transnistrien|Welches abtrünnige Gebiet mit eigener Währung liegt in Moldau?|Südossetien;Abchasien;Bergkarabach
G5|Kaliningrad;Kaliningrader Gebiet;Oblast Kaliningrad|Welches russische Gebiet liegt zwischen Polen und Litauen?|Murmansk;Krim;Karelien
G5|Ceuta;Melilla|Nenne eine der zwei spanischen Städte auf dem afrikanischen Festland.|Tanger;Oran;Málaga
G5|Eswatini|Wie heißt Swasiland seit 2018?|Lesotho;Malawi;Burundi
G5|Burkina Faso|Welches Land hieß bis 1984 Obervolta?|Benin;Mali;Togo
G5|Benin|Welches Land hieß früher Dahomey?|Togo;Gabun;Ghana
G5|Simbabwe|Welches Land hieß früher Südrhodesien?|Sambia;Namibia;Botswana
G5|Sambia|Welches Land hieß früher Nordrhodesien?|Simbabwe;Malawi;Uganda
G4|Thailand|Welches Land hieß früher Siam?|Kambodscha;Vietnam;Laos
G4|Iran|Welches Land hieß bis 1935 offiziell Persien?|Irak;Türkei;Syrien
G5|Null Island|Wie nennt man scherzhaft den Punkt bei 0 Grad Breite und 0 Grad Länge?|Point Nemo;Bermudadreieck;Ground Zero
G5|Point Nemo|Wie heißt der Punkt im Ozean, der am weitesten von jedem Land entfernt ist?|Null Island;Kap Hoorn;Atlantis
I5|Schwerin|Welche Landeshauptstadt hat die wenigsten Einwohner?|Magdeburg;Saarbrücken;Mainz
I5|Watzmann|Welcher Berg hat die höchste Felswand der Ostalpen, die gefürchtete Ostwand?|Zugspitze;Großglockner;Hochkönig
I5|Helgoland|Welche Nordseeinsel bekam Deutschland 1890 durch einen Vertrag mit Großbritannien?|Sylt;Föhr;Borkum
I5|Kyffhäuser|In welchem kleinen Gebirge in Thüringen steht ein riesiges Barbarossa-Denkmal?|Harz;Rhön;Spessart
I5|Nördlingen|Welche bayerische Stadt liegt in einem alten Meteoritenkrater?|Dinkelsbühl;Landshut;Ingolstadt
I5|Görlitz|Welche Stadt an der Neiße wird wegen vieler Filmdrehs „Görliwood“ genannt?|Bautzen;Cottbus;Zwickau
w5|Pantheon|Welcher antike Tempel in Rom hat eine Kuppel mit offenem Loch in der Mitte?|Kolosseum;Forum Romanum;Engelsburg
w5|Borobudur|Wie heißt die größte buddhistische Tempelanlage der Welt auf Java?|Angkor Wat;Bagan;Shwedagon
w5|Göbekli Tepe|Welche Steinzeit-Anlage in der Türkei ist viel älter als Stonehenge?|Troja;Ephesos;Pergamon
w5|Kappadokien|Welche Landschaft in der Türkei ist für Feenkamine und Heißluftballons bekannt?|Anatolien;Lykien;Pamukkale
w5|Mont-Saint-Michel;Mont Saint Michel|Welcher französische Klosterberg wird bei Flut zur Insel?|Étretat;Carcassonne;Lindisfarne
`),
...api.neu({ cat: "Geschichte", t: "K" }, `
J5|Hethiter|Welches Volk schloss mit Ramses II. einen der ältesten bekannten Friedensverträge?|Perser;Babylonier;Phönizier
J5|Phönizier|Welches Seefahrervolk gründete Karthago?|Griechen;Römer;Etrusker
J5|Thermopylen|An welchem Engpass kämpfte Leonidas mit 300 Spartanern?|Marathon;Salamis;Issos
J5|Rubikon|Welchen Fluss überschritt Cäsar und sagte: Der Würfel ist gefallen?|Tiber;Po;Rhein
J5|Aquädukt|Wie heißt eine römische Wasserleitung auf Bögen?|Viadukt;Thermen;Forum
J5|Odoaker|Welcher Heerführer setzte 476 den letzten weströmischen Kaiser ab?|Alarich;Theoderich;Attila
J5|Pippin;Pippin der Jüngere;Pippin der Kurze|Wie hieß der Vater von Karl dem Großen?|Chlodwig;Karl Martell;Lothar
J5|Templer;Tempelritter;Templerorden|Welcher Ritterorden wurde 1312 aufgelöst und ist bis heute Stoff für Schatzlegenden?|Johanniter;Malteser;Deutscher Orden
J5|Alkuin|Welcher Gelehrte aus York leitete die Hofschule Karls des Großen?|Beda;Einhard;Bonifatius
J4|Bayeux;Teppich von Bayeux|Welcher 68 Meter lange bestickte Teppich zeigt die Eroberung Englands 1066?|Dame mit dem Einhorn;Teppich von Reims;Quedlinburger Teppich
K5|Prager Fenstersturz;Fenstersturz|Welches Ereignis in Prag löste 1618 den Dreißigjährigen Krieg aus?|Prager Frühling;Schlacht am Weißen Berg;Osterspaziergang
K5|Zar Peter der Große;Peter der Große;Peter I.|Welcher Zar arbeitete in Holland als Schiffszimmermann und gründete Sankt Petersburg?|Iwan der Schreckliche;Alexander II.;Nikolaus II.
K5|Dreyfus;Alfred Dreyfus|Welcher jüdische Offizier wurde in Frankreich 1894 unschuldig verurteilt?|Zola;Pétain;Clemenceau
K5|Emser Depesche|Welches gekürzte Telegramm löste 1870 den Krieg mit Frankreich aus?|Zimmermann-Telegramm;Krüger-Depesche;Hunnenrede
K5|Versailles|In welchem Schloss wurde 1871 das Deutsche Kaiserreich ausgerufen?|Sanssouci;Charlottenburg;Fontainebleau
K5|Verdun|Welche Schlacht von 1916 gilt als Sinnbild des sinnlosen Stellungskriegs?|Sedan;Tannenberg;Marne
K5|Kapp-Putsch;Kapp|Welcher Putsch scheiterte 1920 an einem Generalstreik?|Röhm-Putsch;Hitlerputsch;Januarputsch
K5|Rentenmark|Welche Währung beendete 1923 in Deutschland die Hyperinflation?|Reichsmark;Goldmark;D-Mark
K5|Weiße Rose|Zu welcher Widerstandsgruppe gehörten Hans und Sophie Scholl?|Rote Kapelle;Kreisauer Kreis;Edelweißpiraten
K5|Trümmerfrauen|Wie nannte man die Frauen, die nach 1945 den Schutt der Städte wegräumten?|Bienenköniginnen;Rosinenfrauen;Schlüsselkinder
K5|Peter Fechter;Fechter|Wer verblutete 1962 an der Berliner Mauer vor den Augen vieler Menschen?|Chris Gueffroy;Conrad Schumann;Günter Litfin
K5|Checkpoint Charlie|An welchem Berliner Grenzübergang standen sich 1961 Panzer gegenüber?|Bornholmer Straße;Glienicker Brücke;Marienborn
K5|Bornholmer Straße|An welchem Grenzübergang öffnete sich am 9. November 1989 zuerst die Mauer?|Checkpoint Charlie;Invalidenstraße;Friedrichstraße
K5|Contergan|Welches Schlafmittel führte um 1960 zu schweren Fehlbildungen bei Babys?|Valium;Aspirin;Pervitin
K5|Mogadischu|In welcher Stadt befreite die GSG 9 1977 die entführte „Landshut“?|Entebbe;Beirut;Tripolis
K5|Landshut|Wie hieß die 1977 entführte Lufthansa-Maschine?|Augsburg;München;Passau
K5|Gladbeck|Welche Stadt gibt dem Geiseldrama von 1988 den Namen?|Bottrop;Celle;Bremen
K5|Challenger|Welche Raumfähre zerbrach 1986 kurz nach dem Start?|Columbia;Discovery;Endeavour
K5|Exxon Valdez|Welcher Öltanker verursachte 1989 vor Alaska eine Ölpest?|Deepwater Horizon;Amoco Cadiz;Torrey Canyon
K5|Estonia|Welche Ostseefähre sank 1994 mit 852 Toten?|Titanic;Costa Concordia;Lusitania
K4|Costa Concordia|Welches Kreuzfahrtschiff kippte 2012 vor der Insel Giglio um?|Estonia;Aida;Andrea Doria
L5|Theodor Heuss;Heuss|Welcher Bundespräsident sagte bei einem Manöver der Legende nach „Nun siegt mal schön“?|Heinrich Lübke;Karl Carstens;Walter Scheel
L5|Annemarie Renger;Renger|Wer war 1972 die erste Bundestagspräsidentin?|Rita Süssmuth;Elisabeth Schwarzhaupt;Hildegard Hamm-Brücher
L5|Elisabeth Schwarzhaupt;Schwarzhaupt|Wer wurde 1961 die erste Bundesministerin?|Annemarie Renger;Marie-Elisabeth Lüders;Käte Strobel
L5|Heide Simonis;Simonis|Wer wurde 1993 die erste Ministerpräsidentin eines deutschen Landes?|Hannelore Kraft;Malu Dreyer;Christine Lieberknecht
`),
...api.neu({ cat: "Wissenschaft", t: "E" }, `
E5|Wolfram|Welches Metall hat den höchsten Schmelzpunkt?|Eisen;Titan;Platin
E5|Osmium|Welches Element hat die höchste Dichte?|Blei;Gold;Uran
E5|Gallium|Welches Metall schmilzt schon in der warmen Hand?|Zink;Aluminium;Nickel
E5|Lithium|Welches ist das leichteste Metall?|Aluminium;Natrium;Magnesium
E5|Katalysator|Wie heißt ein Stoff, der eine Reaktion beschleunigt und selbst nicht verbraucht wird?|Indikator;Lösungsmittel;Elektrolyt
E5|Lackmus|Welcher Farbstoff zeigt an, ob etwas sauer oder basisch ist?|Indigo;Karmin;Purpur
E5|Königswasser|Welche Säuremischung löst sogar Gold auf?|Essigessenz;Scheidewasser;Batteriesäure
E5|Doppler-Effekt;Dopplereffekt|Warum klingt eine vorbeifahrende Sirene plötzlich tiefer? Nenne den Effekt.|Treibhauseffekt;Lotuseffekt;Echo
E5|Lotuseffekt;Lotus-Effekt|Welcher Effekt lässt Wasser und Schmutz von Blättern abperlen?|Doppler-Effekt;Kapillareffekt;Placeboeffekt
E5|Trägheit|Welche Eigenschaft drückt dich beim Bremsen im Auto nach vorn?|Reibung;Auftrieb;Magnetismus
E5|Absoluter Nullpunkt|Wie heißt die tiefste mögliche Temperatur?|Gefrierpunkt;Taupunkt;Tripelpunkt
E5|Halbwertszeit|Wie heißt die Zeit, in der die Hälfte eines radioaktiven Stoffes zerfällt?|Lichtjahr;Restlaufzeit;Kernzeit
E5|Isotope;Isotop|Wie heißen Atome desselben Elements mit unterschiedlich vielen Neutronen?|Ionen;Moleküle;Isomere
E5|Photon;Photonen|Wie heißt das Teilchen des Lichts?|Proton;Neutrino;Elektron
E5|Higgs-Boson;Higgs;Higgs-Teilchen;Gottesteilchen|Welches Teilchen wurde 2012 am CERN nachgewiesen?|Neutrino;Positron;Quark
E4|CERN|Wie heißt das Forschungszentrum bei Genf mit dem riesigen Teilchenbeschleuniger?|NASA;DESY;ESA
D5|Masseter;Kaumuskel|Welcher Muskel gilt bezogen auf seine Größe als stärkster des Körpers?|Bizeps;Zwerchfell;Herzmuskel
D5|Großer Gesäßmuskel;Gesäßmuskel;Gluteus Maximus;Po-Muskel;Pomuskel|Welcher Muskel ist der größte im Körper?|Bizeps;Wadenmuskel;Bauchmuskel
D5|Achillessehne|Wie heißt die stärkste Sehne des Menschen?|Kreuzband;Patellasehne;Bizepssehne
D5|Hornhaut|Welcher durchsichtige Teil des Auges kann verpflanzt werden?|Netzhaut;Iris;Glaskörper
D5|Melatonin|Welches Hormon macht uns abends müde?|Adrenalin;Insulin;Testosteron
D5|Skorbut|Welche Seefahrer-Krankheit entsteht durch Mangel an Vitamin C?|Rachitis;Gicht;Cholera
D5|Rachitis|Welche Knochenkrankheit bei Kindern entsteht durch Mangel an Vitamin D?|Skorbut;Gicht;Mumps
D5|Malaria|Welche Tropenkrankheit überträgt die Anophelesmücke?|Tetanus;Cholera;Tollwut
D5|Appendizitis|Wie heißt eine Blinddarmentzündung mit Fachbegriff?|Bronchitis;Gastritis;Hepatitis
D5|Rhinitis|Wie heißt Schnupfen mit Fachbegriff?|Arthritis;Otitis;Dermatitis
D5|Synästhesie|Wie heißt es, wenn jemand Töne als Farben sieht?|Amnesie;Legasthenie;Hypnose
D5|Akrophobie|Wie heißt Höhenangst mit Fachbegriff?|Arachnophobie;Klaustrophobie;Agoraphobie
C5|Olympus Mons|Wie heißt der höchste Vulkan im Sonnensystem auf dem Mars?|Mauna Loa;Tycho;Valles Marineris
C5|Proxima Centauri|Welcher Stern ist nach der Sonne der Erde am nächsten?|Sirius;Beteigeuze;Polarstern
C5|Beteigeuze|Welcher rote Riesenstern bildet die Schulter des Orion?|Sirius;Rigel;Antares
C5|Andromeda;Andromedagalaxie;Andromeda-Galaxie|Mit welcher Galaxie wird die Milchstraße in Milliarden Jahren zusammenstoßen?|Magellansche Wolke;Sombrero-Galaxie;Whirlpool-Galaxie
C5|Voyager 1;Voyager|Welche Raumsonde ist am weitesten von der Erde entfernt?|Cassini;Rosetta;New Horizons
C5|Rosetta|Welche ESA-Sonde setzte 2014 den Lander Philae auf einem Kometen ab?|Voyager;Huygens;Giotto
C5|Laika|Wie hieß die Hündin, die 1957 ins All flog?|Belka;Strelka;Ham
C5|Terminator|Wie heißt die Grenze zwischen Tag und Nacht auf einem Planeten?|Äquator;Meridian;Zenit
C5|Zenit|Wie heißt der Punkt am Himmel genau über deinem Kopf?|Nadir;Äquinoktium;Horizont
C4|Exoplanet;Exoplaneten|Wie heißen Planeten, die um andere Sterne kreisen?|Kometen;Trabanten;Asteroiden
F5|Teflon|Welches Material auf Bratpfannen wurde 1938 durch Zufall entdeckt?|Nylon;Bakelit;Kevlar
F5|Klettverschluss|Welche Erfindung kam einem Schweizer beim Entfernen von Pflanzen aus dem Hundefell?|Reißverschluss;Sicherheitsnadel;Druckknopf
F5|Post-it;Haftnotiz;Post-its;Haftnotizen;Klebezettel|Welcher Büroartikel entstand aus einem zu schwachen Klebstoff?|Tesafilm;Tipp-Ex;Textmarker
F5|Mikrowelle;Mikrowellenherd|Welches Küchengerät entstand, weil in der Tasche eines Radartechnikers Schokolade schmolz?|Toaster;Kühlschrank;Induktionsherd
F5|Karl Drais;Drais;Karl von Drais|Wer erfand 1817 in Mannheim das Laufrad ohne Pedale?|Carl Benz;Gottlieb Daimler;John Dunlop
F5|Louis Braille;Braille|Welcher Franzose erfand als Jugendlicher die Blindenschrift?|Louis Pasteur;Louis Daguerre;Blaise Pascal
F5|Artur Fischer;Fischer|Wer erfand den grauen Kunststoffdübel und einen Technik-Baukasten?|Ole Kirk Christiansen;Werner von Siemens;Max Grundig
`),
...api.neu({ cat: "Natur & Tiere", t: "A" }, `
A5|Grönlandhai|Welches Wirbeltier wird am ältesten, wohl über 270 Jahre?|Riesenschildkröte;Grönlandwal;Blauwal
A5|Mauersegler|Welcher Vogel kann bis zu zehn Monate ohne Pause in der Luft bleiben?|Schwalbe;Albatros;Kranich
A5|Wanderalbatros;Albatros|Welcher Vogel hat die größte Flügelspannweite?|Kondor;Steinadler;Pelikan
A5|Küstenseeschwalbe|Welcher Vogel zieht jedes Jahr von der Arktis in die Antarktis und zurück?|Weißstorch;Kranich;Graugans
A5|Pistolenkrebs;Knallkrebs|Welcher kleine Krebs betäubt Beute mit einem lauten Knall?|Einsiedlerkrebs;Hummer;Krill
A5|Kloake|Wie heißt die gemeinsame Körperöffnung von Vögeln für Eier und Ausscheidung?|Kropf;Bürzel;Kiemen
A5|Gewölle|Wie heißen die ausgewürgten Haar- und Knochenballen der Eulen?|Guano;Losung;Balg
A5|Guano|Wie heißt getrockneter Vogelkot, der früher als Dünger Kriege auslöste?|Gewölle;Kompost;Torf
A5|Ambra|Welcher Parfümstoff stammt aus dem Darm des Pottwals?|Moschus;Lanolin;Bernstein
A5|Koprolith;Koprolithen|Wie heißt versteinerter Kot?|Ammonit;Trilobit;Stalagmit
A5|Maulesel|Wie heißt das Kind von Pferdehengst und Eselstute?|Maultier;Zebroid;Fohlen
A5|Liger|Wie heißt das Kind von Löwe und Tigerweibchen?|Töwe;Leopon;Panther
A5|Impala|Welche Antilope gab einem Chevrolet den Namen?|Gazelle;Gnu;Kudu
A5|Dromedar|Welches Kamel hat nur einen Höcker?|Trampeltier;Lama;Alpaka
A5|Echolot;Echoortung;Echolokation|Wie heißt die Methode, mit der sich Delfine per Schall orientieren?|Infrarot;Magnetsinn;Radar
B5|Bambus|Welches Gras kann an einem Tag fast einen Meter wachsen?|Schilf;Mais;Zuckerrohr
B5|Mammutbaum;Küstenmammutbaum|Welche Baumart wird mit über 110 Metern am höchsten?|Eukalyptus;Tanne;Eiche
B5|Titanenwurz|Welche riesige Pflanze stinkt beim Blühen nach Aas und lockt Besucher in Botanische Gärten?|Rafflesia;Seerose;Aloe
B5|Mimose|Welche Pflanze klappt bei Berührung ihre Blätter zusammen?|Kaktus;Farn;Orchidee
B5|Venusfliegenfalle|Welche Pflanze schnappt zu, wenn eine Fliege zwei Härchen berührt?|Sonnentau;Kannenpflanze;Mimose
B5|Flechte;Flechten|Welches Lebewesen ist eine Gemeinschaft aus Pilz und Alge?|Moos;Farn;Schwamm
B5|Myzel|Wie heißt das unterirdische Geflecht eines Pilzes?|Rhizom;Xylem;Humus
B5|Stalagmit;Stalagmiten|Wie heißt ein Tropfstein, der vom Boden nach oben wächst?|Stalaktit;Obsidian;Geysir
B5|Bernstein|Welcher Schmuckstein ist eigentlich fossiles Baumharz?|Rubin;Koralle;Jade
B5|Obsidian|Wie heißt das schwarze Glas aus Vulkanen?|Basalt;Onyx;Granit
B5|El Niño;El Nino|Welches Klimaphänomen vor Peru bedeutet auf Spanisch „das Christkind“?|La Niña;Passat;Monsun
B5|Tornado|Welcher Wirbelsturm wird mit der Fujita-Skala gemessen?|Hurrikan;Taifun;Zyklon
B5|Mohs-Skala;Mohs|Auf welcher Skala misst man die Härte von Mineralien?|Richter-Skala;Beaufort-Skala;Scoville-Skala
`),
...api.neu({ cat: "Film & Musik", t: "P" }, `
P5|Hans Gruber|Wie heißt der Bösewicht in „Stirb langsam“?|Hans Landa;Simon Phoenix;Le Chiffre
P5|HAL 9000;HAL|Wie heißt der Bordcomputer in „2001: Odyssee im Weltraum“?|Skynet;Mother;KITT
P5|Skynet|Wie heißt das Computersystem, das in „Terminator“ die Menschheit angreift?|HAL 9000;Matrix;Jarvis
P5|Rosebud|Welches Wort sagt Citizen Kane beim Sterben?|Xanadu;Mama;Freiheit
P5|Wilhelm-Schrei;Wilhelm Scream|Wie heißt der berühmte Schrei, der in Hunderten Filmen wiederverwendet wird?|Tarzan-Ruf;Howie-Schrei;Munch-Schrei
P5|MacGuffin|Wie nannte Hitchcock ein Ding, das nur die Handlung antreibt?|Cliffhanger;Cameo;Red Herring
P5|Cameo;Cameo-Auftritt|Wie heißt ein kurzer Überraschungsauftritt eines Prominenten im Film?|Prequel;Spin-off;Trailer
P5|Goldene Himbeere;Himbeere;Razzie|Welcher Spottpreis geht an die schlechtesten Filme des Jahres?|Goldene Palme;Silberner Bär;Saure Gurke
P5|Goldener Bär|Wie heißt der Hauptpreis der Berlinale?|Goldene Palme;Goldener Löwe;Goldener Leopard
P5|Goldener Löwe|Wie heißt der Hauptpreis der Filmfestspiele von Venedig?|Goldener Bär;Goldene Palme;Lola
P5|Hans Zimmer;Zimmer|Welcher deutsche Komponist schrieb die Musik zu „Gladiator“ und „Inception“?|John Williams;Ennio Morricone;Klaus Doldinger
P5|Klaus Doldinger;Doldinger|Wer komponierte die Musik zu „Das Boot“ und zum „Tatort“?|Hans Zimmer;Peter Thomas;Harold Faltermeyer
Q5|Winterfell|Wie heißt die Burg der Familie Stark in „Game of Thrones“?|Casterlystein;Schnellwasser;Drachenstein
Q5|Central Perk|Wie heißt das Café in „Friends“?|MacLaren’s;Moe’s Taverne;Café Nervosa
R5|Moog;Robert Moog|Nach welchem Erfinder heißt ein berühmter Synthesizer?|Hammond;Steinway;Fender
R5|Stradivari;Antonio Stradivari|Von welchem Geigenbauer aus Cremona stammen die wertvollsten Violinen?|Steinway;Guarneri;Bösendorfer
R5|Pizzicato|Wie heißt es, wenn man Geigensaiten zupft statt streicht?|Staccato;Legato;Vibrato
R5|A cappella;Acappella;A-cappella|Wie heißt Singen ganz ohne Instrumente?|Unplugged;Playback;Karaoke
R5|Kontrabass|Welches ist das größte und tiefste Streichinstrument im Orchester?|Cello;Bratsche;Harfe
R5|Sousafon;Sousaphon|Welche Tuba wickelt sich in Marschkapellen um den Körper?|Posaune;Euphonium;Waldhorn
R5|Klub 27;Club 27|Wie nennt man die Gruppe berühmter Musiker, die mit 27 Jahren starben?|Rat Pack;Fab Four;Brat Pack
R5|Pete Best;Best|Wen ersetzte Ringo Starr 1962 als Schlagzeuger der Beatles?|Brian Jones;Keith Moon;Stuart Sutcliffe
R5|Kraftwerk|Welche Düsseldorfer Band machte mit „Autobahn“ elektronische Musik weltbekannt?|Tangerine Dream;Can;Neu!
R5|Nicole|Mit welcher Sängerin gewann Deutschland 1982 erstmals den Grand Prix?|Katja Ebstein;Lena;Joy Fleming
a5|Triptychon|Wie heißt ein dreiteiliges Altarbild?|Diptychon;Fresko;Mosaik
a5|Fresko|Wie heißt eine Malerei auf feuchtem Putz?|Aquarell;Mosaik;Gouache
a5|Pointillismus|Bei welchem Malstil besteht das Bild aus lauter kleinen Punkten?|Kubismus;Expressionismus;Fauvismus
a5|Dadaismus;Dada|Welche Kunstrichtung mit Nonsens-Namen entstand 1916 in Zürich?|Surrealismus;Bauhaus;Futurismus
a5|Porzellan|Welches „weiße Gold“ stellte Johann Friedrich Böttger in Meißen her?|Silber;Elfenbein;Alabaster
a4|Primaballerina|Wie heißt die erste Solotänzerin eines Balletts?|Choreografin;Sopranistin;Diva
a5|Libretto|Wie heißt das Textbuch einer Oper?|Partitur;Ouvertüre;Arie
a5|Ouvertüre|Wie heißt das Eröffnungsstück einer Oper?|Finale;Libretto;Arie
`),
...api.neu({ cat: "Sport", t: "O" }, `
N5|Just Fontaine;Fontaine|Wer schoss 1958 bei einer einzigen WM 13 Tore?|Gerd Müller;Pelé;Eusébio
N5|Jules-Rimet-Pokal;Jules Rimet;Coupe Jules Rimet|Wie hieß der alte WM-Pokal bis 1970?|Henri-Delaunay-Pokal;Viktoria;Goldener Schuh
N5|Pickles|Wie hieß der Hund, der 1966 den gestohlenen WM-Pokal fand?|Lassie;Rex;Willie
N5|Tasmania Berlin;Tasmania 1900 Berlin;Tasmania|Welcher Verein gilt als schlechtester der Bundesliga-Geschichte?|Wattenscheid 09;Blau-Weiß 90;Fortuna Köln
N5|1. FC Köln;Köln;FC Köln|Welcher Verein wurde 1964 erster Bundesliga-Meister?|Borussia Dortmund;1860 München;Werder Bremen
O5|Pankration|Welcher antike olympische Kampfsport erlaubte fast alles?|Diskus;Pentathlon;Wagenrennen
O5|Tauziehen|Welcher Seil-Wettkampf war bis 1920 olympisch?|Seilspringen;Sackhüpfen;Klettern
O5|Keirin|Bei welchem Bahnrad-Rennen fährt am Anfang ein Motorrad vorweg?|Omnium;Madison;Sprint
O5|Sechstagerennen|Welches Radrennen läuft in einer Halle fast eine Woche lang?|Tour de Suisse;Omnium;Giro
O5|Schwingen|Wie heißt das Ringen in Sägemehl, das in der Schweiz Volkssport ist?|Hornussen;Steinstoßen;Sumo
O5|Hornussen|Bei welchem Schweizer Sport wird ein kleiner Puck mit Schindeln vom Himmel geholt?|Schwingen;Curling;Cricket
O5|Sepak Takraw|Welcher Sport aus Südostasien ist Volleyball mit den Füßen?|Muay Thai;Kabaddi;Padel
O5|Padel;Padel-Tennis|Welcher Schlägersport wird im Glaskäfig zu viert gespielt?|Squash;Badminton;Pickleball
O4|Kieler Woche|Welches Segelfest gilt als größtes der Welt und steigt jedes Jahr im Juni?|Hanse Sail;America’s Cup;Travemünder Woche
O5|America’s Cup;Americas Cup|Wie heißt der älteste noch ausgetragene Segelwettbewerb der Welt?|Kieler Woche;Vendée Globe;Admiral’s Cup
O5|Vendée Globe;Vendee Globe|Welches Rennen führt allein und ohne Halt um die Welt?|America’s Cup;Ironman;Rallye Dakar
O5|Hawaii|Wo findet der berühmteste Ironman-Triathlon statt?|Florida;Nizza;Australien
O5|Telemark|Wie heißt die Landung beim Skispringen mit einem Ausfallschritt?|Kristiania;Axel;Pflug
O5|Bully|Wie heißt der Einwurf des Pucks zu Beginn beim Eishockey?|Anstoß;Tip-off;Kick-off
O5|Streif;Die Streif|Wie heißt die gefährliche Abfahrtsstrecke in Kitzbühel?|Lauberhorn;Kandahar;Planai
O5|Nürburgring;Nordschleife|Welche Rennstrecke heißt „Grüne Hölle“?|Hockenheimring;Monza;Spa
O5|Axel|Welcher Eiskunstlaufsprung wird als einziger vorwärts abgesprungen?|Lutz;Salchow;Toeloop
O4|9;Neun|Wie viele Kegel stehen auf einer deutschen Kegelbahn?|10;8;12
O4|Libero|Welcher Spieler trägt beim Volleyball ein andersfarbiges Trikot?|Zuspieler;Kapitän;Mittelblocker
`),
...api.neu({ cat: "Essen & Trinken", t: "T" }, `
T5|Safran|Welches Gewürz wird aus Krokusblüten gewonnen?|Vanille;Kurkuma;Zimt
T5|Scoville;Scoville-Skala|In welcher Einheit misst man die Schärfe von Chili?|Oechsle;Brix;Mohs
T5|Durian;Stinkfrucht|Welche Frucht ist wegen ihres Gestanks in Hotels in Singapur verboten?|Jackfrucht;Mangostane;Papaya
T5|Trüffel|Welchen teuren Pilz suchen Schweine und Hunde unter der Erde?|Steinpilz;Morchel;Shiitake
T5|Kaviar|Wie heißen die Eier vom Stör auf dem Teller?|Laich;Austern;Sülze
T5|Beluga|Von welcher Störart stammt der teuerste Kaviar?|Sevruga;Forelle;Lachs
T5|Tofu|Welches Lebensmittel entsteht aus geronnener Sojamilch?|Seitan;Quark;Tempeh
T5|Seitan|Welcher Fleischersatz besteht aus Weizeneiweiß?|Tofu;Tempeh;Falafel
T5|Agar-Agar;Agar Agar|Welches pflanzliche Geliermittel gewinnt man aus Algen?|Gelatine;Hefe;Stärke
T5|Al dente|Wie nennt man bissfest gekochte Nudeln auf Italienisch?|Al forno;Al fresco;Alla panna
T5|Blanchieren|Wie heißt es, wenn man Gemüse kurz kocht und dann in Eiswasser taucht?|Dünsten;Frittieren;Marinieren
U5|Barrique|Wie heißt das kleine Eichenfass, in dem Wein reift?|Magnum;Karaffe;Dekanter
U5|Oechsle;Öchsle|In welcher Einheit misst man bei uns den Zuckergehalt von Traubenmost?|Scoville;Promille;Plato
U5|Sommelier;Sommelière|Wie heißt ein Weinkellner im Restaurant?|Barista;Maître;Concierge
U5|Zuckerrohr|Woraus wird Cachaça für den Caipirinha gebrannt?|Agave;Reis;Kartoffeln
U5|Wacholder;Wacholderbeeren|Welche Beere gibt Gin seinen Geschmack?|Holunder;Brombeere;Schlehe
U5|Kopi Luwak|Welcher Kaffee wird aus Bohnen gemacht, die eine Schleichkatze ausscheidet?|Blue Mountain;Arabica;Robusta
U5|Hopfen|Welche Kletterpflanze macht Bier bitter und haltbar?|Malz;Hefe;Efeu
U5|Reinheitsgebot|Wie heißt die bayerische Bier-Regel von 1516?|Biergartenverordnung;Zapfordnung;Sudrecht
`),
...api.neu({ cat: "Technik & Games", t: "W" }, `
W5|Linus Torvalds;Torvalds|Welcher Finne programmierte 1991 den Kern von Linux?|Steve Wozniak;Tim Berners-Lee;Richard Stallman
W5|Mooresches Gesetz;Moore|Welche Regel sagt, dass sich die Zahl der Transistoren etwa alle zwei Jahre verdoppelt?|Murphys Gesetz;Godwins Gesetz;Ohmsches Gesetz
W5|Turing-Test|Wie heißt der Test, ob sich eine Maschine wie ein Mensch unterhalten kann?|Rorschach-Test;Captcha;Benchmark
W5|Trojaner;Trojanisches Pferd|Wie heißt Schadsoftware, die sich als nützliches Programm tarnt?|Firewall;Cookie;Browser
W5|Algorithmus|Wie nennt man eine genaue Schritt-für-Schritt-Vorschrift für Computer?|Datenbank;Server;Compiler
W5|Open Source|Wie heißt Software, deren Quelltext jeder lesen und ändern darf?|Freeware;Shareware;Malware
W5|Commodore 64;C64;C 64|Welcher Heimcomputer mit Spitzname „Brotkasten“ war in den 80ern ein Hit?|Amiga;Atari ST;Schneider CPC
W5|Concorde|Welches Passagierflugzeug flog von Paris nach New York in dreieinhalb Stunden?|Jumbojet;Airbus A380;Dreamliner
W5|Transrapid|Wie hieß die deutsche Magnetschwebebahn?|ICE;Hyperloop;Shinkansen
W5|Shinkansen|Wie heißt der japanische Hochgeschwindigkeitszug?|TGV;Transrapid;Maglev
W5|Hindenburg|Welches Luftschiff verbrannte 1937 in Lakehurst?|Graf Zeppelin;Bodensee;Norge
V5|Solid Snake;Snake|Wie heißt der Held der Reihe „Metal Gear Solid“?|Sam Fisher;Agent 47;Leon Kennedy
V5|Agent 47;47|Welcher Glatzkopf mit Strichcode mordet in „Hitman“?|Solid Snake;Max Payne;Kratos
V5|GLaDOS|Wie heißt die gemeine Computerstimme in „Portal“?|Cortana;SHODAN;Siri
V5|Konami-Code;Konami Code|Welcher Cheat beginnt mit zweimal hoch und zweimal runter?|God Mode;Game Genie;Rosebud
V5|Gordon Freeman;Freeman|Wie heißt der Physiker aus „Half-Life“?|Gordon Gekko;Isaac Clarke;Chell
V5|E.T.;ET;E.T. the Extra-Terrestrial|Welches Atari-Spiel zu einem Spielberg-Film wurde 1983 in der Wüste vergraben?|Jaws;Pac-Man;Indiana Jones
V5|Hideo Kojima;Kojima|Welcher Japaner erfand „Metal Gear“ und „Death Stranding“?|Shigeru Miyamoto;Satoshi Tajiri;Hidetaka Miyazaki
V5|Shigeru Miyamoto;Miyamoto|Wer erfand Super Mario und Zelda?|Hideo Kojima;Satoru Iwata;Markus Persson
V5|Speedrun;Speedrunning|Wie heißt der Versuch, ein Spiel so schnell wie möglich durchzuspielen?|Let’s Play;Permadeath;Farming
`),
...api.neu({ cat: "Sprache & Logik", t: "c" }, `
c5|Alliteration;Stabreim|Wie heißt das Stilmittel in „Milch macht müde Männer munter“?|Metapher;Ironie;Reim
c5|Oxymoron|Wie heißt ein Widerspruch in sich wie „bittersüß“ oder „alter Knabe“?|Pleonasmus;Metapher;Synonym
c5|Pleonasmus|Wie heißt eine doppelte Aussage wie „weißer Schimmel“?|Oxymoron;Alliteration;Hyperbel
c5|Euphemismus|Wie heißt ein beschönigendes Wort wie „entschlafen“?|Pleonasmus;Neologismus;Anglizismus
c5|Neologismus|Wie heißt ein neu erfundenes Wort?|Archaismus;Euphemismus;Homonym
c5|Homonym;Teekesselchen;Homonyme|Wie heißt ein Wort mit mehreren Bedeutungen wie „Bank“ in der Fachsprache?|Synonym;Antonym;Pseudonym
c5|Antonym;Antonyme|Wie heißt ein Gegenteil-Wort in der Fachsprache?|Synonym;Homonym;Anagramm
c5|Pseudonym|Wie heißt ein erfundener Künstlername?|Synonym;Initiale;Akronym
c5|Konjunktiv|Wie heißt die Möglichkeitsform wie „ich wäre“?|Imperativ;Indikativ;Passiv
c5|Imperativ|Wie heißt die Befehlsform eines Verbs?|Konjunktiv;Infinitiv;Partizip
c5|Superlativ|Wie heißt die höchste Steigerung wie „am schnellsten“?|Komparativ;Positiv;Diminutiv
c5|Esperanto|Welche Kunstsprache erfand der Arzt Zamenhof?|Klingonisch;Volapük;Latein
c5|Fraktur|Wie heißt die alte gebrochene deutsche Druckschrift?|Sütterlin;Kursiv;Helvetica
c5|Sütterlin;Sütterlinschrift|Welche alte Schreibschrift lernten deutsche Schulkinder bis 1941?|Fraktur;Stenografie;Keilschrift
c5|Keilschrift|Welche Schrift ritzten die Sumerer in Tontafeln?|Hieroglyphen;Runen;Brailleschrift
c5|Runen|Wie heißen die Schriftzeichen der Germanen?|Hieroglyphen;Kyrillisch;Keilschrift
e5|Kürschner;Kürschnerin|Welcher Handwerker verarbeitet Pelze?|Sattler;Gerber;Küfer
e5|Küfer;Böttcher;Fassbinder|Welcher Handwerker baut Holzfässer?|Kürschner;Seiler;Glaser
e5|Önologe;Önologin|Wie heißt ein Weinforscher mit Fachbegriff?|Ökologe;Ornithologe;Sommelier
e5|Philatelist;Philatelistin|Wie heißt ein Briefmarkensammler mit Fachbegriff?|Numismatiker;Philologe;Bibliothekar
e5|Numismatiker;Numismatikerin|Wie heißt ein Münzkundler mit Fachbegriff?|Philatelist;Notar;Juwelier
e5|Falkner;Falknerin|Wie heißt jemand, der mit Greifvögeln jagt?|Imker;Förster;Treiber
e5|Notar;Notarin|Bei wem muss man in Deutschland einen Hauskauf beurkunden lassen?|Richter;Makler;Steuerberater
e5|Nießbrauch|Wie heißt das Recht, ein verschenktes Haus weiter zu nutzen?|Pfandrecht;Erbpacht;Vollmacht
t5|Peso|Welche Währung gibt es in Mexiko, Chile und auf den Philippinen?|Real;Sol;Dollar
`),
...api.neu({ cat: "Comics & Märchen", t: "X" }, `
X5|Adamantium|Aus welchem Metall sind Wolverines Krallen?|Vibranium;Mithril;Titan
X5|Mithril|Aus welchem leichten Metall ist Frodos Kettenhemd?|Adamantium;Vibranium;Valyrischer Stahl
X5|Alfred;Alfred Pennyworth|Wie heißt der Butler von Batman?|Jarvis;Gordon;Lucius
X5|Seidenschnabel|Wie heißt der Hippogreif von Hagrid?|Fluffy;Aragog;Fang
X5|Nagini|Wie heißt die Schlange von Lord Voldemort?|Aragog;Basilisk;Krätze
X5|Samweis Gamdschie;Sam;Samweis;Sam Gamdschie|Welcher Hobbit trägt Frodo am Ende den Berg hinauf?|Pippin;Merry;Bilbo
Y5|Carl Barks;Barks|Welcher Zeichner erfand Dagobert Duck und Entenhausen?|Walt Disney;Don Rosa;Hergé
Y5|Morris|Wer erfand Lucky Luke?|Peyo;Hergé;Uderzo
Y5|Erika Fuchs;Fuchs|Welche Übersetzerin prägte Donald Ducks Deutsch mit „Dem Ingenieur ist nichts zu schwör“?|Astrid Lindgren;Cornelia Funke;Gudrun Penndorf
Y5|Akira Toriyama;Toriyama|Wer erfand „Dragon Ball“?|Eiichiro Oda;Masashi Kishimoto;Hayao Miyazaki
Z5|Bram Stoker;Stoker|Wer schrieb 1897 „Dracula“?|Mary Shelley;Edgar Allan Poe;Stephen King
Z5|Der Erlkönig;Erlkönig|In welcher Ballade reitet ein Vater mit seinem Kind durch Nacht und Wind?|Der Handschuh;Die Bürgschaft;John Maynard
Z5|Mittelerde|Wie heißt die Welt, in der „Der Herr der Ringe“ spielt?|Narnia;Westeros;Phantásien
Z4|Narnia|In welches Land kommt man durch einen Kleiderschrank?|Mittelerde;Nimmerland;Phantásien
Z5|Phantásien;Phantasien|Wie heißt das Reich in der „Unendlichen Geschichte“?|Narnia;Mittelerde;Lummerland
M5|Styx|Welchen Fluss überquert man in der griechischen Unterwelt?|Nil;Lethe;Jordan
M5|Charon|Wie heißt der Fährmann der griechischen Unterwelt?|Hades;Kerberos;Hermes
M5|Kerberos;Zerberus;Cerberus|Wie heißt der dreiköpfige Hund der Unterwelt?|Hydra;Chimäre;Minotaurus
M5|Hydra|Welchem Ungeheuer wachsen für jeden abgeschlagenen Kopf zwei neue?|Medusa;Zyklop;Sphinx
M5|Pegasus|Wie heißt das geflügelte Pferd der griechischen Sage?|Sleipnir;Bukephalos;Chiron
M5|Sleipnir|Wie heißt Odins Pferd mit acht Beinen?|Pegasus;Fenrir;Grane
M5|Fenrir;Fenriswolf|Welcher Riesenwolf verschlingt am Weltende den Gott Odin?|Garm;Sleipnir;Midgard
M5|Ragnarök;Ragnarok|Wie heißt der Weltuntergang in der nordischen Sage?|Walhall;Armageddon;Asgard
M5|Methusalem|Welcher Mann wurde in der Bibel 969 Jahre alt?|Noah;Abraham;Adam
M5|Samson;Simson|Welcher biblische Held verlor mit den Haaren seine Kraft?|David;Goliath;Moses
M5|Lots Frau;Die Frau von Lot;Frau von Lot|Wer erstarrte in der Bibel zur Salzsäule?|Eva;Delila;Rahel
M5|Barabbas|Welchen Verbrecher ließ Pilatus statt Jesus frei?|Judas;Kain;Herodes
`),
];
