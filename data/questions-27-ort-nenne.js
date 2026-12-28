// Neue Fragetypen: „Welcher Ort ist gesucht?“ (drei Hinweise) und „Nenne …“ (mehrere richtige Antworten).
module.exports = (api) => [
...api.neu({ cat: "Geografie", t: "k", f: "stadt-gesucht", g: "stadt-gesucht", q: "Welche Stadt ist gesucht? $" }, `
1|Paris|Eiffelturm, Louvre und die Seine
1|London|Big Ben, rote Busse und die Themse
1|New York;New York City|Freiheitsstatue, gelbe Taxis und Broadway
1|Rom|Kolosseum, Petersplatz und Spanische Treppe
1|Hamburg|Michel, Reeperbahn und Fischmarkt
1|Köln|Dom, Kölsch und Karneval
1|München|Oktoberfest, Frauenkirche und Englischer Garten
1|Venedig|Gondeln, Rialtobrücke und Masken
1|Berlin|Brandenburger Tor, Currywurst und Bärenwappen
1|Wien|Prater, Sachertorte und Fiaker
1|Barcelona|Sagrada Família, Ramblas und Camp Nou
1|Amsterdam|Grachten, Fahrräder und das Anne-Frank-Haus
1|Athen|Akropolis, Hafen Piräus und Olympia 1896
1|Istanbul|Hagia Sophia, Bosporus und zwei Kontinente
1|Moskau|Roter Platz, Kreml und prächtige U-Bahnhöfe
2|Prag|Karlsbrücke, Moldau und der Golem
2|Budapest|Zwei Stadtteile an der Donau, Thermalbäder und Gulasch
2|Lissabon|Straßenbahn 28, Fado und Pastéis de Nata
2|Kopenhagen|Kleine Meerjungfrau, Tivoli und Nyhavn
2|Stockholm|Altstadt Gamla Stan, Nobelpreise und das Vasa-Schiff
2|Dublin|Temple Bar, Guinness und die Harfe
2|Edinburgh|Burg auf dem Vulkanfelsen, Dudelsäcke und Harry-Potter-Cafés
2|Brüssel|Atomium, Manneken Pis und EU-Kommission
2|Madrid|Prado, Königspalast und Bernabéu-Stadion
2|Mailand|Dom mit Dachterrasse, Mode und die Scala
2|Florenz|David-Statue, Uffizien und Ponte Vecchio
1|Pisa|Schiefer Turm, Arno und Studenten
2|Neapel|Pizza Margherita, Vesuv und Maradona
2|Verona|Arena, Opern und der Balkon von Julia
2|Zürich|Bahnhofstrasse, Banken und FIFA-Zentrale
2|Genf|Rotes Kreuz, UNO und eine riesige Wasserfontäne
2|Salzburg|Mozarts Geburtshaus, Festspiele und Getreidegasse
1|San Francisco|Golden Gate Bridge, Cable Cars und Alcatraz
2|Los Angeles|Hollywood, Venice Beach und Dauerstau
1|Las Vegas|Casinos, Wüste und schnelle Hochzeiten
2|Washington;Washington D.C.;Washington, D.C.|Weißes Haus, Kapitol und Lincoln Memorial
2|Miami|Ocean Drive, Palmen und Alligatoren in der Nähe
2|Chicago|Al Capone, Deep-Dish-Pizza und viel Wind
2|New Orleans|Jazz, Mardi Gras und Hurrikan Katrina
1|Rio de Janeiro;Rio|Zuckerhut, Copacabana und Christusstatue
2|Buenos Aires|Tango, Evitas Balkon und Boca Juniors
2|Kairo|Pyramiden vor der Tür, Nil und Tahrir-Platz
2|Kapstadt|Tafelberg, Pinguine am Strand und Robben Island
1|Dubai|Burj Khalifa, Palmeninsel und Skihalle in der Wüste
1|Tokio|Shibuya-Kreuzung, Sushi und Godzilla
2|Peking|Verbotene Stadt, Pekingente und Smog
1|Sydney|Opernhaus, Hafenbrücke und Bondi Beach
2|Singapur|Marina Bay Sands, Kaugummiverbot und Löwe mit Fischschwanz
2|Bangkok|Tuk-Tuks, goldene Tempel und Khaosan Road
2|Jerusalem|Klagemauer, Felsendom und Grabeskirche
2|Mekka|Kaaba, Pilger und Wüste
1|Dresden|Semperoper, Frauenkirche und Christstollen
2|Leipzig|Thomanerchor, Buchmesse und Montagsdemonstrationen
1|Frankfurt am Main;Frankfurt|Bankentürme, Apfelwein und Paulskirche
2|Nürnberg|Lebkuchen, Christkindlesmarkt und Dürer-Haus
1|Bremen|Roland, Stadtmusikanten und Beck’s
2|Stuttgart|Fernsehturm, Mercedes-Museum und Wasen
2|Düsseldorf|Kö, Altbier und die längste Theke der Welt
2|Hannover|Schützenfest, Maschsee und angeblich bestes Hochdeutsch
2|Heidelberg|Schlossruine, Neckar und älteste Uni Deutschlands
2|Lübeck|Holstentor, Marzipan und Thomas Mann
2|Weimar|Goethe, Schiller und das erste Bauhaus
2|Potsdam|Sanssouci, Filmpark und Glienicker Brücke
2|Dortmund|Gelbe Wand, Westfalenpark und früher viel Stahl
2|Wolfsburg|Autofabrik, vier Schornsteine und Currywurst als Bauteil
2|Trier|Porta Nigra, Mosel und Karl Marx
2|Aachen|Kaiserdom, Printen und Dreiländereck
2|Mainz|Gutenberg, Fastnacht und ZDF
2|Münster|Fahrräder, Westfälischer Frieden und Tatort mit Professor Boerne
2|Ulm|Höchster Kirchturm lange Zeit, Spatz und Einstein
2|Kiel|Segelwoche, Förde und Handball
2|Rostock|Warnemünde, Hansa und Kreuzfahrtschiffe
2|Augsburg|Fuggerei, Puppenkiste und Brecht
2|Freiburg;Freiburg im Breisgau|Bächle, Münster und viel Sonne am Schwarzwald
2|Braunschweig|Löwe, Eintracht und die Atomuhr der Bundesanstalt
2|Kassel|Documenta, Herkules und Brüder Grimm
2|Karlsruhe|Bundesverfassungsgericht, Fächerstadt und ZKM
2|Eisenach|Wartburg, Bachhaus und DDR-Autos
2|Bayreuth|Grüner Hügel, Wagner und im Sommer Politiker im Smoking
2|Baden-Baden|Casino, Thermen und ein doppelter Name
2|Meißen|Porzellan, blaue Schwerter und Elbe
2|Hameln|Weser, Fachwerk und ein Flötenspieler
2|Görlitz|Östlichste Stadt Deutschlands und oft Filmkulisse
2|Flensburg|Punkte für Autofahrer, Rum und Bier mit Plopp
2|Wuppertal|Hängende Bahn, steile Straßen und Pina Bausch
2|Bielefeld|Pudding, Leineweber und angeblich gar nicht da
2|Duisburg|Größter Binnenhafen, Schimanski und Stahl
2|Essen|Zeche Zollverein, Krupp und Folkwang
2|Bochum|Sternwarte, Starlight Express und Grönemeyer
2|Gelsenkirchen|Schalke, Zoom-Erlebniswelt und früher viel Kohle
2|Erfurt|Krämerbrücke, Dom und Kinderkanal
2|Göttingen|Gänseliesel, Universität und Gauß
2|Rothenburg ob der Tauber;Rothenburg|Schneebälle, Stadtmauer und ganzjährig Weihnachten
2|Passau|Drei Flüsse, Dom und Hochwasser
2|Regensburg|Steinerne Brücke, Domspatzen und Donau
3|Krakau|Tuchhallen, Drache und Königsschloss Wawel
3|Danzig|Lange Gasse, Bernstein und die Blechtrommel
3|Warschau|Kulturpalast, Chopin und wiederaufgebaute Altstadt
3|Bratislava|Hauptstadt an der Donau, sehr nah an Wien
3|Ljubljana|Drachenbrücke und slowenische Hauptstadt
3|Zagreb|Kroatische Hauptstadt mit Museum der zerbrochenen Beziehungen
3|Dubrovnik|Stadtmauer an der Adria und Drehort von Königsmund
3|Sarajevo|Olympia 1984, Attentat von 1914 und Belagerung
3|Belgrad|Save trifft Donau, Partisan und Roter Stern
3|Bukarest|Riesiger Parlamentspalast von Ceaușescu
3|Sofia|Hauptstadt mit Frauennamen und Alexander-Newski-Kathedrale
3|Helsinki|Weißer Dom, Sauna und Nokia in der Nähe
3|Oslo|Holmenkollen, Munch-Museum und Friedensnobelpreis
3|Bergen|Regen, Bryggen und Tor zu den Fjorden
3|Tallinn|Mittelalterliche Altstadt und digitale Hauptstadt im Baltikum
3|Riga|Jugendstil, Schwarzhäupterhaus und Lettland
3|Vilnius|Republik Užupis und litauische Hauptstadt
3|Sankt Petersburg;St. Petersburg;Petersburg|Eremitage, weiße Nächte und früher Leningrad
3|Kiew|Maidan, Dnepr und goldene Kirchen
3|Odessa|Potemkinsche Treppe am Schwarzen Meer
3|Marseille|Alter Hafen, Bouillabaisse und OM
3|Nizza|Promenade des Anglais und Salat mit Thunfisch
3|Lyon|Rhône, Saône und die Brüder Lumière
3|Straßburg|Münster, Europaparlament und Elsass
3|Bordeaux|Rotwein, Garonne und Atlantik in der Nähe
3|Avignon|Papstpalast und eine halbe Brücke mit Lied
3|Cannes|Filmfestival, Croisette und Goldene Palme
3|Sevilla|Flamenco, Giralda und Carmen
3|Granada|Alhambra und Sierra Nevada
3|Bilbao|Guggenheim-Museum aus Titan und Baskenland
3|Valencia|Paella, Orangen und Stadt der Wissenschaften
3|Pamplona|Stiere rennen im Juli durch die Gassen
3|Porto|Portwein, Douro und eine Eisenbrücke
3|Liverpool|Beatles, Mersey und Anfield
3|Manchester|Old Trafford, Oasis und frühe Industrie
3|Oxford|Älteste Uni Englands und Rivale von Cambridge
3|Brügge|Kanäle, Spitze und ein Film mit zwei Auftragsmördern
3|Antwerpen|Diamanten, Schelde und Rubens
3|Rotterdam|Größter Hafen Europas und Würfelhäuser
3|Den Haag|Regierung der Niederlande und Internationaler Gerichtshof
3|Maastricht|EU-Vertrag, André Rieu und Limburg
3|Innsbruck|Goldenes Dachl und Bergiselschanze
3|Graz|Uhrturm, Murinsel und Schwarzenegger
3|Basel|Fasnacht, Pharma und Rheinknie
3|Bern|Bärengraben, Zytglogge und Aare
3|Luzern|Kapellbrücke und Vierwaldstättersee
4|Marrakesch|Schlangenbeschwörer auf dem Platz Djemaa el Fna
4|Casablanca|Größte Stadt Marokkos und ein Film mit Bogart
4|Timbuktu|Wüstenstadt in Mali mit Lehmmoscheen
4|Nairobi|Giraffen vor Hochhäusern und Hauptstadt Kenias
4|Johannesburg|Soweto, Goldrausch und WM-Finale 2010
4|Havanna|Oldtimer, Zigarren und Malecón
4|Mexiko-Stadt;Mexiko Stadt;Mexico City|Azteken-Stadion, dünne Luft und Frida Kahlos Haus
4|Cusco;Cuzco|Alte Inka-Hauptstadt und Start nach Machu Picchu
4|La Paz|Seilbahnen und Regierungssitz auf 3600 Metern Höhe
4|Seattle|Space Needle, Grunge und erstes Starbucks
4|Detroit|Motown, Eminem und Autoindustrie
4|Boston|Tea Party, Harvard nebenan und Marathon
4|Philadelphia|Freiheitsglocke, Rocky-Treppe und Frischkäse
4|Dallas|Kennedy-Attentat, Ölfamilie Ewing und Nowitzki
4|Houston|Raumfahrtzentrum und ein berühmtes Problem
4|Nashville|Country-Musik und Hauptstadt von Tennessee
4|Toronto|CN Tower, Raptors und Ontariosee
4|Montreal|Französisch in Kanada und Olympia 1976
4|Hongkong|Doppelstock-Trams, Victoria Peak und Jackie Chan
4|Shanghai|Der Bund, Oriental Pearl Tower und Riesenhafen
4|Kyoto|Goldener Pavillon, Geishas und rote Torii-Tore
4|Hiroshima|Friedenspark und Atombombenkuppel
4|Mumbai|Bollywood und Gateway of India
4|Kuala Lumpur|Zwillingstürme und die Batu-Höhlen in Malaysia
4|Hanoi|Ho-Chi-Minh-Mausoleum und Rollerchaos
4|Petra|In Fels gehauene Schatzkammer in Jordanien
4|Melbourne|Australian Open und Formel 1 im Albert Park
5|Samarkand|Registan-Platz und Seidenstraße in Usbekistan
5|Isfahan|Imam-Platz und „die Hälfte der Welt“ im Iran
5|Ushuaia|Stadt am Ende der Welt in Feuerland
5|Reykjavik;Reykjavík|Hallgrímskirche und Papageitaucher in der Bucht
5|Tromsø;Tromsö|Eismeerkathedrale und Polarlichter
5|Plowdiw;Plovdiv|Römisches Theater und Kulturhauptstadt 2019 in Bulgarien
5|Matera|Höhlenwohnungen in Süditalien
5|Siena|Pferderennen Palio auf der Piazza del Campo
5|Ravenna|Goldene Mosaike und Dantes Grab
5|Coimbra|Uralte Universität in Portugal
5|Leuven;Löwen|Belgische Unistadt und Sitz von Stella Artois
5|Quedlinburg|Harz, Fachwerk und der erste deutsche König Heinrich
5|Wismar|Alter Schwede, Backstein und Nosferatu-Drehort
5|Celle|Heideschloss, Landgestüt und Fachwerk
5|Worms|Nibelungen und Luther vor dem Reichstag 1521
5|Speyer|Kaiserdom und Technikmuseum mit Jumbojet
`),
...api.neu({ cat: "Geografie", t: "k", f: "land-gesucht", g: "land-gesucht", q: "Welches Land ist gesucht? $" }, `
1|Italien|Stiefelform, Pasta und Vatikan mittendrin
1|Spanien|Stierkampf, Paella und Mallorca
1|Japan|Sushi, Samurai und Kirschblüten
1|Schweiz;Die Schweiz|Taschenmesser, Matterhorn und Käse mit Löchern
1|Ägypten|Pyramiden, Nil und Pharaonen
1|Australien|Kängurus, Uluru und Koalas
1|Niederlande;Die Niederlande;Holland|Tulpen, Windmühlen und Deiche
1|Österreich|Schnitzel, Mozartkugeln und Skifahren
1|Frankreich|Baguette, Tour und ein Sechseck auf der Karte
1|Griechenland|Tausende Inseln, Olympia und Zaziki
1|Türkei;Die Türkei|Kappadokien, Tee aus kleinen Gläsern und Döner
1|Schweden|Möbel, Elche und Mittsommer
2|Norwegen|Fjorde, Trolle und die Lofoten
2|Dänemark|Lego, Smørrebrød und Leuchttürme an der Nordsee
2|Finnland|Tausend Seen, Mumins und sehr viele Saunen
2|Island|Geysire, Vulkane und Elfen
1|Irland|Kobolde, Kleeblatt und der heilige Patrick
1|Schottland|Kilt, Whisky und das Monster von Loch Ness
2|Portugal|Korkeichen, Fado und Cristiano Ronaldo
1|Polen|Piroggen, Masuren und ein weißer Adler
2|Tschechien|Knödel, Karlsbad und der kleine Maulwurf
2|Ungarn|Puszta, Plattensee und Paprika
2|Kroatien|Tausend Inseln, Plitvicer Seen und Schachbrett-Trikots
2|Russland|Elf Zeitzonen, Matrjoschkas und Baikalsee
1|USA;Vereinigte Staaten;Amerika|50 Sterne, Yellowstone und Burger
1|Kanada|Ahornsirup, Eishockey und Polizei auf Pferden
1|Mexiko|Mariachi, Tequila und Tag der Toten
1|Brasilien|Samba, Regenwald und Zuckerhut
2|Argentinien|Tango, Steaks und Pampa
2|Peru|Machu Picchu, Lamas und Nazca-Linien
2|Kuba|Rum, Zigarren und alte Autos
2|Jamaika|Reggae, Bobmannschaft und Blue Mountain Kaffee
1|China|Mauer, Pandas und Drachenfeste
1|Indien|Taj Mahal, heilige Kühe und Curry
2|Thailand|Tempel, Tuk-Tuks und Phuket
2|Südkorea|K-Pop, Kimchi und Samsung
2|Vietnam|Reisfelder, Phở-Suppe und die Halong-Bucht
2|Indonesien|Bali, Komodowarane und über 17.000 Inseln
2|Südafrika|Tafelberg, Vuvuzelas und Nelson Mandela
2|Kenia|Massai Mara, Marathonläufer und Safari
2|Marokko|Tajine, Atlasgebirge und Basare
1|Neuseeland|Hobbits, Kiwis und Haka
2|Israel|Totes Meer, Falafel und Tel Aviv
2|Luxemburg|Großherzog, billiges Benzin und EU-Gerichtshof
2|Belgien|Pommes, Pralinen und zwei streitende Sprachgruppen
2|Monaco|Formel 1, Casino und Fürst Albert
2|Vatikanstadt;Vatikan|Papst, Schweizergarde und keine Geburtsklinik
2|Liechtenstein|Vaduz, Briefmarken und ein Fürst in den Alpen
3|Rumänien|Karpaten, Schloss Bran und Donaudelta
3|Bulgarien|Rosenöl, Goldstrand und kyrillische Schrift
3|Albanien|Doppeladler, Hunderttausend Bunker und Skanderbeg
3|Slowenien|See von Bled, Triglav und Postojna-Höhle
3|Slowakei;Die Slowakei|Hohe Tatra und Trennung von 1993
3|Estland|Skype, Singende Revolution und Tallinn
3|Lettland|Riga, Jūrmala und Bernsteinstrände
3|Litauen|Berg der Kreuze und Kurische Nehrung
3|Ukraine;Die Ukraine|Kornkammer Europas, Borschtsch und Karpaten
3|Georgien|Kaukasus, sehr alter Weinbau und Chatschapuri
3|Zypern|Geteilte Insel, Halloumi und Aphrodite
3|Malta|Ritterorden, Valletta und Englisch als Amtssprache
3|Tunesien|Star-Wars-Kulissen, Karthago und Djerba
3|Äthiopien|Lucy, Felsenkirchen und Ursprung des Kaffees
3|Tansania|Kilimandscharo, Serengeti und Sansibar
3|Namibia|Rote Dünen, Wüste und deutsche Straßennamen
3|Madagaskar|Lemuren, Vanille und Baobabs auf einer Insel
3|Nigeria|Bevölkerungsreichstes Land Afrikas, Lagos und Nollywood
3|Ghana|Black Stars, Goldküste und Kakao
3|Kolumbien|Shakira, Smaragde und Kaffee
3|Chile|4300 Kilometer lang und sehr schmal, mit Atacama-Wüste
3|Bolivien|Salzsee von Uyuni und zwei Hauptstädte
3|Ecuador|Galapagos-Inseln, Bananen und die Hauptstadt Quito
3|Venezuela|Höchster Wasserfall der Erde und viel Öl
3|Costa Rica|Kein Militär, viele Faultiere und „Pura Vida“
3|Panama|Kanal, Hut und Janoschs Traumziel
3|Nepal|Mount Everest, Sherpas und eine Flagge ohne Rechteck
3|Bhutan|Bruttonationalglück und Drachenflagge
3|Sri Lanka|Früher Ceylon, viel Tee und Elefanten
3|Malediven;Die Malediven|Atolle, Bungalows im Wasser und steigender Meeresspiegel
3|Philippinen;Die Philippinen|Über 7000 Inseln, Jeepneys und Karaoke
3|Kambodscha|Angkor Wat, auch auf der Flagge
3|Iran;Der Iran|Persische Teppiche, Safran und Teheran
3|Saudi-Arabien|Mekka, Öl und keine dauerhaften Flüsse
3|Jordanien|Felsenstadt Petra und Wadi Rum
3|Libanon;Der Libanon|Zeder auf der Flagge und Beirut
4|Mongolei;Die Mongolei|Jurten, Wüste Gobi und Dschingis Khan
4|Kasachstan|Größter Binnenstaat der Erde und Weltraumbahnhof Baikonur
4|Usbekistan|Samarkand, Seidenstraße und Baumwolle
4|Armenien|Ararat im Wappen, der Berg steht aber in der Türkei
4|Aserbaidschan|Baku, Feuertempel und Formel 1 am Kaspischen Meer
4|San Marino|Älteste Republik der Welt, von Italien umgeben
4|Andorra|Skigebiet und Steuerparadies in den Pyrenäen
4|Montenegro|Bucht von Kotor und schwarzer Berg im Namen
4|Nordmazedonien|Ohridsee, Skopje und Namensstreit mit Griechenland
4|Ruanda|Land der tausend Hügel und Berggorillas
4|Uganda|Quelle des Weißen Nils und Entebbe
4|Senegal|Dakar, Goree-Insel und Fußballer Sadio Mané
4|Botswana|Okavango-Delta und Diamanten
4|Simbabwe|Viktoriafälle und Geldscheine mit Billionen
4|Uruguay|Erster Fußball-Weltmeister und Montevideo
4|Paraguay|Binnenland mit Sprache Guaraní und Asunción
4|Haiti|Teilt sich Hispaniola und war erste schwarze Republik
4|Myanmar|Früher Birma, goldene Pagoden und Inle-See
4|Laos|Einziges Binnenland Südostasiens am Mekong
4|Katar|WM 2022, Al Jazeera und Doha
4|Nordkorea|Pjöngjang, Kim und keine freie Reise
5|Eritrea|Asmara, Rotes Meer und bis 1993 Teil Äthiopiens
5|Dschibuti|Kleines Land am Horn von Afrika mit vielen Militärbasen
5|Lesotho|Königreich, komplett von Südafrika umschlossen
5|Mauritius|Inselstaat mit dem Dodo und einer berühmten blauen Briefmarke
5|Kap Verde;Cabo Verde|Heimat der Sängerin Cesária Évora im Atlantik
5|Suriname|Früher Niederländisch-Guayana in Südamerika
5|Belize|Great Blue Hole und Englisch in Mittelamerika
5|Turkmenistan|Aschgabat und der brennende Krater Darvaza
5|Brunei|Reicher Sultan auf Borneo
5|Osttimor;Timor-Leste|Junger Staat neben Indonesien mit Hauptstadt Dili
5|Nauru|Kleinste Republik der Erde, früher reich durch Phosphat
5|Tonga|Königreich in der Südsee und eingeölter Fahnenträger
5|Kiribati|Inselstaat, der als Erstes ins neue Jahr kommt
`),
...api.neu({ cat: "Geografie", t: "z", f: "nenne-geo", multi: true }, `
1|Frankreich;Österreich;Schweiz;Polen;Tschechien;Dänemark;Niederlande;Belgien;Luxemburg|Nenne ein Nachbarland von Deutschland.|Italien;Ungarn;Schweden
1|Nordsee;Ostsee|Nenne ein Meer, das an Deutschland grenzt.|Mittelmeer;Schwarzes Meer;Rotes Meer
1|Schwarz;Rot;Gold;Gelb|Nenne eine Farbe auf der deutschen Flagge.|Blau;Grün;Weiß
1|Berlin;Hamburg;Bremen|Nenne einen deutschen Stadtstaat.|Köln;München;Dresden
2|Bayern;Baden-Württemberg|Nenne ein Bundesland, das an Österreich grenzt.|Sachsen;Hessen;Thüringen
1|Hessen;Thüringen;Sachsen-Anhalt;Brandenburg;Sachsen;Rheinland-Pfalz;Saarland;Baden-Württemberg;Bayern;Nordrhein-Westfalen;Berlin|Nenne ein deutsches Bundesland ohne Meerzugang.|Niedersachsen;Schleswig-Holstein;Mecklenburg-Vorpommern
2|Sylt;Amrum;Föhr;Borkum;Norderney;Juist;Langeoog;Spiekeroog;Wangerooge;Baltrum;Pellworm;Helgoland;Nordstrand|Nenne eine deutsche Nordseeinsel.|Rügen;Usedom;Fehmarn
2|Rügen;Usedom;Fehmarn;Hiddensee;Poel|Nenne eine deutsche Ostseeinsel.|Sylt;Borkum;Juist
1|Mallorca;Ibiza;Menorca;Formentera|Nenne eine Insel der Balearen.|Teneriffa;Lanzarote;Sardinien
2|Teneriffa;Gran Canaria;Lanzarote;Fuerteventura;La Palma;La Gomera;El Hierro|Nenne eine Kanarische Insel.|Mallorca;Madeira;Korsika
2|Kreta;Rhodos;Korfu;Kos;Santorin;Mykonos;Naxos;Lesbos;Samos;Paros;Zakynthos;Karpathos;Kefalonia;Chios|Nenne eine griechische Insel.|Sizilien;Malta;Elba
2|Portugal;Frankreich;Andorra;Marokko;Gibraltar|Nenne ein Nachbarland von Spanien.|Italien;Algerien;Belgien
2|Schweiz;Österreich;Frankreich;Slowenien;San Marino;Vatikanstadt;Vatikan|Nenne ein Nachbarland von Italien.|Kroatien;Deutschland;Albanien
2|Norwegen;Finnland;Dänemark|Nenne ein Nachbarland von Schweden.|Island;Estland;Polen
1|USA;Guatemala;Belize|Nenne ein Nachbarland von Mexiko.|Kuba;Honduras;Panama
2|Rhein;Inn;Rhone;Aare;Reuss;Limmat;Tessin;Ticino|Nenne einen Fluss, der durch die Schweiz fließt.|Elbe;Seine;Themse
2|Mosel;Main;Neckar;Lahn;Ruhr;Aare;Sieg;Lippe;Nahe;Ahr;Ill;Wupper|Nenne einen Nebenfluss des Rheins.|Isar;Havel;Spree
2|Wien;Budapest;Bratislava;Belgrad|Nenne eine Hauptstadt an der Donau.|Prag;Sofia;Warschau
2|Estland;Lettland;Litauen|Nenne einen der drei baltischen Staaten.|Finnland;Belarus;Moldau
2|Italien;Griechenland;Spanien;Portugal;Türkei;Kroatien;Dänemark;Südkorea|Nenne ein Land, das auf einer Halbinsel liegt.|Schweiz;Tschechien;Ungarn
2|Feldberg;Belchen;Schauinsland;Hornisgrinde|Nenne einen Berg im Schwarzwald.|Brocken;Zugspitze;Fichtelberg
1|Asien;Afrika;Europa;Australien;Antarktis;Nordamerika;Südamerika;Amerika;Ozeanien|Nenne einen Kontinent.|Grönland;Arabien;Skandinavien
1|Pazifik;Atlantik;Indischer Ozean;Arktischer Ozean;Südlicher Ozean;Nordpolarmeer;Südpolarmeer|Nenne einen Ozean.|Mittelmeer;Nordsee;Karibik
2|Alaska;Hawaii|Nenne einen US-Bundesstaat, der nicht an andere Bundesstaaten grenzt.|Florida;Maine;Texas
3|Ägypten;Sudan;Äthiopien;Uganda;Südsudan;Tansania;Ruanda;Burundi;Kenia;Kongo;Eritrea|Nenne ein Land, durch das der Nil oder seine Quellflüsse fließen.|Marokko;Nigeria;Südafrika
3|Nepal;Bhutan;Indien;China;Pakistan|Nenne ein Land im Himalaya.|Thailand;Japan;Iran
3|Chile;Argentinien;Bolivien;Peru;Ecuador;Kolumbien;Venezuela|Nenne ein Land, durch das die Anden verlaufen.|Brasilien;Uruguay;Mexiko
3|Bolivien;Paraguay|Nenne ein Land in Südamerika ohne Küste.|Uruguay;Ecuador;Peru
3|Schweiz;Österreich;Tschechien;Slowakei;Ungarn;Luxemburg;Liechtenstein;Andorra;Serbien;Nordmazedonien;Kosovo;Moldau;Belarus;San Marino;Vatikanstadt|Nenne ein europäisches Land ohne Meerzugang.|Slowenien;Belgien;Litauen
3|Eriesee;Ontariosee;Michigansee;Huronsee;Oberer See|Nenne einen der fünf Großen Seen in Nordamerika.|Titicacasee;Viktoriasee;Bodensee
1|Türkei;Bulgarien;Rumänien;Ukraine;Russland;Georgien|Nenne ein Land am Schwarzen Meer.|Griechenland;Armenien;Ungarn
1|Frankreich;Spanien;Italien;Malta;Griechenland;Türkei;Zypern;Kroatien;Slowenien;Montenegro;Albanien;Syrien;Libanon;Israel;Ägypten;Libyen;Tunesien;Algerien;Marokko;Monaco;Bosnien und Herzegowina|Nenne ein Land am Mittelmeer.|Portugal;Bulgarien;Sudan
3|Ecuador;Kolumbien;Brasilien;Kenia;Uganda;Gabun;Kongo;Somalia;Indonesien;São Tomé und Príncipe;Malediven;Kiribati|Nenne ein Land am Äquator.|Ägypten;Argentinien;Indien
4|Oder;Neiße;Rhein;Inn;Elbe;Donau;Salzach;Our;Mosel;Sauer|Nenne einen Grenzfluss von Deutschland.|Weser;Spree;Isar
4|Aserbaidschan;Iran;Kasachstan;Russland;Turkmenistan|Nenne ein Land am Kaspischen Meer.|Türkei;Georgien;Irak
4|Burundi;Ruanda;Uganda;Tansania;Kenia;Malawi;Sambia;Kongo;Mosambik;Äthiopien|Nenne ein Land am ostafrikanischen Grabenbruch.|Ghana;Tunesien;Senegal
5|Liechtenstein;Usbekistan|Nenne eines der zwei Länder, die nur von Binnenstaaten umgeben sind.|Mongolei;Nepal;Luxemburg
5|Lesotho;San Marino;Vatikanstadt;Vatikan|Nenne ein Land, das ganz von einem einzigen anderen Land umschlossen ist.|Andorra;Monaco;Luxemburg
`),
...api.neu({ cat: "Natur & Tiere", t: "z", f: "nenne-natur", multi: true }, `
1|Pinguin;Strauß;Emu;Kiwi;Nandu;Kasuar;Kakapo|Nenne einen Vogel, der nicht fliegen kann.|Adler;Möwe;Ente
1|Fichte;Tanne;Kiefer;Lärche;Eibe;Douglasie;Zeder;Wacholder;Zypresse|Nenne einen Nadelbaum.|Eiche;Birke;Ahorn
1|Buche;Eiche;Birke;Ahorn;Linde;Kastanie;Esche;Weide;Pappel;Ulme;Erle;Platane;Walnuss|Nenne einen Laubbaum.|Fichte;Kiefer;Tanne
2|Igel;Fledermaus;Siebenschläfer;Haselmaus;Hamster;Murmeltier;Feldhamster;Ziesel;Gartenschläfer|Nenne ein Säugetier, das Winterschlaf hält.|Reh;Fuchs;Hase
2|Känguru;Koala;Wombat;Opossum;Wallaby;Beutelteufel;Tasmanischer Teufel;Quokka;Beutelratte|Nenne ein Beuteltier.|Schnabeltier;Panda;Waschbär
2|Schnabeltier;Ameisenigel;Schnabeligel|Nenne ein Säugetier, das Eier legt.|Koala;Wal;Fledermaus
2|Fliegenpilz;Knollenblätterpilz;Grüner Knollenblätterpilz;Pantherpilz;Satansröhrling;Kahler Krempling;Giftlorchel;Spitzgebuckelter Raukopf;Karbolchampignon|Nenne einen giftigen Pilz.|Pfifferling;Steinpilz;Marone
1|Steinpilz;Pfifferling;Champignon;Marone;Maronenröhrling;Shiitake;Austernpilz;Parasol;Butterpilz;Morchel;Trüffel;Birkenpilz;Rotkappe|Nenne einen Speisepilz.|Fliegenpilz;Pantherpilz;Satansröhrling
2|Bergkristall;Rubin;Saphir;Smaragd;Diamant;Topas;Amethyst;Opal;Aquamarin;Türkis;Granat;Turmalin;Jade|Nenne einen Edelstein.|Kreide;Kohle;Marmor
2|Adler;Bussard;Falke;Habicht;Milan;Geier;Sperber;Turmfalke;Mäusebussard;Seeadler|Nenne einen Greifvogel.|Kranich;Specht;Rabe
2|Schwalbe;Storch;Kranich;Kuckuck;Star;Nachtigall;Mauersegler;Wildgans;Weißstorch;Rauchschwalbe|Nenne einen Zugvogel aus Deutschland.|Spatz;Elster;Uhu
2|Schneeglöckchen;Krokus;Tulpe;Narzisse;Osterglocke;Märzenbecher;Winterling;Hyazinthe;Primel;Leberblümchen|Nenne eine Blume, die im Frühling als eine der ersten blüht.|Sonnenblume;Aster;Dahlie
1|Pudel;Dackel;Labrador;Schäferhund;Boxer;Dogge;Mops;Beagle;Husky;Rottweiler;Dalmatiner;Terrier;Chihuahua;Golden Retriever;Collie;Bernhardiner;Schnauzer;Spitz;Cocker Spaniel;Border Collie|Nenne eine Hunderasse.|Haflinger;Siam;Perser
2|Siam;Siamkatze;Perser;Perserkatze;Maine Coon;Bengal;Ragdoll;Britisch Kurzhaar;Sphynx;Norwegische Waldkatze;Angora;Birma|Nenne eine Katzenrasse.|Beagle;Haflinger;Mops
2|Haflinger;Araber;Hannoveraner;Shetlandpony;Isländer;Islandpferd;Friese;Trakehner;Lipizzaner;Holsteiner;Fjordpferd;Quarter Horse;Oldenburger;Westfale;Mustang|Nenne eine Pferderasse.|Beagle;Perser;Angus
2|Forelle;Hecht;Karpfen;Zander;Barsch;Wels;Aal;Schleie;Rotauge;Stör;Äsche;Lachs|Nenne einen Süßwasserfisch.|Hering;Makrele;Thunfisch
1|Tyrannosaurus Rex;T-Rex;Triceratops;Stegosaurus;Velociraptor;Diplodocus;Brachiosaurus;Brontosaurus;Iguanodon;Ankylosaurus;Spinosaurus;Allosaurus;Tyrannosaurus|Nenne einen Dinosaurier.|Mammut;Dodo;Säbelzahntiger
3|Dodo;Mammut;Wollmammut;Säbelzahntiger;Beutelwolf;Riesenalk;Wandertaube;Auerochse;Höhlenbär;Stellers Seekuh;Quagga;Tasmanischer Tiger;Moa|Nenne ein ausgestorbenes Tier, das kein Dinosaurier ist.|Wisent;Panda;Kondor
3|Oktopus;Krake;Kalmar;Sepia;Nautilus;Tintenfisch|Nenne einen Kopffüßer.|Qualle;Seestern;Muschel
3|Kreuzotter;Aspisviper|Nenne eine Giftschlange, die in Deutschland lebt.|Ringelnatter;Kobra;Python
4|Tollkirsche;Eisenhut;Fingerhut;Maiglöckchen;Herbstzeitlose;Eibe;Goldregen;Oleander;Engelstrompete;Schierling;Bilsenkraut|Nenne eine giftige Pflanze.|Löwenzahn;Gänseblümchen;Kamille
4|Granit;Basalt;Gneis;Sandstein;Kalkstein;Marmor;Schiefer;Bims;Bimsstein;Porphyr;Obsidian|Nenne ein Gestein.|Bernstein;Perle;Stahl
5|Gibbon;Siamang;Orang-Utan;Gorilla;Schimpanse;Bonobo;Mensch|Nenne eine Menschenaffen- oder Gibbonart.|Pavian;Mandrill;Lemur
`),
...api.neu({ cat: "Wissenschaft", t: "z", f: "nenne-wissen", multi: true }, `
1|Merkur;Venus;Mars;Erde;Jupiter;Saturn;Uranus;Neptun|Nenne einen Planeten unseres Sonnensystems.|Pluto;Titan;Sirius
2|Jupiter;Saturn;Uranus;Neptun|Nenne einen Gasplaneten.|Mars;Venus;Merkur
2|Merkur;Venus|Nenne einen Planeten ohne Mond.|Mars;Erde;Neptun
2|Helium;Neon;Argon;Krypton;Xenon;Radon|Nenne ein Edelgas.|Sauerstoff;Stickstoff;Chlor
2|Gold;Silber;Platin;Palladium;Rhodium|Nenne ein Edelmetall.|Eisen;Zink;Aluminium
2|Sauerstoff;Stickstoff;Argon;Kohlendioxid;CO2;Helium;Neon|Nenne ein Gas, das in der Luft vorkommt.|Eisen;Schwefel;Natrium
2|A;B;AB;0;Null|Nenne eine Blutgruppe.|C;D;Z
1|Herz;Lunge;Leber;Niere;Magen;Darm;Milz;Bauchspeicheldrüse;Gehirn;Blase;Haut|Nenne ein Organ des Menschen.|Elle;Kniescheibe;Rippe
2|Hammer;Amboss;Steigbügel|Nenne einen der drei kleinsten Knochen des Menschen.|Speiche;Elle;Atlas
2|Vitamin C;Vitamin D;Vitamin A;Vitamin E;Vitamin K;Vitamin B;B12;A;B;C;D;E;K|Nenne ein Vitamin.|Eisen;Magnesium;Kalzium
1|Sehen;Hören;Riechen;Schmecken;Tasten;Fühlen|Nenne einen der fünf Sinne.|Denken;Schlafen;Atmen
2|Fest;Flüssig;Gasförmig;Plasma|Nenne einen Aggregatzustand.|Weich;Salzig;Hell
3|Quecksilber;Brom|Nenne ein Element, das bei Zimmertemperatur flüssig ist.|Eisen;Chlor;Kohlenstoff
3|Io;Europa;Ganymed;Kallisto|Nenne einen der vier großen Jupitermonde.|Titan;Triton;Phobos
3|Eisen;Nickel;Kobalt;Cobalt|Nenne ein Metall, das magnetisch ist.|Kupfer;Aluminium;Gold
3|Eisen;Kalzium;Magnesium;Zink;Jod;Kalium;Natrium;Selen;Phosphor;Calcium|Nenne einen Mineralstoff, den der Körper braucht.|Blei;Arsen;Quecksilber
4|Phobos;Deimos|Nenne einen der zwei Marsmonde.|Titan;Europa;Charon
4|Lithium;Natrium;Kalium;Rubidium;Caesium;Cäsium;Francium|Nenne ein Alkalimetall.|Eisen;Kupfer;Magnesium
4|Fluor;Chlor;Brom;Iod;Jod;Astat|Nenne ein Halogen.|Sauerstoff;Helium;Schwefel
5|Pluto;Ceres;Eris;Haumea;Makemake|Nenne einen Zwergplaneten.|Titan;Merkur;Triton
5|Up;Down;Charm;Strange;Top;Bottom|Nenne eine Quark-Sorte.|Elektron;Photon;Neutron
`),
...api.neu({ cat: "Geschichte", t: "z", f: "nenne-geschichte", multi: true }, `
1|Konrad Adenauer;Adenauer;Ludwig Erhard;Erhard;Kiesinger;Kurt Georg Kiesinger;Willy Brandt;Brandt;Helmut Schmidt;Schmidt;Helmut Kohl;Kohl;Gerhard Schröder;Schröder;Angela Merkel;Merkel;Olaf Scholz;Scholz;Friedrich Merz;Merz|Nenne einen Bundeskanzler oder eine Bundeskanzlerin.|Theodor Heuss;Joachim Gauck;Franz Josef Strauß
2|Willy Brandt;Brandt;Helmut Schmidt;Schmidt;Gerhard Schröder;Schröder;Olaf Scholz;Scholz|Nenne einen Bundeskanzler der SPD.|Helmut Kohl;Ludwig Erhard;Konrad Adenauer
1|USA;Großbritannien;Frankreich;Sowjetunion;UdSSR;England;Russland|Nenne eine der vier Siegermächte nach 1945.|Italien;Polen;Kanada
1|John;Paul;George;Ringo;John Lennon;Paul McCartney;George Harrison;Ringo Starr;Lennon;McCartney;Harrison;Starr|Nenne einen der vier Beatles.|Mick Jagger;Freddie Mercury;Elton John
2|Washington;George Washington;Jefferson;Thomas Jefferson;Roosevelt;Theodore Roosevelt;Lincoln;Abraham Lincoln|Nenne einen US-Präsidenten, dessen Kopf am Mount Rushmore zu sehen ist.|John F. Kennedy;Barack Obama;Benjamin Franklin
2|Lincoln;Abraham Lincoln;Kennedy;John F. Kennedy;Garfield;McKinley|Nenne einen US-Präsidenten, der ermordet wurde.|Richard Nixon;Ronald Reagan;Jimmy Carter
2|Azteken;Maya;Inka;Olmeken;Tolteken|Nenne ein altes Hochkulturvolk aus Amerika.|Sumerer;Kelten;Wikinger
2|Kinder;Küche;Kirche|Nenne eines der drei K, auf die Frauen früher beschränkt wurden.|Kaffee;Kunst;Karriere
2|Theodor Heuss;Heuss;Heinrich Lübke;Lübke;Gustav Heinemann;Heinemann;Walter Scheel;Scheel;Karl Carstens;Carstens;Richard von Weizsäcker;Weizsäcker;Roman Herzog;Herzog;Johannes Rau;Rau;Horst Köhler;Köhler;Christian Wulff;Wulff;Joachim Gauck;Gauck;Frank-Walter Steinmeier;Steinmeier|Nenne einen deutschen Bundespräsidenten.|Konrad Adenauer;Willy Brandt;Wolfgang Schäuble
3|Pyramiden von Gizeh;Pyramiden;Hängende Gärten der Semiramis;Hängende Gärten;Koloss von Rhodos;Leuchtturm von Alexandria;Tempel der Artemis;Zeus-Statue;Zeusstatue;Mausoleum von Halikarnassos|Nenne eines der sieben Weltwunder der Antike.|Kolosseum;Chinesische Mauer;Akropolis
3|Katharina von Aragón;Anne Boleyn;Jane Seymour;Anna von Kleve;Catherine Howard;Catherine Parr;Boleyn;Seymour|Nenne eine der sechs Frauen von Heinrich VIII.|Maria Stuart;Elisabeth I.;Queen Victoria
4|Romulus;Remus|Nenne einen der sagenhaften Gründer Roms.|Nero;Zeus;Hannibal
4|Franken;Sachsen;Goten;Vandalen;Alemannen;Langobarden;Westgoten;Ostgoten;Cherusker;Burgunder;Friesen;Angeln;Bajuwaren|Nenne einen germanischen Stamm.|Hunnen;Etrusker;Kelten
5|Cäsar;Caesar;Pompeius;Crassus|Nenne einen Mann aus dem ersten römischen Triumvirat.|Nero;Augustus;Cicero
`),
...api.neu({ cat: "Sport", t: "z", f: "nenne-sport", multi: true }, `
1|1954;1974;1990;2014|Nenne ein Jahr, in dem Deutschland Fußball-Weltmeister der Männer wurde.|1966;1986;2002
1|Brasilien;Deutschland;Italien;Argentinien;Frankreich;Uruguay;England;Spanien|Nenne ein Land, das schon Fußball-Weltmeister der Männer war.|Niederlande;Portugal;Belgien
1|Wimbledon;US Open;French Open;Australian Open|Nenne ein Grand-Slam-Turnier im Tennis.|Masters von Rom;ATP Halle;Indian Wells
2|Brust;Rücken;Kraul;Delfin;Schmetterling;Freistil;Brustschwimmen;Kraulen;Rückenschwimmen|Nenne einen Schwimmstil.|Fosbury;Axel;Telemark
2|Reck;Barren;Ringe;Pauschenpferd;Boden;Sprung;Schwebebalken;Stufenbarren;Seitpferd|Nenne ein Gerät im Kunstturnen.|Hürde;Trampolin;Keule
2|Oberstdorf;Garmisch-Partenkirchen;Garmisch;Innsbruck;Bischofshofen|Nenne einen Ort der Vierschanzentournee.|Willingen;Klingenthal;Planica
2|Speerwurf;Speer;Diskuswurf;Diskus;Hammerwurf;Hammer;Kugelstoßen;Kugel|Nenne eine Wurf- oder Stoßdisziplin der Leichtathletik.|Weitsprung;Hürdenlauf;Curling
2|Florett;Degen;Säbel|Nenne eine Waffe beim Sportfechten.|Dolch;Lanze;Machete
2|Basketball;Volleyball;Handball;Rugby;Korbball;Beachvolleyball;Baseball|Nenne eine Ballsportart, bei der man den Ball mit der Hand spielt.|Fußball;Polo;Billard
2|Rodeln;Bob;Skeleton;Bobfahren|Nenne eine Sportart im Eiskanal.|Biathlon;Curling;Skispringen
2|Dame;Läufer;Turm;Springer;Bauer;König|Nenne eine Schachfigur.|Joker;Ass;Bube
3|Dreisprung;Weitsprung;Hochsprung;Stabhochsprung|Nenne eine Sprungdisziplin der Leichtathletik.|Turmspringen;Skispringen;Pferdsprung
3|Axel;Lutz;Salchow;Rittberger;Toeloop;Flip|Nenne einen Sprung aus dem Eiskunstlauf.|Telemark;Fosbury;Butterfly
4|München;Garmisch-Partenkirchen;Garmisch;Berlin;Kiel|Nenne einen deutschen Ort, in dem Olympische Spiele stattfanden.|Hamburg;Leipzig;Köln
5|Mailand-Sanremo;Mailand–Sanremo;Flandern-Rundfahrt;Paris-Roubaix;Paris–Roubaix;Lüttich-Bastogne-Lüttich;Lüttich–Bastogne–Lüttich;Lombardei-Rundfahrt|Nenne eines der fünf Monumente des Radsports.|Tour de Suisse;Giro d’Italia;Vuelta
`),
...api.neu({ cat: "Film & Musik", t: "z", f: "nenne-film", multi: true }, `
1|Gitarre;Geige;Bass;Cello;Harfe;Kontrabass;Bratsche;Banjo;Ukulele;Laute;Mandoline;Violine;E-Gitarre;Zither|Nenne ein Instrument mit Saiten.|Trompete;Flöte;Trommel
2|Trompete;Posaune;Tuba;Waldhorn;Horn;Flügelhorn;Kornett|Nenne ein Blechblasinstrument.|Klarinette;Oboe;Harfe
2|Klarinette;Oboe;Fagott;Querflöte;Blockflöte;Saxofon;Saxophon;Flöte|Nenne ein Holzblasinstrument.|Trompete;Tuba;Geige
2|Sean Connery;Connery;Roger Moore;Moore;Pierce Brosnan;Brosnan;Daniel Craig;Craig;Timothy Dalton;Dalton;George Lazenby;Lazenby|Nenne einen Schauspieler, der James Bond spielte.|Tom Cruise;Hugh Grant;Matt Damon
1|Gryffindor;Slytherin;Ravenclaw;Hufflepuff|Nenne ein Haus von Hogwarts.|Durmstrang;Hogsmeade;Askaban
2|Rachel;Monica;Phoebe;Ross;Chandler;Joey|Nenne eine Hauptfigur aus „Friends“.|Penny;Barney;Alan
2|Scary;Sporty;Baby;Ginger;Posh;Victoria Beckham;Geri;Mel B;Mel C;Emma;Victoria;Geri Halliwell;Melanie C;Emma Bunton|Nenne ein Spice Girl.|Britney;Kylie;Madonna
2|Bill Kaulitz;Tom Kaulitz;Bill;Tom;Georg;Gustav;Georg Listing;Gustav Schäfer|Nenne ein Mitglied von Tokio Hotel.|Campino;Farin Urlaub;Bela B
2|Farin Urlaub;Bela B;Rodrigo González;Rod;Bela;Farin;Rod González;Rodrigo Gonzalez;Bela B.|Nenne ein Mitglied der Band Die Ärzte.|Campino;Till Lindemann;Tom Kaulitz
2|Abba;Roxette;Ace of Base;Europe;Avicii;Swedish House Mafia;The Cardigans;Mando Diao;Zara Larsson;Robyn;Loreen;Måns Zelmerlöw|Nenne eine Band oder einen Star aus Schweden.|A-ha;Björk;U2
3|Agnetha;Björn;Benny;Anni-Frid;Frida;Agnetha Fältskog;Björn Ulvaeus;Benny Andersson;Anni-Frid Lyngstad|Nenne ein Mitglied von ABBA.|Per;Marie;Magne
3|Nicole;Lena;Lena Meyer-Landrut|Nenne eine Siegerin des ESC für Deutschland.|Katja Ebstein;Joy Fleming;Mary Roos
3|Peter Venkman;Ray Stantz;Egon Spengler;Winston Zeddemore;Venkman;Stantz;Spengler;Zeddemore|Nenne einen der vier Original-Ghostbusters.|Marty McFly;John McClane;Ellen Ripley
4|Sopran;Alt;Tenor;Bass;Mezzosopran;Bariton|Nenne eine Stimmlage beim Singen.|Adagio;Oktave;Duett
4|Rheingold;Das Rheingold;Walküre;Die Walküre;Siegfried;Götterdämmerung|Nenne eine Oper aus Wagners „Ring des Nibelungen“.|Tannhäuser;Lohengrin;Parsifal
5|Dvořák;Smetana;Antonín Dvořák;Bedřich Smetana;Dvorak;Leoš Janáček;Janáček;Janacek;Martinu;Martinů|Nenne einen tschechischen Komponisten.|Chopin;Liszt;Sibelius
`),
...api.neu({ cat: "Essen & Trinken", t: "z", f: "nenne-essen", multi: true }, `
1|Kartoffel;Karotte;Möhre;Radieschen;Rettich;Rote Bete;Süßkartoffel;Pastinake;Zwiebel;Kohlrabi;Sellerie;Ingwer;Steckrübe;Schwarzwurzel;Spargel;Rübe;Meerrettich|Nenne ein Gemüse, das unter der Erde wächst.|Tomate;Gurke;Kürbis
1|Orange;Zitrone;Limette;Mandarine;Grapefruit;Pomelo;Clementine;Kumquat;Bergamotte|Nenne eine Zitrusfrucht.|Ananas;Mango;Kiwi
2|Kirsche;Pflaume;Pfirsich;Aprikose;Nektarine;Mirabelle;Olive;Zwetschge;Mango;Dattel;Avocado|Nenne ein Steinobst.|Apfel;Birne;Banane
1|Weizen;Roggen;Hafer;Gerste;Dinkel;Mais;Reis;Hirse;Emmer;Einkorn|Nenne eine Getreideart.|Linse;Kartoffel;Raps
1|Gouda;Camembert;Emmentaler;Parmesan;Mozzarella;Feta;Brie;Edamer;Cheddar;Gorgonzola;Tilsiter;Harzer;Harzer Roller;Ricotta;Limburger;Bergkäse;Roquefort;Leerdammer|Nenne eine Käsesorte.|Salami;Tofu;Schmand
1|Spaghetti;Penne;Fusilli;Tagliatelle;Farfalle;Rigatoni;Makkaroni;Lasagne;Ravioli;Tortellini;Linguine;Cannelloni;Bandnudeln|Nenne eine Nudelsorte.|Ciabatta;Risotto;Polenta
1|Pfeffer;Salz;Paprika;Zimt;Curry;Kümmel;Muskat;Nelke;Nelken;Oregano;Thymian;Basilikum;Ingwer;Kurkuma;Safran;Vanille;Chili;Kreuzkümmel;Koriander;Anis;Rosmarin;Majoran;Kardamom|Nenne ein Gewürz.|Quark;Hefe;Grieß
2|Linse;Linsen;Bohne;Bohnen;Erbse;Erbsen;Kichererbse;Kichererbsen;Sojabohne;Soja;Erdnuss;Lupine|Nenne eine Hülsenfrucht.|Walnuss;Mais;Spinat
2|Riesling;Müller-Thurgau;Silvaner;Grauburgunder;Weißburgunder;Chardonnay;Sauvignon Blanc;Gewürztraminer;Pinot Grigio;Grüner Veltliner;Rivaner|Nenne eine Weißweinsorte.|Merlot;Spätburgunder;Dornfelder
2|Merlot;Spätburgunder;Dornfelder;Trollinger;Cabernet Sauvignon;Pinot Noir;Shiraz;Syrah;Lemberger;Portugieser;Tempranillo;Primitivo;Malbec|Nenne eine Rotweinsorte.|Riesling;Silvaner;Chardonnay
1|Süß;Sauer;Salzig;Bitter;Umami|Nenne eine Geschmacksrichtung, die die Zunge erkennt.|Trocken;Knusprig;Rauchig
2|Rum;Limette;Minze;Zucker;Rohrzucker;Soda;Sodawasser;Limettensaft;weißer Rum|Nenne eine Zutat im Mojito.|Wodka;Sahne;Tonic
2|Basilikum;Pinienkerne;Parmesan;Olivenöl;Knoblauch;Salz;Pecorino|Nenne eine Zutat in Pesto Genovese.|Petersilie;Tomaten;Sahne
3|Wodka;Limettensaft;Limette;Cranberrysaft;Cranberry;Triple Sec;Cointreau;Orangenlikör|Nenne eine Zutat im Cosmopolitan.|Rum;Kaffee;Sahne
3|Eier;Ei;Guanciale;Speck;Pecorino;Pfeffer;Parmesan;Spaghetti;Pancetta|Nenne eine Zutat in echten Spaghetti Carbonara.|Sahne;Zwiebeln;Pilze
4|Gin;Campari;Wermut;Roter Wermut;Vermouth|Nenne eine der drei Zutaten im Negroni.|Wodka;Aperol;Tequila
4|Burgund;Bordeaux;Champagne;Elsass;Loire;Provence;Beaujolais;Languedoc;Rhone;Rhône|Nenne ein Weinbaugebiet in Frankreich.|Rioja;Toskana;Rheingau
`),
...api.neu({ cat: "Sprache & Logik", t: "z", f: "nenne-sprache", multi: true }, `
1|Der;Die;Das|Nenne einen bestimmten Artikel im Deutschen.|Ein;Und;Mit
1|A;E;I;O;U|Nenne einen Vokal.|K;T;S
2|Nominativ;Genitiv;Dativ;Akkusativ|Nenne einen der vier deutschen Fälle.|Präsens;Imperativ;Plural
2|Präsens;Präteritum;Perfekt;Plusquamperfekt;Futur;Futur I;Futur II;Imperfekt|Nenne eine Zeitform im Deutschen.|Dativ;Konjunktiv;Partizip
2|Und;Oder;Aber;Denn;Weil;Dass;Wenn;Obwohl;Sondern;Während;Bevor;Nachdem;Damit;Falls;Doch;Als;Ob|Nenne eine Konjunktion, also ein Bindewort.|Haus;Schnell;Unter
2|2;3;5;7;zwei;drei;fünf;sieben|Nenne eine einstellige Primzahl.|1;4;9
2|11;13;17;19|Nenne eine Primzahl zwischen 10 und 20.|12;15;18
2|16;25;36;49;64;81|Nenne eine Quadratzahl zwischen 10 und 99.|20;48;75
2|Quadrat;Rechteck;Raute;Trapez;Parallelogramm;Drachenviereck;Rhombus|Nenne eine Art von Viereck.|Ellipse;Pyramide;Zylinder
2|Kugel;Würfel;Quader;Zylinder;Kegel;Pyramide;Prisma;Tetraeder|Nenne einen geometrischen Körper.|Kreis;Quadrat;Strecke
3|Spanisch;Italienisch;Französisch;Portugiesisch;Rumänisch;Katalanisch;Rätoromanisch;Galicisch;Okzitanisch;Sardisch|Nenne eine romanische Sprache.|Polnisch;Schwedisch;Ungarisch
3|Polnisch;Russisch;Tschechisch;Slowakisch;Kroatisch;Serbisch;Bulgarisch;Ukrainisch;Slowenisch;Sorbisch;Belarussisch|Nenne eine slawische Sprache.|Finnisch;Rumänisch;Litauisch
3|28;29;30;31|Nenne eine mögliche Anzahl von Tagen in einem Monat.|27;32;26
4|Finnisch;Ungarisch;Estnisch;Samisch|Nenne eine Sprache, die mit Finnisch verwandt ist oder Finnisch selbst.|Schwedisch;Lettisch;Russisch
4|6;28|Nenne eine vollkommene Zahl unter 100.|10;12;36
5|Sorbisch;Dänisch;Friesisch;Romanes;Niederdeutsch;Plattdeutsch;Nordfriesisch;Saterfriesisch;Romani|Nenne eine anerkannte Minderheiten- oder Regionalsprache in Deutschland.|Polnisch;Türkisch;Bairisch
`),
...api.neu({ cat: "Technik & Games", t: "z", f: "nenne-technik", multi: true }, `
1|BMW;Mercedes;Mercedes-Benz;Audi;VW;Volkswagen;Porsche;Opel;Smart|Nenne eine deutsche Automarke.|Renault;Volvo;Fiat
2|Toyota;Honda;Mazda;Nissan;Mitsubishi;Suzuki;Subaru;Lexus;Daihatsu;Isuzu|Nenne eine japanische Automarke.|Kia;Hyundai;Skoda
2|Fiat;Ferrari;Lamborghini;Maserati;Alfa Romeo;Lancia|Nenne eine italienische Automarke.|Seat;Peugeot;Jaguar
2|Renault;Peugeot;Citroën;Citroen;Bugatti;Alpine;DS|Nenne eine französische Automarke.|Seat;Fiat;Dacia
1|Chrome;Google Chrome;Firefox;Safari;Edge;Opera;Internet Explorer;Brave;Microsoft Edge|Nenne einen Internet-Browser.|Outlook;Excel;Android
2|Windows;Linux;macOS;Android;iOS;Mac OS;Ubuntu|Nenne ein Betriebssystem.|Word;Google;Chrome
2|Python;Java;JavaScript;C;C++;PHP;C#;Ruby;Swift;Kotlin;Rust;Go;Pascal;BASIC;Scratch;TypeScript|Nenne eine Programmiersprache.|Excel;Photoshop;Bluetooth
2|Sonne;Wind;Wasser;Biomasse;Erdwärme;Windkraft;Solarenergie;Wasserkraft;Geothermie;Sonnenenergie;Biogas|Nenne eine erneuerbare Energiequelle.|Kohle;Erdöl;Uran
2|Blinky;Pinky;Inky;Clyde|Nenne einen der vier Geister aus Pac-Man.|Boo;Casper;Slimer
2|Schaf;Schafe;Wolle;Holz;Lehm;Erz;Weizen;Getreide|Nenne einen Rohstoff im Spiel Catan.|Gold;Öl;Fisch
2|Bisasam;Glumanda;Schiggy|Nenne ein Start-Pokémon der ersten Generation.|Pikachu;Mauzi;Evoli
3|Raphael;Donatello;Leonardo;Michelangelo|Nenne einen der vier Ninja Turtles.|Splinter;Shredder;Picasso
4|Boeing;Airbus;Embraer;Bombardier;Lockheed;McDonnell Douglas;Cessna;Antonow;Tupolew;Dornier;Junkers|Nenne einen Hersteller von Flugzeugen.|Siemens;Ducati;Scania
3|Enigma;Lorenz;Lorenz-Maschine|Nenne eine deutsche Verschlüsselungsmaschine aus dem Zweiten Weltkrieg.|Colossus;Eniac;Zeppelin
`),
...api.neu({ cat: "Comics & Märchen", t: "z", f: "nenne-comic", multi: true }, `
1|Tick;Trick;Track|Nenne einen Neffen von Donald Duck.|Gustav;Daniel;Goofy
1|Esel;Hund;Katze;Hahn|Nenne ein Tier der Bremer Stadtmusikanten.|Wolf;Fuchs;Gans
2|Flash;Batman;Superman;Wonder Woman;Aquaman;Cyborg;Green Lantern|Nenne ein Mitglied der Justice League.|Iron Man;Thor;Hulk
2|Iron Man;Thor;Hulk;Captain America;Black Widow;Hawkeye|Nenne einen der ersten sechs Film-Avengers.|Batman;Deadpool;Flash
2|Gold;Weihrauch;Myrrhe|Nenne ein Geschenk der Heiligen Drei Könige.|Silber;Honig;Zimt
1|Caspar;Melchior;Balthasar;Kaspar;Balthazar|Nenne einen der Heiligen Drei Könige.|Moses;Petrus;Josef
2|Matthäus;Markus;Lukas;Johannes|Nenne einen der vier Evangelisten.|Petrus;Paulus;Judas
2|Hochmut;Stolz;Geiz;Habgier;Wollust;Zorn;Völlerei;Neid;Trägheit;Faulheit|Nenne eine der sieben Todsünden.|Lüge;Diebstahl;Eile
2|Athos;Porthos;Aramis|Nenne einen der drei Musketiere.|Richelieu;Quasimodo;Monte Christo
2|Justus;Peter;Bob;Justus Jonas;Peter Shaw;Bob Andrews|Nenne einen der drei Fragezeichen.|Tim;Karl;Klößchen
2|Tim;Karl;Klößchen;Gaby|Nenne ein Mitglied von TKKG.|Justus;Peter;Bob
3|Zeus;Hera;Poseidon;Athene;Apollon;Apollo;Artemis;Aphrodite;Ares;Hermes;Hephaistos;Demeter;Dionysos;Hestia;Hades|Nenne einen Gott oder eine Göttin aus dem griechischen Olymp.|Jupiter;Odin;Osiris
3|Odin;Thor;Loki;Freya;Freyja;Balder;Baldur;Tyr;Heimdall;Frigg;Freyr|Nenne einen Gott aus der nordischen Sage.|Zeus;Mars;Anubis
3|Ra;Re;Osiris;Isis;Anubis;Horus;Seth;Bastet;Thot;Hathor;Aton;Amun|Nenne einen Gott der alten Ägypter.|Hermes;Shiva;Loki
3|Sleepy;Chef;Brummbär;Happy;Pimpel;Hatschi;Seppl;Schlafmütz;Schlafmütze|Nenne einen der sieben Zwerge aus Disneys „Schneewittchen“.|Rumpel;Gimli;Muck
4|Petrus;Andreas;Jakobus;Johannes;Philippus;Bartholomäus;Thomas;Matthäus;Thaddäus;Simon;Judas;Judas Iskariot|Nenne einen der zwölf Apostel.|Moses;Lukas;Noah
5|Klotho;Lachesis;Atropos|Nenne eine der drei griechischen Schicksalsgöttinnen.|Medusa;Hera;Kassandra
`),
];
