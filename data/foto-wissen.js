// Wissensfragen zu bekannten Fotos: Was man sieht, erkennt jeder. Gefragt ist, was man darüber weiß.
// Zeile: Motiv|Stufe|Frage|Antwort;auch|falsch x3|englische Frage|Antwort;auch|falsch x3   (Motiv = erste Antwort in fotos.js oder tierfotos.js)
const LISTE = `
Paris|2|Für welches Ereignis wurde dieser Turm 1889 gebaut?|Weltausstellung;Expo|Olympische Spiele;Königskrönung;Fußball-WM|For which event was this tower built in 1889?|World's Fair;Expo;World Fair;Exposition Universelle|Olympic Games;Royal coronation;Football World Cup
Kolosseum|1|Welche Kämpfer traten in diesem Bauwerk vor Publikum an?|Gladiatoren;Gladiator|Samurai;Ritter;Musketiere|Which fighters performed in this building?|Gladiators;Gladiator|Samurai;Knights;Musketeers
Freiheitsstatue|2|Welches Land schenkte den USA diese Statue?|Frankreich|Großbritannien;Spanien;Italien|Which country gave this statue to the USA?|France|Great Britain;Spain;Italy
Pyramiden von Gizeh|2|Für welchen Pharao wurde die größte dieser Pyramiden gebaut?|Cheops;Chufu;Khufu|Tutanchamun;Ramses II.;Echnaton|For which pharaoh was the largest of these pyramids built?|Khufu;Cheops|Tutankhamun;Ramesses II;Akhenaten
Big Ben|1|An welchem Fluss steht dieser Turm?|Themse|Seine;Donau;Tiber|On which river does this tower stand?|Thames;River Thames|Seine;Danube;Tiber
Taj Mahal|2|Wozu wurde dieses Bauwerk errichtet?|Grabmal;Mausoleum;Grab|Festung;Königspalast;Sternwarte|What was this building built as?|Tomb;Mausoleum;Grave|Fortress;Royal palace;Observatory
Schiefer Turm von Pisa|2|Wozu diente dieser Turm ursprünglich?|Glockenturm;Campanile|Leuchtturm;Wasserturm;Gefängnis|What was this tower originally used as?|Bell tower;Campanile|Lighthouse;Water tower;Prison
Köln|1|Welcher Fluss fließt direkt an diesem Bauwerk vorbei?|Rhein|Main;Elbe;Mosel|Which river flows right past this building?|Rhine|Main;Elbe;Moselle
Schloss Neuschwanstein|2|Welcher König ließ dieses Schloss bauen?|Ludwig II.;Ludwig der Zweite;König Ludwig;Ludwig|Friedrich der Große;August der Starke;Wilhelm I.|Which king had this castle built?|Ludwig II;King Ludwig;Ludwig|Frederick the Great;Augustus the Strong;William I
San Francisco|1|Wie heißt diese Brücke?|Golden Gate Bridge;Golden Gate|Brooklyn Bridge;Harbour Bridge;Öresundbrücke|What is this bridge called?|Golden Gate Bridge;Golden Gate|Brooklyn Bridge;Harbour Bridge;Oresund Bridge
Sydney|1|Was findet in diesem Gebäude vor allem statt?|Opern;Oper;Konzerte;Konzert|Tennisturniere;Gerichtsverhandlungen;Autorennen|What mainly takes place in this building?|Operas;Opera;Concerts;Concert|Tennis tournaments;Court trials;Car races
London|2|Wie heißt diese Brücke?|Tower Bridge|London Bridge;Westminster Bridge;Millennium Bridge|What is this bridge called?|Tower Bridge|London Bridge;Westminster Bridge;Millennium Bridge
Moskau|2|An welchem berühmten Platz steht diese Kathedrale?|Roter Platz;Der Rote Platz|Petersplatz;Alexanderplatz;Trafalgar Square|On which famous square does this cathedral stand?|Red Square|St Peter's Square;Alexanderplatz;Trafalgar Square
Stonehenge|1|In welchem Land steht dieser Steinkreis?|England;Großbritannien;Vereinigtes Königreich;UK|Irland;Frankreich;Norwegen|In which country is this stone circle?|England;Great Britain;United Kingdom;UK|Ireland;France;Norway
Grand Canyon|2|Welcher Fluss hat diese Schlucht gegraben?|Colorado;Colorado River|Mississippi;Missouri;Rio Grande|Which river carved this canyon?|Colorado;Colorado River|Mississippi;Missouri;Rio Grande
Uluru|2|Welchen Ureinwohnern ist dieser Berg heilig?|Aborigines;Aborigine;Anangu|Maori;Inuit;Sioux|To which indigenous people is this rock sacred?|Aboriginal Australians;Aborigines;Aboriginals;Anangu|Maori;Inuit;Sioux
Chinesische Mauer|2|Vor welchem Reitervolk sollte dieses Bauwerk vor allem schützen?|Mongolen|Kosaken;Apachen;Beduinen|Which horse-riding people was this structure mainly meant to keep out?|Mongols;Mongolians|Cossacks;Apaches;Bedouins
Sushi|1|Welche scharfe grüne Paste isst man oft dazu?|Wasabi|Pesto;Guacamole;Chutney|Which hot green paste is often eaten with this?|Wasabi|Pesto;Guacamole;Chutney
Brezel|2|Worin wird dieses Gebäck vor dem Backen getaucht?|Lauge;Natronlauge;Laugenbad|Milch;Essig;Zuckerwasser|What is this dipped in before baking?|Lye;Lye solution|Milk;Vinegar;Sugar water
Lasagne|2|Wie heißt die weiße Soße in diesem Gericht?|Béchamel;Bechamel;Béchamelsoße;Bechamelsauce|Hollandaise;Remoulade;Aioli|What is the white sauce in this dish called?|Béchamel;Bechamel|Hollandaise;Remoulade;Aioli
Croissant|2|Wie heißt das österreichische Gebäck, das als Vorbild dafür gilt?|Kipferl|Krapfen;Strudel;Buchtel|Which Austrian pastry is seen as its forerunner?|Kipferl|Krapfen;Strudel;Buchtel
Taco|2|Aus welchem Getreide ist der Fladen hier traditionell?|Mais|Roggen;Hafer;Reis|Which grain is the shell traditionally made of?|Corn;Maize|Rye;Oats;Rice
Waffel|1|Welches Land ist für dieses Gebäck besonders berühmt?|Belgien|Spanien;Polen;Griechenland|Which country is especially famous for these?|Belgium|Spain;Poland;Greece
Schwarzwälder Kirschtorte|2|Welcher Schnaps gehört in diese Torte?|Kirschwasser;Kirschschnaps|Ouzo;Grappa;Wodka|Which spirit goes into this cake?|Kirsch;Kirschwasser;Cherry brandy|Ouzo;Grappa;Vodka
Maultaschen|2|Aus welcher Region stammt dieses Gericht?|Schwaben;Baden-Württemberg|Ostfriesland;Sachsen;Rheinland|Which German region does this dish come from?|Swabia;Baden-Württemberg|East Frisia;Saxony;Rhineland
Avocado|1|Welcher mexikanische Dip wird daraus gemacht?|Guacamole|Hummus;Tzatziki;Aioli|Which Mexican dip is made from this?|Guacamole|Hummus;Tzatziki;Aioli
Zimt|2|Welcher Teil des Baumes ist dieses Gewürz?|Rinde|Wurzel;Blüte;Frucht|Which part of the tree is this spice?|Bark|Root;Blossom;Fruit
Dudelsack|1|Welches Kleidungsstück tragen Schotten beim Spielen dieses Instruments?|Kilt;Schottenrock|Poncho;Kimono;Sari|What do Scots wear when playing this instrument?|Kilt|Poncho;Kimono;Sari
Harfe|2|Welches Land trägt dieses Instrument im Wappen?|Irland|Schottland;Portugal;Norwegen|Which country has this instrument on its coat of arms?|Ireland|Scotland;Portugal;Norway
Akkordeon|2|Welchen Spitznamen hat dieses Instrument?|Quetschkommode;Schifferklavier;Quetsche;Ziehharmonika|Maultrommel;Teufelsgeige;Drehleier|What is this instrument's nickname?|Squeezebox|Jew's harp;Barrel organ;Fiddle
Saxofon|3|Zu welcher Instrumentengruppe gehört dieses Instrument?|Holzblasinstrumente;Holzbläser;Holz|Blechblasinstrumente;Streichinstrumente;Schlaginstrumente|Which instrument family does this belong to?|Woodwind;Woodwinds|Brass;Strings;Percussion
Panflöte|2|Welcher griechische Hirtengott gab diesem Instrument seinen Namen?|Pan|Apollon;Hermes;Ares|Which Greek god of shepherds gave this instrument its name?|Pan|Apollo;Hermes;Ares
Kompass|2|In welchem Land wurde dieses Gerät erfunden?|China|Griechenland;Ägypten;Spanien|In which country was this device invented?|China|Greece;Egypt;Spain
Stethoskop|1|Welches Organ hört ein Arzt damit vor allem ab?|Herz;Lunge|Leber;Niere;Milz|Which organ does a doctor mainly listen to with this?|Heart;Lungs;Lung|Liver;Kidney;Spleen
Kassette|1|Mit welchem Schreibgerät hat man das Band von Hand zurückgespult?|Bleistift;Stift;Kugelschreiber;Kuli|Füller;Wachsmaler;Textmarker|Which writing tool was used to rewind the tape by hand?|Pencil;Pen|Paintbrush;Crayon;Chalk
Diskette|1|Für welche Funktion steht dieses Bild in Programmen bis heute?|Speichern;Sichern|Drucken;Löschen;Suchen|Which function does this icon still stand for in software?|Save;Saving|Print;Delete;Search
Schallplatte|1|Aus welchem Material besteht das meistens?|Vinyl;PVC|Aluminium;Glas;Gummi|What material is this usually made of?|Vinyl;PVC|Aluminium;Glass;Rubber
Amboss|2|In welchem Körperteil steckt ein kleiner Knochen mit diesem Namen?|Ohr;Mittelohr|Nase;Knie;Hand|Which body part contains a tiny bone with this name?|Ear;Middle ear|Nose;Knee;Hand
Iglu|1|Welches Volk ist für diese Behausung bekannt?|Inuit;Eskimos;Eskimo|Maori;Massai;Apachen|Which people are known for this shelter?|Inuit;Eskimos;Eskimo|Maori;Maasai;Apache
Windmühle|2|Welcher Romanheld kämpfte gegen solche Bauwerke?|Don Quijote;Don Quichotte;Don Quixote|Robinson Crusoe;Münchhausen;Gulliver|Which literary hero fought against buildings like this?|Don Quixote;Don Quijote|Robinson Crusoe;Baron Munchausen;Gulliver
Röntgenbild|1|Welcher Physiker entdeckte 1895 die Strahlen für solche Bilder?|Wilhelm Conrad Röntgen;Röntgen;Conrad Röntgen;Wilhelm Röntgen|Albert Einstein;Max Planck;Isaac Newton|Which physicist discovered the rays for such pictures in 1895?|Wilhelm Röntgen;Röntgen;Roentgen;Wilhelm Conrad Röntgen|Albert Einstein;Max Planck;Isaac Newton
Zauberwürfel|2|Aus welchem Land kam der Erfinder dieses Spielzeugs?|Ungarn|Polen;Japan;Dänemark|Which country did the inventor of this toy come from?|Hungary|Poland;Japan;Denmark
Vogelscheuche|2|In welcher Geschichte wünscht sich so eine Figur einen Verstand?|Der Zauberer von Oz;Zauberer von Oz|Alice im Wunderland;Peter Pan;Pinocchio|In which story does a figure like this wish for a brain?|The Wizard of Oz;Wizard of Oz|Alice in Wonderland;Peter Pan;Pinocchio
Jurte|2|Für welches Land sind diese Zelte typisch?|Mongolei;Kasachstan;Kirgisistan|Ägypten;Peru;Norwegen|Which country is known for these tents?|Mongolia;Kazakhstan;Kyrgyzstan|Egypt;Peru;Norway
Heißluftballon|2|Welche Brüder bauten 1783 den ersten davon, der Menschen trug?|Montgolfier;Brüder Montgolfier;Gebrüder Montgolfier|Wright;Lumière;Grimm|Which brothers built the first one to carry people in 1783?|Montgolfier;Montgolfier brothers|Wright;Lumière;Grimm
Zeppelin|2|Welches Luftschiff dieser Art verbrannte 1937 in Lakehurst?|Hindenburg;LZ 129|Bismarck;Titanic;Gneisenau|Which airship of this kind burned at Lakehurst in 1937?|Hindenburg;LZ 129|Bismarck;Titanic;Gneisenau
VW Käfer|2|Wie heißt das berühmte Filmauto dieses Modells mit der Nummer 53?|Herbie|KITT;Eleanor;Lightning McQueen|What is the famous film car of this model with number 53 called?|Herbie|KITT;Eleanor;Lightning McQueen
VW Bus|1|Welchen Spitznamen hat dieses Auto?|Bulli|Trabi;Ente;Manta|What is the German nickname of this vehicle?|Bulli|Trabi;Ente;Manta
Trabant|3|In welcher Stadt wurde dieses Auto gebaut?|Zwickau|Eisenach;Dresden;Leipzig|In which city was this car built?|Zwickau|Eisenach;Dresden;Leipzig
Space Shuttle|2|Welche Raumfähre dieser Art zerbrach 1986 kurz nach dem Start?|Challenger|Discovery;Atlantis;Endeavour|Which one of these broke apart shortly after launch in 1986?|Challenger|Discovery;Atlantis;Endeavour
Saturn|2|Woraus bestehen die Ringe dieses Planeten vor allem?|Eis;Eis und Gestein;Wassereis|Feuer;Gas;Metall|What are the rings of this planet mostly made of?|Ice;Ice and rock;Water ice|Fire;Gas;Metal
Mars|3|Wie heißt der höchste Berg auf diesem Planeten?|Olympus Mons;Olympus;Olymp|Mauna Kea;Kilimandscharo;Maxwell Montes|What is the highest mountain on this planet?|Olympus Mons;Olympus|Mauna Kea;Kilimanjaro;Maxwell Montes
Jupiter|2|Was ist der große rote Fleck auf diesem Planeten?|Sturm;Wirbelsturm|Vulkan;Krater;Wüste|What is the great red spot on this planet?|Storm;A storm|Volcano;Crater;Desert
Mond|1|Wer stand 1969 als erster Mensch hier oben?|Neil Armstrong;Armstrong|Buzz Aldrin;Juri Gagarin;Michael Collins|Who was the first person to stand here in 1969?|Neil Armstrong;Armstrong|Buzz Aldrin;Yuri Gagarin;Michael Collins
Pluto|1|Was ist dieser Himmelskörper seit 2006 offiziell?|Zwergplanet|Komet;Stern;Mond|What has this object officially been since 2006?|Dwarf planet|Comet;Star;Moon
Polarlicht|2|Wie heißt diese Erscheinung auf der Nordhalbkugel mit Fachnamen?|Aurora borealis;Aurora|Fata Morgana;Supernova;Halo|What is the scientific name of this in the northern hemisphere?|Aurora borealis;Aurora|Fata Morgana;Supernova;Halo
Eisberg|2|Wie viel Prozent davon liegen ungefähr unter Wasser?|90|20;50;70|Roughly what percentage of this is under water?|90|20;50;70
Bernstein|1|Woraus ist das entstanden?|Harz;Baumharz|Muscheln;Kohle;Lava|What did this form from?|Resin;Tree resin|Shells;Coal;Lava
Löwenzahn|1|Wie nennt man diese Pflanze, wenn sie verblüht ist?|Pusteblume|Distel;Klatschmohn;Klette|What do you blow off this plant once it has faded?|Seeds;Seed|Petals;Leaves;Thorns
Mohn|2|Welches starke Schmerzmittel stammt aus einer verwandten Art?|Morphium;Morphin;Opium|Aspirin;Ibuprofen;Paracetamol|Which strong painkiller comes from a related species?|Morphine;Opium|Aspirin;Ibuprofen;Paracetamol
Lavendel|2|Welche Region in Frankreich ist berühmt für Felder davon?|Provence|Bretagne;Normandie;Elsass|Which French region is famous for fields of this?|Provence|Brittany;Normandy;Alsace
Kirschblüte|1|In welchem Land feiert man diese Blüte mit Picknicks im Park?|Japan|Brasilien;Ägypten;Island|In which country do people celebrate this blossom with picnics?|Japan|Brazil;Egypt;Iceland
Mona Lisa|2|In welchem Museum hängt dieses Bild?|Louvre|Prado;Uffizien;Eremitage|In which museum does this painting hang?|Louvre|Prado;Uffizi;Hermitage
Der Schrei|2|Wer hat dieses Bild gemalt?|Edvard Munch;Munch|Vincent van Gogh;Gustav Klimt;Paul Klee|Who painted this picture?|Edvard Munch;Munch|Vincent van Gogh;Gustav Klimt;Paul Klee
Das Mädchen mit dem Perlenohrring|3|Wer hat dieses Bild gemalt?|Jan Vermeer;Vermeer|Rembrandt;Peter Paul Rubens;Frans Hals|Who painted this picture?|Johannes Vermeer;Jan Vermeer;Vermeer|Rembrandt;Peter Paul Rubens;Frans Hals
Dackel|2|Für die Jagd auf welches Tier wurde diese Rasse gezüchtet?|Dachs;Dachse|Hirsch;Ente;Wolf|Which animal was this breed bred to hunt?|Badger;Badgers|Deer;Duck;Wolf
Dalmatiner|2|Welche Farbe haben Welpen dieser Rasse bei der Geburt?|Weiß|Schwarz;Braun;Grau|What colour are puppies of this breed at birth?|White|Black;Brown;Grey
Chihuahua|1|Aus welchem Land stammt diese Hunderasse?|Mexiko|China;England;Ungarn|Which country does this dog breed come from?|Mexico|China;England;Hungary
Deutscher Schäferhund|1|Wie heißt der Fernsehhund dieser Rasse, der in Wien ermittelt?|Kommissar Rex;Rex|Lassie;Hachiko;Idefix|What is the crime-solving TV dog of this breed from Vienna called?|Inspector Rex;Rex|Lassie;Hachiko;Dogmatix
Bernhardiner|2|Welcher Komponist gab dem Filmhund dieser Rasse seinen Namen?|Beethoven;Ludwig van Beethoven|Mozart;Chopin;Vivaldi|Which composer gave the film dog of this breed its name?|Beethoven;Ludwig van Beethoven|Mozart;Chopin;Vivaldi
Corgi|2|Welche Königin war berühmt für ihre Hunde dieser Rasse?|Elisabeth II.;Queen Elizabeth;Elizabeth II;Queen Elizabeth II;Die Queen|Marie Antoinette;Königin Silvia;Kleopatra|Which queen was famous for her dogs of this breed?|Elizabeth II;Queen Elizabeth;Queen Elizabeth II|Marie Antoinette;Queen Silvia;Cleopatra
Beagle|2|Welcher Comic-Hund gehört zu dieser Rasse?|Snoopy|Struppi;Idefix;Scooby-Doo|Which comic dog is of this breed?|Snoopy|Snowy;Dogmatix;Scooby-Doo
Elefant|2|Wie viele Monate ist dieses Tier ungefähr trächtig?|22|9;12;5|For roughly how many months is this animal pregnant?|22|9;12;5
Giraffe|2|Wie viele Halswirbel hat dieses Tier?|7|14;21;30|How many neck vertebrae does this animal have?|7|14;21;30
Löwe|1|Wie nennt man eine Gruppe dieser Tiere?|Rudel|Schwarm;Meute;Kolonie|What is a group of these animals called?|Pride|Swarm;Pack;Colony
Tiger|2|Auf welchem Kontinent lebt dieses Tier in freier Wildbahn?|Asien|Afrika;Südamerika;Australien|On which continent does this animal live in the wild?|Asia|Africa;South America;Australia
Panda|1|In welchem Land lebt dieses Tier in freier Wildbahn?|China|Japan;Indien;Thailand|In which country does this animal live in the wild?|China|Japan;India;Thailand
Koala|1|Von welchem Baum frisst dieses Tier die Blätter?|Eukalyptus;Eukalyptusbaum|Bambus;Akazie;Ahorn|Which tree's leaves does this animal eat?|Eucalyptus;Gum tree|Bamboo;Acacia;Maple
Kuh|1|Wie viele Mägen hat dieses Tier, wenn man alle Kammern zählt?|4|2;3;6|How many stomach chambers does this animal have?|4|2;3;6
Huhn|2|Wie viele Tage brütet dieses Tier ungefähr sein Ei aus?|21|10;35;50|Roughly how many days does this animal sit on its egg?|21|10;35;50
Eichhörnchen|2|Wie heißt das Nest dieses Tieres?|Kobel|Horst;Wabe;Burg|What is the nest of this animal called?|Drey|Eyrie;Hive;Lodge
Fuchs|2|Wie heißt dieses Tier in der Fabel?|Reineke;Reinecke;Reineke Fuchs|Isegrim;Adebar;Grimbart|What is this animal called in medieval fables?|Reynard;Reynard the Fox|Isengrim;Bruin;Chanticleer
Wolf|3|Wie heißt dieses Tier in der Fabel?|Isegrim|Reineke;Adebar;Grimbart|What is this animal called in medieval fables?|Isengrim|Reynard;Bruin;Chanticleer
Delfin|2|Womit findet dieses Tier im trüben Wasser seine Beute?|Echoortung;Ultraschall;Schall;Sonar;Echolot;Echo|Geruch;Tastsinn;Infrarot|How does this animal find prey in murky water?|Echolocation;Ultrasound;Sound;Sonar|Smell;Touch;Infrared
Weißer Hai|2|Woraus besteht das Skelett dieses Tieres?|Knorpel|Horn;Kalk;Chitin|What is this animal's skeleton made of?|Cartilage|Horn;Lime;Chitin
Krake|2|Wie viele Herzen hat dieses Tier?|3|1;2;8|How many hearts does this animal have?|3|1;2;8
Biene|2|Wie zeigt dieses Tier den anderen, wo es Futter gibt?|Schwänzeltanz;Tanz;Tanzen;Bienentanz|Gesang;Lichtsignale;Klopfzeichen|How does this animal tell others where food is?|Waggle dance;Dance;Dancing|Singing;Light signals;Knocking
Marienkäfer|1|Welche Schädlinge frisst dieses Tier am liebsten?|Blattläuse;Läuse|Wespen;Motten;Maulwürfe|Which pests does this animal like to eat most?|Aphids;Greenfly|Wasps;Moths;Moles
Dromedar|1|Was speichert dieses Tier in seinem Höcker?|Fett|Wasser;Luft;Blut|What does this animal store in its hump?|Fat|Water;Air;Blood
Nashorn|2|Aus demselben Stoff wie das Horn dieses Tieres bestehen auch unsere …?|Fingernägel;Nägel;Haare;Zehennägel|Zähne;Knochen;Augen|This animal's horn is made of the same stuff as our …?|Fingernails;Nails;Hair;Toenails|Teeth;Bones;Eyes
Flamingo|2|Wodurch bekommt dieses Tier seine Farbe?|Nahrung;Futter;Krebse;Algen;Essen;Carotinoide|Sonnenlicht;Alter;Paarung|What gives this animal its colour?|Food;Diet;Shrimp;Algae;Its food|Sunlight;Age;Mating
Waschbär|2|Von welchem Kontinent stammt dieses Tier ursprünglich?|Nordamerika;Amerika|Asien;Afrika;Australien|Which continent does this animal originally come from?|North America;America|Asia;Africa;Australia
Eisbär|2|Welche Farbe hat die Haut unter dem Fell dieses Tieres?|Schwarz|Weiß;Rosa;Braun|What colour is the skin under this animal's fur?|Black|White;Pink;Brown
Orca|1|Wie heißt das berühmte Tier dieser Art aus dem Kino?|Willy;Free Willy|Flipper;Nemo;Moby Dick|What is the famous film star of this species called?|Willy;Free Willy|Flipper;Nemo;Moby Dick
Seepferdchen|2|Wer bringt bei diesen Tieren die Jungen zur Welt?|Männchen;Vater;das Männchen;der Vater;Mann;Papa|Großmutter;Königin;Schwester|Who gives birth in this species?|Male;The male;Father;The father;Dad|Grandmother;Queen;Sister
Clownfisch|2|In welchem Meerestier wohnt dieser Fisch?|Anemone;Seeanemone|Koralle;Muschel;Schwamm|Which sea creature does this fish live in?|Anemone;Sea anemone|Coral;Mussel;Sponge
Skorpion|3|Unter welchem Licht leuchtet dieses Tier?|UV-Licht;UV;Ultraviolett;Schwarzlicht;ultraviolettes Licht|Rotlicht;Kerzenlicht;Neonröhre|Under which light does this animal glow?|UV light;UV;Ultraviolet;Ultraviolet light;Black light|Red light;Candle light;Neon tube
Meerschweinchen|2|Von welchem Kontinent stammt dieses Tier ursprünglich?|Südamerika;Amerika|Afrika;Asien;Australien|Which continent does this animal originally come from?|South America;America|Africa;Asia;Australia
Seestern|1|Was kann dieses Tier nachwachsen lassen?|Arme;Arm|Zähne;Flossen;Ohren|What can this animal regrow?|Arms;Arm|Teeth;Fins;Ears
Hirsch|1|Was wirft das Männchen jedes Jahr ab?|Geweih;das Geweih|Hufe;Zähne;Ohren|What does the male shed every year?|Antlers;Antler|Hooves;Teeth;Ears
Schnabeltier|2|Was legt dieses Säugetier, obwohl es seine Jungen säugt?|Eier;Ei|Perlen;Larven;Samen|What does this mammal lay, although it nurses its young?|Eggs;Egg|Pearls;Larvae;Seeds
Axolotl|2|Aus welchem Land stammt dieses Tier?|Mexiko|Brasilien;Japan;Madagaskar|Which country does this animal come from?|Mexico|Brazil;Japan;Madagascar
Kiwi|1|Für welches Land ist dieses Tier das Wahrzeichen?|Neuseeland|Südafrika;Chile;Indonesien|Which country has this animal as its symbol?|New Zealand|South Africa;Chile;Indonesia
`.trim().split("\n").map((l) => { const p = l.split("|"), s = (i) => p[i].split(";"); return { motiv: p[0], lvl: +p[1], q: p[2], a: s(3), d: s(4), qe: p[5], en: s(6), den: s(7) }; });
const F = require("./fotos").fotos, T = require("./tierfotos").fotos;
const ART = { S: ["Geografie", "w"], B: ["Geografie", "w"], L: ["Geografie", "w"], E: ["Essen & Trinken", "T"], O: ["Essen & Trinken", "T"], I: ["Film & Musik", "R"], D: ["Technik & Games", "e"], K: ["Technik & Games", "W"], W: ["Wissenschaft", "C"], N: ["Wissenschaft", "B"], P: ["Natur & Tiere", "B"], G: ["Film & Musik", "a"], H: ["Natur & Tiere", "A"], T: ["Sport", "O"] };
const fehlt = [], wissen = LISTE.flatMap((x, i) => { const f = F.find((y) => y.a[0] === x.motiv), t = !f && T.find((y) => y.a[0] === x.motiv); if (!f && !t) { fehlt.push(x.motiv); return []; } const [cat, th] = f ? ART[f.art] : ["Natur & Tiere", "A"]; return [{ ...x, img: (f || t).img, cat, th: th + ([1, 1, 2, 4][x.lvl] + (x.lvl < 3 ? i % 2 : 0)) }]; });
const uebersetzt = () => wissen.map((x) => [x.q + x.img, x.qe, x.en, new Map(x.d.map((z, i) => [z, x.den[i]]))]);
module.exports = { wissen, fehlt, uebersetzt };
