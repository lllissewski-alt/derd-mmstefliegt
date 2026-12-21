// Technik & Games
// Konsole/Gerät|Hersteller|Stufe
const HW = `
PlayStation|Sony|1
Xbox|Microsoft|1
Nintendo Switch|Nintendo|1
Game Boy|Nintendo|1
Wii|Nintendo|1
Nintendo 64|Nintendo|2
Mega Drive|Sega|2
Dreamcast|Sega|3
Atari 2600|Atari|3
Steam Deck|Valve|3
Commodore 64|Commodore|3
iPhone|Apple|1
iPad|Apple|1
Galaxy-Smartphones|Samsung|1
Pixel-Smartphones|Google|2
Kindle|Amazon|2
Alexa-Lautsprecher (Echo)|Amazon|2
Walkman|Sony|2
Surface-Tablets|Microsoft|3
ThinkPad|Lenovo|3
Fritz!Box (Router)|AVM|3
Quest (VR-Brille)|Meta|3
GoPro|GoPro|3
`;
// Spiel|Studio/Entwickler|Stufe
const SPIELE = `
Super Mario Bros.|Nintendo|1
The Legend of Zelda|Nintendo|1
Pokémon|Game Freak|2
Minecraft|Mojang|1
Fortnite|Epic Games|1
Pac-Man|Namco|2
Sonic the Hedgehog|Sega|1
Counter-Strike|Valve|2
Half-Life|Valve|3
Portal|Valve|3
The Witcher 3|CD Projekt Red|2
Cyberpunk 2077|CD Projekt Red|2
Grand Theft Auto V|Rockstar Games|1
Red Dead Redemption 2|Rockstar Games|2
Call of Duty|Activision|1
FIFA bzw. EA Sports FC|Electronic Arts|1
Die Sims|Maxis|1
Diablo|Blizzard|2
World of Warcraft|Blizzard|1
Overwatch|Blizzard|2
League of Legends|Riot Games|1
Valorant|Riot Games|2
Among Us|Innersloth|1
Dark Souls|FromSoftware|2
Elden Ring|FromSoftware|2
Assassin’s Creed|Ubisoft|1
Far Cry|Ubisoft|3
Resident Evil|Capcom|2
Street Fighter|Capcom|2
Final Fantasy|Square Enix|2
Metal Gear Solid|Konami|3
Animal Crossing|Nintendo|1
Stardew Valley|ConcernedApe|3
Terraria|Re-Logic|3
Roblox|Roblox Corporation|2
Genshin Impact|miHoYo|2
Clash of Clans|Supercell|2
Angry Birds|Rovio|2
Candy Crush Saga|King|2
Fall Guys|Mediatonic|3
Apex Legends|Respawn Entertainment|3
Rocket League|Psyonix|3
Hollow Knight|Team Cherry|3
Cuphead|Studio MDHR|3
Mario Kart|Nintendo|1
Splatoon|Nintendo|2
Kirby|Nintendo|2
God of War|Santa Monica Studio|2
The Last of Us|Naughty Dog|2
Uncharted|Naughty Dog|3
Halo|Bungie|2
Destiny|Bungie|3
Tetris|Alexei Paschitnow|3
Skyrim (The Elder Scrolls V)|Bethesda|2
Fallout|Bethesda|3
Doom|id Software|3
Civilization|Firaxis|3
Anno 1800|Ubisoft Blue Byte|3
Die Siedler|Blue Byte|3
Gothic|Piranha Bytes|3
Crysis|Crytek|3
`;
// Spiel|Jahr|Stufe
const JAHRE = `
Super Mario Bros.|1985|2
Tetris (erste Version)|1984|3
Pac-Man|1980|3
Pong|1972|3
Minecraft (Vollversion)|2011|2
Fortnite|2017|2
Pokémon Rot und Blau (Japan)|1996|3
Game Boy (Nintendo)|1989|3
die erste PlayStation (Japan)|1994|3
die PlayStation 2|2000|3
die erste Xbox|2001|3
die Nintendo Switch|2017|2
die Nintendo Wii|2006|2
das Nintendo 64|1996|3
Windows 95|1995|3
Windows XP|2001|3
Google (Gründung)|1998|2
YouTube (Gründung)|2005|2
Twitter (Gründung)|2006|3
Instagram (Start)|2010|2
WhatsApp (Gründung)|2009|3
Bitcoin (Start)|2009|3
das iPad|2010|2
ChatGPT (öffentlicher Start)|2022|1
Grand Theft Auto V|2013|2
The Witcher 3|2015|3
Among Us (Durchbruch 2020, Veröffentlichung)|2018|3
Pokémon GO|2016|2
Animal Crossing: New Horizons|2020|2
The Legend of Zelda: Breath of the Wild|2017|3
Skyrim|2011|3
Sonic the Hedgehog (erstes Spiel)|1991|3
Nintendo Switch 2|2025|3
der erste Walkman|1979|3
die erste SMS|1992|3
`;
const FIRMEN = `
Apple|Steve Jobs|Cupertino|1
Microsoft|Bill Gates und Paul Allen|Redmond|1
Google|Larry Page und Sergey Brin|Mountain View|1
Amazon|Jeff Bezos|Seattle|1
Facebook (heute Meta)|Mark Zuckerberg|Menlo Park|1
SpaceX|Elon Musk|Hawthorne|2
Netflix|Reed Hastings|Los Gatos|2
Spotify|Daniel Ek|Stockholm|2
Siemens|Werner von Siemens|München|2
Bosch|Robert Bosch|Gerlingen|3
Adidas|Adi Dassler|Herzogenaurach|2
Puma|Rudolf Dassler|Herzogenaurach|3
IKEA|Ingvar Kamprad|Älmhult|2
Lego|Ole Kirk Christiansen|Billund|2
Nokia|Fredrik Idestam|Espoo|3
SAP|fünf ehemalige IBM-Mitarbeiter|Walldorf|3
BMW|Karl Rapp und Gustav Otto|München|3
Volkswagen|die Deutsche Arbeitsfront|Wolfsburg|3
Samsung|Lee Byung-chul|Seoul|2
Sony|Masaru Ibuka und Akio Morita|Tokio|2
Nintendo|Fusajiro Yamauchi|Kyoto|2
`;
const KUERZEL = `
HTML|HyperText Markup Language|2
CPU|Central Processing Unit|1
USB|Universal Serial Bus|1
WLAN|Wireless Local Area Network|2
GPS|Global Positioning System|1
PDF|Portable Document Format|1
RAM|Random Access Memory|2
SSD|Solid State Drive|2
URL|Uniform Resource Locator|2
LED|Light Emitting Diode|2
HDMI|High Definition Multimedia Interface|3
PIN|Personal Identification Number|1
SMS|Short Message Service|1
SIM (bei Handykarten)|Subscriber Identity Module|3
QR (beim QR-Code)|Quick Response|2
JPEG|Joint Photographic Experts Group|3
VPN|Virtual Private Network|2
DNS|Domain Name System|3
HTTP|HyperText Transfer Protocol|2
KI|Künstliche Intelligenz|1
GIF|Graphics Interchange Format|3
LCD|Liquid Crystal Display|3
WWW|World Wide Web|1
`;
const LINES = `
Wie heißt der Klempner, der Held der Mario-Spiele ist?|Mario|1
Wie heißt der Bruder von Mario?|Luigi|1
Wie heißt die Prinzessin, die in Mario-Spielen oft entführt wird?|Peach|Prinzessin Peach|1
Wie heißt der Hauptgegner in den Mario-Spielen, ein Koopa-König?|Bowser|1
Wie heißt die Grundfigur der „Zelda“-Spiele, die nicht Zelda heißt?|Link|1
Wie heißt das Königreich in „The Legend of Zelda“?|Hyrule|2
Wie heißt das gelbe Pokémon mit rotem Wangenfleck?|Pikachu|1
Wie heißt Pikachus Weiterentwicklung?|Raichu|2
Wie heißt das Feuer-Starter-Pokémon der ersten Generation?|Glumanda|2
Wie heißt das Wasser-Starter-Pokémon der ersten Generation?|Schiggy|2
Wie heißt das Pflanzen-Starter-Pokémon der ersten Generation?|Bisasam|2
Wie heißt das schlafende Pokémon, das oft Wege versperrt?|Relaxo|3
Welche Nummer hat Pikachu im Pokédex?|25|3
Wie heißt der Protagonist der Pokémon-Anime-Serie?|Ash Ketchum|Ash|1
Wie viele Typen gibt es bei Pokémon (aktuell)?|18|3
Wie heißt der blaue Igel, der sehr schnell läuft?|Sonic|1
Wie heißt die Archäologin mit Doppelpistolen aus „Tomb Raider“?|Lara Croft|1
Wie heißt der Held der Halo-Reihe mit grüner Rüstung?|Master Chief|2
Wie heißt der Kriegsgott in der gleichnamigen PlayStation-Reihe?|Kratos|2
Wie heißt der Standardcharakter in Minecraft?|Steve|1
Welches grüne Wesen explodiert in Minecraft?|Creeper|1
Wie heißt der Held in „The Witcher“?|Geralt von Riva|Geralt|2
Wie heißt der rosa Kugelheld von Nintendo?|Kirby|2
Wie heißt der Gorilla mit der roten Krawatte bei Nintendo?|Donkey Kong|1
Wie heißt der grüne Dinosaurier, der Mario begleitet?|Yoshi|1
Wie viele Geister jagen Pac-Man im Originalspiel?|4|vier|2
Wie viele verschiedene Formen haben die Spielsteine in Tetris?|7|sieben|2
Wie viele Spieler treten in Fortnite Battle Royale klassisch an (ca.)?|100|2
Wie heißen die beiden Rollen in „Among Us“?|Crewmate und Impostor|Crewmitglied und Betrüger|2
Wie heißt der Tanuki, der in Animal Crossing das Dorf mit Krediten versorgt?|Tom Nook|Nook|2
Wie heißt die Hauptstadt der Spielwelt in GTA V (Los Angeles-Variante)?|Los Santos|3
Welcher Satz ist der berühmte Schrei in Skyrim: „Fus Ro …“?|Dah|3
Welches Spiel ist ein Open-World-Titel, in dem man Blöcke abbaut und baut?|Minecraft|1
Welches Spiel ist ein Online-Shooter mit Bauen und Tanzen von Epic Games?|Fortnite|1
Welches Handyspiel ließ Menschen 2016 auf den Straßen Monster fangen?|Pokémon GO|1
Welches Spiel dreht sich um Tiere, Insel und Tom Nook?|Animal Crossing|1
Welches Spiel dreht sich um das Fallen von Blöcken und das Füllen von Zeilen?|Tetris|1
Welche Spielkonsole kam 2017 von Nintendo heraus und ist hybrid?|Nintendo Switch|1
Welches Spiel ist ein Autorennen mit Items wie Bananen und Panzern?|Mario Kart|1
Welcher Computer besiegte 1997 den Schachweltmeister Garri Kasparow?|Deep Blue|3
Welches Programm besiegte 2016 den Go-Weltmeister Lee Sedol?|AlphaGo|3
Wie heißt die Firma hinter ChatGPT?|OpenAI|1
Wie heißt die Firma hinter dem KI-Assistenten Claude?|Anthropic|1
Wie heißt der KI-Assistent von Google?|Gemini|2
Wie nennt man Programme, die Fragen in natürlicher Sprache beantworten (Sprachmodelle)?|Chatbot|Chatbots|2
Wer gilt als Vater der Informatik und knackte im Zweiten Weltkrieg die Enigma?|Alan Turing|Turing|2
Wie heißt der Test, der prüft, ob eine Maschine wie ein Mensch denken kann?|Turing-Test|2
Wie viele Bits hat ein Byte?|8|acht|2
Welche beiden Ziffern kennt das Binärsystem?|0 und 1|Null und Eins|1
Wie viele Byte hat ein Kilobyte (klassisch, Zweierpotenz)?|1024|3
Welches Zahlensystem hat die Basis 16?|Hexadezimalsystem|Hexadezimal|3
Wie heißt das bekannteste Betriebssystem von Microsoft?|Windows|1
Wie heißt das Betriebssystem der Mac-Computer?|macOS|Mac OS|2
Wie heißt das Betriebssystem der iPhones?|iOS|2
Wie heißt das Betriebssystem der meisten Smartphones außer iPhones?|Android|1
Wie heißt das Pinguin-Maskottchen von Linux?|Tux|3
Wer entwickelte den Linux-Kern?|Linus Torvalds|Torvalds|3
Wer entwickelte die Programmiersprache Python?|Guido van Rossum|3
Welche Programmiersprache wurde von Brendan Eich für Webbrowser entwickelt?|JavaScript|3
Welche Programmiersprache hat eine Kaffeetasse als Logo?|Java|2
Welche Programmiersprache hat eine Schlange als Namen?|Python|1
Welcher Browser hat ein Fuchs-Logo?|Firefox|2
Welcher Browser stammt von Google?|Chrome|1
Welcher Browser stammt von Apple?|Safari|2
Welches Zeichen steht in E-Mail-Adressen zwischen Name und Domain?|@|At-Zeichen|Klammeraffe|1
Wer erfand das World Wide Web am CERN?|Tim Berners-Lee|2
Welcher Name steckt hinter der Erfindung von Bitcoin?|Satoshi Nakamoto|3
Wie nennt man die digitale Währung, die ohne Zentralbank funktioniert (zum Beispiel Bitcoin)?|Kryptowährung|2
Wie nennt man die Technologie, die Transaktionen in verketteten Blöcken speichert?|Blockchain|2
Wie nennt man das Aufspüren und Beheben von Programmierfehlern?|Debugging|3
Wie nennt man Programmfehler im Computerjargon?|Bug|Bugs|2
Wie nennt man betrügerische E-Mails, die Passwörter stehlen sollen?|Phishing|2
Wie nennt man Schadsoftware, die Dateien verschlüsselt und Lösegeld verlangt?|Ransomware|Erpressungstrojaner|3
Wie nennt man das Hochladen von Dateien in Online-Speicher?|Cloud|Cloud-Speicher|1
Wie heißt der Videodienst von Google mit Millionen Clips?|YouTube|1
Welche Plattform ist für kurze Tanzvideos bekannt und gehört ByteDance?|TikTok|1
Wie heißt die Foto-App von Meta?|Instagram|1
Welcher Messenger ist von Meta und grün?|WhatsApp|1
Wie heißt der Streamingdienst mit dem roten „N“?|Netflix|1
Wie heißt der Streamingdienst, der Musik anbietet und aus Schweden stammt?|Spotify|1
Welches Unternehmen stellt Elektroautos wie das Model 3 her?|Tesla|1
Wie nennt man Autos, die komplett ohne Verbrennungsmotor fahren und Strom tanken?|Elektroautos|Elektroauto|1
Wie heißt der Akku-Typ, der in Smartphones üblich ist?|Lithium-Ionen-Akku|Lithium-Ionen|3
Wie nennt man fliegende Kameras mit mehreren Rotoren?|Drohnen|Drohne|1
Wie nennt man Computer, die mit Qubits rechnen?|Quantencomputer|3
Wie nennt man die Technik, die Objekte Schicht für Schicht herstellt?|3D-Druck|3D-Drucker|2
Wer erfand die Computermaus?|Douglas Engelbart|Engelbart|3
Welches Land hat die Emoji erfunden?|Japan|2
Welches Zeichen heißt in sozialen Netzwerken „Hashtag“?|#|Raute|2
Wie nennt man das Zeichen „#“ auf Deutsch noch?|Raute|Doppelkreuz|3
Wie nennt man einen schnellen Weg, per Handy ein Foto von sich selbst zu machen?|Selfie|1
Wie heißt der Roboter im Disney-Film, der Müll sortiert?|WALL·E|2
`;
module.exports = (api) => {
  const out = [];
  const L = (t) => t.trim().split("\n").map((l) => l.split("|"));
  for (const [h, hs, lv] of L(HW)) out.push(api.T("Technik & Games", `Welcher Hersteller steckt hinter „${h.replace(/ \(.*\)/, "")}“?`, hs, { lvl: +lv, g: "hersteller", f: "hardware" }));
  api.extra("hersteller", ["Sony", "Microsoft", "Nintendo", "Sega", "Apple", "Samsung", "Google", "Amazon", "Atari", "Valve", "Meta", "Huawei", "Xiaomi", "LG", "Nokia", "Motorola", "Lenovo", "Dell", "HP", "Asus", "Intel", "AMD", "Nvidia"]);
  const S = L(SPIELE);
  for (const [sp, st, lv] of S) out.push(api.T("Technik & Games", `Welches Studio oder welche Person steckt hinter ${/^(Die |Der |Das )/.test(sp) ? "" : ""}„${sp}“?`, st, { lvl: +lv, g: "studio", f: "spiel-studio" }));
  api.extra("studio", ["Nintendo", "Sony", "Microsoft", "Sega", "Capcom", "Konami", "Square Enix", "Ubisoft", "Electronic Arts", "Activision", "Blizzard", "Valve", "Epic Games", "Rockstar Games", "Bethesda", "Riot Games", "Mojang", "CD Projekt Red", "Bungie", "Namco", "Supercell", "Rovio", "Crytek", "Bandai Namco", "FromSoftware"]);
  for (const [sp, y, lv] of L(JAHRE)) out.push({ cat: "Technik & Games", q: `In welchem Jahr erschien ${sp}?`.replace("erschien Google (Gründung)", "wurde Google gegründet").replace("erschien YouTube (Gründung)", "wurde YouTube gegründet").replace("erschien Twitter (Gründung)", "wurde Twitter gegründet").replace("erschien WhatsApp (Gründung)", "wurde WhatsApp gegründet").replace("erschien Instagram (Start)", "ging Instagram an den Start").replace("erschien Bitcoin (Start)", "ging Bitcoin an den Start").replace("erschien ChatGPT (öffentlicher Start)", "ging ChatGPT öffentlich an den Start").replace("erschien Pokémon Rot und Blau (Japan)", "erschienen Pokémon Rot und Blau in Japan").replace("erschien Among Us (Durchbruch 2020, Veröffentlichung)", "erschien Among Us erstmals"), a: [y], type: "num", tol: 0, lvl: +lv, f: "tech-jahr" });
  for (const [fi, gr, ort, lv] of L(FIRMEN)) {
    out.push(api.T("Technik & Games", `Wer gründete ${fi.replace(" (heute Meta)", " (heute Meta)")}?`, gr.includes(" und ") ? [gr, ...gr.split(" und ")] : gr, { lvl: +lv, g: "gruender", f: "firma-gruender" }));
    out.push(api.T("Technik & Games", `Wo hat das Unternehmen ${fi.replace(" (heute Meta)", "")} seinen Hauptsitz (oder Gründungsort)?`, ort, { lvl: Math.min(3, +lv + 1), g: "firmensitz", f: "firma-sitz" }));
  }
  api.extra("gruender", ["Steve Jobs", "Bill Gates", "Jeff Bezos", "Mark Zuckerberg", "Elon Musk", "Larry Page", "Sergey Brin", "Jack Dorsey", "Reed Hastings", "Daniel Ek", "Werner von Siemens", "Robert Bosch", "Adi Dassler", "Ingvar Kamprad", "Henry Ford", "Walt Disney"]);
  api.extra("firmensitz", ["Cupertino", "Redmond", "Mountain View", "Seattle", "Menlo Park", "Stockholm", "München", "Herzogenaurach", "Wolfsburg", "Stuttgart", "Walldorf", "Seoul", "Tokio", "Kyoto", "Austin", "San Francisco", "Palo Alto", "Billund"]);
  for (const [k, w, lv] of L(KUERZEL)) out.push(api.T("Technik & Games", `Wofür steht die Abkürzung ${k}?`, w.includes("Künstliche") ? [w, "Künstliche Intelligenz"] : w, { lvl: +lv, g: "kuerzel", f: "kuerzel" }));
  api.extra("kuerzel", ["Central Processing Unit", "Universal Serial Bus", "Random Access Memory", "Solid State Drive", "HyperText Markup Language", "Portable Document Format", "Global Positioning System", "Light Emitting Diode", "Short Message Service", "Virtual Private Network"]);
  for (const l of L(LINES)) {
    if (l.length < 3) continue;
    const lv = +l[l.length - 1], q = l[0], a = l.slice(1, -1);
    out.push(api.T("Technik & Games", q, a, { lvl: lv, f: /Pokémon|Pikachu|Glumanda|Schiggy|Bisasam|Relaxo/.test(q) ? "pokemon" : /Mario|Luigi|Peach|Bowser|Link|Zelda|Kirby|Yoshi|Donkey|Sonic|Pac-Man|Tetris|Steve|Creeper|Geralt|Lara|Kratos|Master Chief|Fortnite|Among Us|Animal Crossing|Skyrim|GTA|Minecraft|Spiel|Konsole/.test(q) ? "game-wissen" : /Programmier|Python|Java|Linux|Betriebssystem|Browser|Bit|Byte|Binär|Hexadez/.test(q) ? "it-wissen" : "tech-wissen", ...(/^\d+$/.test(a[0]) ? { type: "num", tol: 0 } : {}) }));
  }
  const est = `
Wie viele Spielerinnen und Spieler passen bei Minecraft-Standardserver (Schätzung leer)|20|.5
Preis einer PlayStation 5 in Euro (Standardversion, ungefähr)|500|.15
Speichergröße einer typischen Smartphone-Basisausstattung in Gigabyte|128|.5
Anzahl der Tasten auf einer klassischen Computertastatur (deutsch, ca.)|105|.1
Anzahl der Tage, die ein Akku eines Smartphones durchschnittlich hält (Schätzung)|1|.5
Anzahl der Pokémon in der ersten Generation|151|.02
Anzahl der Bits in einem Byte|8|.01
Länge einer Zeile des alten VGA-Bildschirms in Pixeln (VGA-Breite)|640|.05
`;
  out.push(...api.estLines("Technik & Games", est).filter((x) => /Pokémon|Bits in/.test(x.q)));
  return out;
};
