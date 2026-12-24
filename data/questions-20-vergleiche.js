// Vergleichsfragen („Was ist am größten?“, „Was geschah zuerst?“) und „Was gehört nicht dazu?“.
// Aus kleinen Faktentabellen werden viele eindeutige Fragen gebaut. Zwischen richtiger und nächster Antwort liegt immer ein klarer Abstand.
// q = ganze Frage mit Auswahl (zum Tippen), qs = kurze Frage (wenn 4 Knöpfe da sind), info = Auflösung mit Zahlen.
const T = (s) => s.trim().split("|").map((x) => { const i = x.lastIndexOf("="); return [x.slice(0, i).trim(), +x.slice(i + 1)]; });
const de = (n, d = 0) => n.toLocaleString("de-DE", { maximumFractionDigits: d });
const mio = (v) => v >= 1000 ? de(v / 1000, 2) + " Mrd." : v >= 1 ? de(v, v < 10 ? 1 : 0) + " Mio." : de(Math.round(v * 1000)) + " Tsd.";
const yr = (y) => y < 0 ? -y + " v. Chr." : String(y);
// Tabellen: [Kategorie, Familie, Frage für "am meisten", Frage für "am wenigsten", nötiger Abstand (Faktor oder "+Jahre"), Anzeige, Daten, wie viele]
const TAB = [
  ["Geografie", "vgl-einwohner", "Welches Land hat die meisten Einwohner", "Welches Land hat die wenigsten Einwohner", 1.35, mio, T("Indien=1440|China=1410|USA=340|Indonesien=280|Pakistan=245|Nigeria=225|Brasilien=212|Bangladesch=173|Russland=144|Mexiko=130|Japan=124|Ägypten=113|Vietnam=100|Deutschland=84|Türkei=85|Thailand=71|Frankreich=68|Italien=59|Spanien=48|Argentinien=46|Kenia=55|Polen=37|Kanada=40|Australien=27|Niederlande=18|Griechenland=10.4|Schweden=10.5|Österreich=9.2|Schweiz=9|Dänemark=6|Norwegen=5.5|Finnland=5.6|Irland=5.3|Neuseeland=5.2|Kroatien=3.9|Jamaika=2.8|Estland=1.37|Luxemburg=0.67|Malta=0.55|Island=0.39|Monaco=0.039"), 70],
  ["Geografie", "vgl-flaeche", "Welches Land hat die größte Fläche", "Welches Land hat die kleinste Fläche", 1.25, (v) => de(v * 1000) + " km²", T("Russland=17100|Kanada=9985|USA=9830|China=9600|Brasilien=8516|Australien=7692|Indien=3287|Argentinien=2780|Kasachstan=2725|Algerien=2382|Saudi-Arabien=2150|Mexiko=1964|Mongolei=1564|Südafrika=1221|Ägypten=1002|Türkei=784|Frankreich=551|Spanien=506|Schweden=450|Japan=378|Deutschland=358|Finnland=338|Polen=313|Italien=302|Griechenland=132|Portugal=92|Österreich=84|Irland=70|Kroatien=57|Dänemark=43|Schweiz=41|Belgien=31|Luxemburg=2.6|Malta=0.316|Liechtenstein=0.16|Monaco=0.002"), 60],
  ["Geografie", "vgl-berg", "Welcher Berg ist am höchsten", "Welcher Berg ist am niedrigsten", 1.12, (v) => de(v) + " m", T("Mount Everest=8849|Aconcagua=6961|Denali=6190|Kilimandscharo=5895|Elbrus=5642|Mont Blanc=4806|Matterhorn=4478|Großglockner=3798|Fuji=3776|Ätna=3400|Zugspitze=2962|Olymp=2918|Feldberg im Schwarzwald=1493|Vesuv=1281|Brocken=1141"), 45],
  ["Geografie", "vgl-fluss", "Welcher Fluss ist am längsten", "Welcher Fluss ist am kürzesten", 1.25, (v) => de(v) + " km", T("Nil=6650|Amazonas=6400|Jangtse=6300|Wolga=3530|Donau=2850|Rhein=1230|Elbe=1094|Seine=777|Po=652|Mosel=544|Main=527|Spree=400|Neckar=362|Themse=346"), 40],
  ["Geografie", "vgl-stadt", "Welche deutsche Stadt hat die meisten Einwohner", "Welche deutsche Stadt hat die wenigsten Einwohner", 1.35, (v) => "ca. " + de(v * 1000), T("Berlin=3700|Hamburg=1870|München=1500|Köln=1050|Frankfurt am Main=770|Stuttgart=620|Leipzig=615|Dresden=565|Hannover=530|Nürnberg=530|Münster=320|Freiburg=235|Rostock=205|Potsdam=185|Heidelberg=160|Trier=110|Flensburg=95"), 45],
  ["Geografie", "vgl-entfernung", "Welche Stadt ist am weitesten von Berlin entfernt", "Welche Stadt liegt am nächsten an Berlin", 1.3, (v) => "ca. " + de(v) + " km", T("Sydney=16100|Rio de Janeiro=10000|Kapstadt=9600|Tokio=8900|Los Angeles=9300|Peking=7350|New York=6400|Kairo=2900|Madrid=1870|Istanbul=1740|Moskau=1610|Rom=1180|London=930|Paris=880|Wien=520|München=505|Prag=280|Hamburg=255"), 45],
  ["Natur & Tiere", "vgl-gewicht", "Welches Tier ist am schwersten", "Welches Tier ist am leichtesten", 1.9, (v) => v >= 1000 ? "ca. " + de(v / 1000, 1) + " t" : v >= 1 ? "ca. " + de(v, 1) + " kg" : "ca. " + de(v * 1000) + " g", T("Blauwal=150000|Elefant=5500|Nashorn=2200|Giraffe=1000|Eisbär=450|Löwe=190|Gorilla=160|Strauß=120|Wolf=40|Biber=20|Fuchs=7|Hauskatze=4.5|Igel=1|Eichhörnchen=0.35|Maus=0.02"), 55],
  ["Natur & Tiere", "vgl-tempo", "Welches Tier ist am schnellsten", "Welches Tier ist am langsamsten", 1.4, (v) => "bis ca. " + (v < 1 ? de(v, 3) : de(v)) + " km/h", T("Wanderfalke im Sturzflug=320|Gepard=110|Pferd=65|Elefant=40|Huhn=14|Riesenschildkröte=0.3|Weinbergschnecke=0.003"), 25],
  ["Natur & Tiere", "vgl-alter", "Welches Tier kann am ältesten werden", "Welches Tier hat die kürzeste Lebenserwartung", 1.6, (v) => v < 0.1 ? "wenige Tage" : "ca. " + de(v, 1) + " Jahre", T("Grönlandhai=300|Riesenschildkröte=150|Elefant=65|Pferd=27|Hauskatze=15|Kaninchen=9|Hamster=2.5|Eintagsfliege=0.005"), 30],
  ["Wissenschaft", "vgl-planet", "Welcher Planet ist am größten", "Welcher Planet ist am kleinsten", 1.15, (v) => de(v) + " km Durchmesser", T("Jupiter=143000|Saturn=120500|Uranus=51100|Neptun=49500|Erde=12756|Venus=12104|Mars=6790|Merkur=4880"), 30],
  ["Wissenschaft", "vgl-sonne", "Welcher Planet ist am weitesten von der Sonne entfernt", "Welcher Planet ist der Sonne am nächsten", 1.2, (v) => de(v) + " Mio. km", T("Merkur=58|Venus=108|Erde=150|Mars=228|Jupiter=778|Saturn=1430|Uranus=2870|Neptun=4500"), 30],
  ["Wissenschaft", "vgl-dichte", "Was ist bei gleicher Größe am schwersten", "Was ist bei gleicher Größe am leichtesten", 1.3, (v) => de(v, 1) + " g pro cm³", T("Gold=19.3|Blei=11.3|Eisen=7.9|Aluminium=2.7|Wasser=1|Kiefernholz=0.5|Kork=0.2"), 25],
  ["Wissenschaft", "vgl-erfindung", "Was gab es zuerst", "Was kam zuletzt", "+8", yr, T("Buchdruck in Europa=1450|Heißluftballon=1783|Fotografie=1826|Dynamit=1867|Telefon=1876|Auto mit Benzinmotor=1886|Röntgenbilder=1895|Motorflugzeug=1903|Penicillin=1928|Atombombe=1945|Satellit im All=1957|World Wide Web=1989|iPhone=2007"), 50],
  ["Technik & Games", "vgl-hoehe", "Welches Bauwerk ist am höchsten", "Welches Bauwerk ist am niedrigsten", 1.2, (v) => de(v) + " m", T("Burj Khalifa=828|One World Trade Center=541|Berliner Fernsehturm=368|Eiffelturm=330|Kölner Dom=157|Big Ben=96|Schiefer Turm von Pisa=57|Brandenburger Tor=26"), 35],
  ["Technik & Games", "vgl-technik", "Was erschien oder startete zuerst", "Was erschien oder startete zuletzt", "+3", yr, T("Commodore 64=1982|Game Boy=1989|erste PlayStation=1994|Amazon=1994|Windows 95=1995|Nintendo 64=1996|Google=1998|erste Xbox=2001|Wikipedia=2001|Facebook=2004|YouTube=2005|Nintendo Wii=2006|WhatsApp=2009|Instagram=2010|Twitch=2011|Discord=2015|Nintendo Switch=2017|PlayStation 5=2020|ChatGPT=2022"), 60],
  ["Technik & Games", "vgl-spiel", "Welches Spiel erschien zuerst", "Welches Spiel erschien zuletzt", "+3", yr, T("Pong=1972|Pac-Man=1980|Tetris=1984|Super Mario Bros.=1985|Counter-Strike=2000|World of Warcraft=2004|League of Legends=2009|GTA V=2013|Overwatch=2016|Fortnite=2017|Among Us=2018|Elden Ring=2022"), 45],
  ["Geschichte", "vgl-ereignis", "Was geschah zuerst", "Was geschah zuletzt", "+6", yr, T("Bau der Cheops-Pyramide=-2560|Ermordung von Julius Caesar=-44|Untergang von Pompeji=79|Kaiserkrönung Karls des Großen=800|Ankunft von Kolumbus in Amerika=1492|Luthers Thesenanschlag=1517|Beginn des Dreißigjährigen Krieges=1618|Unabhängigkeitserklärung der USA=1776|Beginn der Französischen Revolution=1789|Schlacht bei Waterloo=1815|Gründung des Deutschen Kaiserreichs=1871|Untergang der Titanic=1912|Beginn des Zweiten Weltkriegs=1939|Gründung der Bundesrepublik=1949|Bau der Berliner Mauer=1961|Erste Mondlandung=1969|Reaktorunglück von Tschernobyl=1986|Fall der Berliner Mauer=1989|Einführung des Euro-Bargelds=2002|Beginn der Corona-Pandemie=2020"), 80],
  ["Geschichte", "vgl-person", "Wer wurde zuerst geboren", "Wer wurde zuletzt geboren", "+12", (y) => yr(y), T("Kleopatra=-69|Dschingis Khan=1162|Leonardo da Vinci=1452|Martin Luther=1483|William Shakespeare=1564|Isaac Newton=1643|Johann Sebastian Bach=1685|Johann Wolfgang von Goethe=1749|Napoleon Bonaparte=1769|Charles Darwin=1809|Albert Einstein=1879|Anne Frank=1929|Elvis Presley=1935|Michael Jackson=1958|Lionel Messi=1987"), 60],
  ["Film & Musik", "vgl-film", "Welcher Film kam zuerst ins Kino", "Welcher Film kam zuletzt ins Kino", "+4", yr, T("King Kong und die weiße Frau=1933|Schneewittchen und die sieben Zwerge=1937|Psycho=1960|Das Dschungelbuch (Zeichentrick)=1967|Der Pate=1972|Der weiße Hai=1975|Krieg der Sterne=1977|E.T.=1982|Zurück in die Zukunft=1985|Dirty Dancing=1987|Kevin allein zu Haus=1990|Jurassic Park=1993|Titanic=1997|Matrix=1999|Shrek=2001|Findet Nemo=2003|Avatar=2009|Die Eiskönigin=2013|Avengers: Endgame=2019|Barbie=2023"), 80],
  ["Essen & Trinken", "vgl-kalorien", "Was hat pro 100 Gramm die meisten Kalorien", "Was hat pro 100 Gramm die wenigsten Kalorien", 1.35, (v) => "ca. " + de(v) + " kcal", T("Olivenöl=880|Butter=740|Kartoffelchips=540|Gouda=360|Gummibärchen=340|Pommes=290|Toastbrot=260|Avocado=160|Hähnchenbrust=110|Banane=90|Apfel=52|Wassermelone=30|Salatgurke=12"), 50],
  ["Sport", "vgl-team", "Bei welcher Sportart stehen pro Team die meisten Spieler auf dem Feld", "Bei welcher Sportart stehen pro Team die wenigsten Spieler auf dem Feld", "+1", (v) => v + " Spieler", T("Rugby Union=15|Fußball=11|Handball=7|Volleyball=6|Basketball=5|Beachvolleyball=2"), 22],
  ["Sport", "vgl-ball", "Welcher Ball ist am größten", "Welcher Ball ist am kleinsten", 1.2, (v) => "ca. " + de(v, 1) + " cm Durchmesser", T("Basketball=24|Handball=18.5|Baseball=7.4|Billardkugel=5.7|Golfball=4.3|Bocciakugel=10.7|Wasserball=22"), 22],
];
// „Was gehört NICHT dazu?“: [Kategorie, Frage, gehört dazu, gehört nicht dazu, Stufe]
const L = (s) => s.split(",").map((x) => x.trim());
const NOT = [
  ["Film & Musik", "Was ist KEIN Blasinstrument", L("Trompete,Querflöte,Klarinette,Saxofon,Posaune,Oboe,Tuba"), L("Geige,Klavier,Cello,Harfe,Gitarre,Schlagzeug,Bratsche"), 1],
  ["Film & Musik", "Wer gehörte NICHT zu den Beatles", L("John Lennon,Paul McCartney,George Harrison,Ringo Starr"), L("Mick Jagger,Freddie Mercury,Elton John,David Bowie,Phil Collins"), 1],
  ["Film & Musik", "Was ist KEIN Disney-Zeichentrickfilm", L("Der König der Löwen,Arielle die Meerjungfrau,Bambi,Dumbo,Aladdin,Mulan"), L("Shrek,Madagascar,Minions,Kung Fu Panda,Drachenzähmen leicht gemacht"), 2],
  ["Wissenschaft", "Was ist KEIN Planet unseres Sonnensystems", L("Merkur,Venus,Mars,Jupiter,Saturn,Uranus,Neptun"), L("Pluto,Titan,Sirius,Ganymed,Polarstern"), 1],
  ["Wissenschaft", "Was ist KEIN chemisches Element", L("Eisen,Gold,Helium,Schwefel,Chlor,Kupfer,Zink,Jod"), L("Stahl,Bronze,Messing,Wasser,Kochsalz,Luft"), 2],
  ["Wissenschaft", "Welche Zahl ist KEINE Primzahl", L("7,11,13,17,19,23,29,31,37,41"), L("9,15,21,27,33,39,51,57"), 2],
  ["Natur & Tiere", "Welches Tier ist KEIN Säugetier", L("Delfin,Fledermaus,Schnabeltier,Igel,Robbe,Känguru,Blauwal"), L("Pinguin,Hai,Krokodil,Strauß,Frosch,Thunfisch"), 1],
  ["Natur & Tiere", "Welches Tier ist KEIN Vogel", L("Pinguin,Strauß,Kiwi,Kolibri,Eule,Flamingo,Specht"), L("Fledermaus,Schmetterling,Flughund,Libelle,Flughörnchen"), 1],
  ["Natur & Tiere", "Welcher Baum ist KEIN Nadelbaum", L("Fichte,Tanne,Kiefer,Lärche,Eibe,Zeder"), L("Buche,Eiche,Birke,Linde,Ahorn,Kastanie"), 1],
  ["Geografie", "Was ist KEIN deutsches Bundesland", L("Bayern,Hessen,Saarland,Thüringen,Brandenburg,Bremen,Sachsen-Anhalt"), L("Franken,Ruhrgebiet,Allgäu,Eifel,Harz"), 1],
  ["Geografie", "Welches Land gehört NICHT zur Europäischen Union", L("Deutschland,Polen,Kroatien,Finnland,Portugal,Malta,Irland"), L("Schweiz,Norwegen,Island,Serbien,Großbritannien"), 2],
  ["Geografie", "Welches Land liegt NICHT in Afrika", L("Kenia,Ghana,Marokko,Namibia,Senegal,Uganda,Tunesien"), L("Jordanien,Jemen,Oman,Nepal,Haiti,Suriname"), 2],
  ["Geografie", "Welches Land liegt NICHT in Südamerika", L("Peru,Chile,Bolivien,Uruguay,Ecuador,Paraguay"), L("Mexiko,Kuba,Panama,Honduras,Guatemala"), 2],
  ["Geografie", "Welche Stadt ist KEINE Hauptstadt", L("Madrid,Oslo,Lissabon,Canberra,Ottawa,Ankara,Bern,Warschau"), L("Sydney,Istanbul,Toronto,New York,Zürich,Rio de Janeiro,Barcelona,Mailand"), 2],
  ["Technik & Games", "Welche Figur stammt NICHT von Nintendo", L("Mario,Kirby,Yoshi,Donkey Kong,Luigi,Bowser"), L("Sonic,Lara Croft,Crash Bandicoot,Master Chief,Kratos"), 1],
  ["Technik & Games", "Was ist KEINE Programmiersprache", L("Python,Java,Ruby,PHP,Swift,Kotlin,JavaScript"), L("Firefox,Photoshop,Bluetooth,Linux,Chrome"), 2],
  ["Sport", "Welche Sportart gehört NICHT zu den Olympischen Sommerspielen", L("Schwimmen,Turnen,Fechten,Rudern,Judo,Bogenschießen"), L("Biathlon,Skispringen,Curling,Eishockey,Rodeln"), 1],
  ["Essen & Trinken", "Was ist KEINE Nudelsorte", L("Penne,Farfalle,Rigatoni,Tagliatelle,Fusilli,Linguine"), L("Focaccia,Ciabatta,Mozzarella,Bruschetta,Prosciutto"), 1],
  ["Essen & Trinken", "Was ist KEIN Käse", L("Gouda,Camembert,Feta,Emmentaler,Parmesan,Gorgonzola"), L("Salami,Chorizo,Baguette,Pesto,Tofu"), 1],
  ["Essen & Trinken", "Was ist KEINE Zitrusfrucht", L("Zitrone,Orange,Limette,Mandarine,Grapefruit,Pomelo"), L("Ananas,Mango,Kiwi,Pfirsich,Maracuja"), 1],
  ["Comics & Märchen", "Welches Märchen stammt NICHT von den Brüdern Grimm", L("Rotkäppchen,Hänsel und Gretel,Rapunzel,Rumpelstilzchen,Der Froschkönig,Dornröschen"), L("Die kleine Meerjungfrau,Das hässliche Entlein,Däumelinchen,Die Schneekönigin"), 3],
  ["Comics & Märchen", "Wer kommt NICHT in den Asterix-Comics vor", L("Obelix,Miraculix,Idefix,Majestix,Troubadix,Verleihnix"), L("Lucky Luke,Kapitän Haddock,Gaston,Spirou,Gargamel"), 1],
  ["Comics & Märchen", "Welcher Held gehört NICHT zu Marvel", L("Iron Man,Thor,Hulk,Captain America,Black Widow,Spider-Man"), L("Batman,Superman,Wonder Woman,Aquaman,The Flash"), 1],
  ["Geschichte", "Wer war NIE Bundeskanzler", L("Konrad Adenauer,Willy Brandt,Helmut Kohl,Helmut Schmidt,Gerhard Schröder,Angela Merkel"), L("Joachim Gauck,Johannes Rau,Theodor Heuss,Roman Herzog,Richard von Weizsäcker"), 2],
  ["Geschichte", "Wer war NIE Präsident der USA", L("Abraham Lincoln,John F. Kennedy,Barack Obama,Ronald Reagan,Richard Nixon,George Washington"), L("Benjamin Franklin,Martin Luther King,Al Gore,Hillary Clinton,Henry Ford"), 2],
  ["Sprache & Logik", "Welches Wort ist KEIN Verb", L("laufen,singen,denken,schreiben,lachen,springen"), L("Garten,schnell,Wolken,immer,Rücken,leise"), 1],
  ["Sprache & Logik", "Was ist KEIN Palindrom (vorwärts und rückwärts gleich)", L("Anna,Otto,Rentner,Reittier,Lagerregal,Kajak"), L("Emma,Banane,Lampe,Regen,Tomate"), 2],
];

