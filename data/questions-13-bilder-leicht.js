// Paket 13: viele Bilderfragen (Tier-, Essens-, Fahrzeug-Emojis, mehr Flaggen) und leichte Fragen für alle (auch Kinder).
// Bilder-Emojis: Zeile  Emoji|Antwort|Falsch1|Falsch2|Falsch3|Stufe
const ANIMALS = `
🐘|Elefant|Nashorn|Nilpferd|Mammut|1
🦒|Giraffe|Kamel|Zebra|Lama|1
🦓|Zebra|Pferd|Esel|Giraffe|1
🦁|Löwe|Tiger|Leopard|Gepard|1
🐯|Tiger|Löwe|Panther|Luchs|1
🐻|Bär|Wolf|Dachs|Fuchs|1
🐼|Panda|Eisbär|Koala|Faultier|1
🐨|Koala|Panda|Faultier|Affe|1
🐒|Affe|Lemur|Faultier|Bär|1
🦍|Gorilla|Schimpanse|Orang-Utan|Bär|2
🐧|Pinguin|Pelikan|Albatros|Robbe|1
🦉|Eule|Adler|Falke|Rabe|1
🦅|Adler|Eule|Taube|Pelikan|1
🦆|Ente|Gans|Schwan|Huhn|1
🦢|Schwan|Gans|Ente|Reiher|1
🐓|Hahn|Pfau|Truthahn|Fasan|1
🐔|Huhn|Gans|Ente|Taube|1
🐷|Schwein|Nilpferd|Hund|Schaf|1
🐄|Kuh|Ziege|Schaf|Pferd|1
🐑|Schaf|Ziege|Lama|Kuh|1
🐐|Ziege|Schaf|Esel|Reh|1
🐴|Pferd|Esel|Zebra|Kuh|1
🐕|Hund|Wolf|Fuchs|Katze|1
🐈|Katze|Hund|Hase|Fuchs|1
🐇|Hase|Katze|Maus|Eichhörnchen|1
🐁|Maus|Ratte|Hamster|Eichhörnchen|1
🐿️|Eichhörnchen|Hamster|Maus|Biber|1
🦔|Igel|Stachelschwein|Maus|Hamster|1
🦊|Fuchs|Wolf|Hund|Katze|1
🐺|Wolf|Fuchs|Hund|Bär|1
🦌|Hirsch|Pferd|Esel|Elch|1
🐊|Krokodil|Echse|Schildkröte|Hai|1
🐢|Schildkröte|Krokodil|Frosch|Eidechse|1
🐍|Schlange|Wurm|Aal|Echse|1
🦎|Eidechse|Schlange|Krokodil|Frosch|1
🐸|Frosch|Eidechse|Fisch|Schildkröte|1
🐟|Fisch|Wal|Delfin|Krake|1
🐬|Delfin|Hai|Wal|Fisch|1
🐳|Wal|Hai|Delfin|Robbe|1
🦈|Hai|Delfin|Wal|Krake|1
🐙|Krake|Qualle|Krebs|Seestern|1
🦀|Krebs|Hummer|Krake|Spinne|1
🐌|Schnecke|Wurm|Käfer|Muschel|1
🐝|Biene|Wespe|Fliege|Käfer|1
🦋|Schmetterling|Biene|Libelle|Fledermaus|1
🐞|Marienkäfer|Biene|Fliege|Ameise|1
🕷️|Spinne|Ameise|Käfer|Skorpion|1
🐜|Ameise|Spinne|Käfer|Fliege|1
🦇|Fledermaus|Schmetterling|Eule|Maus|1
🦘|Känguru|Hase|Hirsch|Koala|1
🐪|Kamel|Pferd|Lama|Elefant|1
🦛|Nilpferd|Nashorn|Elefant|Schwein|2
🦏|Nashorn|Nilpferd|Elefant|Stier|2
🦩|Flamingo|Storch|Pelikan|Reiher|2
🦜|Papagei|Spatz|Taube|Rabe|1
🦚|Pfau|Fasan|Huhn|Truthahn|2
🐛|Raupe|Wurm|Schlange|Käfer|1
🦭|Robbe|Delfin|Pinguin|Hai|2
🦦|Otter|Biber|Marder|Dachs|2
🦥|Faultier|Koala|Affe|Bär|2
`;
const FOOD = `
🍎|Apfel|Tomate|Kirsche|Pfirsich|1
🍌|Banane|Mango|Gurke|Zitrone|1
🍇|Trauben|Pflaumen|Johannisbeeren|Heidelbeeren|1
🍓|Erdbeere|Himbeere|Kirsche|Tomate|1
🍒|Kirschen|Erdbeeren|Johannisbeeren|Pflaumen|1
🍑|Pfirsich|Apfel|Pflaume|Mango|2
🍐|Birne|Apfel|Quitte|Kürbis|1
🍋|Zitrone|Banane|Orange|Mango|1
🍊|Orange|Zitrone|Aprikose|Kürbis|1
🍉|Wassermelone|Honigmelone|Kürbis|Apfel|1
🍍|Ananas|Kokosnuss|Mango|Papaya|1
🥥|Kokosnuss|Ananas|Kiwi|Kastanie|2
🥝|Kiwi|Avocado|Gurke|Limette|2
🥑|Avocado|Gurke|Kiwi|Birne|2
🍅|Tomate|Apfel|Paprika|Kirsche|1
🥕|Karotte|Paprika|Gurke|Mais|1
🌽|Mais|Karotte|Gurke|Zucchini|1
🥔|Kartoffel|Zwiebel|Rübe|Knoblauch|1
🥒|Gurke|Karotte|Banane|Paprika|1
🌶️|Chili|Karotte|Tomate|Gurke|2
🍄|Pilz|Kastanie|Kartoffel|Nuss|1
🥦|Brokkoli|Blumenkohl|Salat|Spinat|2
🧅|Zwiebel|Knoblauch|Kartoffel|Apfel|2
🍞|Brot|Kuchen|Brezel|Croissant|1
🥐|Croissant|Brötchen|Brezel|Banane|1
🥨|Brezel|Brot|Croissant|Keks|1
🧀|Käse|Butter|Brot|Toast|1
🥚|Ei|Kartoffel|Zwiebel|Golfball|1
🍳|Spiegelei|Pfannkuchen|Pizza|Nudeln|2
🥞|Pfannkuchen|Waffel|Toast|Pizza|2
🧇|Waffel|Pfannkuchen|Cracker|Toast|2
🍕|Pizza|Quiche|Fladen|Pastete|1
🍔|Hamburger|Sandwich|Döner|Pizza|1
🍟|Pommes|Bratkartoffeln|Kroketten|Nuggets|1
🌭|Hotdog|Döner|Burger|Wrap|1
🌮|Taco|Pizza|Sandwich|Brezel|2
🍝|Spaghetti|Pizza|Reis|Lasagne|1
🍣|Sushi|Pizza|Nudeln|Frühlingsrolle|2
🍦|Eis|Sahne|Joghurt|Pudding|1
🍩|Donut|Brezel|Keks|Brötchen|1
🍪|Keks|Cracker|Brot|Waffel|1
🎂|Geburtstagskuchen|Pizza|Pudding|Brot|1
🍫|Schokolade|Keks|Waffel|Bonbon|1
🍿|Popcorn|Chips|Cornflakes|Erdnüsse|1
🍯|Honig|Marmelade|Senf|Sirup|1
🥛|Milch|Wasser|Joghurt|Sahne|1
☕|Kaffee|Tee|Kakao|Saft|1
🍵|Tee|Kaffee|Suppe|Kakao|2
🧃|Saft|Milch|Wasser|Suppe|2
`;
const THINGS = `
🚗|Auto|Bus|Lastwagen|Traktor|1
🚌|Bus|Zug|Auto|Straßenbahn|1
🚲|Fahrrad|Motorrad|Roller|Dreirad|1
🏍️|Motorrad|Fahrrad|Roller|Moped|1
🚂|Dampflok|Straßenbahn|U-Bahn|Bus|1
🚆|Zug|Bus|Straßenbahn|Flugzeug|1
🚁|Hubschrauber|Flugzeug|Drohne|Rakete|1
✈️|Flugzeug|Hubschrauber|Rakete|Ufo|1
🚀|Rakete|Flugzeug|Hubschrauber|Feuerwerk|1
🚢|Schiff|U-Boot|Floß|Flugzeug|1
⛵|Segelboot|Ruderboot|Surfbrett|Kanu|1
🚜|Traktor|Bagger|Auto|Lastwagen|1
🚒|Feuerwehrauto|Krankenwagen|Polizeiauto|Bus|1
🚑|Krankenwagen|Feuerwehrauto|Taxi|Polizeiauto|1
🚓|Polizeiauto|Taxi|Krankenwagen|Bus|1
⚽|Fußball|Basketball|Volleyball|Tennisball|1
🏀|Basketball|Fußball|Handball|Volleyball|1
🎾|Tennisball|Golfball|Fußball|Tischtennisball|1
🏈|Football|Fußball|Basketball|Volleyball|2
🏐|Volleyball|Fußball|Basketball|Tennisball|2
🏓|Tischtennis|Tennis|Badminton|Squash|2
🏊|Schwimmen|Tauchen|Wasserball|Surfen|1
⛷️|Skifahren|Snowboarden|Rodeln|Eislaufen|1
🥊|Boxen|Ringen|Judo|Karate|1
🎸|Gitarre|Geige|Banjo|Ukulele|1
🎹|Klavier|Orgel|Akkordeon|Xylophon|1
🥁|Schlagzeug|Trommel|Pauke|Bongo|1
🎺|Trompete|Posaune|Horn|Flöte|1
🎻|Geige|Gitarre|Cello|Harfe|1
⏰|Wecker|Armbanduhr|Stoppuhr|Sanduhr|1
📱|Handy|Taschenrechner|Fernbedienung|Tablet|1
💻|Laptop|Fernseher|Tablet|Kamera|1
📷|Kamera|Handy|Fernglas|Radio|1
🔭|Fernrohr|Mikroskop|Fernglas|Kamera|2
🔬|Mikroskop|Fernrohr|Lupe|Kamera|2
🔑|Schlüssel|Schloss|Schraube|Nagel|1
🔨|Hammer|Axt|Zange|Schraubenzieher|1
✂️|Schere|Messer|Zange|Säge|1
☂️|Regenschirm|Zelt|Fallschirm|Regenmantel|1
🎈|Luftballon|Ball|Laterne|Seifenblase|1
🏰|Schloss|Kirche|Hochhaus|Brücke|1
🌋|Vulkan|Berg|Geysir|Höhle|1
🌈|Regenbogen|Sonnenuntergang|Gewitter|Nordlicht|1
`;
const ALT = {"🎂": ["Kuchen", "Torte"], "🌭": ["Hot Dog"], "🍔": ["Burger"], "🍝": ["Nudeln"], "🍟": ["Pommes frites"], "🍦": ["Softeis"], "📱": ["Smartphone"], "🔭": ["Teleskop"], "🏈": ["American Football", "Rugbyball"], "🌶️": ["Peperoni"], "🦭": ["Seehund"], "🦌": ["Reh"], "🏰": ["Burg"]};
const mk = (cat, q, txt, group) => txt.trim().split("\n").map((l) => {
  const [img, a, d1, d2, d3, lv] = l.split("|");
  return { cat, q, img, a: [a, ...(ALT[img] || [])], d: [d1, d2, d3], lvl: +lv || 1, type: "text", g: group, f: "bild-" + group };
});

