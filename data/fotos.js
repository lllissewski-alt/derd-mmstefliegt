// Echte Fotos aus Wikimedia Commons (freie Lizenzen, verkleinert). Bilder: data/fotos/<Kennung>.jpg
// Zeile: Stufe|Art|Antwort;auch richtig|falsch;falsch;falsch|Englisch;auch|falsch;falsch;falsch|Fotograf|Lizenz|Datei bei Wikimedia Commons~Kennung
const fs = require("fs"), path = require("path"), DIR = path.join(__dirname, "fotos");
// Art: [Kategorie, Thema im Quiz-Board, Frage, Frage Englisch, Frage verpixelt, verpixelt Englisch]
const PX = ["Was wird hier langsam sichtbar?", "What is slowly appearing here?"];
const ART = {
  B: ["Geografie", "w", "Wie heißt diese berühmte Sehenswürdigkeit?", "What is this famous sight called?", "Welche Sehenswürdigkeit wird hier langsam sichtbar?", "Which famous sight is slowly appearing here?"],
  S: ["Geografie", "w", "In welcher Stadt steht das?", "In which city can you see this?"],
  L: ["Geografie", "w", "In welchem Land steht das?", "In which country can you see this?"],
  E: ["Essen & Trinken", "T", "Welches Essen ist das?", "Which food is this?", "Welches Essen wird hier langsam sichtbar?", "Which food is slowly appearing here?"],
  O: ["Essen & Trinken", "T", "Was ist das?", "What is this?", ...PX],
  I: ["Film & Musik", "R", "Welches Instrument ist das?", "Which instrument is this?", "Welches Instrument wird hier langsam sichtbar?", "Which instrument is slowly appearing here?"],
  D: ["Technik & Games", "e", "Was ist das?", "What is this?", ...PX],
  K: ["Technik & Games", "W", "Welches Fahrzeug ist das?", "Which vehicle is this?", "Welches Fahrzeug wird hier langsam sichtbar?", "Which vehicle is slowly appearing here?"],
  W: ["Wissenschaft", "C", "Welcher Himmelskörper ist das?", "Which celestial body is this?"],
  N: ["Wissenschaft", "B", "Was ist hier zu sehen?", "What can you see here?", ...PX],
  P: ["Natur & Tiere", "B", "Welche Pflanze oder welcher Pilz ist das?", "Which plant or fungus is this?", ...PX],
  G: ["Film & Musik", "a", "Wie heißt dieses berühmte Gemälde?", "What is this famous painting called?", "Welches berühmte Gemälde wird hier langsam sichtbar?", "Which famous painting is slowly appearing here?"],
  M: ["Film & Musik", "a", "Wer hat das gemalt?", "Who painted this?"],
  J: ["Film & Musik", "a", "Aus welchem Land stammt dieses berühmte Bild?", "Which country does this famous picture come from?"],
  H: ["Natur & Tiere", "A", "Welche Hunderasse ist das?", "Which dog breed is this?", "Welche Hunderasse wird hier langsam sichtbar?", "Which dog breed is slowly appearing here?"],
  T: ["Sport", "O", "Was ist das?", "What is this?", ...PX],
};
const LISTE = `
1|S|Paris|Rom;London;Brüssel|Paris|Rome;London;Brussels|Benh Lieu Song|Public domain|Tour_Eiffel_Wikimedia_Commons_(cropped).jpg~2d0cbbbec8
1|B|Kolosseum;Colosseum|Pantheon;Circus Maximus;Akropolis|Colosseum;Coliseum|Pantheon;Circus Maximus;Acropolis|FeaturedPics|CC BY-SA 4.0|Colosseo_2020.jpg~e0766a3a3e
1|B|Freiheitsstatue|Christusstatue;Siegessäule;Koloss von Rhodos|Statue of Liberty|Christ the Redeemer;Victory Column;Colossus of Rhodes|AskALotl|CC0|Front_view_of_Statue_of_Liberty_(cropped).jpg~99990c2ab7
1|B|Brandenburger Tor|Triumphbogen;Holstentor;Porta Nigra|Brandenburg Gate|Arc de Triomphe;Holsten Gate;Porta Nigra|Thomas Wolf, www.foto-tw.de|CC BY-SA 3.0|Brandenburger_Tor_abends.jpg~9d73f88abd
1|B|Pyramiden von Gizeh;Pyramiden;Pyramide;Cheops-Pyramide|Chichén Itzá;Abu Simbel;Petra|Pyramids of Giza;Pyramids;Pyramid;Great Pyramid|Chichen Itza;Abu Simbel;Petra|KennyOMG|CC BY-SA 4.0|Pyramids_of_the_Giza_Necropolis.jpg~49230e4fa3
1|B|Big Ben;Elizabeth Tower|Tower Bridge;Westminster Abbey;Tower of London|Big Ben;Elizabeth Tower|Tower Bridge;Westminster Abbey;Tower of London|Christian David|CC BY-SA 4.0|Elizabeth_Tower_and_the_north_front_of_the_Palace_of_Westminster,_London.jpg~6b33751942
1|B|Taj Mahal|Hagia Sophia;Blaue Moschee;Roter Palast|Taj Mahal|Hagia Sophia;Blue Mosque;Red Palace|Yann; edited by Jim Carter|CC BY-SA 4.0|Taj_Mahal_(Edited).jpeg~644ef60213
1|B|Chinesische Mauer;Große Mauer;Mauer in China|Berliner Mauer;Hadrianswall;Limes|Great Wall of China;Great Wall|Berlin Wall;Hadrian's Wall;Limes|Severin.stalder|CC BY-SA 3.0|The_Great_Wall_of_China_at_Jinshanling-edit.jpg~470d77a563
1|B|Schiefer Turm von Pisa;Schiefer Turm;Turm von Pisa|Kolosseum;Markusturm;Big Ben|Leaning Tower of Pisa;Leaning Tower;Tower of Pisa|Colosseum;St Mark's Campanile;Big Ben|Arne Müseler|CC BY-SA 3.0 de|Italy_-_Pisa_-_Leaning_Tower.jpg~f42b7a8835
1|S|Köln|Ulm;Aachen;Mainz|Cologne;Koln|Ulm;Aachen;Mainz|Raimond Spekking|CC BY-SA 4.0|Kölner_Dom_-_Westfassade_2022_ohne_Gerüst-0968_b.jpg~577c93405b
1|B|Schloss Neuschwanstein;Neuschwanstein|Schloss Linderhof;Wartburg;Burg Hohenzollern|Neuschwanstein Castle;Neuschwanstein|Linderhof Palace;Wartburg;Hohenzollern Castle|AuHaidhausen|CC BY 4.0|Schloss_Neuschwanstein_(45_mm).jpg~e5b544ca63
1|S|San Francisco|New York;Los Angeles;Chicago|San Francisco|New York;Los Angeles;Chicago|Frank Schulenburg|CC BY-SA 4.0|Golden_Gate_Bridge_as_seen_from_Battery_East.jpg~1acea1698f
1|S|Sydney|Melbourne;Singapur;Kapstadt|Sydney|Melbourne;Singapore;Cape Town|Matthew Field, www.photography.mattfield.com|CC BY-SA 3.0|Sydney_opera_house_side_view.jpg~f0c963a7ef
1|S|London|Dublin;Edinburgh;Liverpool|London|Dublin;Edinburgh;Liverpool|Fuzzypiggy|CC BY-SA 3.0|Tower_Bridge_at_Dawn.jpg~76b63a9509
1|S|Moskau|Kiew;Sankt Petersburg;Warschau|Moscow|Kyiv;Saint Petersburg;Warsaw|Tsy1980|CC BY-SA 4.0|Saint_Basil's_Cathedral_in_Moscow.jpg~d38c79205b
1|B|Stonehenge|Externsteine;Osterinsel;Petra|Stonehenge|Externsteine;Easter Island;Petra|garethwiscombe|CC BY 2.0|Stonehenge2007_07_30.jpg~6a1a05c368
2|S|Barcelona|Madrid;Sevilla;Lissabon|Barcelona|Madrid;Seville;Lisbon|ProtoplasmaKid|CC BY 4.0|Fachada_de_la_Sagrada_Familia_-_2026_-_a.jpg~f064e73cf8
2|B|Machu Picchu|Chichén Itzá;Angkor Wat;Tikal|Machu Picchu|Chichen Itza;Angkor Wat;Tikal|Draceane|CC BY-SA 4.0|Machu_Picchu,_2023_(012).jpg~b33ecc9965
2|L|Jordanien|Ägypten;Israel;Marokko|Jordan|Egypt;Israel;Morocco|Ywpark2003 Prof. Yong Woo Park|CC BY 4.0|Al-Khazneh_Treasury_Rock-cut_Facade_at_Petra_Jordan.jpg~7a6431f292
2|L|Mexiko|Peru;Ägypten;Guatemala|Mexico|Peru;Egypt;Guatemala|Daniel Schwen|CC BY-SA 4.0|Chichen_Itza_3.jpg~a9ddee75a3
2|S|Istanbul|Kairo;Athen;Jerusalem|Istanbul|Cairo;Athens;Jerusalem|Adli Wahid|CC BY-SA 3.0|Hagia_Sophia_(228968325).jpeg~3bfbda7b2b
2|S|Athen|Rom;Istanbul;Kairo|Athens|Rome;Istanbul;Cairo|Steve Swayne|CC BY 2.0|The_Parthenon_in_Athens.jpg~6c8284accc
2|S|Venedig|Florenz;Verona;Neapel|Venice|Florence;Verona;Naples|kallerna|CC BY-SA 4.0|Rialto_2025_4.jpg~845972bdfe
2|S|Dresden|Leipzig;Weimar;Erfurt|Dresden|Leipzig;Weimar;Erfurt|Netopyr|CC BY-SA 3.0|100130_150006_Dresden_Frauenkirche_winter_blue_sky-2.jpg~ccb37041cf
2|S|Hamburg|Bremen;Kiel;Rostock|Hamburg|Bremen;Kiel;Rostock|Evgenii Salganik|CC BY 4.0|Elbphilharmonie_2025.jpg~dac99454d0
2|S|Lübeck|Hamburg;Rostock;Bremen|Lübeck;Lubeck|Hamburg;Rostock;Bremen|Christian Wolf (www.c-w-design.de)|CC BY-SA 3.0 de|Holstentor_in_Lübeck_Frontseite_-_Zuschnitt.jpg~29e19f5a50
2|S|Trier|Köln;Mainz;Aachen|Trier|Cologne;Mainz;Aachen|Thomas Wolf, www.foto-tw.de|CC BY-SA 3.0 de|Porta_Nigra_morgens_(100MP).jpg~e9f3984f14
2|L|Kambodscha|Thailand;Indien;Vietnam|Cambodia|Thailand;India;Vietnam|Bjørn Christian Tørrissen|CC BY-SA 4.0|Angkor_Wat.jpg~d1aca4078c
2|S|Prag|Wien;Budapest;Krakau|Prague|Vienna;Budapest;Krakow|A.Savin|FAL|Prague_07-2016_view_from_Lesser_Town_Tower_of_Charles_Bridge_img3.jpg~feb4183694
2|S|Budapest|Wien;London;Prag|Budapest|Vienna;London;Prague|Kilyann Le Hen|CC BY 4.0|Hungarian_Parliament_Building_from_across_the_Danube,_2025-01-11.jpg~bcbb804e47
2|S|Wien|München;Salzburg;Budapest|Vienna|Munich;Salzburg;Budapest|C.Stadler/Bwag|CC BY-SA 4.0|Wien_-_Schloss_Schönbrunn.JPG~dc5d1e8484
2|S|Rom|Florenz;Neapel;Mailand|Rome|Florence;Naples;Milan|NikonZ7II|CC BY-SA 4.0|Trevi_Fountain_-_Roma_cropped.jpg~668d20d356
2|S|Kuala Lumpur|Singapur;Bangkok;Dubai|Kuala Lumpur|Singapore;Bangkok;Dubai|Jorge Láscar|CC BY 2.0|Kuala_Lumpur's_skyline_dominated_by_the_Petronas_Towers_(18977925005).jpg~23df5cedb0
2|S|Toronto|Seattle;Chicago;Vancouver|Toronto|Seattle;Chicago;Vancouver|Taxiarchos228|FAL|Toronto_-_ON_-_Skyline10.jpg~a5d8c56229
2|S|Seattle|Toronto;Boston;Denver|Seattle|Toronto;Boston;Denver|Jordon Kalilich|Public domain|Space_Needle_2011-07-04.jpg~64c51b3aee
2|S|Berlin|Hamburg;Stuttgart;Düsseldorf|Berlin|Hamburg;Stuttgart;Düsseldorf|Christian Wolf (www.c-w-design.de)|CC BY-SA 3.0 de|Berliner_Fernsehturm,_Sicht_vom_Neptunbrunnen_-_Berlin_Mitte.jpg~dad1f02b18
1|S|Washington, D.C.;Washington;Washington DC|New York;Philadelphia;Boston|Washington, D.C.;Washington;Washington DC|New York;Philadelphia;Boston|DJTechYT|CC BY-SA 4.0|The_White_House_June_2024.jpg~3b7f944511
2|B|Mount Rushmore|Grand Canyon;Monument Valley;Stone Mountain|Mount Rushmore|Grand Canyon;Monument Valley;Stone Mountain|Thomas Wolf, www.foto-tw.de|CC BY-SA 3.0|Mount_Rushmore_detail_view_(100MP).jpg~901277c4b3
1|B|Grand Canyon|Monument Valley;Death Valley;Yosemite-Tal|Grand Canyon|Monument Valley;Death Valley;Yosemite Valley|Lennart Sikkema|CC BY 3.0|Canyon_River_Tree_(165872763).jpeg~f99d4cccc5
2|L|Chile|Peru;Mexiko;Neuseeland|Chile|Peru;Mexico;New Zealand|Ian Sewell|CC BY 2.5|AhuTongariki.JPG~79855af14d
1|B|Uluru;Ayers Rock|Tafelberg;Zuckerhut;Grand Canyon|Uluru;Ayers Rock|Table Mountain;Sugarloaf Mountain;Grand Canyon|Ek2030372672|CC BY-SA 4.0|ULURU.jpg~88370b88d0
2|B|Matterhorn|Zugspitze;Mont Blanc;Großglockner|Matterhorn|Zugspitze;Mont Blanc;Grossglockner|chil (Camptocamp.org), Zacharie Gros|CC BY-SA 3.0|Matterhorn_from_Domhütte_-_2.jpg~fe7d1fe800
2|B|Fuji;Fudschijama;Fujisan;Mount Fuji|Kilimandscharo;Vesuv;Ätna|Mount Fuji;Fuji|Kilimanjaro;Vesuvius;Etna|Suicasmo|CC BY-SA 4.0|View_of_Mount_Fuji_from_Ōwakudani_20211202.jpg~abd1efb0cc
2|S|Granada|Sevilla;Córdoba;Toledo|Granada|Seville;Córdoba;Toledo|Diego Delso|CC BY-SA 4.0|Granada_-_View_from_Mirador_de_San_Nicolás_-_02.jpg~b079d888da
1|E|Sushi|Sashimi;Kimchi;Dim Sum|Sushi|Sashimi;Kimchi;Dim sum|chidorian|CC BY-SA 2.0|Sushi_platter.jpg~8a0ba6cec9
1|E|Döner;Döner Kebab;Kebab|Gyros;Falafel;Burrito|Doner kebab;Doner;Kebab|Gyros;Falafel;Burrito|Unbekannt (siehe Dateiseite)|CC BY-SA 3.0|Döner_kebab_slicing.jpg~ed5cb3f357
1|E|Brezel;Breze;Laugenbrezel|Croissant;Bagel;Krapfen|Pretzel|Croissant;Bagel;Doughnut|Sundar1|CC BY-SA 3.0|BrezelnSalz02_(cropped).JPG~914e121176
1|E|Currywurst|Bratwurst;Weißwurst;Leberkäse|Currywurst|Bratwurst;White sausage;Meatloaf|Ziko van Dijk|CC BY-SA 4.0|20220430_currywurst.jpg~83a551098c
2|E|Paella|Risotto;Couscous;Bibimbap|Paella|Risotto;Couscous;Bibimbap|Jan Harenburg|CC BY-SA 4.0|01_Paella_Valenciana_original.jpg~aa508a3d13
2|E|Ramen;Nudelsuppe|Pho;Pad Thai;Gulaschsuppe|Ramen;Noodle soup|Pho;Pad Thai;Goulash soup|Quercus acuta|CC BY-SA 4.0|Shoyu_Ramen（Tokyo_Ramen）_-_01.jpg~4bec226dca
1|E|Lasagne|Moussaka;Cannelloni;Ravioli|Lasagne;Lasagna|Moussaka;Cannelloni;Ravioli|jules / stonesoup|CC BY 2.0|Lasagne_-_stonesoup.jpg~a6cc441d65
2|E|Tiramisu|Panna cotta;Käsekuchen;Crème brûlée|Tiramisu|Panna cotta;Cheesecake;Crème brûlée|Raffaele Diomede|CC BY 2.0|Tiramisu_-_Raffaele_Diomede.jpg~f26e9ea173
2|E|Falafel|Arancini;Fleischbällchen;Kroketten|Falafel|Arancini;Meatballs;Croquettes|Popo le Chien|CC BY-SA 3.0|Falafels_2.jpg~b8e92c6e4a
1|E|Croissant;Hörnchen|Brezel;Franzbrötchen;Berliner|Croissant|Pretzel;Cinnamon roll;Doughnut|Petr Kratochvil|CC0|Croissant-Petr_Kratochvil.jpg~2d090bb377
1|E|Taco;Tacos|Burrito;Quesadilla;Döner|Taco;Tacos|Burrito;Quesadilla;Kebab|Larry Miller|CC BY-SA 2.0|001_Tacos_de_carnitas,_carne_asada_y_al_pastor.jpg~c7e77ccdb8
2|E|Teigtaschen;Gyoza;Jiaozi;Dim Sum;Dumplings|Gnocchi;Kroketten;Spätzle|Dumplings;Gyoza;Jiaozi;Potstickers;Dim sum|Gnocchi;Croquettes;Spaetzle|Yeepunchmen|CC BY-SA 4.0|台灣南投草屯水餃Nantou,_Taiwan_Caotun_dumplings.jpg~422b15b813
1|E|Waffel;Waffeln|Pfannkuchen;Crêpe;Toast|Waffle;Waffles|Pancake;Crêpe;Toast|Parkerman & Christie|CC BY 2.0|Waffles_with_Strawberries.jpg~671966b520
2|E|Macaron;Macarons|Cupcake;Makrone;Praline|Macaron;Macarons|Cupcake;Coconut macaroon;Praline|julien haler|CC BY 2.0|Multi-coloured_macarons,_September_2010.jpg~07e1da7fbf
1|E|Schwarzwälder Kirschtorte;Kirschtorte|Sachertorte;Frankfurter Kranz;Donauwelle|Black Forest gateau;Black Forest cake|Sachertorte;Red velvet cake;Carrot cake|Mikelo|CC BY-SA 2.0|Black_Forest_gateau.jpg~7fb59df903
2|E|Sachertorte|Schwarzwälder Kirschtorte;Brownie;Marmorkuchen|Sachertorte|Black Forest gateau;Brownie;Marble cake|David Monniaux|CC BY-SA 3.0|Sachertorte_DSC03027.JPG~e0b33d56d7
2|E|Kaiserschmarrn|Rösti;Apfelstrudel;Waffel|Kaiserschmarrn|Rösti;Apple strudel;Waffle|Takeaway|CC BY-SA 4.0|2015_0731_Kaiserschmarrn_Apfelsoße_Edelweisshütte_Sölden.jpg~5c09833511
1|E|Maultaschen;Maultasche|Ravioli;Pierogi;Klöße|Maultaschen;Maultasche|Ravioli;Pierogi;Dumplings|Benreis|CC BY-SA 4.0|Maultaschen_Kuckuck_Fellbach.jpg~2ac288f623
1|E|Weißwurst|Currywurst;Nürnberger;Blutwurst|Weisswurst;White sausage|Currywurst;Frankfurter;Black pudding|Rainer Z ...|CC BY-SA 3.0|Weißwurst-1.jpg~3b05ef94f8
2|E|Baklava|Halva;Lebkuchen;Nougat|Baklava|Halva;Gingerbread;Nougat|Sakaman|CC BY-SA 4.0|Baklava(1).png~688b1832a2
2|E|Nigiri;Sushi|Maki;Onigiri;Tempura|Nigiri;Sushi|Maki;Onigiri;Tempura|Tim Reckmann|CC BY 2.0|Nigiri_Sushi_(25966163204).jpg~02134a5f85
2|E|Fondue;Käsefondue|Raclette;Gazpacho;Polenta|Fondue;Cheese fondue|Raclette;Gazpacho;Polenta|Juliano Mendes|CC BY 2.0|Fondue_dish.jpg~f1ee14c623
2|O|Granatapfel|Feige;Passionsfrucht;Mangostan|Pomegranate|Fig;Passion fruit;Mangosteen|Ivar Leidus|CC BY-SA 4.0|Pomegranate_(opened).jpg~a33df21274
2|O|Drachenfrucht;Pitahaya;Pitaya|Granatapfel;Kaktusfeige;Litschi|Dragon fruit;Pitaya;Pitahaya|Pomegranate;Prickly pear;Lychee|SMasters|CC BY-SA 3.0|Pitaya_cross_section_ed2.jpg~c3cae5f0b7
2|O|Sternfrucht;Karambole|Physalis;Quitte;Papaya|Star fruit;Carambola;Starfruit|Physalis;Quince;Papaya|Contentshare|CC BY-SA 4.0|Sliced_Indian_Carambola_Star_fruit_with_Indian_spices.jpg~989533f196
2|O|Artischocke|Rosenkohl;Kohlrabi;Distel|Artichoke|Brussels sprout;Kohlrabi;Thistle|Jamain|CC BY-SA 3.0|Artichoke_J1.jpg~0a757a2c90
1|O|Ingwer|Kurkuma;Meerrettich;Topinambur|Ginger|Turmeric;Horseradish;Jerusalem artichoke|Mk2010|CC BY-SA 4.0|Ginger_rhizome.jpg~0b54f70855
1|O|Avocado|Mango;Birne;Papaya|Avocado|Mango;Pear;Papaya|W.carter|CC BY 4.0|Halved_avocado_with_a_knife_on_a_cutting_board_in_Tuntorp.jpg~61f4470e24
1|O|Spargel|Lauch;Chicorée;Bambus|Asparagus|Leek;Chicory;Bamboo|Stephan Mosel|CC BY 2.0|Spargel_-_Asparagus.jpg~35561633a6
2|O|Kohlrabi|Rettich;Rübe;Fenchel|Kohlrabi|Radish;Turnip;Fennel|Unbekannt (siehe Dateiseite)|CC0|Brassica_oleracea_var._gongylodes_(kohlrabi).jpg~5259ecc897
2|O|Feige;Feigen|Pflaume;Dattel;Passionsfrucht|Fig;Figs|Plum;Date;Passion fruit|Garitzko|Public domain|Ficus_carica_whole_fruits_and_fruit_cut_open.jpg~7b6be7f982
2|O|Litschi;Litschis|Himbeere;Rambutan;Physalis|Lychee;Lychees;Litchi|Raspberry;Rambutan;Physalis|Peggy Greb, USDA ARS|Public domain|ARS_Litchi_chinensis.jpg~28cac056ef
2|O|Physalis;Kapstachelbeere|Mirabelle;Kumquat;Kirschtomate|Physalis;Cape gooseberry|Mirabelle plum;Kumquat;Cherry tomato|JuanseG|Public domain|Uchuva_2005.jpg~e0c6843ee9
1|O|Kokosnuss|Walnuss;Haselnuss;Muskatnuss|Coconut|Walnut;Hazelnut;Nutmeg|Judgefloro|CC0|9129Processing_and_cooking_of_coconut_healing_oil_in_the_Philippines_04.jpg~7024285e92
1|O|Brokkoli|Blumenkohl;Grünkohl;Spinat|Broccoli|Cauliflower;Kale;Spinach|David|Public domain|Basket_of_broccoli_in_Singapore_market.jpg~cdb0851310
2|O|Rhabarber|Mangold;Sellerie;Rote Bete|Rhubarb|Chard;Celery;Beetroot|Dieter Weber (Uellue)|CC BY-SA 3.0|Rheum_rhabarbarum.2006-04-27.uellue.jpg~81aa15ab8d
1|O|Zimt;Zimtstangen;Zimtstange|Vanille;Süßholz;Muskat|Cinnamon;Cinnamon sticks|Vanilla;Liquorice;Nutmeg|Simon A. Eugster|CC BY-SA 3.0|Cinnamomum_verum_spices.jpg~1cfa12e325
2|O|Safran|Kurkuma;Chili;Paprikapulver|Saffron|Turmeric;Chili;Paprika|Shaharbano|CC BY 4.0|Saffron_-_premium_spice.jpg~fbcd28584d
2|O|Pistazie;Pistazien|Cashew;Mandel;Erdnuss|Pistachio;Pistachios|Cashew;Almond;Peanut|THOR|CC BY 2.0|Pistachio_vera.jpg~391d3e9239
1|I|Dudelsack|Akkordeon;Oboe;Drehleier|Bagpipes;Bagpipe|Accordion;Oboe;Hurdy-gurdy|Unbekannt (siehe Dateiseite)|CC BY-SA 3.0|Annotated_stand_of_great_highland_bagpipe.jpg~758244e553
1|I|Harfe|Zither;Leier;Klavier|Harp|Zither;Lyre;Piano|Knud Petersen|CC BY-SA 4.0|Musikinstrumenten-Museum_Berlin_-_Doppelpedalharfe_-_1108013.jpg~94ba6627b4
1|I|Akkordeon;Ziehharmonika;Schifferklavier|Dudelsack;Orgel;Mundharmonika|Accordion|Bagpipes;Organ;Harmonica|Uberprutser|CC BY-SA 3.0|Charron_Freres_Accordion.jpg~1e688b8f02
1|I|Saxofon;Saxophon|Klarinette;Trompete;Fagott|Saxophone;Sax|Clarinet;Trumpet;Bassoon|muzyczny.pl|CC BY-SA 4.0|Saksofon_altowy_Serie_III_GP_firmy_Selmer.jpg~bc02440a41
2|I|Tuba|Posaune;Waldhorn;Trompete|Tuba|Trombone;French horn;Trumpet|Yamaha Corporation|CC BY-SA 4.0|Yamaha_Bass_tuba_YFB-822.tif~593702b734
2|I|Xylofon;Xylophon;Marimba|Triangel;Glockenspiel;Hackbrett|Xylophone;Marimba|Triangle;Glockenspiel;Dulcimer|Andreas Praefcke|Public domain|Xylophon_Wien_SAM.jpg~337531f726
2|I|Posaune|Tuba;Trompete;Waldhorn|Trombone|Tuba;Trumpet;French horn|Yamaha Corporation|CC BY-SA 4.0|Yamaha_Tenor_trombone_YSL-891Z_(re-crop).jpg~adde67069e
1|I|Mundharmonika|Blockflöte;Akkordeon;Melodica|Harmonica;Mouth organ|Recorder;Accordion;Melodica|George Leung|CC BY-SA 3.0|16-hole_chrom_10-hole_diatonic.jpg~95d1f8aad4
2|I|Banjo|Ukulele;Mandoline;Sitar|Banjo|Ukulele;Mandolin;Sitar|Jacqke|CC BY-SA 4.0|Ludwig_Big_Chief_Banjo_(1930),_American_Banjo_Museum.jpg~183c74a415
2|I|Ukulele|Banjo;Geige;Laute|Ukulele|Banjo;Violin;Lute|Lardyfatboy|CC BY-SA 4.0|Slingerland_MayBell_Soprano_Ukulele.jpg~ec53f78df6
2|I|Waldhorn;Horn|Tuba;Posaune;Alphorn|French horn;Horn|Tuba;Trombone;Alphorn|Yamaha Corporation|CC BY-SA 4.0|Yamaha_Horn_YHR-667V.tif~02e1ba2008
1|I|Panflöte|Querflöte;Blockflöte;Mundharmonika|Pan flute;Panpipes;Pan pipes|Flute;Recorder;Harmonica|Didier Descouens|CC BY-SA 4.0|Flute_de_pan_MHNT_ETH_AC_NH_31_Savès.jpg~9ead3c1af0
2|I|Alphorn|Didgeridoo;Waldhorn;Posaune|Alphorn;Alpine horn|Didgeridoo;French horn;Trombone|Hans Hillewaert|CC BY-SA 3.0|Alphorn_player_in_Wallis.jpg~7ce362e1e8
2|I|Klarinette|Oboe;Querflöte;Fagott|Clarinet|Oboe;Flute;Bassoon|Leitner & Kraus GmbH, Neustadt/Aisch|CC BY-SA 4.0|Leitner+Kraus_410_320.png~7541c07ba8
2|I|Triangel|Becken;Tamburin;Stimmgabel|Triangle|Cymbals;Tambourine;Tuning fork|Unbekannt (siehe Dateiseite)|CC BY-SA 4.0|Triangle_001.jpg~626fca5727
2|I|Cello;Violoncello|Kontrabass;Geige;Bratsche|Cello|Double bass;Violin;Viola|Georg Feitscher|CC BY 3.0|Cello_front_side.png~f314a898c2
1|D|Schreibmaschine|Nähmaschine;Registrierkasse;Rechenmaschine|Typewriter|Sewing machine;Cash register;Calculating machine|GodeNehler|CC BY-SA 4.0|MEK_II-371.jpg~b67eb3f7bd
1|D|Nähmaschine|Schreibmaschine;Webstuhl;Bügeleisen|Sewing machine|Typewriter;Loom;Iron|Annie Spratt|CC0|Antique_sewing_machine_(Unsplash).jpg~9b24c394d9
1|D|Mikroskop|Teleskop;Projektor;Fernglas|Microscope|Telescope;Projector;Binoculars|Mark192|CC BY-SA 2.5|Handelsuebliches_lichtmikroskop_der_marke_bresser.jpg~4d19e9cd67
1|D|Stethoskop|Blutdruckmessgerät;Otoskop;Fieberthermometer|Stethoscope|Blood pressure monitor;Otoscope;Thermometer|Huji, Sonarpulse|Public domain|Stethoscope-2.png~18dda0152a
1|D|Kompass|Barometer;Taschenuhr;Tachometer|Compass|Barometer;Pocket watch;Speedometer|Jacek Halicki|CC BY-SA 4.0|2016_Busola.JPG~8e25be7ecb
1|D|Sanduhr|Kuckucksuhr;Eieruhr;Sonnenuhr|Hourglass;Sand timer|Cuckoo clock;Kitchen timer;Sundial|Metropolitan Museum of Art|CC0|Half-hour_sand_glass_MET_ES268.jpg~f8e7d2346c
2|D|Sonnenuhr|Sanduhr;Kompass;Barometer|Sundial|Hourglass;Compass;Barometer|Wilson44691|Public domain|MootHallSundial.JPG~05db871821
2|D|Kuckucksuhr|Pendeluhr;Taschenuhr;Vogelhaus|Cuckoo clock|Pendulum clock;Pocket watch;Birdhouse|Unbekannt (siehe Dateiseite)|CC BY-SA 3.0|Du200613.png~a85f47dd11
2|D|Wasserwaage|Lineal;Zollstock;Messschieber|Spirit level;Level|Ruler;Folding rule;Caliper|Dmitry Makeev|CC BY-SA 4.0|Waterpass.jpg~85e8016ee8
2|D|Messschieber;Schieblehre|Wasserwaage;Zirkel;Zollstock|Caliper;Calipers;Vernier caliper|Spirit level;Compass;Folding rule|Simon A. Eugster|CC BY-SA 3.0|Caliper_detail_view.jpeg~283773c277
2|D|Schraubstock|Amboss;Schraubzwinge;Wagenheber|Vise;Vice;Bench vise|Anvil;Clamp;Jack|Les Chatfield|CC BY 2.0|Old_vice._.jpg~2b54c3beaf
1|D|Amboss|Schraubstock;Anker;Hantel|Anvil|Vise;Anchor;Dumbbell|Andrey Butko|CC BY-SA 3.0|2011-09-17._Кузнечный_фестиваль_в_Донецке_286.jpg~f602f747c6
1|D|Anker|Amboss;Enterhaken;Dreizack|Anchor|Anvil;Grappling hook;Trident|Radomil|CC BY-SA 3.0|Kotwica_SS_Poznań.JPG~a2de81cac6
1|D|Kettensäge;Motorsäge|Kreissäge;Laubbläser;Heckenschere|Chainsaw|Circular saw;Leaf blower;Hedge trimmer|Laineema|CC BY 2.0|チェンソー_STIHL_MS170C_Chainsaw_(5290190254).jpg~da3a12f01a
1|D|Schubkarre|Anhänger;Sackkarre;Rasenmäher|Wheelbarrow|Trailer;Hand truck;Lawnmower|Ildar Sagdejev (Specious)|CC BY-SA 4.0|2008-07-15_Construction_wheelbarrow_at_Duke.jpg~50285ba61c
2|D|Korkenzieher|Flaschenöffner;Dosenöffner;Bohrer|Corkscrew|Bottle opener;Can opener;Drill bit|Alvesgaspar|CC BY-SA 4.0|Corkscrews_December_2014-1.jpg~697f45797a
2|D|Nussknacker|Gartenzwerg;Zinnsoldat;Räuchermännchen|Nutcracker|Garden gnome;Tin soldier;Incense smoker|Flyout|CC BY-SA 3.0|East_German_Nutcracker.jpg~d161d92df5
1|D|Schallplatte;Schallplattenspieler;Plattenspieler;Vinyl|CD-Player;Tonband;Radio|Record;Vinyl record;LP;Record player|CD player;Tape recorder;Radio|Banfield|CC BY-SA 3.0|Vinilos_distintos_tamaños.jpg~0b926dc863
1|D|Kassette;Musikkassette;Audiokassette;Tonbandkassette|Diskette;Videokassette;Minidisc|Cassette;Cassette tape;Compact cassette;Tape|Floppy disk;VHS tape;MiniDisc|Thegreenj|CC BY-SA 3.0|Compactcassette.jpg~6618de64b1
1|D|Diskette;Floppy Disk|Kassette;Speicherkarte;CD-ROM|Floppy disk;Floppy;Diskette|Cassette tape;Memory card;CD-ROM|George Chernilevsky|Public domain|Floppy_disk_2009_G1.jpg~5e05627224
2|D|Abakus;Rechenschieber;Rechenbrett|Xylofon;Webrahmen;Setzkasten|Abacus|Xylophone;Loom;Type case|Tor Svensson|CC BY-SA 3.0|Kulram.jpg~b0150c3f49
1|D|Feuerlöscher|Gasflasche;Thermoskanne;Taucherflasche|Fire extinguisher|Gas cylinder;Thermos;Diving cylinder|Roman Eisele|CC BY-SA 4.0|Hohenloher_Freilandmuseum_-_Baugruppe_Mühlental_-_Mahlmühle_aus_Weipertshofen_-_Flur_-_blaue_Wand_mit_Feuerlöscher_(2).jpg~0f9cfb4610
1|D|Globus|Discokugel;Atlas;Kristallkugel|Globe|Disco ball;Atlas;Crystal ball|David Keddie|CC BY-SA 4.0|The_Great_Globe,_Guyot_Hall,_Princeton_University.jpg~61e1254572
1|D|Strandkorb|Liegestuhl;Hollywoodschaukel;Sonnenschirm|Strandkorb;Beach chair;Beach basket|Deckchair;Garden swing;Parasol|Daniel Schwen|CC BY-SA 3.0|Beach_chair.jpg~91dc2bf62f
2|D|Litfaßsäule;Litfasssäule;Werbesäule|Leuchtturm;Telefonzelle;Maibaum|Advertising column;Advertising pillar;Morris column|Lighthouse;Phone box;Maypole|Artvill|CC BY-SA 4.0|Colonne_Morris_place_Diaghilev,_Paris_octobre_2021.jpg~12887e8db9
1|D|Leuchtturm|Windmühle;Wasserturm;Kirchturm|Lighthouse|Windmill;Water tower;Church tower|Walter Rademacher, Lämpel|CC BY-SA 3.0|Aerial_photograph_60D_2012_05_13_8760_DxO_retusche.jpg~d14a7f51c0
1|D|Windmühle|Wassermühle;Leuchtturm;Windrad|Windmill|Watermill;Lighthouse;Wind turbine|Cnyborg|CC BY-SA 3.0|DK_Fanoe_Windmill01.JPG~3ce42c8e91
1|D|Iglu|Jurte;Tipi;Schneemann|Igloo|Yurt;Tipi;Snowman|Simon Höger|CC BY 4.0|Iglu_Planner_Alm.jpg~d1957bef18
2|D|Jurte|Iglu;Tipi;Wohnwagen|Yurt|Igloo;Tipi;Caravan|Gary Todd|CC0|Mongolian_Traditional_Life_Ger_(Yurt)_(35575601201).jpg~a243677c8d
1|D|Hängematte|Schaukel;Trampolin;Fischernetz|Hammock|Swing;Trampoline;Fishing net|Wikipediuh|CC BY-SA 4.0|Hammock11.jpg~4e3cde9e6e
2|D|Matroschka;Matrjoschka;Babuschka|Nussknacker;Gartenzwerg;Marionette|Matryoshka doll;Russian doll;Matryoshka;Nesting doll|Nutcracker;Garden gnome;Puppet|Fanghong|CC BY-SA 3.0|Russian-Matroshka.jpg~afb5d521dd
1|D|Gartenzwerg|Nussknacker;Vogelscheuche;Räuchermännchen|Garden gnome;Gnome|Nutcracker;Scarecrow;Incense smoker|Martin1009|CC BY-SA 3.0|ML-Wächter_(cropped).JPG~53232d2728
1|D|Vogelscheuche|Gartenzwerg;Schneemann;Schaufensterpuppe|Scarecrow|Garden gnome;Snowman;Mannequin|Unbekannt (siehe Dateiseite)|Public domain|Kakashi2.jpg~1c40f94ee0
1|D|Traumfänger|Windspiel;Spinnennetz;Mobile|Dreamcatcher|Wind chime;Cobweb;Mobile|Juhele_CZ|CC BY-SA 2.0|Handmade_dreamcatcher_027.jpg~b427a06f29
2|D|Bumerang;Boomerang|Kleiderbügel;Didgeridoo;Frisbee|Boomerang|Coat hanger;Didgeridoo;Frisbee|Tilemahos Efthimiadis|CC BY 2.0|"Egyptian_boomerang"_(3210654118).jpg~25cdce0c46
2|D|Bügeleisen|Waffeleisen;Toaster;Lötkolben|Iron;Clothes iron|Waffle iron;Toaster;Soldering iron|Sokolikmawwer0|CC BY-SA 3.0|Teal_and_white_electric_steam_iron_-_side_view.jpg~f1b7f8b718
2|D|Mörser;Mörser und Stößel|Pfeffermühle;Kaffeemühle;Reibe|Mortar and pestle;Mortar|Pepper mill;Coffee grinder;Grater|Evan-Amos|Public domain|White-Mortar-and-Pestle.jpg~04227dc0aa
2|D|Mausefalle|Stapler;Tacker;Locher|Mousetrap;Mouse trap|Stacker;Stapler;Hole punch|Evan-Amos|Public domain|Victor-Mousetrap.jpg~c74455161d
1|D|Röntgenbild;Röntgen;Röntgenaufnahme|Ultraschallbild;Wärmebild;Negativ|X-ray;X-ray image;Radiograph|Ultrasound image;Thermal image;Negative|Mihajlo Pupin|Public domain|X-Ray_of_a_hand_injured_by_shot-gun.jpg~3051c4fc3d
1|D|Zauberwürfel;Rubiks Würfel;Rubik-Würfel|Tetris;Domino;Mahjong|Rubik's Cube;Magic cube|Tetris;Dominoes;Mahjong|Mike Gonzalez (TheCoffee)|CC BY-SA 3.0|Rubiks_cube_solved.jpg~f4fc5d08b2
1|K|Hubschrauber;Helikopter|Flugzeug;Drohne;Zeppelin|Helicopter|Aeroplane;Drone;Airship|Fly45yt|CC BY 4.0|VH-SUF_Taking_Off.jpg~d612f88dab
1|K|Heißluftballon;Ballon|Zeppelin;Fallschirm;Gleitschirm|Hot air balloon;Balloon|Airship;Parachute;Paraglider|Kropsoq|CC BY-SA 3.0|2006_Ojiya_balloon_festival_011.jpg~5bf7488d2d
2|K|Zeppelin;Luftschiff|Heißluftballon;U-Boot;Rakete|Airship;Zeppelin;Blimp|Hot air balloon;Submarine;Rocket|KENPEI|CC BY-SA 3.0|Zeppelin_NT_nac-nacairship.jpg~3ea3f3a591
1|K|Traktor;Trecker|Bagger;Mähdrescher;Gabelstapler|Tractor|Excavator;Combine harvester;Forklift|Mulad|CC BY 2.0|Ford_8N.jpg~07e91605c4
1|K|Bagger|Kran;Planierraupe;Traktor|Excavator;Digger|Crane;Bulldozer;Tractor|kallerna|CC BY-SA 4.0|Excavator_Postiguet_Beach_2.jpg~ccb305c516
1|K|Mähdrescher|Traktor;Dampfwalze;Müllwagen|Combine harvester;Combine;Harvester|Tractor;Steamroller;Bin lorry|George Chernilevsky|CC BY 4.0|Claas_Lexion_580_2026_G1.jpg~d5c682e774
2|K|Gabelstapler;Stapler|Hubwagen;Radlader;Kran|Forklift;Forklift truck|Pallet jack;Loader;Crane|Mrbobax|CC BY-SA 4.0|Material_Lift_Truck.jpg~60ca839133
1|K|Tandem|Einrad;Dreirad;Lastenrad|Tandem;Tandem bicycle|Unicycle;Tricycle;Cargo bike|FrogsLegs71|CC BY-SA 3.0|Tandem_bike_with_double_electric_batteries.jpg~5e2a3d8ce6
2|K|Hochrad|Einrad;Laufrad;Tandem|Penny-farthing;High wheel bicycle;High wheeler|Unicycle;Balance bike;Tandem|Agnieszka Kwiecień (Nova)|CC BY-SA 3.0|Ordinary_bicycle01.jpg~1507ecc25b
1|K|Einrad|Hochrad;Roller;Dreirad|Unicycle|Penny-farthing;Scooter;Tricycle|Lukian|CC BY-SA 3.0|Einrad.jpg~f6a448b72a
2|K|Segway|E-Scooter;Tretroller;Rasenmäher|Segway|E-scooter;Kick scooter;Lawnmower|aleehk82|CC BY 2.0|Black_x2_and_white_i2.jpg~5a011628da
2|K|Rikscha;Autorikscha;Tuk-Tuk;Tuktuk|Golfmobil;Kutsche;Sänfte|Rickshaw;Auto rickshaw;Tuk-tuk;Tuktuk|Golf cart;Carriage;Sedan chair|Biswarup Ganguly|CC BY 3.0|Bajaj_RE_4S_CNG_-_Three-wheeler_-_New_Delhi_2014-05-06_0889_(cropped).JPG~67c37e9e43
2|K|VW Käfer;Käfer;Volkswagen Käfer|Trabant;Mini;Fiat 500|VW Beetle;Beetle;Volkswagen Beetle|Trabant;Mini;Fiat 500|Vwexport1300|CC BY-SA 3.0|VW_Käfer_Baujahr_1966.jpg~21887c9c8d
2|K|Trabant;Trabi|VW Käfer;Wartburg;Lada|Trabant|VW Beetle;Wartburg;Lada|Damian B Oh|CC BY-SA 4.0|1988_VEB_Sachenring_Trabant_P601S_Beige_(1_bearb_Sp)_(cropped).jpg~b213d191a6
1|K|VW Bus;VW-Bus;Bulli;VW Bulli|Trabant;Smart;Ford Transit|VW bus;Volkswagen bus;VW camper;Volkswagen Type 2;VW van|Trabant;Smart;Ford Transit|Raizy|CC BY-SA 3.0|0385_Porsche_Diesel_Bus_blau.jpg~b2e6329601
1|K|Gondel|Kajak;Floß;Ruderboot|Gondola|Kayak;Raft;Rowing boat|Saffron Blaze|CC BY-SA 3.0|Venice_Gondola_Grand_Canal.jpg~d647f98209
2|K|Concorde|Jumbojet;Space Shuttle;Airbus A380|Concorde|Jumbo jet;Space Shuttle;Airbus A380|Eduard Marmet|CC BY-SA 3.0|British_Airways_Concorde_G-BOAC_03.jpg~0482615628
2|K|Space Shuttle;Spaceshuttle;Raumfähre|Concorde;Saturn V;Ariane|Space Shuttle;Shuttle|Concorde;Saturn V;Ariane|NASA; edited by jjron|Public domain|STS120LaunchHiRes-edit1.jpg~01d9b3987c
1|K|Dampflok;Dampflokomotive|Diesellok;Straßenbahn;Draisine|Steam locomotive;Steam train;Steam engine|Diesel locomotive;Tram;Handcar|Anagoria|CC BY 3.0|Dampflokomotive_Baureihe_38_Bochum_Dahlhausen_anagoria.JPG~1f0896760b
1|K|U-Boot;Unterseeboot|Flugzeugträger;Torpedo;Tanker|Submarine|Aircraft carrier;Torpedo;Tanker|U.S. Navy photo by General Dynamics Electric Boat|Public domain|US_Navy_040730-N-1234E-002_PCU_Virginia_(SSN_774)_returns_to_the_General_Dynamics_Electric_Boat_shipyard.jpg~808dad4243
2|K|Katamaran|Kajak;Dschunke;Gondel|Catamaran|Kayak;Junk;Gondola|Jupiter405|CC BY-SA 3.0|Bladef16-1up.jpg~4cf4d3c785
1|K|Straßenbahn;Tram|Bus;S-Bahn;Dampflok|Tram;Streetcar;Trolley|Bus;Metro;Steam locomotive|ŠJů|CC BY-SA 3.0|Muzeum_MHD,_tramvaje_T3_8084_a_6149,_zepředu.jpg~1528d6c1c6
2|K|Pistenraupe;Pistenbully|Schneemobil;Räumfahrzeug;Bagger|Snow groomer;Snowcat;Piste basher|Snowmobile;Snowplough;Excavator|CEphoto, Uwe Aranas|CC BY-SA 3.0|Oberstdorf_Germany_Nebelhornbahn-Snow-groomer-01.jpg~d1770c82b3
2|K|Hovercraft;Luftkissenboot;Luftkissenfahrzeug|Katamaran;Floß;Fähre|Hovercraft|Catamaran;Raft;Ferry|Thomas Philipp|CC BY-SA 3.0|Formel1_hovercraft.jpg~1933d5dc6a
1|W|Saturn|Jupiter;Uranus;Neptun|Saturn|Jupiter;Uranus;Neptune|NASA / JPL-Caltech / SSI / Gordan Ugarković|Public domain|Saturn_global_view_from_Cassini,_rings_open_Better_Colour.png~57dfd7cc7f
1|W|Mars|Venus;Merkur;Mond|Mars|Venus;Mercury;Moon|Kevin Gill|CC BY 2.0|Mars_-_August_30_2021_-_Flickr_-_Kevin_M._Gill.png~a7cbe4cd42
1|W|Jupiter|Saturn;Neptun;Sonne|Jupiter|Saturn;Neptune;Sun|NASA/STScI|Public domain|Jupiter_OPAL_2024.png~cce7d6aeb8
1|W|Mond|Merkur;Mars;Pluto|Moon;The Moon|Mercury;Mars;Pluto|Unbekannt (siehe Dateiseite)|CC BY-SA 3.0|Moon_merged_small.jpg~bb23ff5983
2|W|Neptun|Uranus;Erde;Venus|Neptune|Uranus;Earth;Venus|NASA / Voyager 2 / PDS / OPUS / Ardenau4|CC0|Neptune_Voyager2_color_calibrated.png~b3713bafba
2|W|Pluto|Mond;Merkur;Mars|Pluto|Moon;Mercury;Mars|NASA/Johns Hopkins University Applied Physics Laboratory/SwRI|Public domain|Pluto_in_True_Color_-_High-Res.png~489fb510ff
1|W|Sonne|Mars;Jupiter;Venus|Sun;The Sun|Mars;Jupiter;Venus|NASA/SDO (AIA)|Public domain|The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA's_Solar_Dynamics_Observatory_-_20100819.jpg~752490e47a
1|N|Polarlicht;Polarlichter;Nordlicht;Nordlichter;Aurora|Regenbogen;Sternschnuppen;Gewitter|Northern lights;Aurora;Aurora borealis;Polar lights|Rainbow;Shooting stars;Thunderstorm|U.S. Air Force, Joshua Strang|Public domain|Aurora_borealis_over_Eielson_Air_Force_Base,_Alaska.jpg~8070aab31c
2|N|Geysir|Vulkan;Springbrunnen;Wasserfall|Geyser|Volcano;Fountain;Waterfall|Dietmar Rabich|CC BY-SA 4.0|Yellowstone_National_Park_(WY,_USA),_Old_Faithful_Geyser_--_2022_--_2599.jpg~7e9259e532
1|N|Tornado;Windhose;Wirbelsturm|Gewitterwolke;Sandsturm;Vulkanausbruch|Tornado;Twister|Storm cloud;Sandstorm;Volcanic eruption|Justin Hobson|CC BY-SA 3.0|F5_tornado_Elie_Manitoba_2007.jpg~97a43d54ea
2|N|Tropfsteinhöhle;Tropfsteine;Stalaktiten;Stalaktit;Höhle|Bergwerk;Gletscherhöhle;Katakombe|Stalactites;Stalactite;Dripstone cave;Cave|Mine;Glacier cave;Catacomb|Jacek Halicki|CC BY-SA 4.0|2015_Jaskinia_Niedźwiedzia_w_Kletnie,_szata_naciekowa_26.jpg~a6dbc7b9da
1|N|Sonnenfinsternis|Mondfinsternis;Polarlicht;Halbmond|Solar eclipse;Eclipse|Lunar eclipse;Northern lights;Half moon|Luc Viatour|CC BY-SA 3.0|Solar_eclipse_1999_4.jpg~eacae9c832
1|N|Eisberg|Gletscher;Insel;Schneewehe|Iceberg|Glacier;Island;Snowdrift|AWeith|CC BY-SA 4.0|Iceberg_in_the_Arctic_with_its_underside_exposed.jpg~e9ed0ba676
2|N|Bernstein|Honig;Rubin;Bergkristall|Amber|Honey;Ruby;Rock crystal|Anders L. Damgaard, www.amber-inclusions.dk|CC BY-SA 4.0|Amber2.jpg~59df4764f6
2|N|Amethyst|Smaragd;Rubin;Saphir|Amethyst|Emerald;Ruby;Sapphire|Gonzalo Devia|CC BY-SA 4.0|Amatista_Laye_2.jpg~e34288addb
2|N|Ammonit;Ammoniten|Trilobit;Schnecke;Muschel|Ammonite|Trilobite;Snail;Mussel|H. Zell (Llez)|CC BY-SA 3.0|Pleuroceras_solare,_Little_Switzerland,_Bavaria,_Germany.jpg~33dccf79ca
1|N|Korallenriff;Koralle;Korallen;Riff|Algenwald;Muschelbank;Seegras|Coral reef;Coral;Reef|Kelp forest;Mussel bed;Seagrass|Jim E Maragos, U.S. Fish and Wildlife Service|Public domain|Colorful_underwater_landscape_of_a_coral_reef.jpg~342b237746
1|P|Sonnenblume|Gänseblümchen;Löwenzahn;Ringelblume|Sunflower|Daisy;Dandelion;Marigold|H. Zell|CC BY-SA 3.0|Helianthus_annuus_inflorescence.jpg~b12551e5f7
1|P|Löwenzahn;Pusteblume|Gänseblümchen;Butterblume;Sonnenblume|Dandelion|Daisy;Buttercup;Sunflower|Greg Hume|CC BY-SA 3.0|DandelionFlower.jpg~fde91d60d1
1|P|Fliegenpilz|Steinpilz;Pfifferling;Champignon|Fly agaric|Porcini;Chanterelle;Button mushroom|Kieran Roy Powell|CC BY 4.0|Amanita_muscaria_Aberystwyth_2023.jpg~7f8f53df28
1|P|Mohn;Klatschmohn;Mohnblume|Tulpe;Rose;Nelke|Poppy;Common poppy;Corn poppy|Tulip;Rose;Carnation|Kieran Roy Powell|CC BY 4.0|Papaver_rhoeas_Lincolnshire_2026.jpg~24d245a9eb
1|P|Tulpe;Tulpen|Krokus;Narzisse;Lilie|Tulip;Tulips|Crocus;Daffodil;Lily|Dina L|CC0|צבעונים.JPG~36e58c8cc1
1|P|Lavendel|Flieder;Thymian;Veilchen|Lavender|Lilac;Thyme;Violet|dronepicr|CC BY 2.0|Lavender_field_at_the_foot_of_the_Alps,_Provence,_France_(51695209778).jpg~d52ef0fdb3
2|P|Seerose|Lotus;Orchidee;Magnolie|Water lily|Lotus;Orchid;Magnolia|TC Tao|CC BY 3.0|Nymphaea_nouchali5.JPG~a751914c82
2|P|Venusfliegenfalle|Sonnentau;Brennnessel;Kaktus|Venus flytrap;Venus fly trap|Sundew;Nettle;Cactus|Noah Elhardt|CC BY-SA 2.5|Venus_Flytrap_showing_trigger_hairs.jpg~9d4afe820e
1|P|Edelweiß|Enzian;Margerite;Gänseblümchen|Edelweiss|Gentian;Oxeye daisy;Daisy|Böhringer Friedrich|CC BY-SA 2.5|Alpen_Edelweiß,_Leontopodium_alpinum_2.JPG~5745a54bbd
2|P|Enzian|Edelweiß;Glockenblume;Kornblume|Gentian|Edelweiss;Bellflower;Cornflower|Agnieszka Kwiecień, Nova|CC BY-SA 4.0|Gentiana_acaulis_Goryczka_2016-05-02_03.jpg~b21998eb96
1|P|Schneeglöckchen|Maiglöckchen;Krokus;Märzenbecher|Snowdrop|Lily of the valley;Crocus;Spring snowflake|Unbekannt (siehe Dateiseite)|CC BY-SA 3.0|Galanthus_nivalis.jpg~4a8bfdaf94
2|P|Maiglöckchen|Schneeglöckchen;Bärlauch;Jasmin|Lily of the valley|Snowdrop;Wild garlic;Jasmine|Ivar Leidus|CC BY-SA 4.0|Convallaria_majalis_inflorescence_-_Keila.jpg~9c8389d9fd
2|P|Narzisse;Osterglocke|Tulpe;Krokus;Primel|Daffodil;Narcissus|Tulip;Crocus;Primrose|Unbekannt (siehe Dateiseite)|CC BY-SA 3.0|Narcissus_poeticus_subsp._radiiflorus.1658.jpg~90df420c15
2|P|Fingerhut|Glockenblume;Rittersporn;Lavendel|Foxglove|Bellflower;Delphinium;Lavender|Jörg Hempel|CC BY-SA 3.0 de|Digitalis_purpurea_LC0118.jpg~b36e14442b
2|P|Mistel;Misteln|Efeu;Stechpalme;Vogelnest|Mistletoe|Ivy;Holly;Bird's nest|Schnobby|CC BY-SA 3.0|Mistletoe_with_berries.jpg~fc4a9eefbd
2|P|Stechpalme;Ilex|Mistel;Efeu;Weihnachtsstern|Holly|Mistletoe;Ivy;Poinsettia|Jürgen Howaldt|CC BY-SA 2.0 de|Ilex-aquifolium_(Europaeische_Stechpalme-1).jpg~45c27767fb
1|P|Kastanie;Rosskastanie;Kastanien|Eichel;Haselnuss;Buchecker|Chestnut;Horse chestnut;Conker|Acorn;Hazelnut;Beechnut|Solipsist|CC BY-SA 2.0|Aesculus_hippocastanum_fruit.jpg~970efc63e6
1|P|Eichel;Eicheln|Kastanie;Haselnuss;Tannenzapfen|Acorn;Acorns|Chestnut;Hazelnut;Pine cone|Ivar Leidus|CC BY-SA 4.0|Quercus_robur_acorn_-_Keila.jpg~67e145d2f0
1|P|Kaktus;Kakteen;Säulenkaktus;Saguaro|Aloe vera;Agave;Palme|Cactus;Saguaro|Aloe vera;Agave;Palm tree|WClarke|CC BY-SA 3.0|Carnegiea_gigantea_in_Saguaro_National_Park_near_Tucson,_Arizona_during_November_(58).jpg~82bab7397f
2|P|Ginkgo;Ginko;Ginkgoblatt|Ahorn;Linde;Buche|Ginkgo;Gingko|Maple;Lime;Beech|Fargoh|CC BY-SA 4.0|Ginkgo_biloba_yellow_leaf_on_a_lamp.jpg~43beedbec7
2|P|Kirschblüte;Kirschblüten;Kirschbaum|Apfelblüte;Magnolie;Flieder|Cherry blossom;Cherry blossoms;Cherry tree|Apple blossom;Magnolia;Lilac|TANAKA Juuyoh (田中十洋)|CC BY 2.0|Sakura_and_Moss_Pink_-_桜(さくら)と芝桜(しばざくら).jpg~e1bb4c13a4
2|P|Pfifferling;Pfifferlinge|Steinpilz;Champignon;Morchel|Chanterelle;Chanterelles|Porcini;Button mushroom;Morel|Unbekannt (siehe Dateiseite)|CC BY-SA 3.0|Chanterelle_Cantharellus_cibarius.jpg~0d0229d3bc
1|G|Mona Lisa|Das Mädchen mit dem Perlenohrring;Die Geburt der Venus;Die Dame mit dem Hermelin|Mona Lisa|Girl with a Pearl Earring;The Birth of Venus;Lady with an Ermine|Leonardo da Vinci|Public domain|Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg~b72dfd854e
1|G|Der Schrei|Der Kuss;Sternennacht;Der Denker|The Scream|The Kiss;The Starry Night;The Thinker|Edvard Munch|Public domain|Edvard_Munch,_1893,_The_Scream,_oil,_tempera_and_pastel_on_cardboard,_91_x_73_cm,_National_Gallery_of_Norway.jpg~754ecd4ab7
1|M|Vincent van Gogh;van Gogh|Claude Monet;Pablo Picasso;Paul Cézanne|Vincent van Gogh;van Gogh|Claude Monet;Pablo Picasso;Paul Cézanne|Vincent van Gogh|Public domain|VanGogh-starry_night_ballance1.jpg~0c6437520e
2|G|Das Mädchen mit dem Perlenohrring;Mädchen mit dem Perlenohrring|Mona Lisa;Die Milchmagd;Olympia|Girl with a Pearl Earring;The Girl with a Pearl Earring|Mona Lisa;The Milkmaid;Olympia|Johannes Vermeer|Public domain|1665_Girl_with_a_Pearl_Earring.jpg~059e98f9f6
2|G|Das Abendmahl;Das letzte Abendmahl;Abendmahl|Die Hochzeit zu Kana;Die Schule von Athen;Die Nachtwache|The Last Supper;Last Supper|The Wedding at Cana;The School of Athens;The Night Watch|Leonardo da Vinci|Public domain|The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg~85da8ceb1e
2|M|Michelangelo|Leonardo da Vinci;Raffael;Botticelli|Michelangelo|Leonardo da Vinci;Raphael;Botticelli|Michelangelo|Public domain|Michelangelo_-_Creation_of_Adam_(cropped).jpg~94edd97e29
2|M|Gustav Klimt;Klimt|Egon Schiele;Edvard Munch;Franz Marc|Gustav Klimt;Klimt|Egon Schiele;Edvard Munch;Franz Marc|Gustav Klimt|Public domain|The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg~d07172a7ca
2|M|Albrecht Dürer;Dürer|Lucas Cranach;Caspar David Friedrich;Rembrandt|Albrecht Dürer;Dürer;Durer|Lucas Cranach;Caspar David Friedrich;Rembrandt|Albrecht Dürer|Public domain|Albrecht_Dürer_-_Hare,_1502_-_Google_Art_Project.jpg~0fb0948692
2|M|Claude Monet;Monet|Édouard Manet;Vincent van Gogh;Auguste Renoir|Claude Monet;Monet|Édouard Manet;Vincent van Gogh;Auguste Renoir|Claude Monet|Public domain|Claude_Monet_-_Seerosen.jpg~f09b3aa174
3|M|Caspar David Friedrich|Carl Spitzweg;William Turner;Albrecht Dürer|Caspar David Friedrich|Carl Spitzweg;William Turner;Albrecht Dürer|Caspar David Friedrich|Public domain|Caspar_David_Friedrich_-_Wanderer_above_the_Sea_of_Fog.jpeg~87db8ff192
2|J|Japan|China;Korea;Vietnam|Japan|China;Korea;Vietnam|Katsushika Hokusai|Public domain|Tsunami_by_hokusai_19th_century.jpg~5a4512df4e
2|M|Sandro Botticelli;Botticelli|Raffael;Tizian;Michelangelo|Sandro Botticelli;Botticelli|Raphael;Titian;Michelangelo|Sandro Botticelli|Public domain|Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg~e3f073bea4
1|H|Dackel;Teckel|Beagle;Basset;Corgi|Dachshund;Sausage dog;Wiener dog|Beagle;Basset Hound;Corgi|Katemil94|CC BY-SA 4.0|닥스훈트(단모종)_(Dachshund_(Short)).jpg~28f0973380
1|H|Pudel|Bichon Frisé;Malteser;Cockerspaniel|Poodle|Bichon Frise;Maltese;Cocker Spaniel|Tim Wilson|CC BY 2.0|Full_attention_(8067543690).jpg~5e5b8e0fca
1|H|Deutscher Schäferhund;Schäferhund|Husky;Rottweiler;Collie|German Shepherd;Alsatian;German Shepherd Dog|Husky;Rottweiler;Collie|gomagoti|CC BY-SA 2.5|German_Shepherd_-_DSC_0346_(10096362833).jpg~91cc29039c
1|H|Mops|Französische Bulldogge;Boxer;Chihuahua|Pug|French Bulldog;Boxer;Chihuahua|Xidrep|CC BY-SA 3.0|Mops-duke-mopszucht-vom-maegdebrunnen.jpg~f69d2f1475
1|H|Dalmatiner|Pointer;Deutsche Dogge;Beagle|Dalmatian|Pointer;Great Dane;Beagle|Bradlien|CC BY-SA 4.0|Sun_Dog_Dalmatian.jpg~780b33278d
1|H|Husky;Siberian Husky|Schäferhund;Malamute;Akita|Husky;Siberian Husky|German Shepherd;Malamute;Akita|xJaM|CC BY-SA 3.0|Husky_L.jpg~5d1d226bde
1|H|Golden Retriever|Labrador;Cockerspaniel;Setter|Golden Retriever|Labrador;Cocker Spaniel;Setter|Janneke Vreugdenhil; Anka Friedrich|Public domain|Golden_Retriever_Dukedestiny01_drvd.jpg~0b255f6c5b
1|H|Chihuahua|Mops;Yorkshire Terrier;Zwergpinscher|Chihuahua|Pug;Yorkshire Terrier;Miniature Pinscher|Bonnie van den Born, www.bonfoto.nl|CC BY-SA 3.0|Chihuahua1_bvdb.jpg~044d87fbb5
2|H|Bernhardiner|Neufundländer;Berner Sennenhund;Leonberger|St. Bernard;Saint Bernard|Newfoundland;Bernese Mountain Dog;Leonberger|Blanky|CC BY-SA 3.0|Hummel_Vedor_vd_Robandahoeve.jpg~dd331ddb2d
2|H|Beagle|Dackel;Foxterrier;Basset|Beagle|Dachshund;Fox Terrier;Basset Hound|Unbekannt (siehe Dateiseite)|CC BY-SA 3.0|Beagle_600.jpg~1e744018b7
2|H|Rottweiler|Dobermann;Boxer;Deutsche Dogge|Rottweiler|Dobermann;Boxer;Great Dane|Dr. Manfred Herrmann, Allgemeiner Deutscher Rottweiler-Klub|CC BY-SA 3.0|Rottweiler_standing_facing_left.jpg~0b85718758
2|H|Corgi;Welsh Corgi|Dackel;Spitz;Sheltie|Corgi;Welsh Corgi|Dachshund;Spitz;Sheltie|Dog breed facts|CC BY-SA 4.0|Welsh_Pembroke_Corgi.jpg~57aacb83d8
2|H|Border Collie;Collie|Australian Shepherd;Berner Sennenhund;Husky|Border Collie;Collie|Australian Shepherd;Bernese Mountain Dog;Husky|Unbekannt (siehe Dateiseite)|CC BY-SA 3.0|Border_Collie_600.jpg~f893b514e8
2|T|Dartscheibe;Dart|Schießscheibe;Roulette;Glücksrad|Dartboard;Dart board;Darts|Shooting target;Roulette;Wheel of fortune|PeterPan23|Public domain|Darts_in_a_dartboard.jpg~19ef627f70
2|T|Curlingstein;Curling;Eisstock|Hantel;Bocciakugel;Bügeleisen|Curling stone;Curling;Curling rock|Dumbbell;Bocce ball;Iron|Benson Kua|CC BY-SA 2.0|Curling_in_East_York.jpg~03b8b35934
1|T|Golfball|Tischtennisball;Baseball;Squashball|Golf ball|Table tennis ball;Baseball;Squash ball|Lotus Head|CC BY-SA 3.0|Golfball.jpg~57c4636e92
1|T|Boxhandschuhe;Boxhandschuh|Torwarthandschuhe;Skihandschuhe;Topflappen|Boxing gloves;Boxing glove|Goalkeeper gloves;Ski gloves;Oven gloves|Julieb2768|CC BY-SA 3.0|Sports_Model_John_Quinlan_Autographed_Muay_Thai_Boxing_Gloves.jpg~fa7b74f4b2
2|T|Federball;Badmintonball;Shuttlecock|Tennisball;Tischtennisball;Golfball|Shuttlecock;Birdie;Badminton shuttlecock|Tennis ball;Table tennis ball;Golf ball|Arne Nordmann (norro)|CC BY-SA 3.0|Shuttlecocks_Yonex_Aerosensa_20.jpg~ae61bfb9c9
1|T|Skateboard|Snowboard;Longboard;Surfbrett|Skateboard|Snowboard;Longboard;Surfboard|Methem (Mikko J. Putkonen)|CC BY 4.0|1990s_skateboard_in_Tornio_20190608_001.jpg~5d984622a8
1|T|Baseball|Cricketball;Tennisball;Softball|Baseball|Cricket ball;Tennis ball;Golf ball|Unbekannt (siehe Dateiseite)|CC BY-SA 3.0|Baseball-2.jpg~a54e2f74e7
2|T|Rugbyball;Rugby|American Football;Medizinball;Volleyball|Rugby ball;Rugby|American football;Medicine ball;Volleyball|Unbekannt (siehe Dateiseite)|CC BY-SA 3.0|Lions_signed_ball.jpg~e816cd8117
1|T|Hantel;Kurzhantel;Hanteln|Expander;Medizinball;Springseil|Dumbbell;Dumbbells|Chest expander;Medicine ball;Skipping rope|Unbekannt (siehe Dateiseite)|CC BY-SA 3.0|TwoDumbbells.JPG~2e53b58966
2|T|Basketballkorb;Basketball;Korb|Handballtor;Torwand;Tennisnetz|Basketball hoop;Hoop;Basketball;Basket|Handball goal;Goal wall;Tennis net|Tonniedixon|CC BY-SA 3.0|Lifetime_Elite_Basketball_hoop.jpg~ee63428a30
`.trim().split("\n").map((l) => {
  const p = l.split("|"), i = p[8].lastIndexOf("~"), id = p[8].slice(i + 1), A = ART[p[1]];   // die Bildadresse verrät die Antwort nicht
  return { lvl: +p[0], art: p[1], cat: A[0], th: A[1], q: A[2], qe: A[3], pq: A[4], pe: A[5], a: p[2].split(";"), d: p[3].split(";"), en: p[4].split(";"), den: p[5].split(";"), von: p[6], liz: p[7], datei: p[8].slice(0, i), img: "/qi/t/" + id + ".jpg", id };
});
const da = new Set(fs.existsSync(DIR) ? fs.readdirSync(DIR).map((f) => f.replace(".jpg", "")) : []), fotos = LISTE.filter((x) => da.has(x.id));
if (fotos.length < LISTE.length) console.error("data/fotos: " + (LISTE.length - fotos.length) + " Fotos fehlen.");
const datei = (id) => (da.has(id) ? path.join(DIR, id + ".jpg") : "");
// Emoji-Rätsel gibt es nur noch für Filme und Serien. Zeile: Stufe|Antwort;auch|falsch x3|Englisch;auch|falsch x3|Emojis|F = Film, S = Serie
const EMO = `
1|Shrek|Hulk;Der Grinch;Alice im Wunderland|Shrek|Hulk;The Grinch;Alice in Wonderland|👹🧅🐴|F
1|Forrest Gump|Rain Man;Cast Away;Marathon Man|Forrest Gump|Rain Man;Cast Away;Marathon Man|🏃🍫🪶|F
1|King Kong|Godzilla;Planet der Affen;Jumanji|King Kong|Godzilla;Planet of the Apes;Jumanji|🦍🏙️✈️|F
1|Ice Age|Madagascar;Eiskalte Engel;Happy Feet|Ice Age|Madagascar;Brother Bear;Happy Feet|🦣🦥🧊🌰|F
1|Cars|Need for Speed;Turbo;Planes|Cars|Need for Speed;Turbo;Planes|🚗⚡🏁|F
1|Ich – Einfach unverbesserlich;Ich einfach unverbesserlich;Despicable Me;Minions|Megamind;Monster AG;Die Unglaublichen|Despicable Me;Minions|Megamind;Monsters, Inc.;The Incredibles|👨‍🦲🍌🌙|F
1|Kevin – Allein zu Haus;Kevin allein zu Haus;Kevin|Der Grinch;Schöne Bescherung;Der Polarexpress|Home Alone|The Grinch;Christmas Vacation;The Polar Express|👦🏠🎄😱|F
1|Ghostbusters;Die Geisterjäger|Casper;Men in Black;Poltergeist|Ghostbusters|Casper;Men in Black;Poltergeist|👻🚫🔫|F
1|Die Schöne und das Biest;Schöne und das Biest|Cinderella;Dornröschen;Die Eiskönigin|Beauty and the Beast|Cinderella;Sleeping Beauty;Frozen|👸🌹🐻|F
1|Tarzan|Das Dschungelbuch;King Kong;Jumanji|Tarzan|The Jungle Book;King Kong;Jumanji|🌴🧔🦍🐒|F
2|Matrix;The Matrix|Inception;Blade Runner;Tron|The Matrix;Matrix|Inception;Blade Runner;Tron|💊🔴🔵🕶️|F
2|Zurück in die Zukunft|Terminator;Interstellar;Cars|Back to the Future|The Terminator;Interstellar;Cars|🚗⚡⏰|F
2|Terminator|RoboCop;Transformers;I, Robot|The Terminator;Terminator|RoboCop;Transformers;I, Robot|🤖🕶️🏍️🔫|F
2|Black Panther|Batman;Der König der Löwen;Catwoman|Black Panther|Batman;The Lion King;Catwoman|🐆🖤👑🌍|F
2|Fluch der Karibik;Pirates of the Caribbean|Peter Pan;Die Schatzinsel;Waterworld|Pirates of the Caribbean|Peter Pan;Treasure Island;Waterworld|☠️⛵🧭🍾|F
2|Jumanji|Jurassic Park;Madagascar;Zathura|Jumanji|Jurassic Park;Madagascar;Zathura|🎲🌴🦏|F
2|Avatar|Die Schlümpfe;Dune;Alien|Avatar|The Smurfs;Dune;Alien|🔵👽🌳🏹|F
2|Der Zauberer von Oz;Zauberer von Oz|Alice im Wunderland;Twister;Wicked|The Wizard of Oz|Alice in Wonderland;Twister;Wicked|👧🌪️🦁🤖|F
1|Die Simpsons;Simpsons|Family Guy;SpongeBob Schwammkopf;South Park|The Simpsons;Simpsons|Family Guy;SpongeBob SquarePants;South Park|🍩🍺👨‍🦲💛|S
1|SpongeBob Schwammkopf;SpongeBob;Spongebob|Findet Nemo;Arielle;Die Simpsons|SpongeBob SquarePants;SpongeBob|Finding Nemo;The Little Mermaid;The Simpsons|🧽🍍🌊|S
1|Squid Game|Haus des Geldes;Alice in Borderland;Tribute von Panem|Squid Game|Money Heist;Alice in Borderland;The Hunger Games|🦑🔴🟢💰|S
2|Haus des Geldes;La Casa de Papel|Squid Game;Prison Break;Narcos|Money Heist;La Casa de Papel|Squid Game;Prison Break;Narcos|🎭💶🏦🔴|S
2|Game of Thrones|Vikings;The Witcher;Der Herr der Ringe|Game of Thrones|Vikings;The Witcher;The Lord of the Rings|🐉👑⚔️❄️|S
2|Breaking Bad|Dr. House;Better Call Saul;Dexter|Breaking Bad|House;Better Call Saul;Dexter|🧪👨‍🔬🚐💎|S
2|Stranger Things|Dark;The Walking Dead;Lost|Stranger Things|Dark;The Walking Dead;Lost|🚲👧🧇🙃|S
2|The Walking Dead|Stranger Things;Resident Evil;The Last of Us|The Walking Dead|Stranger Things;Resident Evil;The Last of Us|🧟🚶🤠🏍️|S
2|Wednesday;Die Addams Family|Chucky;Buffy;Sabrina|Wednesday;The Addams Family|Chucky;Buffy;Sabrina|👧🖤✋🎻|S
2|Bridgerton|The Crown;Downton Abbey;Sherlock|Bridgerton|The Crown;Downton Abbey;Sherlock|👗💌🐝🏰|S
`.trim().split("\n").map((l) => { const p = l.split("|"), s = p[6] === "S"; return { lvl: +p[0], a: p[1].split(";"), d: p[2].split(";"), en: p[3].split(";"), den: p[4].split(";"), img: p[5], q: s ? "Welche Serie wird hier durch Emojis dargestellt?" : "Welcher Film wird hier durch Emojis dargestellt?", qe: s ? "Which series do these emojis show?" : "Which film do these emojis show?" }; });
// Für das englische Spiel und International: [deutsche Frage + Bild, englische Frage, Antworten, Map falsche Antworten]
const uebersetzt = () => [...fotos, ...EMO].flatMap((x) => { const d = () => new Map(x.d.map((z, i) => [z, x.den[i]])), r = [[x.q + x.img, x.qe, x.en, d()]]; if (x.pq) r.push([x.pq + "@pix:" + x.img, x.pe, x.en, d()]); return r; });
module.exports = { fotos, EMO, datei, uebersetzt };
