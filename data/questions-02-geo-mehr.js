// Geografie: Städte, Bundesländer, US-Staaten, Wahrzeichen, Flüsse, Berge, Inseln und Schätzfragen.
const BL = ["Baden-Württemberg", "Bayern", "Berlin", "Brandenburg", "Bremen", "Hamburg", "Hessen", "Mecklenburg-Vorpommern", "Niedersachsen", "Nordrhein-Westfalen", "Rheinland-Pfalz", "Saarland", "Sachsen", "Sachsen-Anhalt", "Schleswig-Holstein", "Thüringen"];
const BLHS = "Stuttgart München Berlin Potsdam Bremen Hamburg Wiesbaden Schwerin Hannover Düsseldorf Mainz Saarbrücken Dresden Magdeburg Kiel Erfurt".split(" ");
// Stadt|Bundesland-Kürzel-Index (0 BW,1 BY,2 BE,3 BB,4 HB,5 HH,6 HE,7 MV,8 NI,9 NW,10 RP,11 SL,12 SN,13 ST,14 SH,15 TH)
const STAEDTE = `
Augsburg|1|2
Nürnberg|1|1
Regensburg|1|2
Würzburg|1|2
Ingolstadt|1|3
Passau|1|3
Bamberg|1|3
Bayreuth|1|3
Karlsruhe|0|1
Mannheim|0|1
Freiburg im Breisgau|0|2
Heidelberg|0|1
Ulm|0|2
Tübingen|0|2
Konstanz|0|3
Pforzheim|0|3
Köln|9|1
Dortmund|9|1
Essen|9|1
Bonn|9|1
Münster|9|2
Bielefeld|9|2
Aachen|9|2
Duisburg|9|2
Bochum|9|2
Wuppertal|9|2
Gelsenkirchen|9|3
Frankfurt am Main|6|1
Kassel|6|2
Darmstadt|6|2
Offenbach am Main|6|3
Marburg|6|3
Fulda|6|3
Leipzig|12|1
Chemnitz|12|2
Görlitz|12|3
Zwickau|12|3
Rostock|7|1
Greifswald|7|3
Stralsund|7|3
Wismar|7|3
Lübeck|14|1
Flensburg|14|2
Husum|14|3
Braunschweig|8|2
Oldenburg|8|2
Osnabrück|8|2
Göttingen|8|2
Wolfsburg|8|1
Hildesheim|8|3
Koblenz|10|2
Trier|10|2
Ludwigshafen am Rhein|10|2
Kaiserslautern|10|3
Halle (Saale)|13|2
Dessau-Roßlau|13|3
Wittenberg|13|3
Jena|15|2
Weimar|15|2
Gera|15|3
Eisenach|15|3
Cottbus|3|2
Frankfurt (Oder)|3|3
Bremerhaven|4|2
Neunkirchen|11|3
Saarlouis|11|3
`;
const US = `
Alabama|Montgomery
Alaska|Juneau
Arizona|Phoenix
Arkansas|Little Rock
Kalifornien|Sacramento
Colorado|Denver
Connecticut|Hartford
Delaware|Dover
Florida|Tallahassee
Georgia|Atlanta
Hawaii|Honolulu
Idaho|Boise
Illinois|Springfield
Indiana|Indianapolis
Iowa|Des Moines
Kansas|Topeka
Kentucky|Frankfort
Louisiana|Baton Rouge
Maine|Augusta
Maryland|Annapolis
Massachusetts|Boston
Michigan|Lansing
Minnesota|Saint Paul
Mississippi|Jackson
Missouri|Jefferson City
Montana|Helena
Nebraska|Lincoln
Nevada|Carson City
New Hampshire|Concord
New Jersey|Trenton
New Mexico|Santa Fe
New York|Albany
North Carolina|Raleigh
North Dakota|Bismarck
Ohio|Columbus
Oklahoma|Oklahoma City
Oregon|Salem
Pennsylvania|Harrisburg
Rhode Island|Providence
South Carolina|Columbia
South Dakota|Pierre
Tennessee|Nashville
Texas|Austin
Utah|Salt Lake City
Vermont|Montpelier
Virginia|Richmond
Washington|Olympia
West Virginia|Charleston
Wisconsin|Madison
Wyoming|Cheyenne
`;
const US_EASY = new Set(["Kalifornien", "Texas", "Florida", "New York", "Hawaii", "Alaska", "Colorado", "Georgia", "Nevada", "Arizona", "Massachusetts", "Washington"]);
// Wahrzeichen|Stadt|Land
const WZ = `
der Eiffelturm|Paris|Frankreich|1
das Kolosseum|Rom|Italien|1
Big Ben|London|Vereinigtes Königreich|1
das Brandenburger Tor|Berlin|Deutschland|1
die Akropolis|Athen|Griechenland|1
die Sagrada Família|Barcelona|Spanien|1
der Schiefe Turm|Pisa|Italien|1
die Freiheitsstatue|New York|USA|1
die Golden Gate Bridge|San Francisco|USA|1
das Opernhaus mit den segelförmigen Dächern|Sydney|Australien|1
der Burj Khalifa|Dubai|Vereinigte Arabische Emirate|1
der Rote Platz|Moskau|Russland|2
die Prager Burg|Prag|Tschechien|2
das Schloss Schönbrunn|Wien|Österreich|2
der Stephansdom|Wien|Österreich|2
der Kölner Dom|Köln|Deutschland|1
die Alhambra|Granada|Spanien|2
die Tower Bridge|London|Vereinigtes Königreich|1
die Hagia Sophia|Istanbul|Türkei|2
die Verbotene Stadt|Peking|China|2
das Taj Mahal|Agra|Indien|2
die Christusstatue Cristo Redentor|Rio de Janeiro|Brasilien|1
die kleine Meerjungfrau (Statue)|Kopenhagen|Dänemark|2
das Atomium|Brüssel|Belgien|2
der Turm von Belém|Lissabon|Portugal|3
das Rijksmuseum|Amsterdam|Niederlande|2
der Louvre|Paris|Frankreich|1
das Prado-Museum|Madrid|Spanien|2
die Uffizien|Florenz|Italien|2
die Rialtobrücke|Venedig|Italien|2
der Zwinger|Dresden|Deutschland|2
der Reichstag|Berlin|Deutschland|1
die Elbphilharmonie|Hamburg|Deutschland|1
das Hofbräuhaus|München|Deutschland|1
die Space Needle|Seattle|USA|2
der CN Tower|Toronto|Kanada|2
das Hollywood-Schild|Los Angeles|USA|1
das Empire State Building|New York|USA|1
die Gefängnisinsel Alcatraz|San Francisco|USA|2
das Weiße Haus|Washington, D.C.|USA|1
das Burj Al Arab|Dubai|Vereinigte Arabische Emirate|2
das Marina Bay Sands|Singapur|Singapur|2
die Petronas Towers|Kuala Lumpur|Malaysia|2
der Tokyo Skytree|Tokio|Japan|2
der Pfad der Tausend Torii-Tore (Fushimi Inari)|Kyoto|Japan|3
der Petersdom|Vatikanstadt|Vatikanstadt|2
der Trevi-Brunnen|Rom|Italien|1
der Markusplatz|Venedig|Italien|1
der Dogenpalast|Venedig|Italien|2
der Palast von Versailles|Versailles|Frankreich|2
Notre-Dame|Paris|Frankreich|1
der Triumphbogen|Paris|Frankreich|1
Buckingham Palace|London|Vereinigtes Königreich|1
das London Eye|London|Vereinigtes Königreich|1
die Karlsbrücke|Prag|Tschechien|2
die Fischerbastei|Budapest|Ungarn|3
das Parlament an der Donau|Budapest|Ungarn|2
der Kreml|Moskau|Russland|1
die Eremitage|Sankt Petersburg|Russland|2
die Blaue Moschee|Istanbul|Türkei|2
die Klagemauer|Jerusalem|Israel|2
der Felsendom|Jerusalem|Israel|2
die Pyramiden von Gizeh|Gizeh|Ägypten|1
das Guggenheim-Museum|Bilbao|Spanien|2
der Park Güell|Barcelona|Spanien|2
die Mezquita|Córdoba|Spanien|3
der Dom von Florenz|Florenz|Italien|2
die Spanische Treppe|Rom|Italien|1
der Times Square|New York|USA|1
der Central Park|New York|USA|1
Fisherman’s Wharf|San Francisco|USA|3
das Kapitol|Washington, D.C.|USA|1
die Hollywood Walk of Fame|Los Angeles|USA|2
der Gateway Arch|St. Louis|USA|3
die Skyline mit dem Wolkenkratzer Willis Tower|Chicago|USA|3
die Copacabana|Rio de Janeiro|Brasilien|1
der Zuckerhut|Rio de Janeiro|Brasilien|2
die Plaza de Mayo|Buenos Aires|Argentinien|3
das Opernhaus Teatro Colón|Buenos Aires|Argentinien|3
der Tafelberg|Kapstadt|Südafrika|2
die Hafenbrücke Harbour Bridge|Sydney|Australien|2
der Bund (Uferpromenade)|Shanghai|China|3
der Oriental Pearl Tower|Shanghai|China|3
der Himmelstempel|Peking|China|3
die Chinesische Mauer bei Badaling|Peking|China|3
der Goldene Tempel|Amritsar|Indien|3
das Gateway of India|Mumbai|Indien|3
der Wat Phra Kaeo (Tempel des Smaragd-Buddha)|Bangkok|Thailand|3
die Merlion-Statue|Singapur|Singapur|2
die Frauenkirche mit zwei Zwiebelhauben|München|Deutschland|2
das Holstentor|Lübeck|Deutschland|2
die Speicherstadt|Hamburg|Deutschland|1
die Wartburg|Eisenach|Deutschland|2
der Dom mit den zwei Türmen am Rhein|Köln|Deutschland|2
die Museumsinsel|Berlin|Deutschland|1
der Fernsehturm am Alexanderplatz|Berlin|Deutschland|1
das Schloss Sanssouci|Potsdam|Deutschland|1
das Heidelberger Schloss|Heidelberg|Deutschland|1
die Porta Nigra|Trier|Deutschland|2
das Völkerschlachtdenkmal|Leipzig|Deutschland|2
die Semperoper|Dresden|Deutschland|2
der Aachener Dom|Aachen|Deutschland|2
das Ulmer Münster|Ulm|Deutschland|3
`;
const FLUESSE = `
Rhein|Nordsee|1
Elbe|Nordsee|1
Donau|Schwarzes Meer|1
Nil|Mittelmeer|1
Amazonas|Atlantik|1
Mississippi|Golf von Mexiko|2
Wolga|Kaspisches Meer|2
Seine|Ärmelkanal|2
Themse|Nordsee|2
Po|Adria|3
Rhône|Mittelmeer|3
Tiber|Tyrrhenisches Meer|3
Weichsel|Ostsee|2
Oder|Ostsee|2
Ganges|Golf von Bengalen|3
Jangtse|Ostchinesisches Meer|3
Mekong|Südchinesisches Meer|3
Kongo|Atlantik|3
Weser|Nordsee|2
Ems|Nordsee|3
Eider|Nordsee|3
Trave|Ostsee|3
Warnow|Ostsee|3
`;
const STADTFLUSS = `
Paris|Seine|1
London|Themse|1
Rom|Tiber|2
Berlin|Spree|1
Prag|Moldau|1
Sankt Petersburg|Newa|2
München|Isar|1
Frankfurt am Main|Main|1
Dresden|Elbe|1
Hamburg|Elbe|1
Köln|Rhein|1
Wien|Donau|1
Budapest|Donau|1
Belgrad|Donau|3
Heidelberg|Neckar|2
Stuttgart|Neckar|2
Essen|Ruhr|3
Zürich|Limmat|3
Bern|Aare|3
Lissabon|Tejo|2
Sevilla|Guadalquivir|3
Florenz|Arno|2
Pisa|Arno|3
Kiew|Dnepr|3
Moskau|Moskwa|2
Warschau|Weichsel|2
Krakau|Weichsel|2
Dublin|Liffey|3
Bordeaux|Garonne|3
Lyon|Rhône|3
Hannover|Leine|3
Bremen|Weser|1
Nürnberg|Pegnitz|3
Regensburg|Donau|2
Ulm|Donau|2
Düsseldorf|Rhein|1
Mainz|Rhein|2
Basel|Rhein|2
Leipzig|Weiße Elster|3
Potsdam|Havel|2
Würzburg|Main|2
Kairo|Nil|1
Bagdad|Tigris|2
Bratislava|Donau|2
Salzburg|Salzach|3
Innsbruck|Inn|3
Linz|Donau|2
Graz|Mur|3
Passau|Donau|2
New York|Hudson River|2
Washington, D.C.|Potomac|3
Saint Louis|Mississippi|3
New Orleans|Mississippi|2
`;
const BERGE = `
Mont Blanc|Frankreich und Italien|4806|2
Zugspitze|Deutschland|2962|1
Großglockner|Österreich|3798|2
Matterhorn|Schweiz und Italien|4478|1
Elbrus|Russland|5642|3
Mount Everest|Nepal und China|8849|1
K2|Pakistan und China|8611|2
Kilimandscharo|Tansania|5895|1
Aconcagua|Argentinien|6961|2
Denali|USA|6190|3
Mount Kenya|Kenia|5199|3
Fuji|Japan|3776|1
Ätna|Italien|3357|2
Olymp|Griechenland|2918|2
Ben Nevis|Schottland|1345|3
Mount Cook|Neuseeland|3724|3
Brocken|Deutschland|1141|2
Feldberg im Schwarzwald|Deutschland|1493|3
Watzmann|Deutschland|2713|3
Eiger|Schweiz|3967|2
Jungfrau|Schweiz|4158|2
Mount Rainier|USA|4392|3
Mount Vinson|Antarktis|4892|3
Chimborazo|Ecuador|6263|3
Popocatépetl|Mexiko|5426|3
Vesuv|Italien|1281|1
Stromboli|Italien|926|3
Mauna Kea|USA|4207|3
Kangchendzönga|Nepal und Indien|8586|3
Lhotse|Nepal und China|8516|3
Nanga Parbat|Pakistan|8126|3
`;
const INSELN = `
Sylt|Deutschland|1
Rügen|Deutschland|1
Usedom|Deutschland und Polen|2
Fehmarn|Deutschland|2
Helgoland|Deutschland|2
Föhr|Deutschland|3
Norderney|Deutschland|2
Borkum|Deutschland|2
Juist|Deutschland|3
Mallorca|Spanien|1
Ibiza|Spanien|1
Menorca|Spanien|2
Teneriffa|Spanien|1
Gran Canaria|Spanien|1
Fuerteventura|Spanien|2
Lanzarote|Spanien|2
Madeira|Portugal|2
Azoren|Portugal|3
Sizilien|Italien|1
Sardinien|Italien|1
Capri|Italien|2
Elba|Italien|3
Korsika|Frankreich|1
Kreta|Griechenland|1
Rhodos|Griechenland|1
Santorin|Griechenland|1
Korfu|Griechenland|2
Mykonos|Griechenland|2
Bali|Indonesien|1
Java|Indonesien|2
Sumatra|Indonesien|2
Borneo|Indonesien, Malaysia und Brunei|3
Tasmanien|Australien|2
Grönland|Dänemark|1
Bornholm|Dänemark|3
Gotland|Schweden|3
Lofoten|Norwegen|3
Sansibar|Tansania|2
Puerto Rico|USA|3
Phuket|Thailand|2
Hokkaido|Japan|2
Kyushu|Japan|3
Tahiti|Frankreich|3
Galápagos|Ecuador|2
Osterinsel|Chile|2
Feuerland|Chile und Argentinien|3
Neufundland|Kanada|3
`;
const EST_LAND = `
Einwohner von Deutschland in Millionen|84|.1
Einwohner von Frankreich in Millionen|68|.1
Einwohner von Italien in Millionen|59|.1
Einwohner von Spanien in Millionen|48|.1
Einwohner von Polen in Millionen|38|.1
Einwohner von Japan in Millionen|124|.1
Einwohner von Indien in Millionen|1430|.1
Einwohner von China in Millionen|1410|.1
Einwohner der USA in Millionen|335|.1
Einwohner von Brasilien in Millionen|216|.1
Einwohner von Nigeria in Millionen|224|.15
Einwohner von Russland in Millionen|144|.1
Einwohner von Mexiko in Millionen|128|.1
Einwohner von Australien in Millionen|26|.15
Einwohner von Kanada in Millionen|40|.15
Einwohner der Türkei in Millionen|85|.1
Einwohner von Ägypten in Millionen|112|.15
Einwohner von Österreich in Millionen|9|.1
Einwohner der Schweiz in Millionen|8.8|.1
Einwohner von Island in Tausend|380|.1
Einwohner von Bangladesch in Millionen|170|.1
Einwohner von Indonesien in Millionen|277|.1
Einwohner von Pakistan in Millionen|240|.1
Einwohner der Philippinen in Millionen|115|.1
Einwohner von Vietnam in Millionen|99|.1
Einwohner von Äthiopien in Millionen|126|.15
Einwohner von Südkorea in Millionen|52|.1
Einwohner von Argentinien in Millionen|46|.1
Einwohner von Südafrika in Millionen|60|.1
Einwohner der Niederlande in Millionen|17.8|.1
Einwohner von Schweden in Millionen|10.5|.1
Einwohner von Berlin in Millionen|3.7|.1
Einwohner von Hamburg in Millionen|1.9|.1
Einwohner von München in Millionen|1.5|.1
Einwohner von Köln in Millionen|1.1|.1
Einwohner von Wien in Millionen|2|.1
Einwohner von Paris (Stadt) in Millionen|2.1|.1
Einwohner von London in Millionen|8.9|.1
Einwohner von New York City in Millionen|8.3|.1
Einwohner von Potsdam in Tausend|185|.1
Fläche von Deutschland in Quadratkilometern|357000|.05
Fläche von Spanien in Quadratkilometern|506000|.05
Fläche von Italien in Quadratkilometern|302000|.05
Fläche von Polen in Quadratkilometern|313000|.05
Fläche von Finnland in Quadratkilometern|338000|.05
Fläche von Norwegen in Quadratkilometern|385000|.05
Fläche von Schweden in Quadratkilometern|450000|.05
Fläche von Japan in Quadratkilometern|378000|.05
Fläche von Island in Quadratkilometern|103000|.05
Fläche von Österreich in Quadratkilometern|83900|.05
Fläche der Schweiz in Quadratkilometern|41300|.05
Fläche von Luxemburg in Quadratkilometern|2586|.05
Fläche von Griechenland in Quadratkilometern|132000|.05
Fläche von Portugal in Quadratkilometern|92000|.05
Fläche von Tschechien in Quadratkilometern|78900|.05
Fläche von Russland in Millionen Quadratkilometern|17.1|.05
Fläche von Kanada in Millionen Quadratkilometern|10|.05
Fläche von Australien in Millionen Quadratkilometern|7.7|.05
Fläche von Brasilien in Millionen Quadratkilometern|8.5|.05
Fläche von Indien in Millionen Quadratkilometern|3.3|.05
Länge des Nils in Kilometern|6650|.05
Länge des Amazonas in Kilometern|6400|.1
Länge der Donau in Kilometern|2850|.05
Länge der Elbe in Kilometern|1094|.05
Länge der Wolga in Kilometern|3530|.05
Länge des Mississippi in Kilometern|3730|.05
Länge des Mains in Kilometern|524|.05
Länge der Seine in Kilometern|777|.05
Länge der Themse in Kilometern|346|.05
Länge der Oder in Kilometern|866|.05
Länge der Weser in Kilometern|452|.05
Tiefe des Marianengrabens in Metern|10930|.05
Höhe der Zugspitze in Metern|2962|.03
Höhe des Mount Everest in Metern|8849|.03
Höhe des Mont Blanc in Metern|4806|.03
Höhe des Kilimandscharo in Metern|5895|.03
Höhe des Matterhorns in Metern|4478|.03
Höhe des Großglockners in Metern|3798|.03
Höhe der Freiheitsstatue (mit Sockel) in Metern|93|.1
Höhe des Burj Khalifa in Metern|828|.05
Höhe des Berliner Fernsehturms in Metern|368|.05
Höhe des Kölner Doms in Metern|157|.05
Höhe des Empire State Buildings in Metern|443|.05
Tiefe des Baikalsees in Metern|1642|.1
Fläche des Bodensees in Quadratkilometern|536|.1
Anzahl der Zeitzonen in Russland|11|.1
Anzahl der Staaten der USA|50|.01
Anzahl der Länder in Afrika|54|.05
Anzahl der Bundesländer in Deutschland|16|.01
Anzahl der Kantone der Schweiz|26|.01
Anzahl der Mitgliedstaaten der EU (Stand 2024)|27|.01
Abstand Erde–Mond in Tausend Kilometern|384|.05
`;
const FAKTEN = `
Welches ist das größte Land der Erde (nach Fläche)?|Russland|1
Welches ist das kleinste Land der Erde?|Vatikanstadt|Vatikan|1
Welches Land hat die meisten Einwohner?|Indien|China|1
Welches ist die größte Insel der Erde?|Grönland|1
Welcher ist der längste Fluss Europas?|Wolga|2
Welcher ist der tiefste See der Erde?|Baikalsee|Baikal|2
Welcher ist der größte See Afrikas?|Victoriasee|2
Welches ist die größte Wüste der Erde (ohne Polargebiete)?|Sahara|1
Welches ist der größte Ozean der Erde?|Pazifik|Pazifischer Ozean|Stiller Ozean|1
Wie heißt der höchste Wasserfall der Erde?|Salto Ángel|Angel Falls|3
Wie heißt der größte rein deutsche See?|Müritz|3
Wie heißt der größte See Deutschlands (mit Anteilen anderer Länder)?|Bodensee|2
Wie heißt die tiefste Stelle der Ozeane?|Marianengraben|2
Wie heißt das größte Binnenmeer der Erde?|Kaspisches Meer|Kaspisee|3
In welchem Land liegt die Stadt Timbuktu?|Mali|3
In welchem Land liegt die Hafenstadt Valparaíso?|Chile|3
In welchem Land liegt die Stadt Marrakesch?|Marokko|2
In welchem Land liegt die Stadt Dubrovnik?|Kroatien|2
In welchem Land liegt die Stadt Salzburg?|Österreich|1
In welchem Land liegt die Stadt Porto?|Portugal|1
In welchem Land liegt die Stadt Krakau?|Polen|1
In welchem Land liegt die Stadt Lyon?|Frankreich|1
In welchem Land liegt die Stadt Kyoto?|Japan|1
In welchem Land liegt die Stadt Mumbai?|Indien|1
In welchem Land liegt die Stadt Casablanca?|Marokko|1
In welchem Land liegt die Stadt Sansibar?|Tansania|3
In welchem Land liegt die Stadt Chiang Mai?|Thailand|2
In welchem Land liegt die Stadt Cusco?|Peru|2
In welchem Land liegt die Stadt Medellín?|Kolumbien|2
In welchem Land liegt die Stadt Auckland?|Neuseeland|1
In welchem Land liegt die Stadt Tampere?|Finnland|3
In welchem Land liegt die Stadt Bergen?|Norwegen|2
In welchem Land liegt die Stadt Gdańsk (Danzig)?|Polen|2
In welchem Land liegt die Stadt Odessa?|Ukraine|2
In welchem Land liegt die Stadt Thessaloniki?|Griechenland|2
In welchem Land liegt die Stadt Antalya?|Türkei|1
In welchem Land liegt die Stadt Aleppo?|Syrien|2
In welchem Land liegt die Stadt Lahore?|Pakistan|3
In welchem Land liegt die Stadt Hongkong?|China|1
In welchem Land liegt die Stadt Osaka?|Japan|1
In welchem Land liegt die Stadt Durban?|Südafrika|2
In welchem Land liegt die Stadt Mombasa?|Kenia|2
In welchem Land liegt die Stadt Lagos?|Nigeria|2
In welchem Land liegt die Stadt Alexandria?|Ägypten|1
In welchem Land liegt die Stadt Vancouver?|Kanada|1
In welchem Land liegt die Stadt Guadalajara?|Mexiko|2
In welchem Land liegt die Stadt Cancún?|Mexiko|1
In welchem Land liegt die Stadt Bergamo?|Italien|3
In welchem Land liegt die Stadt Brügge?|Belgien|2
In welchem Land liegt die Stadt Antwerpen?|Belgien|2
In welchem Land liegt die Stadt Rotterdam?|Niederlande|1
In welchem Land liegt die Stadt Genf?|Schweiz|1
In welchem Land liegt die Stadt Bilbao?|Spanien|2
In welchem Land liegt die Stadt Granada?|Spanien|2
In welchem Land liegt die Stadt Split?|Kroatien|2
In welchem Land liegt die Stadt Tallinn?|Estland|2
In welchem Land liegt die Stadt Riga?|Lettland|2
`;