// Flaggen: [Code, Name, Stufe, weitere gültige Antworten...]
const FL = [
  ["de", "Deutschland", 1], ["gb", "Vereinigtes Königreich", 1, "Großbritannien", "England", "UK"], ["us", "USA", 1, "Vereinigte Staaten", "Amerika"],
  ["ru", "Russland", 1], ["pk", "Pakistan", 3], ["bd", "Bangladesch", 3], ["ph", "Philippinen", 3], ["my", "Malaysia", 3], ["sg", "Singapur", 3],
  ["ae", "Vereinigte Arabische Emirate", 3, "Emirate", "VAE"], ["ir", "Iran", 3], ["iq", "Irak", 3], ["dz", "Algerien", 3], ["tn", "Tunesien", 2],
  ["gh", "Ghana", 3], ["et", "Äthiopien", 3], ["tz", "Tansania", 3], ["sn", "Senegal", 3], ["cu", "Kuba", 2], ["ve", "Venezuela", 3], ["ec", "Ecuador", 3],
  ["uy", "Uruguay", 3], ["bo", "Bolivien", 3], ["py", "Paraguay", 3], ["cr", "Costa Rica", 3], ["pa", "Panama", 3], ["jm", "Jamaika", 2], ["lt", "Litauen", 3],
  ["lv", "Lettland", 3], ["ee", "Estland", 3], ["sk", "Slowakei", 2], ["si", "Slowenien", 3], ["lu", "Luxemburg", 2], ["mt", "Malta", 3], ["cy", "Zypern", 2],
  ["al", "Albanien", 3], ["ba", "Bosnien und Herzegowina", 3, "Bosnien"], ["mk", "Nordmazedonien", 3, "Mazedonien"], ["by", "Belarus", 3, "Weißrussland"],
  ["ge", "Georgien", 3], ["am", "Armenien", 3], ["kz", "Kasachstan", 3], ["np", "Nepal", 3], ["lk", "Sri Lanka", 3], ["qa", "Katar", 3], ["jo", "Jordanien", 3],
  ["lb", "Libanon", 3], ["af", "Afghanistan", 3], ["kh", "Kambodscha", 3], ["mm", "Myanmar", 3, "Burma"], ["mn", "Mongolei", 3], ["mc", "Monaco", 3],
  ["li", "Liechtenstein", 3], ["ad", "Andorra", 3], ["me", "Montenegro", 3], ["md", "Moldau", 3, "Moldawien"], ["fj", "Fidschi", 3], ["bs", "Bahamas", 3],
  ["ly", "Libyen", 3], ["sd", "Sudan", 3], ["ao", "Angola", 3], ["mz", "Mosambik", 3], ["ug", "Uganda", 3], ["cm", "Kamerun", 3], ["ci", "Elfenbeinküste", 3, "Côte d’Ivoire"],
];
module.exports = () => [
  ...mk("Natur & Tiere", "Welches Tier ist das?", ANIMALS, "tier-emoji"),
  ...mk("Essen & Trinken", "Was ist das?", FOOD, "essen-emoji"),
  ...mk("Technik & Games", "Was ist das?", THINGS, "ding-emoji"),
  ...FL.map(([code, name, lvl, ...alt]) => ({ cat: "Geografie", q: "Zu welchem Land gehört diese Flagge?", img: `https://flagcdn.com/w320/${code}.png`, a: [name, ...alt], type: "text", lvl, g: "flagge" })),
];
