// Tierfotos aus Wikimedia Commons (freie Lizenzen, verkleinert). Bilder selbst: data/tierfotos.json
// Zeile: Stufe|Antwort;auch richtig|falsch;falsch;falsch|Englisch;also|Fotograf|Lizenz|Datei bei Wikimedia Commons
const LISTE = `
1|Elefant;Afrikanischer Elefant|Nashorn;Nilpferd;Mammut|Elephant;African elephant|Giles Laurent|CC BY-SA 4.0|178_Male_African_bush_elephant_in_Etosha_National_Park_Photo_by_Giles_Laurent.jpg
1|Giraffe|Okapi;Kamel;Antilope|Giraffe|Axel Tschentscher|CC BY-SA 4.0|Giraffe_2019-07-28.jpg
1|Zebra|Pferd;Esel;Okapi|Zebra|Yathin S Krishnappa|CC BY-SA 3.0|Equus_quagga_burchellii_-_Etosha,_2014.jpg
1|Löwe|Tiger;Leopard;Puma|Lion|Giles Laurent|CC BY-SA 4.0|020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg
1|Tiger|Löwe;Leopard;Luchs|Tiger|Charles J. Sharp|CC BY-SA 4.0|Bengal_tiger_(Panthera_tigris_tigris)_female_3_crop.jpg
1|Braunbär;Bär;Grizzly;Grizzlybär;Kodiakbär|Vielfraß;Schwarzbär;Dachs|Brown bear;Bear;Grizzly;Grizzly bear;Kodiak bear|Yathin S Krishnappa|CC BY-SA 3.0|2010-kodiak-bear-1.jpg
1|Panda;Großer Panda;Pandabär|Eisbär;Koala;Waschbär|Panda;Giant panda;Panda bear|J. Patrick Fischer|CC BY-SA 3.0|Grosser_Panda.JPG
1|Koala;Koalabär|Panda;Faultier;Wombat|Koala;Koala bear|Diliff|CC BY-SA 3.0|Koala_climbing_tree.jpg
2|Berberaffe;Affe;Makak|Pavian;Schimpanse;Lemur|Barbary macaque;Macaque;Monkey;Barbary ape|Vitold Muratov|CC BY-SA 3.0|Macaca_sylvanus.Mother_and_baby.jpg
1|Gorilla|Schimpanse;Orang-Utan;Pavian|Gorilla|Brocken Inaglory|CC BY-SA 3.0|Male_gorilla_in_SF_zoo.jpg
1|Pinguin;Kaiserpinguin|Papageitaucher;Pelikan;Albatros|Penguin;Emperor penguin|Ian Duffy|CC BY 2.0|Aptenodytes_forsteri_-Snow_Hill_Island,_Antarctica_-adults_and_juvenile-8.jpg
2|Uhu;Eule|Habicht;Bussard;Falke|Eagle owl;Owl;Eurasian eagle-owl|Martin Mecnarowski|CC BY-SA 3.0|Bubo_bubo_3_(Martin_Mecnarowski).jpg
2|Weißkopfseeadler;Adler;Seeadler|Geier;Falke;Kondor|Bald eagle;Eagle|Andy Morffew|CC BY 2.0|Bald_eagle_about_to_fly_in_Alaska_(2016).jpg
1|Ente;Stockente|Gans;Schwan;Haubentaucher|Duck;Mallard|Richard Bartz|CC BY-SA 2.5|Anas_platyrhynchos_male_female_quadrat.jpg
1|Schwan;Höckerschwan|Gans;Pelikan;Storch|Swan;Mute swan|Sanchezn|CC BY-SA 3.0|CygneVaires.jpg
1|Huhn;Hahn;Hühner|Fasan;Truthahn;Perlhuhn|Chicken;Hen;Rooster;Cockerel;Chickens|Andrei Niemimäki|CC BY-SA 2.0|Male_and_female_chicken_sitting_together.jpg
1|Schwein;Hausschwein|Nilpferd;Wildschwein;Schaf|Pig;Domestic pig|kallerna|CC BY-SA 4.0|Pig_farm_Vampula_1.jpg
1|Kuh;Rind|Ziege;Pferd;Schaf|Cow;Cattle|Kim Hansen|CC BY-SA 3.0|Cow_(Fleckvieh_breed)_Oeschinensee_Slaunger_2009-07-07.jpg
1|Schaf|Ziege;Lama;Alpaka|Sheep|Keith Weller|Public domain|Flock_of_sheep.jpg
1|Ziege;Hausziege|Schaf;Gämse;Reh|Goat|Armin Kübelbeck|CC BY-SA 3.0|Hausziege_04.jpg
1|Pferd|Esel;Zebra;Antilope|Horse|François Marchal, Dana boomer|CC BY-SA 3.0|Nokota_Horses_cropped.jpg
1|Hund;Windhund|Wolf;Fuchs;Dingo|Dog|Crkuberan|CC BY-SA 4.0|Lengthy_body_Kanni.jpg
1|Katze;Hauskatze;Siamkatze|Luchs;Marder;Serval|Cat;Siamese cat|Karin Langner-Bahmann|CC BY-SA 3.0|Siam_lilacpoint.jpg
1|Kaninchen;Wildkaninchen;Hase|Meerschweinchen;Chinchilla;Murmeltier|Rabbit;Hare|euqirneto|CC BY 4.0|Oryctolagus_cuniculus_-_euqirneto_-_419737670_(cropped).jpeg
1|Maus;Hausmaus|Hamster;Maulwurf;Eichhörnchen|Mouse;House mouse|Ilmari Karonen (Bearbeitung)|Public domain|Mouse_white_background.jpg
1|Eichhörnchen|Marder;Hamster;Murmeltier|Squirrel;Red squirrel|Peter Trimming|CC BY 2.0|Squirrel_posing.jpg
1|Igel|Stachelschwein;Ameisenigel;Maulwurf|Hedgehog|Jörg Hempel|CC BY-SA 2.0 de|Erinaceus_europaeus_LC0119.jpg
1|Fuchs;Rotfuchs|Wolf;Dingo;Schakal|Fox;Red fox|ClaudiaTen|CC BY-SA 4.0|Portrait_of_a_red_fox_in_Rautas_fjällurskog_(4×3).jpg
1|Wolf|Fuchs;Hyäne;Schakal|Wolf;Grey wolf;Gray wolf|Mas3cf|CC BY-SA 4.0|Eurasian_wolf_2.jpg
1|Hirsch;Rothirsch|Reh;Elch;Rentier|Deer;Stag;Red deer|Luc Viatour|CC BY-SA 3.0|Cervus_elaphus_Luc_Viatour_6.jpg
1|Krokodil;Nilkrokodil|Leguan;Waran;Schildkröte|Crocodile;Nile crocodile|Dewet|CC BY-SA 2.0|NileCrocodile.jpg
1|Schildkröte;Meeresschildkröte;Suppenschildkröte|Rochen;Robbe;Krokodil|Turtle;Sea turtle;Green sea turtle|Charles J. Sharp|CC BY-SA 4.0|Green_sea_turtle_(Chelonia_mydas)_Moorea.jpg
2|Ringelnatter;Schlange;Natter|Aal;Kobra;Blindschleiche|Grass snake;Snake|Charles J. Sharp|CC BY-SA 4.0|Grass_snake_(Natrix_natrix)_Pieniny.jpg
2|Zauneidechse;Eidechse|Salamander;Gecko;Chamäleon|Sand lizard;Lizard|George Chernilevsky|Public domain|Lacerta_agilis_male_2014_G1.jpg
1|Delfin;Delphin;Großer Tümmler;Tümmler|Hai;Orca;Robbe|Dolphin;Bottlenose dolphin|NASA|Public domain|Tursiops_truncatus_01-cropped.jpg
2|Buckelwal;Wal|Orca;Walhai;Seekuh|Humpback whale;Whale|Juan Cruzado Cortés|CC BY 4.0|Humpback_whale_breaching_off_Cabo_San_Lucas.jpg
1|Weißer Hai;Hai|Delfin;Walhai;Hammerhai|Great white shark;Shark;White shark|Terry Goss|CC BY 2.5|White_shark.jpg
1|Krake;Oktopus;Tintenfisch|Qualle;Seestern;Sepia|Octopus|albert kok|CC BY-SA 3.0|Octopus2.jpg
1|Krabbe;Krebs;Geisterkrabbe|Hummer;Einsiedlerkrebs;Garnele|Crab;Ghost crab|Hans Hillewaert|CC BY-SA 4.0|Ocypode_quadrata_(Cahuita).jpg
1|Schnecke;Weinbergschnecke|Muschel;Raupe;Wurm|Snail|Waugsberg|CC BY-SA 3.0|Helix_pomatia_89a.jpg
1|Biene;Honigbiene|Hornisse;Hummel;Fliege|Bee;Honey bee;Honeybee|Andreas Trepte|CC BY-SA 2.5|Apis_mellifera_Western_honey_bee.jpg
2|Schwalbenschwanz;Schmetterling|Tagpfauenauge;Zitronenfalter;Admiral|Swallowtail;Butterfly|Entomolo|CC BY-SA 4.0|PapilioMachaon2016_001.JPG
1|Marienkäfer;Siebenpunkt|Hirschkäfer;Maikäfer;Kartoffelkäfer|Ladybird;Ladybug|Dominik Stodulski|CC BY-SA 3.0|7-Spotted-Ladybug-Coccinella-septempunctata-sq1.jpg
1|Spinne;Kreuzspinne;Gartenkreuzspinne|Skorpion;Ameise;Zecke|Spider;Garden spider|Didier Descouens|CC BY-SA 3.0|Araneus_diadematus_MHNT_Femelle_Fronton.jpg
1|Ameise;Waldameise|Spinne;Termite;Käfer|Ant|Richard Bartz|CC BY-SA 2.5|A_Formica_rufa_sideview.jpg
1|Känguru|Hase;Quokka;Reh|Kangaroo;Red kangaroo|PotMart186|CC BY-SA 4.0|Red_Kangaroos_at_Sturt_National_Park_NSW.jpg
1|Dromedar;Kamel|Lama;Alpaka;Giraffe|Dromedary;Camel|Florian Prischl|CC BY-SA 3.0|Camelus_dromedarius_in_Nuweiba.jpg
1|Nilpferd;Flusspferd|Nashorn;Elefant;Seekuh|Hippo;Hippopotamus|Muhammad Mahdi Karim|CC BY-SA 4.0|Portrait_Hippopotamus_in_the_water.jpg
1|Nashorn;Breitmaulnashorn|Nilpferd;Elefant;Warzenschwein|Rhino;Rhinoceros;White rhino;White rhinoceros|Giles Laurent|CC BY-SA 4.0|109_Male_White_rhinoceros_walking_in_the_Kalahari_Desert_of_Namibia_Photo_by_Giles_Laurent.jpg
1|Flamingo|Storch;Pelikan;Reiher|Flamingo|JeffreyGammon|CC BY 4.0|American_Flamingo_JG.jpg
1|Ara;Papagei;Hellroter Ara|Tukan;Kakadu;Fasan|Macaw;Parrot;Scarlet macaw|Charles J. Sharp|CC BY-SA 4.0|Scarlet_macaw_(Ara_macao_cyanopterus)_Copan.jpg
1|Pfau|Fasan;Truthahn;Paradiesvogel|Peacock;Peafowl|Kandukuru Nagarjun|CC BY 2.0|Peacock_on_tree_(52077240794).jpg
1|Seehund;Robbe|Walross;Seelöwe;Otter|Seal;Harbor seal;Harbour seal|Charles J. Sharp|CC BY-SA 4.0|Common_seal_(Phoca_vitulina)_2.jpg
2|Otter;Fischotter|Biber;Marder;Seehund|Otter|Bernard Landgraf|CC BY-SA 3.0|Fischotter,_Lutra_Lutra.JPG
1|Faultier|Koala;Lemur;Ameisenbär|Sloth|Daniella Maraschiello|CC BY-SA 4.0|Bicho-preguiça_3.jpg
1|Erdmännchen|Präriehund;Murmeltier;Frettchen|Meerkat|Charles J. Sharp|CC BY-SA 4.0|Meerkat_(Suricata_suricatta)_Tswalu.jpg
2|Luchs|Wildkatze;Puma;Serval|Lynx|Aconcagua|CC BY-SA 3.0|Lynx_Nationalpark_Bayerischer_Wald_01.jpg
2|Okapi|Zebra;Tapir;Gnu|Okapi|Daniel Jolivet|CC BY 2.0|Saint-Aignan_(Loir-et-Cher)._Okapi.jpg
2|Capybara;Wasserschwein|Biber;Meerschweinchen;Murmeltier|Capybara|Giles Laurent|CC BY-SA 4.0|Capybaracropped.jpg
2|Roter Panda;Kleiner Panda;Katzenbär|Waschbär;Fuchs;Nasenbär|Red panda;Lesser panda|Mathias Appel|CC0|Red_Panda_(24986761703).jpg
2|Katta;Lemur|Waschbär;Koboldmaki;Totenkopfaffe|Lemur;Ring-tailed lemur|Charles J. Sharp|CC BY-SA 4.0|Ring-tailed_lemur_(Lemur_catta).jpg
2|Gepard|Leopard;Jaguar;Serval|Cheetah|AfricanConservation|CC BY-SA 4.0|Male_cheetah_facing_left_in_South_Africa.jpg
2|Leopard|Gepard;Jaguar;Ozelot|Leopard|Sumeet Moghe|CC BY-SA 4.0|African_leopard_male_(cropped).jpg
3|Jaguar|Leopard;Gepard;Ozelot|Jaguar|USFWS|Public domain|Standing_jaguar.jpg
2|Schneeleopard|Leopard;Luchs;Gepard|Snow leopard|Irbis1983|Public domain|Irbis4.JPG
2|Puma;Berglöwe|Löwin;Karakal;Luchs|Puma;Cougar;Mountain lion|National Park Service|Public domain|Mountain_Lion_in_Glacier_National_Park.jpg
2|Hyäne;Tüpfelhyäne|Wildhund;Schakal;Wolf|Hyena;Spotted hyena|Charles J. Sharp|CC BY-SA 4.0|Spotted_hyena_(Crocuta_crocuta).jpg
2|Warzenschwein|Wildschwein;Tapir;Nashorn|Warthog|Charles J. Sharp|CC BY-SA 4.0|Southern_warthog_(Phacochoerus_africanus_sundevallii)_male.jpg
2|Dachs|Waschbär;Stinktier;Marder|Badger|Charles J. Sharp|CC BY-SA 4.0|European_badger_(Meles_meles_taxus)_Drenthe.jpg
1|Waschbär|Dachs;Marder;Nasenbär|Raccoon;Racoon|Rhododendrites|CC BY-SA 4.0|Raccoon_in_Central_Park_(35264).jpg
2|Stinktier;Skunk|Dachs;Honigdachs;Waschbär|Skunk|Wallace Keck|Public domain|Skunk_about_to_spray.jpg
3|Steinmarder;Marder|Hermelin;Iltis;Frettchen|Beech marten;Marten;Stone marten|Bohuš Číčel|CC BY-SA 3.0|Martes_foina_1_(Bohuš_Číčel).jpg
3|Hermelin;Wiesel|Marder;Iltis;Nerz|Stoat;Ermine;Weasel|Marton Berntsen|CC BY-SA 4.0|Røyskatt_(Mustela_erminea_erminea),_Lista,_Norway.jpg
3|Vielfraß;Bärenmarder|Braunbär;Dachs;Honigdachs|Wolverine|Esquilo|CC BY-SA 3.0|Järv1.jpg
2|Biber|Otter;Bisamratte;Murmeltier|Beaver|Per Harald Olsen|CC BY-SA 3.0|Beaver_pho34.jpg
1|Maulwurf|Igel;Maus;Hamster|Mole|bristolian|CC BY 4.0|Talpa_europaea_I.jpg
2|Murmeltier|Biber;Präriehund;Dachs|Marmot;Groundhog|Giles Laurent|CC BY-SA 4.0|071_Wild_marmot_at_Grand_Muveran_Nature_Reserve_Photo_by_Giles_Laurent.jpg
2|Steinbock;Alpensteinbock|Gämse;Widder;Antilope|Ibex;Alpine ibex|Giles Laurent|CC BY-SA 4.0|003_Wild_Alpine_Ibex_Sunset_Creux_du_Van_Mont_Racine_Photo_by_Giles_Laurent.jpg
3|Gämse;Gams;Gemse|Steinbock;Reh;Ziege|Chamois|Giles Laurent|CC BY-SA 4.0|064_Wild_Chamois_Parc_régional_Chasseral_Photo_by_Giles_Laurent.jpg
2|Elch|Rentier;Hirsch;Damhirsch|Moose;Elk|Paxson Woelber|CC BY-SA 4.0|Alaska_moose.jpg
2|Rentier;Ren;Karibu|Elch;Hirsch;Damhirsch|Reindeer;Caribou|Are G Nilsen|CC BY-SA 3.0|Reinbukken_på_frisk_grønt_beite._-_panoramio.jpg
2|Reh;Rehbock|Hirsch;Gämse;Antilope|Roe deer;Deer;Roebuck|Charles J. Sharp|CC BY-SA 4.0|Roe_deer_(Capreolus_capreolus)_young_male_Cumnor.jpg
3|Damhirsch;Damwild|Rothirsch;Reh;Rentier|Fallow deer;Deer|Dietmar Rabich|CC BY-SA 4.0|Dülmen,_Wildpark_--_2018_--_3762.jpg
1|Wildschwein|Warzenschwein;Dachs;Braunbär|Wild boar;Boar|Valentin Panzirsch|CC BY-SA 3.0 at|Wildschwein,_Nähe_Pulverstampftor_(cropped).jpg
2|Wisent;Bison;Europäischer Bison|Moschusochse;Yak;Büffel|Bison;European bison;Wisent|Charles J. Sharp|CC BY-SA 4.0|European_bison_(Bison_bonasus)_male_Białowieza.jpg
3|Moschusochse|Bison;Yak;Büffel|Muskox;Musk ox|Charles J. Sharp|CC BY-SA 4.0|Muskox_(Ovibos_moschatus)_male_Dovrefjell_4.jpg
3|Yak|Moschusochse;Bison;Hochlandrind|Yak|Alexandr frolov|CC BY-SA 4.0|Sarlyk_Yak2.jpg
2|Lama|Alpaka;Kamel;Schaf|Llama|Andrija12345678|CC BY-SA 4.0|Llamas,_Vernagt-Stausee,_Italy.jpg
2|Alpaka|Lama;Schaf;Ziege|Alpaca|KKPCW|CC BY-SA 4.0|Alpaca_in_Higashiyama_Zoo_-_1.jpg
2|Trampeltier;Kamel;Zweihöckriges Kamel|Dromedar;Lama;Yak|Bactrian camel;Camel|Christian Ursilva|CC BY-SA 4.0|Camelus_bactrianus_(55026866188).jpg
3|Tapir;Schabrackentapir|Ameisenbär;Okapi;Nilpferd|Tapir;Malayan tapir|Rufus46|CC BY-SA 3.0|Schabrackentapir_Tapirus_indicus_Tiergarten-Nuernberg-1.jpg
2|Gürteltier|Schuppentier;Erdferkel;Ameisenigel|Armadillo|Aramburu Carlos|CC BY 4.0|Dasypus_novemcinctus_en_Zoológico_de_Paraguaná.jpg
3|Schuppentier;Pangolin|Gürteltier;Ameisenigel;Erdferkel|Pangolin|U.S. Fish and Wildlife Service|CC BY 2.0|Manis_temminckii_(29645803646).jpg
3|Erdferkel|Ameisenbär;Tapir;Gürteltier|Aardvark|Kelly Abram|CC BY 4.0|Orycteropus_afer_175359469.jpg
3|Ameisenigel;Schnabeligel|Igel;Stachelschwein;Schnabeltier|Echidna|Krigore|CC BY-SA 4.0|Tachyglossus_aculeatus_–_Short-beaked_echidna_–_Kolczatka_australijska.jpg
3|Tasmanischer Teufel;Beutelteufel|Vielfraß;Dachs;Honigdachs|Tasmanian devil|JJ Harrison|CC BY-SA 3.0|Sarcophilus_harrisii_taranna.jpg
2|Wombat|Koala;Murmeltier;Biber|Wombat|JJ Harrison|CC BY-SA 3.0|Vombatus_ursinus_-Maria_Island_National_Park.jpg
3|Quokka|Känguru;Wombat;Murmeltier|Quokka|Christophe95|CC BY-SA 4.0|Setonix_brachyurus_on_Rottnest_Island_1.jpg
1|Walross|Seehund;Seelöwe;Seekuh|Walrus|Nixette|CC BY-SA 4.0|Walrus_in_the_Russian_Arctic_National_Park,_Novaya_Zemlya_2015-2.jpg
2|Seelöwe;Kalifornischer Seelöwe|Seehund;Walross;Otter|Sea lion;California sea lion|Jonathan Eisen|CC BY 4.0|California_Sea_Lion,_Monterey,_California,_United_States_imported_from_iNaturalist_photo_203598492.jpg
1|Eisbär;Polarbär|Braunbär;Polarfuchs;Panda|Polar bear|Alan Wilson|CC BY-SA 3.0|Polar_Bear_-_Alaska_(cropped).jpg
2|Polarfuchs;Eisfuchs|Polarwolf;Hermelin;Fennek|Arctic fox;Polar fox;White fox|Jonatan Pie|CC0|Vulpes_lagopus_in_Iceland_(cropped_3).jpg
2|Fennek;Wüstenfuchs|Rotfuchs;Schakal;Polarfuchs|Fennec fox;Fennec;Desert fox|Drew Avery|CC BY 2.0|Fennec_Fox_Vulpes_zerda.jpg
3|Afrikanischer Wildhund;Wildhund|Hyäne;Schakal;Dingo|African wild dog;Wild dog;Painted dog|AfricanConservation|CC BY-SA 4.0|African_Wild_Dog_at_Working_with_Wildlife.jpg
3|Dingo|Schakal;Kojote;Fuchs|Dingo|Charles J. Sharp|CC BY-SA 4.0|Dingo_(Canis_lupus_dingo)_Kakadu_2.jpg
1|Schimpanse|Gorilla;Orang-Utan;Pavian|Chimpanzee;Chimp|Giles Laurent|CC BY-SA 4.0|015_Chimpanzee_at_Kibale_forest_National_Park_Photo_by_Giles_Laurent.jpg
2|Orang-Utan|Schimpanse;Gorilla;Brüllaffe|Orangutan;Orang-utan|Nanosanchez|CC BY-SA 4.0|Tanjung_Puting30477.jpg
3|Mandrill|Pavian;Gorilla;Nasenaffe|Mandrill|Katma0601|CC BY-SA 4.0|Mandrill_Albert_September_2015_Zoo_Berlin_(2).jpg
3|Nasenaffe|Mandrill;Orang-Utan;Brüllaffe|Proboscis monkey|David Dennis|CC BY-SA 2.0|Proboscis_Monkey_in_Borneo.jpg
1|Orca;Schwertwal;Killerwal|Delfin;Buckelwal;Weißer Hai|Orca;Killer whale|Robert Pittman|Public domain|Killerwhales_jumping.jpg
2|Beluga;Belugawal;Weißwal|Seekuh;Narwal;Delfin|Beluga;Beluga whale|Javier Yaya Tur|CC BY 2.0|Oceanogràfic_29102004.jpg
2|Narwal|Schwertfisch;Beluga;Seekuh|Narwhal|Gazprom Neft|CC BY-SA 4.0|Нарвал_в_российской_Арктике.jpg
2|Seekuh;Manati|Walross;Beluga;Nilpferd|Manatee;Sea cow|Galen Rathbun|Public domain|Manatee_with_calf.PD_-_colour_corrected.jpg
2|Eisvogel|Blaumeise;Kolibri;Bienenfresser|Kingfisher|Tony Wood|CC BY 2.0|Alcedo_atthis_-England-8_(cropped).jpg
1|Storch;Weißstorch|Reiher;Kranich;Flamingo|Stork;White stork|Charles J. Sharp|CC BY-SA 4.0|White_stork_(Ciconia_ciconia)_Białowieza.jpg
2|Graureiher;Reiher;Fischreiher|Storch;Kranich;Kormoran|Heron;Grey heron;Gray heron|Giacomo Cimino|CC BY-SA 4.0|Il_pescatore_solitario.jpg
2|Papageitaucher;Papageientaucher|Pinguin;Tukan;Austernfischer|Puffin;Atlantic puffin|Charles J. Sharp|CC BY-SA 4.0|Puffin_(Fratercula_arctica).jpg
1|Strauß;Vogelstrauß|Emu;Nandu;Kranich|Ostrich|Yathin S Krishnappa|CC BY-SA 4.0|Struthio_camelus_-_Etosha_2014_(3).jpg
3|Emu|Strauß;Kasuar;Nandu|Emu|JJ Harrison|CC BY-SA 4.0|Emu_1_-_Tidbinbilla.jpg
3|Kasuar;Helmkasuar|Emu;Strauß;Truthahn|Cassowary|Summerdrought|CC BY-SA 4.0|Southern_Cassowary_7071.jpg
3|Schuhschnabel|Pelikan;Reiher;Marabu|Shoebill|Bob Owen|CC BY 2.0|Balaeniceps_rex_-Ueno_Zoo,_Tokyo,_Japan-8a.jpg
1|Tukan;Riesentukan|Ara;Nashornvogel;Papageitaucher|Toucan;Toco toucan|Giles Laurent|CC BY-SA 4.0|006_Toco_toucan_in_Encontro_das_Águas_State_Park_Photo_by_Giles_Laurent_(cropped).jpg
3|Nashornvogel;Doppelhornvogel;Hornvogel|Tukan;Wiedehopf;Kakadu|Hornbill;Great hornbill|Shantanu Kuveskar|CC BY-SA 4.0|Great_hornbill_Photograph_by_Shantanu_Kuveskar.jpg
3|Wiedehopf|Specht;Eichelhäher;Kakadu|Hoopoe|Keta|CC BY-SA 2.5|Upupa_epops_Madrid_01.jpg
2|Elster|Rabe;Dohle;Specht|Magpie|Alexis Lours|CC BY 4.0|Eurasian_magpie_2024_03_03_02.jpg
3|Eichelhäher;Häher|Elster;Wiedehopf;Buchfink|Jay;Eurasian jay|Luc Viatour|CC BY-SA 3.0|Garrulus_glandarius_1_Luc_Viatour.jpg
2|Rotkehlchen|Buchfink;Gimpel;Spatz|Robin;European robin|Francis C. Franklin|CC BY-SA 3.0|Erithacus_rubecula_with_cocked_head.jpg
2|Blaumeise;Meise|Kohlmeise;Eisvogel;Wellensittich|Blue tit;Tit|Francis C. Franklin|CC BY-SA 3.0|Eurasian_blue_tit_Lancashire.jpg
2|Buntspecht;Specht|Elster;Kleiber;Wiedehopf|Woodpecker;Great spotted woodpecker|Charles J. Sharp|CC BY-SA 4.0|Great_spotted_woodpecker_(Dendrocopos_major)_male_Drenthe.jpg
2|Schleiereule;Eule|Uhu;Schnee-Eule;Bussard|Barn owl;Owl|Charles J. Sharp|CC BY-SA 4.0|American_Barn_Owl_(Tyto_furcata_guatemalae),_Orange_Walk.jpg
3|Wanderfalke;Falke|Habicht;Bussard;Seeadler|Peregrine falcon;Falcon;Peregrine|Mykola Swarnyk|CC BY-SA 3.0|Falco_peregrinus_m_Humber_Bay_Park_Toronto.jpg
2|Gänsegeier;Geier|Adler;Kondor;Bussard|Griffon vulture;Vulture|Pierre Dalous|CC BY-SA 3.0|Gyps_fulvus_in_flight_-_Spain.jpg
3|Sekretär;Sekretärvogel|Kranich;Reiher;Marabu|Secretary bird;Secretarybird|Sumeet Moghe|CC BY-SA 4.0|Secretary_bird_Mara_for_WC.jpg
1|Pelikan;Rosapelikan|Storch;Albatros;Schwan|Pelican|Charles J. Sharp|CC BY-SA 4.0|Great_white_pelican_(Pelecanus_onocrotalus).jpg
3|Blaufußtölpel;Tölpel|Möwe;Papageitaucher;Albatros|Blue-footed booby;Booby|Bernard Gagnon|CC BY-SA 3.0|Blue-footed_booby_01.jpg
2|Truthahn;Pute;Truthuhn;Puter|Pfau;Auerhahn;Fasan|Turkey;Wild turkey|Paul Danese|CC BY-SA 4.0|20260428_tom_wild_turkey_matthaei_botanical_gardens_PD08952.jpg
3|Perlhuhn;Helmperlhuhn|Truthahn;Rebhuhn;Wachtel|Guineafowl;Guinea fowl|Charles J. Sharp|CC BY-SA 4.0|Reichenow's_helmeted_guineafowl_(Numida_meleagris_reichenowi)_Serengeti.jpg
2|Fasan|Pfau;Rebhuhn;Auerhahn|Pheasant|Estormiz|CC0|Phasianus_colchicus_Oulu_20200524_02.jpg
2|Kiwi|Emu;Wachtel;Schnepfe|Kiwi|Maungatautari Ecological Island Trust|Public domain|TeTuatahianui.jpg
1|Chamäleon|Leguan;Gecko;Salamander|Chameleon|Kupos|CC BY-SA 3.0|Yemen_Chameleon.jpg
2|Komodowaran;Waran|Krokodil;Leguan;Alligator|Komodo dragon;Monitor lizard|James Jolokia|CC BY 4.0|202306_Varanus_komodoensis.jpg
2|Leguan;Grüner Leguan|Chamäleon;Waran;Gecko|Iguana;Green iguana|Hans Hillewaert|CC BY-SA 4.0|Iguana_iguana_(male_resting).jpg
3|Leopardgecko;Gecko|Salamander;Waran;Zauneidechse|Leopard gecko;Gecko|George Chernilevsky|Public domain|Eublepharis_macularius_2009_G6.jpg
2|Feuersalamander;Salamander|Gecko;Molch;Zauneidechse|Fire salamander;Salamander|Didier Descouens|CC BY-SA 4.0|Salamandra_salamandra_MHNT_1.jpg
2|Erdbeerfröschchen;Pfeilgiftfrosch;Frosch;Baumsteigerfrosch|Laubfrosch;Kröte;Salamander|Poison dart frog;Frog;Strawberry poison-dart frog|Rhododendrites|CC BY-SA 4.0|Strawberry_poison_dart_frog_(70539).jpg
3|Kragenechse|Bartagame;Chamäleon;Leguan|Frilled lizard;Frill-necked lizard|Matt from Melbourne|CC BY 2.0|Frill-necked_Lizard_(Chlamydosaurus_kingii)_(8692622586).jpg
2|Königskobra;Kobra|Klapperschlange;Python;Mamba|King cobra;Cobra|Michael Allen Smith|CC BY-SA 2.0|12_-_The_Mystical_King_Cobra_and_Coffee_Forests.jpg
1|Seepferdchen|Garnele;Seenadel;Qualle|Seahorse|Hans Hillewaert|CC BY-SA 4.0|Hippocampus_hippocampus_(on_Ascophyllum_nodosum).jpg
1|Clownfisch;Anemonenfisch|Goldfisch;Doktorfisch;Koi|Clownfish;Clown fish|Ritiks|CC BY-SA 3.0|Clown_fish_in_the_Andaman_Coral_Reef.jpg
3|Rotfeuerfisch;Feuerfisch|Kugelfisch;Steinfisch;Doktorfisch|Lionfish;Red lionfish|Jens Petersen|CC BY 2.5|Pterois_volitans_Manado-e_edit.jpg
3|Walhai|Weißer Hai;Buckelwal;Manta|Whale shark|Abe Khao Lak|CC BY-SA 4.0|Similan_Dive_Center_-_great_whale_shark.jpg
2|Hammerhai|Weißer Hai;Tigerhai;Walhai|Hammerhead shark;Hammerhead;Scalloped hammerhead|Kris-Mikael Krister|CC BY 2.0|Scalloped_hammerhead_shark_(Sphyrna_lewini)_Costa_Rica_(cropped).jpg
2|Mantarochen;Manta;Rochen;Riesenmanta|Mondfisch;Scholle;Walhai|Manta ray;Manta;Ray|Jon Hanson|CC BY-SA 2.0|Manta_birostris-Thailand4.jpg
3|Mondfisch|Manta;Kugelfisch;Thunfisch|Sunfish;Ocean sunfish;Mola mola|NOAA|Public domain|Mola_mola.jpg
3|Sepia;Tintenfisch;Gewöhnlicher Tintenfisch|Krake;Kalmar;Hummer|Cuttlefish|Diego Delso|CC BY-SA 4.0|Sepia_común_(Sepia_officinalis),_Parque_natural_de_la_Arrábida,_Portugal,_2020-07-21,_DD_62.jpg
2|Hummer|Languste;Garnele;Krabbe|Lobster|Bart Braun|Public domain|KreeftbijDenOsse.jpg
2|Einsiedlerkrebs|Hummer;Weinbergschnecke;Garnele|Hermit crab|H. Zell|CC BY-SA 3.0|Calliactis_and_Dardanus_001.JPG
1|Qualle;Kompassqualle|Krake;Seeanemone;Tintenfisch|Jellyfish|Luc Viatour|CC BY-SA 3.0|Meduse-Chrysaora_hysoscella-Nausicaa-07-2024-Luc-Viatour.jpg
2|Gottesanbeterin|Heuschrecke;Stabheuschrecke;Libelle|Praying mantis;Mantis|Charles J. Sharp|CC BY-SA 4.0|European_praying_mantis_(Mantis_religiosa)_green_female_Dobruja.jpg
2|Libelle;Große Königslibelle;Königslibelle|Wespe;Heuschrecke;Mücke|Dragonfly|Quartl|CC BY 3.0|Anax_imperator_qtl2.jpg
2|Hirschkäfer|Maikäfer;Nashornkäfer;Mistkäfer|Stag beetle|Didier Descouens|CC BY-SA 4.0|Cerf-volant_MHNT_male_et_femelle.jpg
2|Heuschrecke;Grünes Heupferd;Heupferd;Grashüpfer|Gottesanbeterin;Grille;Zikade|Grasshopper;Bush cricket;Cricket;Bush-cricket|Didier Descouens|CC BY-SA 4.0|(MHNT)_Tettigonia_viridissima_on_Avena_fatua.jpg
1|Skorpion|Spinne;Hummer;Krabbe|Scorpion|Rosa Pineda|CC BY-SA 3.0|Female_Emperor_Scorpion.jpg
3|Pfeilschwanzkrebs|Rochen;Krabbe;Schildkröte|Horseshoe crab|Shubham Chatterjee|CC BY-SA 3.0|Tachypleus_gigas.JPG
3|Nacktmull|Maulwurf;Ratte;Hamster|Naked mole-rat;Naked mole rat|Kein keen|CC BY-SA 4.0|Webs180130-rat.jpg
2|Stachelschwein|Igel;Ameisenigel;Dachs|Porcupine|Quartl|CC BY-SA 3.0|Hystrix_cristata_qtl1.jpg
3|Fossa;Frettkatze|Puma;Marder;Jaguarundi|Fossa|Ran Kirlian|CC BY-SA 4.0|Cryptoprocta_Ferox.JPG
3|Honigdachs|Dachs;Stinktier;Vielfraß|Honey badger|Sumeet Moghe|CC BY-SA 4.0|Honey_Badger.jpg
3|Serval|Gepard;Ozelot;Luchs|Serval|Diego Delso|CC BY-SA 4.0|Servalcropped.png
3|Karakal;Wüstenluchs|Puma;Serval;Fennek|Caracal|Derek Keats|CC BY 2.0|Caracal_on_the_road,_early_morning_in_Kgalagadi_(36173878220)_(cropped).jpg
2|Gnu;Streifengnu|Büffel;Antilope;Bison|Wildebeest;Gnu;Blue wildebeest|Giles Laurent|CC BY-SA 4.0|040_Blue_wildebeest_with_wattled_starlings_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg
3|Oryx;Spießbock;Oryxantilope;Antilope|Gnu;Steinbock;Springbock|Oryx;Gemsbok;Antelope|Charles J. Sharp|CC BY-SA 4.0|Gemsbok_(Oryx_gazella)_male.jpg
3|Saiga;Saigaantilope;Saiga-Antilope|Springbock;Gämse;Tapir|Saiga;Saiga antelope|Andrey Giljov|CC BY-SA 4.0|Saiga_antelope_at_the_Stepnoi_Sanctuary.jpg
3|Springbock;Antilope;Gazelle|Impala;Reh;Oryx|Springbok;Antelope;Gazelle|Giles Laurent|CC BY-SA 4.0|174_Male_Springbok_in_Etosha_National_Park_Photo_by_Giles_Laurent.jpg
3|Koboldmaki|Lemur;Galago;Faultier|Tarsier|Charles J. Sharp|CC BY-SA 4.0|Philippine_tarsier_(Carlito_syrichta_fraterculus)_Bohol.jpg
1|Meerschweinchen|Hamster;Kaninchen;Chinchilla|Guinea pig|Unbekannt (siehe Dateiseite)|CC BY-SA 3.0|George_the_amazing_guinea_pig.jpg
1|Hamster;Goldhamster|Maus;Meerschweinchen;Ratte|Hamster;Golden hamster|Adamjennison111|CC BY 2.5|Golden_hamster_front_1.jpg
2|Chinchilla|Kaninchen;Hamster;Degu|Chinchilla|Guérin Nicolas|CC BY-SA 3.0|Chinchilla_lanigera_(Wroclaw_zoo)-2.JPG
1|Esel|Pferd;Zebra;Maultier|Donkey;Ass|Adrian Pingstone|Public domain|Donkey_in_Clovelly,_North_Devon,_England.jpg
1|Laubfrosch;Frosch|Kröte;Pfeilgiftfrosch;Molch|Tree frog;Frog|Christoph Leeb|CC BY-SA 3.0|Laubfrosch.jpg
2|Ameisenbär;Großer Ameisenbär|Erdferkel;Tapir;Faultier|Anteater;Giant anteater|Carlos Ruiz|CC BY 4.0|Myrmecophaga_tridactyla_12955953.jpg
2|Schnabeltier|Biber;Otter;Bisamratte|Platypus;Duck-billed platypus|Charles J. Sharp|CC BY-SA 4.0|Duck-billed_platypus_(Ornithorhynchus_anatinus)_Scottsdale.jpg
2|Schnee-Eule;Schneeeule;Eule|Uhu;Schleiereule;Schneehuhn|Snowy owl;Owl|Tuxyso|CC BY-SA 3.0|Schneeeule_Bubo_scandiacus_Grugapark_2013.jpg
2|Axolotl|Salamander;Aal;Molch|Axolotl|Monika Korzeniec|CC BY-SA 3.0|6_maja_06_r._ZOO_204.jpg
1|Seestern|Seeigel;Qualle;Koralle|Starfish;Sea star|Hans Hillewaert|CC BY-SA 4.0|Asterias_rubens.jpg
2|Hornisse;Wespe|Biene;Hummel;Bremse|Hornet;Wasp|Aconcagua|CC BY-SA 3.0|European_hornet_090621.jpg
`.trim().split("\n").map((l) => {
  const p = l.split("|"), id = require("crypto").createHash("sha1").update("tf" + p[6]).digest("hex").slice(0, 10);   // die Bildadresse verrät das Tier nicht
  return { lvl: +p[0], a: p[1].split(";"), d: p[2].split(";"), en: p[3].split(";"), von: p[4], liz: p[5], datei: p[6], img: "/qi/t/" + id + ".jpg", id };
});
// Englische Namen für falsche Antworten, die oben nicht selbst als Tier vorkommen
const EXTRA = `Mammut=Mammoth;Schwarzbär=Black bear;Pavian=Baboon;Albatros=Albatross;Habicht=Goshawk;Bussard=Buzzard;Kondor=Condor;Gans=Goose;Haubentaucher=Grebe;Schakal=Jackal;Aal=Eel;Blindschleiche=Slow worm;Garnele=Shrimp;Muschel=Mussel;Raupe=Caterpillar;Wurm=Worm;Hummel=Bumblebee;Fliege=Fly;Tagpfauenauge=Peacock butterfly;Zitronenfalter=Brimstone;Admiral=Red admiral;Maikäfer=Cockchafer;Kartoffelkäfer=Colorado beetle;Zecke=Tick;Termite=Termite;Käfer=Beetle;Kakadu=Cockatoo;Paradiesvogel=Bird of paradise;Präriehund=Prairie dog;Frettchen=Ferret;Wildkatze=Wildcat;Nasenbär=Coati;Totenkopfaffe=Squirrel monkey;Ozelot=Ocelot;Löwin=Lioness;Iltis=Polecat;Nerz=Mink;Bisamratte=Muskrat;Widder=Ram;Büffel=Buffalo;Hochlandrind=Highland cattle;Polarwolf=Arctic wolf;Kojote=Coyote;Brüllaffe=Howler monkey;Schwertfisch=Swordfish;Kolibri=Hummingbird;Bienenfresser=Bee-eater;Kranich=Crane;Kormoran=Cormorant;Austernfischer=Oystercatcher;Nandu=Rhea;Marabu=Marabou stork;Rabe=Raven;Dohle=Jackdaw;Buchfink=Chaffinch;Gimpel=Bullfinch;Spatz=Sparrow;Kohlmeise=Great tit;Wellensittich=Budgie;Kleiber=Nuthatch;Möwe=Seagull;Auerhahn=Capercaillie;Rebhuhn=Partridge;Wachtel=Quail;Schnepfe=Snipe;Alligator=Alligator;Molch=Newt;Kröte=Toad;Bartagame=Bearded dragon;Klapperschlange=Rattlesnake;Python=Python;Mamba=Mamba;Seenadel=Pipefish;Goldfisch=Goldfish;Doktorfisch=Surgeonfish;Koi=Koi;Kugelfisch=Pufferfish;Steinfisch=Stonefish;Tigerhai=Tiger shark;Scholle=Plaice;Thunfisch=Tuna;Kalmar=Squid;Languste=Spiny lobster;Seeanemone=Sea anemone;Stabheuschrecke=Stick insect;Mücke=Mosquito;Nashornkäfer=Rhinoceros beetle;Mistkäfer=Dung beetle;Grille=House cricket;Zikade=Cicada;Ratte=Rat;Jaguarundi=Jaguarundi;Impala=Impala;Galago=Bushbaby;Degu=Degu;Maultier=Mule;Schneehuhn=Ptarmigan;Seeigel=Sea urchin;Koralle=Coral;Bremse=Horsefly`;
let BILD = {}; try { BILD = require("./tierfotos.json"); } catch (e) { console.error("data/tierfotos.json fehlt: Tierfragen bleiben bei den Emojis."); }
const fotos = LISTE.filter((x) => BILD[x.id]);
const EN = new Map(EXTRA.split(";").map((z) => z.split("=")));
for (const x of LISTE) EN.set(x.a[0], x.en[0]);
for (const x of LISTE) for (const a of x.a.slice(1)) if (!EN.has(a)) EN.set(a, x.en[0]);
EN.set("Hirsch", "Red deer").set("Rothirsch", "Red deer");   // „Deer“ heißt auch Reh
const Q_DE = "Welches Tier ist das?", P_DE = "Welches Tier wird hier langsam sichtbar?";
// Für das englische Spiel und International: [deutsche Frage + Bild, englische Frage, Eintrag]
const uebersetzt = () => fotos.flatMap((x) => [[Q_DE + x.img, "Which animal is this?", x], [P_DE + "@pix:" + x.img, "Which animal is slowly appearing here?", x]]);
module.exports = { fotos, BILD, EN, Q_DE, P_DE, uebersetzt };