module.exports = (api) => {
  const out = [];
  const lines = (txt) => txt.trim().split("\n").map((l) => l.split("|"));
  // Bundesländer
  BL.forEach((b, i) => out.push(api.T("Geografie", `Was ist die Landeshauptstadt von ${b}?`, BLHS[i], { lvl: [1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 3, 2, 3, 2, 2][i], g: "landeshauptstadt", f: "landeshauptstadt" })));
  api.extra("landeshauptstadt", ["Köln", "Frankfurt am Main", "Nürnberg", "Dortmund", "Leipzig", "Karlsruhe", "Bonn", "Rostock", "Lübeck", "Jena", "Halle (Saale)", "Osnabrück", "Trier", "Cottbus"]);
  for (const [stadt, bi, lv] of lines(STAEDTE)) out.push(api.T("Geografie", `In welchem Bundesland liegt ${stadt}?`, BL[+bi], { lvl: +lv, g: "bundesland", f: "stadt-bundesland" }));
  // USA
  for (const [st, cap] of lines(US)) {
    out.push(api.T("Geografie", `Wie heißt die Hauptstadt des US-Bundesstaates ${st}?`, cap, { lvl: US_EASY.has(st) ? 2 : 3, g: "us-hauptstadt", f: "us-hauptstadt" }));
  }
  api.extra("us-hauptstadt", ["Los Angeles", "Chicago", "Houston", "Philadelphia", "Seattle", "Miami", "Detroit", "Dallas", "New Orleans", "Las Vegas", "San Francisco", "Portland", "Milwaukee", "Cleveland", "Pittsburgh", "Memphis", "Baltimore", "Kansas City"]);
  // Wahrzeichen
  for (const [w, stadt, land, lv] of lines(WZ)) {
    out.push(api.T("Geografie", `In welcher Stadt steht ${w}?`, stadt, { lvl: +lv, g: "wahrzeichen-stadt", f: "wahrzeichen" }));
    if (!/Vatikan|Gizeh/.test(stadt) && stadt !== land) out.push(api.T("Geografie", `In welchem Land steht ${w}?`, land, { lvl: Math.max(1, +lv - 1), g: "wahrzeichen-land", f: "wahrzeichen-land" }));
  }
  api.extra("wahrzeichen-stadt", ["Paris", "Rom", "London", "Madrid", "Mailand", "Lyon", "München", "Hamburg", "Wien", "Amsterdam", "Venedig", "Lissabon", "Barcelona", "Dubai", "Peking", "Tokio", "New York", "Berlin", "Prag", "Budapest", "Istanbul", "Kairo", "Sydney", "Moskau"]);
  api.extra("wahrzeichen-land", ["Frankreich", "Italien", "Spanien", "Deutschland", "Österreich", "Griechenland", "Türkei", "Ägypten", "Indien", "China", "Japan", "Brasilien", "Mexiko", "Argentinien", "Peru", "Australien", "Kanada", "USA", "Portugal", "Niederlande"]);
  // Flüsse
  for (const [f, m, lv] of lines(FLUESSE)) out.push(api.T("Geografie", `Wohin mündet der Fluss ${f}?`, m, { lvl: +lv, g: "muendung", f: "fluss-muendung" }));
  api.extra("muendung", ["Nordsee", "Ostsee", "Schwarzes Meer", "Mittelmeer", "Atlantik", "Adria", "Ärmelkanal", "Kaspisches Meer", "Golf von Mexiko", "Pazifik", "Indischer Ozean", "Rotes Meer", "Weißes Meer", "Ägäis", "Aralsee"]);
  for (const [s, f, lv] of lines(STADTFLUSS)) out.push(api.T("Geografie", `Welcher Fluss fließt durch ${s}?`, f, { lvl: +lv, g: "fluss", f: "stadt-fluss" }));
  api.extra("fluss", ["Rhein", "Elbe", "Donau", "Main", "Weser", "Oder", "Neckar", "Isar", "Spree", "Ruhr", "Mosel", "Inn", "Themse", "Seine", "Loire", "Po", "Tiber", "Arno", "Rhône", "Nil", "Moldau", "Weichsel"]);
  // Berge
  for (const [b, land, h, lv] of lines(BERGE)) {
    out.push(api.T("Geografie", `In welchem Land liegt der Gipfel ${b}?`, land.split(" und ").length > 1 ? [land, ...land.split(" und ")] : land, { lvl: +lv, g: "berg-land", f: "berg-land" }));
    if (+lv <= 3) out.push(api.E("Geografie", `Höhe des Gipfels ${b} in Metern`, h, +h > 2000 ? 0.04 : 0.1));
  }
  api.extra("berg-land", ["Schweiz", "Österreich", "Deutschland", "Italien", "Frankreich", "Nepal", "Pakistan", "Indien", "Tansania", "Kenia", "Argentinien", "Chile", "Peru", "Ecuador", "USA", "Kanada", "Neuseeland", "Japan", "Russland", "Georgien", "China", "Norwegen", "Spanien", "Griechenland"]);
  // Inseln
  for (const [i, land, lv] of lines(INSELN)) out.push(api.T("Geografie", `Zu welchem Land gehört die Insel ${i}?`, land.split(" und ").length > 1 ? [land, ...land.split(" und ")] : land, { lvl: +lv, g: "insel-land", f: "insel-land" }));
  api.extra("insel-land", ["Spanien", "Italien", "Griechenland", "Portugal", "Frankreich", "Dänemark", "Deutschland", "Indonesien", "Thailand", "Japan", "Australien", "Neuseeland", "Philippinen", "Kroatien", "Ecuador", "Chile", "USA", "Kanada"]);
  // Schätzen
  for (const [q, v, t] of lines(EST_LAND)) out.push(api.E("Geografie", q, v, +t));
  // Sonstige Fakten
  for (const l of lines(FAKTEN)) {
    const lv = +l[l.length - 1], q = l[0], a = l.slice(1, -1);
    out.push(api.T("Geografie", q, a, { lvl: lv, g: /In welchem Land/.test(q) ? "stadt-land" : undefined, f: /In welchem Land/.test(q) ? "stadt-land" : "geo-fakten" }));
  }
  api.extra("stadt-land", ["Spanien", "Italien", "Frankreich", "Portugal", "Griechenland", "Türkei", "Marokko", "Ägypten", "Kenia", "Südafrika", "Indien", "Japan", "China", "Thailand", "Mexiko", "Brasilien", "Peru", "Kolumbien", "Kanada", "Polen", "Schweden", "Norwegen", "Belgien", "Niederlande"]);
  return out;
};