module.exports = (api) => {
  let a = 20261224; const r = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const sh = (l) => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const out = [], or = (l) => l.slice(0, -1).join(", ") + " oder " + l[l.length - 1];
  const add = (cat, f, frage, right, wrong, lvl, info) => { const o = sh([right, ...wrong]); out.push({ cat, q: `${frage}: ${or(o)}?`, qs: frage + "?", a: [right], d: wrong, type: "text", lvl, fixed: true, f, cmp: true, info }); };
  for (const [cat, f, hi, lo, gap, fmt, data, max] of TAB) {
    const years = typeof gap === "string", g = years ? +gap.slice(1) : gap, up = fmt === yr || /geboren/.test(hi);   // bei Jahren heißt "zuerst" = kleinster Wert
    const seen = new Set(), per = {}; let n = 0;
    for (let t = 0; t < max * 60 && n < max; t++) {
      const first = r() < 0.6, small = up ? first : !first, w = data[Math.floor(r() * data.length)];
      const far = (x) => small ? (years ? x[1] - w[1] >= g : x[1] / w[1] >= g) : (years ? w[1] - x[1] >= g : w[1] / x[1] >= g);
      const rest = data.filter((x) => x !== w && far(x)); if (rest.length < 3) continue;
      const near = rest.sort((p, q) => Math.abs(p[1] - w[1]) - Math.abs(q[1] - w[1])).slice(0, 9), pick = sh(near).slice(0, 3);
      const key = small + "|" + w[0], id = key + [...pick].map((x) => x[0]).sort().join(); if (seen.has(id) || (per[key] || 0) >= Math.max(3, Math.ceil(max / 12))) continue;
      seen.add(id); per[key] = (per[key] || 0) + 1; n++;
      const next = Math.min(...pick.map((x) => years ? Math.abs(x[1] - w[1]) : Math.max(x[1] / w[1], w[1] / x[1])));
      const lvl = years ? (next >= g * 6 ? 1 : next >= g * 2.2 ? 2 : 3) : (next >= 1 + (g - 1) * 6 ? 1 : next >= 1 + (g - 1) * 2 ? 2 : 3);
      add(cat, f, first ? hi : lo, w[0], pick.map((x) => x[0]), lvl, [w, ...pick].sort((p, q) => up ? p[1] - q[1] : q[1] - p[1]).map((x) => `${x[0]}: ${fmt(x[1])}`).join(" · "));
    }
  }
  for (const [cat, frage, yes, no, lvl] of NOT) {
    const seen = new Set(), f = "nicht-" + api.shortHash(frage);
    for (let t = 0; t < 200 && seen.size < 16; t++) { const w = no[seen.size % no.length], p = sh(yes).slice(0, 3), id = w + [...p].sort().join(); if (seen.has(id)) continue; seen.add(id); add(cat, f, frage, w, p, lvl, ""); }
  }
  return out;
};
