// Neue Fragetypen: „Was verbindet …?“, Vergleiche („A ist zu B wie C zu …“), Reihen fortsetzen und gemeinsame Namen.
const VG = [["tier", ["Kalb", "Fohlen", "Stute", "Ricke", "Schmetterling", "Welpe", "Kitz", "Frischling", "Küken", "Bache", "Fähe"]], ["gott", ["Neptun", "Venus", "Merkur", "Bacchus", "Amor", "Mars", "Selene", "Aurora", "Minerva", "Vulcanus", "Ceres"]], ["einheit", ["Kelvin", "Ampere", "Watt", "Joule", "Ohm", "Hertz", "Candela", "Tesla", "Farad", "Zoll"]], ["geld", ["Dollar", "Lira", "Schilling", "Drachme", "Peseta", "Gulden", "Markka", "Escudo", "Kuna"]], ["getraenk", ["Tequila", "Ouzo", "Raki", "Sake"]], ["fluss", ["Seine", "Tiber", "Moldau", "Isar", "Weser", "Spree"]], ["figur", ["Robin", "Jerry", "Bert", "Moritz", "Julia", "Eva", "Abel", "Clyde", "Dr. Watson"]], ["parl", ["Knesset", "Kongress", "Sejm", "Althing", "Storting"]], ["kuenstler", ["Picasso", "Tolstoi", "Bizet", "Puccini"]], ["geraet", ["Kompass", "Thermometer", "Barometer", "Pinsel", "Meißel", "Seismograph", "Hygrometer"]], ["bau", ["Bienenstock", "Horst", "Kobel", "Nest", "Rudel", "Herde"]], ["laut", ["Miauen", "Wiehern", "Kikeriki"]], ["haus", ["Kirche", "Synagoge", "Louvre", "Eremitage", "Scala", "Kreml", "Élysée-Palast", "Eiffelturm", "Theater"]]];
module.exports = (api) => [
...api.neu({ cat: "Sprache & Logik", t: "n", f: "verbindung", g: "verbindung", q: "Was sind das alles? $" }, `
1|Wochentage;Tage|Montag, Donnerstag, Samstag
1|Planeten|Venus, Saturn, Neptun
1|Jahreszeiten|Frühling, Sommer, Herbst
1|Automarken;Autos;Autohersteller|Opel, Fiat, Volvo
1|Hunderassen;Hunde|Dackel, Pudel, Mops
1|Nudeln;Nudelsorten;Pasta|Penne, Farfalle, Spaghetti
1|Käse;Käsesorten|Gouda, Brie, Feta
1|Währungen|Dollar, Yen, Franken
1|Tänze;Gesellschaftstänze|Walzer, Tango, Foxtrott
1|Vögel|Amsel, Meise, Spatz
1|Bundesländer|Hessen, Saarland, Bayern
1|Pilze|Marone, Steinpilz, Pfifferling
1|Fußballvereine;Vereine;Bundesligisten;Fußballklubs|Schalke, Werder, Eintracht
1|Musikinstrumente;Instrumente|Oboe, Harfe, Tuba
1|Zwerge;Die sieben Zwerge;Sieben Zwerge|Brummbär, Hatschi, Seppl
1|Sternzeichen;Tierkreiszeichen|Waage, Skorpion, Steinbock
1|Schachfiguren|Turm, Dame, Läufer
1|Getreide;Getreidesorten;Getreidearten|Roggen, Gerste, Hafer
1|Edelsteine;Schmucksteine|Rubin, Saphir, Smaragd
2|Edelgase|Neon, Argon, Helium
2|Ozeane;Weltmeere|Pazifik, Atlantik, Indik
2|Weinsorten;Rebsorten;Weine;Trauben|Riesling, Merlot, Silvaner
2|Schriftarten;Schriften|Arial, Times New Roman, Comic Sans
2|Kaffeegetränke;Kaffee;Kaffeesorten|Espresso, Latte Macchiato, Cappuccino
1|Cocktails|Mojito, Caipirinha, Cosmopolitan
1|Pokémon|Pikachu, Glumanda, Relaxo
2|Schlümpfe|Papa, Schlaubi, Beauty
1|Griechische Götter;Götter|Zeus, Apollon, Hermes
2|Ägyptische Götter;Götter der Ägypter;Götter|Anubis, Osiris, Isis
2|Nordische Götter;Germanische Götter;Götter|Odin, Loki, Thor
2|Rentiere;Rentiere vom Weihnachtsmann|Rudolph, Dasher, Blitzen
2|Bundeskanzler;Kanzler|Erhard, Schmidt, Scholz
2|Bundespräsidenten|Heuss, Rau, Gauck
2|US-Präsidenten;Präsidenten;Präsidenten der USA|Nixon, Carter, Reagan
2|Beatles;Die Beatles|John, Paul, George
2|Musketiere;Die drei Musketiere|Athos, Porthos, Aramis
2|Hexen;Hexen im Fernsehen|Bibi, Sabrina, Hermine
2|Detektive|Sherlock Holmes, Miss Marple, Hercule Poirot
2|Kommissare;TV-Kommissare|Derrick, Schimanski, Columbo
2|James-Bond-Darsteller;Bond-Darsteller;James Bond|Moore, Dalton, Craig
2|James-Bond-Filme;Bond-Filme|Goldfinger, Skyfall, Moonraker
2|Disneyfilme;Disney-Filme;Zeichentrickfilme|Bambi, Mulan, Dumbo
2|Streamingdienste;Streaming-Anbieter|Netflix, Disney Plus, WOW
2|Suchmaschinen|Google, Bing, Ecosia
2|Browser;Internetbrowser|Safari, Firefox, Opera
2|Programmiersprachen|Java, Python, Ruby
2|Betriebssysteme|Linux, Windows, Android
1|Supermärkte;Discounter|Lidl, Rewe, Netto
2|Drogerien;Drogeriemärkte|Rossmann, Müller, dm
1|Möbelhäuser|Höffner, Ikea, Poco
1|Tankstellen|Shell, Aral, Jet
2|Banken|Sparkasse, Commerzbank, ING
2|Versicherungen|Allianz, HUK, Signal Iduna
1|Zeitungen;Tageszeitungen|Bild, Welt, FAZ
1|Fernsehsender;Sender;TV-Sender|Arte, Vox, Kabel eins
2|Zahnpasta;Zahnpasten;Zahnpastamarken|Elmex, Blend-a-med, Odol
1|Schokoriegel|Mars, Snickers, Twix
2|Eissorten;Eis am Stiel;Eis|Magnum, Nogger, Capri
2|Kartoffelsorten;Kartoffeln|Linda, Sieglinde, Annabelle
2|Apfelsorten;Äpfel|Boskoop, Elstar, Braeburn
2|Salate;Salatsorten|Rucola, Lollo Rosso, Eisberg
2|Würste;Wurstsorten;Wurst|Salami, Mortadella, Lyoner
2|Brotsorten;Brot;Brote|Ciabatta, Pumpernickel, Toast
2|Nüsse|Cashew, Pekan, Macadamia
2|Gewürze|Kurkuma, Kardamom, Safran
2|Kräuter;Gewürze;Küchenkräuter|Dill, Basilikum, Petersilie
2|Teesorten;Tee;Tees|Earl Grey, Darjeeling, Rooibos
2|Biermarken;Biere;Bier|Krombacher, Beck’s, Paulaner
2|Schnäpse;Spirituosen;Alkohol|Wodka, Grappa, Tequila
1|Fische;Speisefische|Zander, Forelle, Kabeljau
2|Haie;Fische|Hammer, Tiger, Weißer
2|Wale|Pottwal, Orca, Beluga
2|Bären;Bärenarten|Grizzly, Kodiak, Panda
2|Affen;Menschenaffen|Gorilla, Bonobo, Schimpanse
2|Schlangen|Kobra, Python, Mamba
1|Pferderassen;Pferde|Haflinger, Araber, Trakehner
2|Katzenrassen;Katzen|Siam, Maine Coon, Perser
2|Schmetterlinge|Admiral, Zitronenfalter, Tagpfauenauge
1|Dinosaurier|Triceratops, Stegosaurus, Velociraptor
1|Knochen|Elle, Speiche, Schienbein
2|Organe|Leber, Niere, Milz
2|Zähne;Zahnarten|Eckzahn, Backenzahn, Schneidezahn
2|Blutgruppen|A, B und Null
2|Muskeln|Bizeps, Trizeps, Gluteus
2|Frisuren;Haarschnitte|Irokese, Bob, Vokuhila
2|Knoten;Seemannsknoten|Palstek, Webeleinstek, Achter
2|Wolken;Wolkenarten|Cirrus, Cumulus, Stratus
2|Winde|Föhn, Mistral, Passat
2|VW-Modelle;Volkswagen;VW;Autos von VW;Autos;Automodelle|Golf, Polo, Tiguan
2|Kunststile;Kunstrichtungen;Kunst-Epochen|Kubismus, Impressionismus, Surrealismus
2|Baustile;Baustile der Architektur|Gotik, Barock, Romanik
2|Opern|Carmen, Aida, Tosca
2|Musicals|Cats, Hamilton, Starlight Express
2|Komponisten|Bach, Brahms, Bruckner
2|Philosophen|Kant, Nietzsche, Sartre
2|Boybands;Boygroups|Take That, NSYNC, Westlife
2|Girlbands;Girlgroups|Spice Girls, No Angels, Destiny’s Child
2|Turngeräte|Reck, Barren, Pauschenpferd
2|Schwimmstile;Schwimmarten|Kraul, Brust, Delfin
2|Kampfsportarten;Kampfsport|Judo, Karate, Taekwondo
2|Wintersportarten;Wintersport|Biathlon, Rodeln, Curling
1|Kartenspiele|Skat, Mau-Mau, Rommé
2|Brettspiele|Halma, Risiko, Catan
2|Eiskunstlauf-Sprünge;Sprünge;Sprünge beim Eiskunstlauf;Eiskunstlauf|Axel, Lutz, Rittberger
1|Werkzeuge|Zange, Hobel, Feile
2|Bodenbeläge;Fußböden|Laminat, Parkett, Teppich
2|Papierformate|A4, Letter, B5
2|Verkehrsmittel;Fahrzeuge|Tram, Fähre, Bus
2|Hochzeitstage;Hochzeitsjubiläen;Hochzeiten|Silberne, Goldene, Diamantene
1|Farben;Blautöne|Türkis, Azur, Indigo
1|Schuhe;Schuharten|Pumps, Sandalen, Mokassins
2|Hüte;Kopfbedeckungen|Zylinder, Melone, Sombrero
2|Stoffe|Samt, Seide, Leinen
2|Kragen;Kragenformen|Roll, Steh, V
1|Weihnachtslieder|Stille Nacht, O Tannenbaum, Jingle Bells
3|Hauptfiguren aus Friends;Friends;Figuren aus Friends|Ross, Joey, Phoebe
3|Weltreligionen;Religionen|Islam, Judentum, Buddhismus
3|Todsünden|Neid, Geiz, Wollust
3|Evangelisten;Evangelien|Lukas, Markus, Johannes
3|Erzengel;Engel|Michael, Gabriel, Raphael
3|Hogwarts-Häuser;Häuser von Hogwarts|Ravenclaw, Slytherin, Hufflepuff
3|Reisebüros;Reiseveranstalter|TUI, Alltours, DERTOUR
3|Fluggesellschaften;Airlines|Ryanair, KLM, Condor
3|Uhrenmarken;Uhren;Armbanduhren|Rolex, Omega, Swatch
3|Parfüms;Parfümmarken;Düfte|Sauvage, Boss Bottled, Nummer 5
3|Rasierer;Rasierermarken|Wilkinson, Gillette, Braun
3|Werkzeugmarken;Werkzeughersteller|Bosch, Makita, Hilti
3|Fahrradteile;Teile vom Fahrrad|Pedal, Speiche, Kette
3|Teile vom Klavier;Klavierteile;Klavier|Pedal, Tasten, Hammer
3|Teile vom Auge;Auge|Iris, Pupille, Netzhaut
3|Teile vom Ohr;Ohr;Gehörknöchelchen|Hammer, Amboss, Steigbügel
3|Teile vom Fuß;Fuß|Ferse, Ballen, Spann
3|Teile vom Schiff;Schiffsteile;Schiff|Bug, Heck, Kiel
3|Teile vom Baum;Baum|Stamm, Krone, Rinde
3|Teile vom Buch;Buch|Rücken, Kapitel, Einband
3|Teile vom Schuh;Schuh|Sohle, Zunge, Absatz
3|Dreiecke;Dreiecksarten|Gleichseitig, rechtwinklig, gleichschenklig
3|Winkel;Winkelarten|Spitz, stumpf, gestreckt
3|Fälle;Grammatische Fälle|Dativ, Genitiv, Akkusativ
3|Zeitformen;Zeiten|Präsens, Perfekt, Futur
3|Satzzeichen|Komma, Semikolon, Ausrufezeichen
3|Wortarten|Verb, Adjektiv, Pronomen
3|Versmaße;Versfüße|Jambus, Trochäus, Daktylus
3|Stimmlagen|Alt, Tenor, Sopran
3|Notenwerte;Noten|Ganze, Halbe, Achtel
3|Berliner Bezirke;Bezirke von Berlin;Stadtteile von Berlin|Spandau, Pankow, Neukölln
3|Hamburger Stadtteile;Stadtteile von Hamburg|Altona, Blankenese, St. Pauli
3|Stadtteile von New York;New Yorker Stadtteile|Bronx, Queens, Brooklyn
3|Londoner Flughäfen;Flughäfen;Flughäfen von London|Heathrow, Gatwick, Stansted
3|Nordseeinseln;Ostfriesische Inseln;Inseln|Juist, Norderney, Borkum
3|Griechische Inseln;Inseln|Kreta, Kos, Rhodos
3|Seen;Deutsche Seen|Chiemsee, Müritz, Steinhuder Meer
3|Nebenflüsse vom Rhein;Rheinzuflüsse;Nebenflüsse des Rheins|Mosel, Main, Neckar
3|Wüsten|Gobi, Namib, Atacama
3|Vulkane|Ätna, Vesuv, Fuji
3|Alpenpässe;Pässe|Brenner, Gotthard, Stilfser Joch
3|Achttausender;Berge|K2, Lhotse, Annapurna
1|Hauptstädte|Oslo, Canberra, Lima
4|Klöster|Maulbronn, Andechs, Lorsch
4|Deutsche Nobelpreisträger;Nobelpreisträger|Böll, Grass, Hesse
4|Quarks|Up, Charm, Strange
4|Jupitermonde;Monde vom Jupiter;Monde des Jupiter|Io, Ganymed, Kallisto
4|Saturnmonde;Monde vom Saturn|Titan, Enceladus, Mimas
4|Erdzeitalter|Jura, Trias, Perm
4|Halogene|Fluor, Chlor, Jod
4|Aggregatzustände|Fest, flüssig, gasförmig
4|Mathematische Körper;Geometrische Körper;Körper|Kegel, Quader, Zylinder
4|Temperaturskalen;Temperatureinheiten;Temperatur|Celsius, Kelvin, Fahrenheit
4|Musen;Griechische Musen|Klio, Thalia, Urania
4|Griechische Helden;Helden;Sagenhelden|Jason, Perseus, Theseus
4|Mondphasen|Neumond, Halbmond, zunehmender Mond
4|Schwerter;Berühmte Schwerter|Excalibur, Balmung, Stich
4|Weltraumteleskope;Teleskope|Hubble, James Webb, Kepler
4|Raumfähren;Space Shuttles|Columbia, Atlantis, Endeavour
4|Raketen|Ariane, Saturn V, Sojus
4|Börsenindizes;Aktienindizes|DAX, Dow Jones, Nikkei
4|Unternehmensformen;Rechtsformen;Firmenformen|GmbH, AG, KG
4|Seifenopern;Soaps;Daily Soaps|GZSZ, Unter uns, Alles was zählt
4|Bücher der Bibel;Bibelteile;Bibel|Genesis, Hiob, Exodus
4|Propheten|Jesaja, Jeremia, Daniel
5|Säulenarten;Säulen;Säulenordnungen|Dorisch, ionisch, korinthisch
5|Schicksalsgöttinnen;Moiren;Parzen|Klotho, Lachesis, Atropos
5|Faultiere|Ai und Unau
5|Kartoffelgerichte;Kartoffelzubereitungen|Rösti, Gratin, Kroketten
5|Saucen;Soßen|Béchamel, Hollandaise, Velouté
5|Käfer|Hirschkäfer, Skarabäus, Marienkäfer
5|Webarten;Bindungsarten beim Weben|Köper, Atlas, Leinwand
5|Druckverfahren|Offset, Siebdruck, Tiefdruck
5|Weingrößen;Flaschengrößen;Champagnerflaschen|Magnum, Jeroboam, Nebukadnezar
5|Gedichtformen;Gedichte|Sonett, Haiku, Ballade
`),
...api.neu({ cat: "Sprache & Logik", t: "n", f: "vergleich", q: "Vergleich: $" }, `
1|Kalb;Kälbchen|Hund und Welpe, Kuh und …?
1|Pfote|Mensch und Fuß, Hund und …?
1|Nest|Hund und Hütte, Vogel und …?
1|Hören;hören|Auge und sehen, Ohr und …?
1|Rot|Banane und Gelb, Tomate und …?
1|Nacht|Sonne und Tag, Mond und …?
1|Fisch|Flügel und Vogel, Flosse und …?
1|Fohlen|Schwein und Ferkel, Pferd und …?
2|Stute|Hahn und Henne, Hengst und …?
2|Ricke|Hirsch und Hirschkuh, Rehbock und …?
1|Rom|Deutschland und Berlin, Italien und …?
1|Dollar|Japan und Yen, USA und …?
1|Winter|Badehose und Sommer, Handschuhe und …?
1|Patient|Lehrer und Schüler, Arzt und …?
1|Bäcker|Fleisch und Metzger, Brot und …?
1|Zahnarzt|Auge und Augenarzt, Karies und …?
2|Kompass|Uhrzeit und Uhr, Himmelsrichtung und …?
2|Thermometer|Gewicht und Waage, Temperatur und …?
2|Barometer|Tempo und Tacho, Luftdruck und …?
2|Schuss|Schwert und Hieb, Gewehr und …?
2|Eiffelturm|London und Big Ben, Paris und …?
2|Bienenstock|Ameise und Ameisenhaufen, Biene und …?
1|Kirche|Muslime und Moschee, Christen und …?
2|Synagoge|Christen und Kirche, Juden und …?
2|Bibel|Islam und Koran, Christentum und …?
1|Neffe|Tante und Nichte, Onkel und …?
1|Knie|Arm und Ellenbogen, Bein und …?
1|Zehe;Zehen;Zeh|Hand und Finger, Fuß und …?
2|Stern;Fixstern|Erde und Planet, Sonne und …?
2|Theater;Bühne|Film und Kino, Schauspiel und …?
2|Orchester|Trainer und Mannschaft, Dirigent und …?
1|Straße|Zug und Schiene, Auto und …?
1|Kapitän|Flugzeug und Pilot, Schiff und …?
2|Rudel|Fisch und Schwarm, Wolf und …?
2|Herde|Wolf und Rudel, Schaf und …?
1|Miauen|Hund und Bellen, Katze und …?
1|Wiehern|Schaf und Blöken, Pferd und …?
2|Kikeriki;Krähen|Ente und Quaken, Hahn und …?
1|Drei;3|Quadrat und vier Ecken, Dreieck und wie viele Ecken?
2|Zoll|Kilometer und Meile, Zentimeter und …?
1|Klein|Hell und dunkel, groß und …?
2|Ebbe|Tag und Nacht, Flut und …?
2|Frühling;Frühjahr|Ernte und Herbst, Osterglocken und …?
1|Ostern|Baum und Weihnachten, Eiersuche und …?
2|Pinsel|Schriftsteller und Stift, Maler und …?
2|Meißel|Maler und Pinsel, Bildhauer und …?
2|Karotte;Möhre|Affe und Banane, Hase und …?
2|Bambus|Koala und Eukalyptus, Panda und …?
2|Wüste|Eisbär und Arktis, Kamel und …?
2|Antarktis;Südpol|Eisbär und Nordpol, Pinguin und …?
2|Apple|Galaxy und Samsung, iPhone und …?
2|Sony|Xbox und Microsoft, PlayStation und …?
2|Burger King|Big Mac und McDonald’s, Whopper und …?
1|Robin|Asterix und Obelix, Batman und …?
1|Jerry|Ernie und Bert, Tom und …?
1|Bert|Hanni und Nanni, Ernie und …?
1|Moritz|Hänsel und Gretel, Max und …?
1|Julia|Tristan und Isolde, Romeo und …?
1|Eva|Hänsel und Gretel, Adam und …?
2|Abel|Romulus und Remus, Kain und …?
2|Clyde|Romeo und Julia, Bonnie und …?
2|Dr. Watson;Watson|Batman und Robin, Sherlock Holmes und …?
3|Oktober|Weihnachten und Dezember, Halloween und …?
3|Eisen|Au und Gold, Fe und …?
3|Silber|Fe und Eisen, Ag und …?
3|Blei|Cu und Kupfer, Pb und …?
3|Kelvin|Länge und Meter, Temperatur in der Physik und …?
3|Ampere|Spannung und Volt, Stromstärke und …?
3|Watt|Kraft und Newton, Leistung und …?
3|Joule|Leistung und Watt, Energie und …?
3|Ohm|Stromstärke und Ampere, elektrischer Widerstand und …?
3|Hertz|Druck und Pascal, Frequenz und …?
3|Neptun|Zeus und Jupiter, Poseidon und …?
3|Venus|Ares und Mars, Aphrodite und …?
3|Merkur|Artemis und Diana, Hermes und …?
3|Bacchus|Hera und Juno, Dionysos und …?
3|Amor;Cupido|Zeus und Jupiter, Eros und …?
3|Mars|Hades und Pluto, Ares und …?
3|Bratsche;Viola|Sopran und Alt, Geige und …?
3|Kilt|Japan und Kimono, Schottland und …?
3|Sari|Bayern und Dirndl, Indien und …?
3|Iglu|Mongolen und Jurte, Inuit und …?
3|Jurte|Prärievölker und Tipi, Mongolen und …?
3|Tequila|Russland und Wodka, Mexiko und …?
3|Ouzo|Italien und Grappa, Griechenland und …?
3|Raki|Griechenland und Ouzo, Türkei und …?
3|Sake|Deutschland und Bier, Japan und …?
3|Puck|Tennis und Ball, Eishockey und …?
3|Federball|Eishockey und Puck, Badminton und …?
3|Birdie|Zwei unter Par und Eagle, eins unter Par und …?
3|Try;Versuch|Football und Touchdown, Rugby und …?
3|Knesset|Deutschland und Bundestag, Israel und …?
3|Kongress|Deutschland und Bundestag, USA und …?
3|Sejm|Dänemark und Folketing, Polen und …?
3|Kreml|USA und Weißes Haus, Russland und …?
3|Élysée-Palast;Elysee-Palast;Élysée;Elysee|USA und Weißes Haus, Frankreich und …?
3|Louvre|Madrid und Prado, Paris und …?
3|Eremitage|Florenz und Uffizien, Sankt Petersburg und …?
3|Scala|Dresden und Semperoper, Mailand und …?
3|Seine|London und Themse, Paris und …?
3|Tiber|Paris und Seine, Rom und …?
3|Moldau|Wien und Donau, Prag und …?
3|Isar|Dresden und Elbe, München und …?
3|Weser|Köln und Rhein, Bremen und …?
3|Spree|Frankfurt und Main, Berlin und …?
4|Welpe|Bär und Junges, Fuchs und …?
4|Kitz;Zicklein;Ziegenkitz|Schwein und Ferkel, Ziege und …?
4|Frischling|Hirsch und Kalb, Wildschwein und …?
4|Küken|Gans und Gössel, Huhn und …?
4|Bache|Hengst und Stute, Keiler und …?
4|Fähe|Eber und Sau, männlicher Fuchs und …?
4|Horst|Dachs und Bau, Adler und …?
4|Kobel|Biber und Burg, Eichhörnchen und …?
4|Ornithologie;Vogelkunde|Insekten und Entomologie, Vögel und …?
4|Seismograph;Seismograf|Luftfeuchtigkeit und Hygrometer, Erdbeben und …?
4|Hygrometer|Luftdruck und Barometer, Luftfeuchtigkeit und …?
4|Picasso|Mona Lisa und Leonardo, Guernica und …?
4|Tolstoi;Leo Tolstoi|Der Idiot und Dostojewski, Krieg und Frieden und …?
4|Bizet;Georges Bizet|Aida und Verdi, Carmen und …?
4|Puccini;Giacomo Puccini|Carmen und Bizet, Tosca und …?
4|Haka|Brasilien und Samba, Neuseeland und …?
4|Lira|Deutschland und Mark, Italien vor dem Euro und …?
4|Schilling|Italien und Lira, Österreich vor dem Euro und …?
4|Drachme|Spanien und Peseta, Griechenland vor dem Euro und …?
4|Peseta|Frankreich und Franc, Spanien vor dem Euro und …?
4|Gulden|Belgien und Franc, Niederlande vor dem Euro und …?
4|Markka;Finnmark|Deutschland und Mark, Finnland vor dem Euro und …?
4|Escudo|Spanien und Peseta, Portugal vor dem Euro und …?
5|Selene;Luna|Sonne und Helios, Mond und …?
5|Aurora|Zeus und Jupiter, Eos und …?
5|Minerva|Hera und Juno, Athene und …?
5|Vulcanus;Vulkan|Ares und Mars, Hephaistos und …?
5|Ceres|Hestia und Vesta, Demeter und …?
5|Candela|Strom und Ampere, Lichtstärke und …?
5|Nephrologe|Herz und Kardiologe, Niere und …?
5|Hepatitis|Lunge und Pneumonie, Leber und …?
5|Althing;Alting|Norwegen und Storting, Island und …?
5|Storting|Schweden und Riksdag, Norwegen und …?
5|Tenno|Russland und Zar, Japan und …?
5|Kuna|Slowenien und Tolar, Kroatien vor dem Euro und …?
`).map((x) => { const g = VG.find((z) => z[1].includes(x.a[0])); if (g) x.g = "vgl:" + g[0]; return x; }),
...api.neu({ cat: "Sprache & Logik", t: "n", f: "fortsetzen", g: "fortsetzen", q: "Wie geht es weiter? $" }, `
1|Mittwoch|Montag, Dienstag, …
1|Winter|Frühling, Sommer, Herbst, …
1|E|A, B, C, D, …
1|10;Zehn|Zwei, vier, sechs, acht, …|12;9;11
1|Nacht|Morgen, Mittag, Abend, …
1|Merkel;Angela Merkel|Schmidt, Kohl, Schröder, …|Scholz;Brandt;Adenauer
2|Merz;Friedrich Merz|Schröder, Merkel, Scholz, …|Kohl;Schmidt;Habeck
2|Erhard;Ludwig Erhard|Die ersten Kanzler: Adenauer, …|Brandt;Kiesinger;Schmidt
1|Obama;Barack Obama|Clinton, Bush, …|Reagan;Nixon;Biden
2|Biden;Joe Biden|Bush, Obama, Trump, …|Clinton;Harris;Carter
2|Steinmeier;Frank-Walter Steinmeier|Köhler, Wulff, Gauck, …|Rau;Herzog;Heuss
1|König|Bube, Dame, …|Ass;Joker;Sieben
2|Delta|Alpha, Beta, Gamma, …|Omega;Sigma;Epsilon
2|Do;C|Do, Re, Mi, Fa, Sol, La, Ti, …|Re;Fa;Mi
1|Grün|Regenbogen: Rot, Orange, Gelb, …|Violett;Rosa;Braun
2|Gelb|Ampel für Autos: Rot, Rot-Gelb, Grün, …|Rot;Blau;Weiß
2|M|Römische Zahlen: X, L, C, D, …|V;Z;I
2|Terabyte|Kilobyte, Megabyte, Gigabyte, …|Millibyte;Zettabyte;Hektobyte
2|Billion|Tausend, Million, Milliarde, …|Trillion;Billiarde;Hunderttausend
2|Oktave|Terz, Quarte, Quinte, Sexte, Septime, …|Prime;Sekunde;None
2|Urgroßvater;Uropa|Sohn, Vater, Großvater, …|Onkel;Neffe;Enkel
1|Gold|Bronze, Silber, …|Platin;Kupfer;Blech
1|Halbfinale|Achtelfinale, Viertelfinale, …|Finale;Vorrunde;Relegation
2|Meter|Millimeter, Zentimeter, Dezimeter, …|Meile;Kilometer;Hektar
2|Jahrhundert|Jahr, Jahrzehnt, …|Jahrtausend;Epoche;Monat
1|Stunde|Sekunde, Minute, …|Tag;Woche;Monat
2|Juli|Januar, März, Mai, …|Juni;August;September
2|Italien|Fußball-Weltmeister: 1998 Frankreich, 2002 Brasilien, 2006 …|Spanien;Deutschland;Argentinien
2|Argentinien|Fußball-Weltmeister: 2014 Deutschland, 2018 Frankreich, 2022 …|Brasilien;Kroatien;Italien
2|Der Gefangene von Askaban;Gefangener von Askaban;Askaban|Harry Potter: Stein der Weisen, Kammer des Schreckens, …|Der Halbblutprinz;Der Feuerkelch;Der Orden des Phönix
2|Die Rückkehr des Königs;Rückkehr des Königs|Herr der Ringe: Die Gefährten, Die zwei Türme, …|Der Hobbit;Smaugs Einöde;Das Silmarillion
2|Die Rückkehr der Jedi-Ritter;Rückkehr der Jedi-Ritter|Star Wars: Krieg der Sterne, Das Imperium schlägt zurück, …|Die dunkle Bedrohung;Rogue One;Angriff der Klonkrieger
2|Endgame;Avengers: Endgame|Avengers: Age of Ultron, Infinity War, …|Civil War;Ragnarok;Doomsday
2|Glurak|Glumanda, Glutexo, …|Turtok;Bisaflor;Raichu
2|Bisaflor|Bisasam, Bisaknosp, …|Glurak;Turtok;Tauboss
2|Turtok|Schiggy, Schillok, …|Glurak;Garados;Bisaflor
2|PlayStation 5;PS5;Playstation 5|PlayStation 3, PlayStation 4, …|Xbox One;Wii U;PS Vita
2|Wii|Nintendo 64, GameCube, …|Switch;Game Boy;Wii U
2|Switch;Nintendo Switch|Wii, Wii U, …|GameCube;Nintendo DS;Super Nintendo
1|90;Neunzig|30, 50, 70, …|80;100;60
1|Samstag;Sonnabend|Mittwoch, Donnerstag, Freitag, …|Sonntag;Dienstag;Montag
2|Kaiser|Graf, Herzog, König, …|Ritter;Baron;Knappe
2|Meister;Meisterin|Lehrling, Geselle, …|Praktikant;Doktor;Chef
2|Master|Abitur, Bachelor, …|Realschule;Lehre;Habilitation
2|Schwarz;Schwarzer Gürtel|Judo-Gürtel: Grün, Blau, Braun, …|Weiß;Gelb;Lila
1|Nachspeise;Nachtisch;Dessert|Vorspeise, Hauptgang, …|Aperitif;Suppe;Beilage
1|12;Zwölf|3, 6, 9, …|11;10;14
2|C|Tonleiter: F, G, A, H, …|D;E;B
3|Kiesinger;Kurt Georg Kiesinger|Adenauer, Erhard, …|Brandt;Schmidt;Kohl
3|Schmidt;Helmut Schmidt|Erhard, Kiesinger, Brandt, …|Kohl;Schröder;Adenauer
3|Gauck;Joachim Gauck|Rau, Köhler, Wulff, …|Steinmeier;Herzog;Weizsäcker
3|Leo XIV.;Leo der Vierzehnte;Leo|Päpste: Johannes Paul II., Benedikt XVI., Franziskus, …|Pius XII.;Paul VI.;Johannes XXIII.
3|König Charles III.;Charles III.;Charles;Karl III.|Georg V., Georg VI., Elisabeth II., …|William;Harry;Philip
3|Reagan;Ronald Reagan|Nixon, Ford, Carter, …|Bush;Kennedy;Clinton
3|Johnson;Lyndon B. Johnson|Truman, Eisenhower, Kennedy, …|Nixon;Ford;Roosevelt
3|216|1, 8, 27, 64, 125, …|150;200;256
3|120|1, 2, 6, 24, …|48;96;100
3|Epsilon|Beta, Gamma, Delta, …|Zeta;Alpha;Omega
3|Omega|Phi, Chi, Psi, …|Sigma;Pi;Rho
3|Rio de Janeiro;Rio|Olympia im Sommer: 2008 Peking, 2012 London, 2016 …|Athen;Tokio;Paris
3|Bor|Periodensystem: Wasserstoff, Helium, Lithium, Beryllium, …|Kohlenstoff;Sauerstoff;Natrium
3|Stickstoff|Periodensystem: Beryllium, Bor, Kohlenstoff, …|Sauerstoff;Fluor;Neon
3|Neon|Periodensystem: Stickstoff, Sauerstoff, Fluor, …|Argon;Helium;Natrium
3|Kreide|Erdzeitalter der Dinosaurier: Trias, Jura, …|Perm;Eiszeit;Devon
3|Gotik|Baustile: Romanik, …|Barock;Klassizismus;Jugendstil
3|Barock|Baustile: Gotik, Renaissance, …|Romanik;Bauhaus;Antike
3|Neuzeit|Antike, Mittelalter, …|Steinzeit;Bronzezeit;Eiszeit
3|Eisenzeit|Steinzeit, Bronzezeit, …|Kupferzeit;Eiszeit;Neuzeit
3|Sechseck|Dreieck, Viereck, Fünfeck, …|Siebeneck;Achteck;Kreis
3|Quartett|Solo, Duo, Trio, …|Quintett;Sextett;Oktett
3|Quintett|Duett, Terzett, Quartett, …|Sextett;Trio;Septett
3|100;Hundert;Hunderter;100 Euro|Euro-Scheine: 5, 10, 20, 50, …|75;150;200
3|2 Euro;Zwei Euro;2|Münzen: 20 Cent, 50 Cent, 1 Euro, …|5 Euro;75 Cent;3 Euro
3|Oberleutnant|Bundeswehr-Offiziere: Leutnant, …|Major;Feldwebel;Admiral
4|Brigadegeneral;General|Major, Oberstleutnant, Oberst, …|Leutnant;Hauptmann;Gefreiter
4|Zeta|Gamma, Delta, Epsilon, …|Theta;Kappa;Omega
4|Levitikus;Leviticus;3. Buch Mose;Drittes Buch Mose|Bibel: Genesis, Exodus, …|Hiob;Psalmen;Deuteronomium
4|34|Fibonacci: 5, 8, 13, 21, …|29;31;42
4|23|Primzahlen: 11, 13, 17, 19, …|21;25;27
4|Petabyte|Megabyte, Gigabyte, Terabyte, …|Kilobyte;Femtobyte;Hektobyte
4|Billiarde|Million, Milliarde, Billion, …|Trillion;Zillion;Trilliarde
4|Johannes|Evangelisten der Bibel: Matthäus, Markus, Lukas, …|Paulus;Petrus;Thomas
4|Götterdämmerung;Die Götterdämmerung|Wagners Ring: Rheingold, Walküre, Siegfried, …|Parsifal;Lohengrin;Tristan und Isolde
4|Skyfall|Craig als Bond: Casino Royale, Ein Quantum Trost, …|Spectre;Goldeneye;Moonraker
5|Tiberius|Römische Kaiser: Augustus, …|Nero;Caligula;Claudius
5|Claudius|Römische Kaiser: Augustus, Tiberius, Caligula, …|Nero;Trajan;Titus
5|Femto|Milli, Mikro, Nano, Piko, …|Zenti;Giga;Dezi
5|Exabyte|Gigabyte, Terabyte, Petabyte, …|Kilobyte;Yottabyte;Megabyte
5|Devon|Erdzeitalter: Kambrium, Ordovizium, Silur, …|Perm;Trias;Kreide
`),
...api.neu({ cat: "Sprache & Logik", t: "n", f: "gleicher-name", g: "vorname", q: "Welcher Vorname fehlt überall? $" }, `
1|Michael|… Jackson, … Schumacher, … Jordan
1|Harry|… Potter, … Styles, Prinz …
1|Bill|… Gates, … Clinton, … Kaulitz
1|Heidi|… Klum, … Kabel, das Mädchen von der Alm
1|Thomas|… Müller, … Gottschalk, … Edison
1|Tom|… Hanks, … Cruise, … Holland
2|Brad|… Pitt, … Paisley, … Dourif
1|Peter|… Pan, … Maffay, … Lustig
2|Angela|… Merkel, … Davis, … Lansbury
2|Helene|… Fischer, … Weigel, die fromme …
2|Boris|… Becker, … Pistorius, … Johnson
2|Jürgen|… Klopp, … Klinsmann, … von der Lippe
2|Franz|… Beckenbauer, … Kafka, … Schubert
2|Oliver|… Kahn, … Pocher, … Twist
2|Hans|… Zimmer, … Albers, … im Glück
2|Dieter|… Bohlen, … Nuhr, … Hallervorden
2|Günther;Günter|… Jauch, … Grass, … Netzer
2|Friedrich|… Schiller, … Merz, … Engels
2|John|… Lennon, … Travolta, … F. Kennedy
2|George|… Clooney, … Washington, … Harrison
2|David|… Beckham, … Bowie, … Hasselhoff
2|Elton|… John, dazu Stefan Raabs berühmter Praktikant
1|Justin|… Bieber, … Timberlake, … Trudeau
2|Jennifer|… Lopez, … Aniston, … Lawrence
2|Emma|… Watson, … Stone, … Thompson
1|Julia|… Roberts, … Engelmann, … Klöckner
2|Marie|… Curie, … Antoinette, … Kondo
2|Anne|… Frank, … Will, … Hathaway
2|Lena|… Meyer-Landrut, … Gercke, … Odenthal
2|Sarah|… Connor, … Lombardi, … Jessica Parker
2|Katy|… Perry, … Karrenbauer
2|Johnny|… Depp, … Cash, … Bravo
2|Leonardo|… DiCaprio, … da Vinci, … von den Ninja Turtles
2|Arnold|… Schwarzenegger, … Schönberg, … Böcklin
2|Bruce|… Willis, … Lee, … Springsteen
2|Jackie|… Chan, … Kennedy, … Brown
2|James|… Bond, … Brown, … Dean
2|Charlie|… Chaplin, … Brown, … Sheen
2|Marilyn|… Monroe, … Manson
3|Joachim|… Löw, … Gauck, … Llambi
3|Claus;Klaus|… Kinski, … Störtebeker, … Wowereit
3|Willy|… Brandt, … Wonka, … Millowitsch
3|Otto|… Waalkes, … von Bismarck, … Rehhagel
3|Heinrich|… Heine, … Böll, … Zille
3|Albrecht|… Dürer, … der Bär, … Wallenstein
3|Max|… Planck, … Schmeling, … Verstappen
3|Rudi|… Völler, … Carrell, … Dutschke
3|Uwe|… Seeler, … Boll, … Ochsenknecht
3|Til;Till|… Schweiger, … Lindemann, … Eulenspiegel
3|Nicole|… Kidman, … Scherzinger, … Seibert
3|Christian|… Drosten, … Wulff, … Bale
3|Sandra|… Bullock, … Maischberger, … Hüller
3|Morgan|… Freeman, Captain …
3|Samuel|… L. Jackson, … Koch, … Beckett
3|Steve|… Jobs, … Martin, … McQueen
3|Neil|… Armstrong, … Young, … Diamond
3|Eric|… Clapton, … Cantona, … Cartman
3|Roger|… Moore, … Federer, … Waters
3|Alice|… Schwarzer, … Cooper, … im Wunderland
4|Truman|… Capote, … Burbank, Präsident Harry S. …
4|Virginia|… Woolf, dazu ein US-Bundesstaat
4|Simone|… de Beauvoir, … Biles, … Thomalla
4|Hannah;Hanna|… Arendt, … Montana, … Schygulla
4|Rainer|… Maria Rilke, … Werner Fassbinder, … Bonhof
4|Theodor|… Storm, … Fontane, … Heuss
4|Gustav|… Mahler, … Klimt, … Stresemann
4|Werner|… Herzog, … von Siemens, … Heisenberg
5|Ludwig|… Wittgenstein, … Erhard, … Uhland
5|Carl|… Orff, … Zuckmayer, … Spitzweg
5|Clara|… Schumann, … Zetkin, … Barton
5|Edith|… Piaf, … Stein, … Wharton
`),
...api.neu({ cat: "Sprache & Logik", t: "n", f: "gleicher-name", g: "nachname", q: "Welcher Nachname gehört zu allen? $" }, `
1|Simpson|Homer, Marge, Lisa
1|Jackson|Michael, Janet, Samuel L.
2|Williams|Serena, Robin, Robbie
2|Schumacher|Michael, Ralf, Toni
1|Kennedy|John F., Jackie, Robert
2|Bush|George, Kate, Jeb
1|Trump|Donald, Melania, Ivanka
1|Obama|Barack, Michelle, Malia
1|Klitschko|Wladimir, Vitali
2|Kaulitz|Bill und Tom
2|Kelly|Joey, Grace, Maite
2|Becker|Boris, Heinz, Ben
2|Lee|Bruce, Harper, Christopher
2|Grimm|Jacob, Wilhelm
2|Mann|Thomas, Heinrich, Klaus
1|Duck|Donald, Daisy, Dagobert
1|Potter|Harry, Lily, James
2|Weasley|Ron, Ginny, Fred
2|Skywalker|Luke, Anakin
2|Baggins;Beutlin|Bilbo, Frodo
2|Stark|Ned, Arya, Tony
2|Hemsworth|Chris, Liam, Luke
2|Schweiger|Til, Emma, Luna
2|Jones|Indiana, Tom, Norah
2|Watson|Emma, Dr. John, James
2|Fischer|Helene, Joschka, Birgit
2|Schmidt|Helmut, Harald, Andreas
3|Marx|Karl, Groucho, Reinhard
3|King|Martin Luther, Stephen, Carole
3|Armstrong|Neil, Louis, Lance
3|Davis|Miles, Angela, Viola
3|Allen|Woody, Paul, Lily
3|Fonda|Jane, Henry, Peter
3|Douglas|Kirk, Michael
3|Coppola|Francis Ford, Sofia
4|Schlegel|August Wilhelm, Friedrich, Dorothea
3|Benz|Carl, Bertha
3|Lindner|Christian, Patrick
3|Schneider|Romy, Helge, Bernd
4|Ochsenknecht|Uwe, Natascha, Jimi Blue
4|Humboldt|Alexander, Wilhelm
4|Brontë;Bronte|Charlotte, Emily, Anne
4|Montgolfier|Joseph Michel, Jacques Étienne
4|Lumière;Lumiere|Auguste, Louis
4|Wright|Orville, Wilbur, Frank Lloyd
4|Strauss;Strauß|Johann, Richard, Levi
4|Borgia|Cesare, Lucrezia, Rodrigo
4|Medici|Lorenzo, Cosimo, Caterina
4|Coen|Joel, Ethan
4|Wachowski|Lana, Lilly
5|Huxley|Aldous, Julian, Thomas Henry
5|Curie|Marie, Pierre, Irène
5|Bernoulli|Jakob, Johann, Daniel
5|Herschel|William, Caroline, John
`),
];
