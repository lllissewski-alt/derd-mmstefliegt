// Englischer Fragenpool: Flaggen, Hauptstädte, Bilder, Emoji-Rätsel, Werbesprüche und Schätzfragen
module.exports = (api) => {
  const out = [], { T, estLines, shuf, extra } = api;
  // Flaggen (Bilder liegen in data/flags.json)
  let codes = []; try { codes = Object.keys(require("../flags.json")); } catch (e) { /* fehlt */ }
  const EASY = new Set("fr de it es gb us ca jp br cn ch se ie tr au gr nl be at pt in mx ar dk no fi ru ua za kr".split(" ")), HARD = new Set("bt md mc td ne ml gn sn cm bf ga cg cf mr km sc tl fj vu to ws sb pg bn kg tj tm uz az ge am al mk me li ad sm bz sr gy ag dm lc vc gd kn bb tt ls sz ao zm mw mz bi rw er dj so bj tg sl lr gw gm cv st gq".split(" "));
  const NM = { gb: ["United Kingdom", "UK", "Great Britain", "Britain"], us: ["USA", "United States", "America", "United States of America"], nl: ["Netherlands", "Holland"], cz: ["Czech Republic", "Czechia"], tr: ["Turkey"], ci: ["Ivory Coast"], cd: ["DR Congo", "Congo", "Democratic Republic of the Congo"], cg: ["Republic of the Congo", "Congo"], mm: ["Myanmar", "Burma"], va: ["Vatican City", "Vatican"], ae: ["United Arab Emirates", "UAE", "Emirates"], ps: ["Palestine"], hk: ["Hong Kong"], ba: ["Bosnia and Herzegovina", "Bosnia"], "gb-sct": ["Scotland"], "gb-wls": ["Wales"], "gb-eng": ["England"], "gb-nir": ["Northern Ireland"], eu: ["European Union", "EU", "Europe"], sz: ["Eswatini", "Swaziland"], tt: ["Trinidad and Tobago"] };
  const dn = new Intl.DisplayNames(["en"], { type: "region" });
  for (const c of codes) {
    let a = NM[c]; if (!a) { if (!/^[a-z]{2}$/.test(c)) continue; const n = dn.of(c.toUpperCase()); if (!n || n.length < 3) continue; a = [n.replace(/ & /g, " and ")]; }
    out.push(T("Geografie", "Which country does this flag belong to?", a, { g: "flag", f: "flagge", img: "/qi/flag/" + c + ".png", lvl: EASY.has(c) ? 1 : HARD.has(c) ? 3 : 2, fixed: true }));
  }
  // Hauptstädte: Land=Stadt=Stufe
  const CAP = "France=Paris=1;Germany=Berlin=1;Italy=Rome=1;Spain=Madrid=1;Portugal=Lisbon=1;Greece=Athens=1;Austria=Vienna=1;Switzerland=Bern;Belgium=Brussels=1;Netherlands=Amsterdam=1;Denmark=Copenhagen=1;Sweden=Stockholm=1;Norway=Oslo=1;Finland=Helsinki=1;Iceland=Reykjavik;Ireland=Dublin=1;Poland=Warsaw=1;Czech Republic=Prague=1;Hungary=Budapest=1;Romania=Bucharest;Bulgaria=Sofia;Croatia=Zagreb;Serbia=Belgrade;Slovakia=Bratislava;Slovenia=Ljubljana=3;Albania=Tirana=3;Ukraine=Kyiv,Kiev=1;Belarus=Minsk;Russia=Moscow=1;Estonia=Tallinn;Latvia=Riga;Lithuania=Vilnius;Turkey=Ankara;Egypt=Cairo=1;Morocco=Rabat;Algeria=Algiers=3;Tunisia=Tunis=3;Kenya=Nairobi;Ethiopia=Addis Ababa=3;Nigeria=Abuja=3;Ghana=Accra=3;Senegal=Dakar=3;Israel=Jerusalem;Iran=Tehran;Iraq=Baghdad;Saudi Arabia=Riyadh;Qatar=Doha;Lebanon=Beirut;Syria=Damascus;Jordan=Amman=3;Afghanistan=Kabul;Pakistan=Islamabad;India=New Delhi,Delhi=1;Nepal=Kathmandu;Bangladesh=Dhaka=3;Thailand=Bangkok=1;Vietnam=Hanoi;Cambodia=Phnom Penh=3;Malaysia=Kuala Lumpur;Indonesia=Jakarta;Philippines=Manila;China=Beijing,Peking=1;Japan=Tokyo=1;South Korea=Seoul=1;North Korea=Pyongyang;Mongolia=Ulaanbaatar=3;Australia=Canberra=1;New Zealand=Wellington;Canada=Ottawa=1;Mexico=Mexico City=1;Cuba=Havana=1;Jamaica=Kingston;Brazil=Brasília,Brasilia;Argentina=Buenos Aires=1;Chile=Santiago,Santiago de Chile;Peru=Lima;Colombia=Bogotá,Bogota;Venezuela=Caracas;Uruguay=Montevideo;Paraguay=Asunción,Asuncion=3;Ecuador=Quito;Bolivia=La Paz,Sucre=3;Panama=Panama City;Costa Rica=San José,San Jose=3;Malta=Valletta;Cyprus=Nicosia=3";
  for (const l of CAP.split(";")) { const [c, a, v] = l.split("="); if (c === "Mexico" || c === "Panama") continue; out.push(T("Geografie", "What is the capital of " + c + "?", a.split(","), { g: "capital", f: "hauptstadt", lvl: +(v || 2), fixed: true })); }
  extra("capital", ["Sydney", "Istanbul", "Zurich", "Rio de Janeiro", "Toronto", "Milan", "Barcelona", "Shanghai", "Mumbai", "Casablanca"]);
  // Tierbilder
  const AN = "🐘 Elephant|🦒 Giraffe|🦓 Zebra|🦁 Lion|🐯 Tiger|🐼 Panda|🐨 Koala|🦍 Gorilla|🐧 Penguin|🦉 Owl|🦅 Eagle|🦆 Duck|🦢 Swan|🦩 Flamingo|🦚 Peacock|🦜 Parrot|🐊 Crocodile;Alligator|🐢 Turtle;Tortoise|🦎 Lizard|🐍 Snake|🐙 Octopus|🦑 Squid|🦐 Shrimp;Prawn|🦞 Lobster|🦀 Crab|🐡 Pufferfish;Puffer fish;Blowfish|🐬 Dolphin|🐳 Whale|🦈 Shark|🦭 Seal|🐫 Camel|🦙 Llama;Alpaca|🦘 Kangaroo|🦥 Sloth|🦦 Otter|🦨 Skunk|🦡 Badger|🦔 Hedgehog|🦇 Bat|🐿️ Squirrel;Chipmunk|🦝 Raccoon|🦊 Fox|🐺 Wolf|🦌 Deer;Stag|🦬 Bison;Buffalo|🦏 Rhino;Rhinoceros|🦛 Hippo;Hippopotamus|🐆 Leopard;Cheetah;Jaguar|🐐 Goat|🐏 Ram;Sheep|🐌 Snail|🦋 Butterfly|🐝 Bee|🐞 Ladybird;Ladybug|🦗 Cricket;Grasshopper|🦂 Scorpion|🦟 Mosquito|🦫 Beaver".split("|");
  for (const l of AN) { const i = l.indexOf(" "), a = l.slice(i + 1).split(";"); out.push(T("Natur & Tiere", "Which animal is hiding in this shadow?", a, { g: "animal", f: "schatten", img: "@shadow:" + l.slice(0, i), lvl: 1, fixed: true })); }
  // Emoji-Rätsel
  const EM = `🦁👑|The Lion King;Lion King|Madagascar|Tarzan|Zootopia
🐠🔍|Finding Nemo|Shark Tale|The Little Mermaid|Finding Dory
🚢🧊💔|Titanic|Pearl Harbor|Poseidon|Ice Age
🕷️👨|Spider-Man;Spiderman|Ant-Man|Batman|Venom
🦇👨|Batman|Spider-Man|Dracula|Superman
👻🚫|Ghostbusters|Casper|Scary Movie|Beetlejuice
🦖🏞️|Jurassic Park;Jurassic World|Godzilla|King Kong|Ice Age
🧙‍♂️💍🌋|The Lord of the Rings;Lord of the Rings|Harry Potter|The Hobbit|Narnia
⚡👓🧹|Harry Potter|The Witches|Merlin|Percy Jackson
❄️👸⛄|Frozen|Ice Age|Snow White|Brave
🐀👨‍🍳|Ratatouille|Stuart Little|Flushed Away|Chef
🎈🏠👴|Up|Coco|Wall-E|Mary Poppins
🤖🌱|Wall-E;Wall E|Robots|Transformers|I, Robot
🏴‍☠️🌊🚢|Pirates of the Caribbean|Moana|Titanic|Treasure Island
🍫🏭|Charlie and the Chocolate Factory;Wonka|Hansel and Gretel|Cookie Monster|Matilda
👠🎃🕛|Cinderella|Snow White|Sleeping Beauty|Halloween
🍎👸7️⃣|Snow White|Cinderella|Rapunzel|Brave
🐺👵🧺|Little Red Riding Hood|Three Little Pigs|Goldilocks|Hansel and Gretel
🧜‍♀️🌊|The Little Mermaid;Little Mermaid|Moana|Finding Nemo|Splash
🥊🇺🇸|Rocky|Fight Club|Million Dollar Baby|Creed
🏠👦🎄|Home Alone|Elf|The Grinch|Polar Express
🧟🚶|The Walking Dead;Walking Dead|World War Z|Resident Evil|Thriller
🐝🎬🍯|Bee Movie|Winnie the Pooh|Maya|Antz
🦈🏖️😱|Jaws|Sharknado|The Meg|Baywatch
👽🚲🌕|E.T.;ET|Alien|Men in Black|Independence Day
🤡🎈|It|Joker|Dumbo|The Greatest Showman
🧸🤠🚀|Toy Story|Ted|Cowboys & Aliens|The Lego Movie
🏎️⚡🏁|Cars|Fast & Furious|Rush|Turbo
🐼🥋|Kung Fu Panda|Karate Kid|Mulan|Rush Hour
👸🐸|The Princess and the Frog;Princess and the Frog;The Frog Prince|Shrek|Brave|Tangled`;
  for (const l of EM.split("\n")) { const [e, a, ...d] = l.split("|"); out.push(T("Film & Musik", "Which film, series or fairy tale do these emojis show?", a.split(";"), { d, f: "emoji", img: e, lvl: 1, fixed: true })); }
  // Werbesprüche
  const SL = `Just do it|Nike|Adidas|Puma|Reebok
I'm lovin' it|McDonald's;McDonalds|Burger King|KFC|Subway
Because you're worth it|L'Oréal;Loreal|Nivea|Dove|Maybelline
Think different|Apple|Microsoft|IBM|Samsung
Impossible is nothing|Adidas|Nike|Puma|Under Armour
Finger lickin' good|KFC|McDonald's|Nando's|Subway
Every little helps|Tesco|Aldi|Lidl|Asda
The best a man can get|Gillette|Wilkinson|Braun|Axe
Eat fresh|Subway|KFC|Whole Foods|Burger King
Open happiness|Coca-Cola;Coke|Pepsi|Fanta|Sprite
Have it your way|Burger King|McDonald's|Wendy's|Five Guys
Melts in your mouth, not in your hands|M&M's;M&Ms|Smarties|Skittles|Milka
Connecting people|Nokia|Samsung|Facebook|Vodafone
The happiest place on Earth|Disneyland;Disney|Legoland|Universal|Las Vegas
Diamonds are forever|De Beers|Tiffany|Cartier|Swarovski
Belong anywhere|Airbnb|Booking.com|Hilton|Uber
Once you pop, you can't stop|Pringles|Lay's|Doritos|Walkers
Vorsprung durch Technik|Audi|BMW|Mercedes|Volkswagen
The ultimate driving machine|BMW|Audi|Porsche|Ferrari
Should've gone to ...|Specsavers|Tesco|Vision Express|Boots`;
  for (const l of SL.split("\n")) { const [s, a, ...d] = l.split("|"); out.push(T("Promis & Streamer", `Which company's slogan is "${s}"?`, a.split(";"), { d, f: "show-slogan", lvl: /Diamonds|Belong|Happiest|Connecting/.test(s) ? 2 : 1, fixed: true, show: true })); }
  // Schätzfragen (für Stechen und Gleichstand)
  const EST = {
    "Geografie": `Height of the Eiffel Tower in metres|330|0.15\nHeight of Mount Everest in metres|8849|0.1\nHeight of the Burj Khalifa in metres|828|0.15\nLength of the Nile in kilometres|6650|0.2\nPopulation of London in millions|9|0.25\nPopulation of the USA in millions|340|0.15\nPopulation of Iceland in thousands|390|0.25\nNumber of countries in the United Nations|193|0.1\nDistance from London to New York in kilometres|5570|0.2\nLength of the Channel Tunnel in kilometres|50|0.2\nHeight of the Statue of Liberty with its base in metres|93|0.2\nLength of the Great Wall of China in kilometres|21196|0.25`,
    "Wissenschaft": `Distance from the Earth to the Moon in kilometres|384400|0.15\nNumber of bones in a newborn baby|300|0.2\nHuman heartbeats per day|100000|0.25\nLitres of blood in an adult body|5|0.25\nTemperature on the surface of the sun in degrees Celsius|5500|0.2\nSpeed of sound in air in km/h|1235|0.2\nAge of the Earth in billions of years|4.5|0.15\nNumber of muscles in the human body|650|0.25\nLength of the small intestine in metres|6|0.3\nDays Mars needs to go around the sun|687|0.2`,
    "Geschichte": `Length of the Titanic in metres|269|0.2\nNumber of people who died on the Titanic|1500|0.2\nNumber of steps to the top of the Eiffel Tower|1665|0.25\nYear the Colosseum in Rome was finished|80|0.5\nAge of Queen Elizabeth II when she died|96|0.05\nHow many years did the Berlin Wall stand|28|0.2\nYear in which the first Mickey Mouse cartoon was shown|1928|0.01\nAge of John F. Kennedy when he became president|43|0.1`,
    "Sport": `Weight of a football (soccer ball) in grams|430|0.2\nLength of a football pitch in metres|105|0.15\nHeight of a basketball hoop in centimetres|305|0.1\nUsain Bolt's top speed in km/h|44.7|0.15\nNumber of dimples on a golf ball|336|0.25\nLength of an Olympic swimming pool in metres|50|0.1\nLength of the Tour de France in kilometres|3400|0.2\nWeight of an average sumo wrestler in kilograms|150|0.2`,
    "Natur & Tiere": `Top speed of a cheetah in km/h|110|0.2\nWeight of a blue whale in tonnes|150|0.3\nHours a koala sleeps per day|20|0.15\nNumber of teeth of an adult dog|42|0.15\nNumber of quills on a hedgehog|6000|0.35\nLength of an elephant's pregnancy in months|22|0.15\nHeight of a giraffe in centimetres|500|0.2\nWeight of an African elephant in kilograms|6000|0.25\nHow many years can a giant tortoise live|150|0.3\nWeight of an ostrich egg in grams|1500|0.25`,
    "Essen & Trinken": `Calories in a Big Mac|550|0.2\nCalories in a banana|100|0.25\nGrams of sugar in a can of cola (330 ml)|35|0.25\nPercentage of water in a cucumber|95|0.06\nMilligrams of caffeine in a cup of coffee|95|0.3\nMinutes to boil an egg hard|10|0.2\nGrapes needed for one bottle of wine|600|0.35\nPercentage of water in a watermelon|92|0.06`,
    "Film & Musik": `Length of the film Titanic in minutes|194|0.15\nNumber of Oscars that Walt Disney won|26|0.2\nNumber of episodes of Friends|236|0.15\nLength of Bohemian Rhapsody in seconds|355|0.15\nNumber of strings on a harp|47|0.15\nHow many James Bond films were made up to No Time to Die|25|0.1`,
    "Technik & Games": `Year the first iPhone was released|2007|0.001\nYear YouTube was founded|2005|0.001\nNumber of keys on a standard full-size keyboard|105|0.1\nNumber of Pokémon in the first generation|151|0.05\nTop speed of a Boeing 747 in km/h|988|0.15\nMinutes in a Minecraft day|20|0.2\nYear the first Super Mario Bros. was released|1985|0.002`,
    "Sprache & Logik": `Number of seconds in a day|86400|0.1\nNumber of hours in a year|8760|0.1\nNumber of cards in a standard deck without jokers|52|0.05\nNumber of dots on a pair of dice|42|0.1\nNumber of words in the Oxford English Dictionary in thousands|600|0.35\nNumber of tiles in Scrabble|100|0.15`,
    "Comics & Märchen": `Number of seasons of The Simpsons up to 2024|35|0.15\nNumber of Harry Potter book pages in total (UK edition)|3407|0.25\nYear in which Superman first appeared|1938|0.01\nNumber of Asterix comics up to 2023|40|0.15\nNumber of nights in the Arabian Nights|1001|0.05`,
    "Promis & Streamer": `Height of Tom Cruise in centimetres|170|0.05\nHeight of Taylor Swift in centimetres|180|0.05\nNumber of tattoos of David Beckham|80|0.3\nAge of Leonardo DiCaprio in the film Titanic when it came out|23|0.15`,
  };
  for (const [c, t] of Object.entries(EST)) out.push(...estLines(c, t));
  return out;
};
