// Natur & Tiere
// Tier|Klasse|Ernährung|Stufe      (Klasse: Säugetier, Vogel, Reptil, Amphibie, Fisch, Insekt, Spinnentier, Krebstier, Weichtier)
const TIERE = `
Delfin|Säugetier|Fleischfresser|1
Blauwal|Säugetier|Fleischfresser|2
Fledermaus|Säugetier|-|2
Schnabeltier|Säugetier|Fleischfresser|3
Känguru|Säugetier|Pflanzenfresser|1
Koala|Säugetier|Pflanzenfresser|1
Elefant|Säugetier|Pflanzenfresser|1
Giraffe|Säugetier|Pflanzenfresser|1
Nashorn|Säugetier|Pflanzenfresser|2
Flusspferd|Säugetier|Pflanzenfresser|2
Zebra|Säugetier|Pflanzenfresser|1
Löwe|Säugetier|Fleischfresser|1
Gepard|Säugetier|Fleischfresser|1
Eisbär|Säugetier|Fleischfresser|1
Braunbär|Säugetier|Allesfresser|2
Wolf|Säugetier|Fleischfresser|1
Fuchs|Säugetier|Allesfresser|2
Wildschwein|Säugetier|Allesfresser|2
Igel|Säugetier|-|2
Eichhörnchen|Säugetier|Pflanzenfresser|1
Biber|Säugetier|Pflanzenfresser|2
Faultier|Säugetier|Pflanzenfresser|2
Panda|Säugetier|Pflanzenfresser|1
Orang-Utan|Säugetier|-|2
Schimpanse|Säugetier|Allesfresser|2
Pinguin|Vogel|Fleischfresser|1
Strauß|Vogel|Allesfresser|2
Adler|Vogel|Fleischfresser|1
Eule|Vogel|Fleischfresser|1
Kolibri|Vogel|-|2
Storch|Vogel|Fleischfresser|1
Specht|Vogel|Insektenfresser|2
Kiwi|Vogel|Insektenfresser|3
Papagei|Vogel|Pflanzenfresser|1
Flamingo|Vogel|Allesfresser|2
Krokodil|Reptil|Fleischfresser|1
Schildkröte|Reptil|-|1
Chamäleon|Reptil|Insektenfresser|2
Komodowaran|Reptil|Fleischfresser|2
Kobra|Reptil|Fleischfresser|2
Gecko|Reptil|Insektenfresser|2
Frosch|Amphibie|Insektenfresser|1
Salamander|Amphibie|Insektenfresser|2
Axolotl|Amphibie|Fleischfresser|3
Kröte|Amphibie|Insektenfresser|1
Weißer Hai|Fisch|Fleischfresser|1
Seepferdchen|Fisch|Fleischfresser|2
Clownfisch|Fisch|Allesfresser|2
Lachs|Fisch|Fleischfresser|1
Hecht|Fisch|Fleischfresser|2
Biene|Insekt|Pflanzenfresser|1
Ameise|Insekt|Allesfresser|1
Schmetterling|Insekt|Pflanzenfresser|1
Marienkäfer|Insekt|Fleischfresser|1
Libelle|Insekt|Fleischfresser|2
Heuschrecke|Insekt|Pflanzenfresser|2
Stechmücke|Insekt|-|1
Spinne|Spinnentier|Fleischfresser|1
Skorpion|Spinnentier|Fleischfresser|2
Zecke|Spinnentier|Fleischfresser|2
Krabbe|Krebstier|Allesfresser|2
Hummer|Krebstier|Allesfresser|2
Garnele|Krebstier|Allesfresser|2
Oktopus|Weichtier|Fleischfresser|2
Weinbergschnecke|Weichtier|Pflanzenfresser|2
Tintenfisch|Weichtier|Fleischfresser|2
`;
const JUNG = `Hund|Welpe|1;Katze|Kätzchen|1;Pferd|Fohlen|1;Rind|Kalb|1;Schwein|Ferkel|1;Schaf|Lamm|1;Ziege|Zicklein|1;Huhn|Küken|1;Hase|Häschen|1;Reh|Kitz|2;Fuchs|Welpe|3;Wolf|Welpe|3;Elefant|Kalb|2;Giraffe|Kalb|3;Känguru|Joey|2;Frosch|Kaulquappe|1;Schmetterling|Raupe|1;Delfin|Kalb|3;Gans|Gössel|3;Hirsch|Kalb|3;Eichhörnchen|Kobel|3;Bär|Junges|3;Esel|Fohlen|3;Biene|Larve|2;Aal|Glasaal|3;Löwe|Welpe|3;Pinguin|Küken|2;Igel|Igelbaby|3;Fledermaus|Welpe|3`;
const LAUT = `Hund|bellen|1;Katze|miauen|1;Kuh|muhen|1;Schwein|grunzen|1;Schaf|blöken|1;Pferd|wiehern|1;Esel|iahen|2;Ente|schnattern|1;Hahn|krähen|1;Frosch|quaken|1;Löwe|brüllen|1;Wolf|heulen|1;Biene|summen|1;Schlange|zischen|1;Elefant|trompeten|2;Taube|gurren|2;Grille|zirpen|2;Maus|piepsen|1;Hirsch|röhren|2;Specht|hämmern|3;Kuckuck|rufen|2;Mücke|sirren|3;Bär|brummen|2;Gans|schnattern|3;Ziege|meckern|2;Eule|schuhuen|3`;
const GRUPPE = `Wölfen|Rudel|1;Löwen|Rudel|1;Kühen|Herde|1;Schafen|Herde|1;Elefanten|Herde|1;Fischen|Schwarm|1;Gänsen|Schwarm|2;Bienen|Volk|2;Ameisen|Staat|3;Delfinen|Schule|3;Walen|Schule|3;Affen|Horde|3;Krähen|Schwarm|2;Hirschen|Rudel|3;Heuschrecken|Schwarm|2`;
const GESCHLECHT = `ein männliches Schaf|Widder|2;ein weibliches Pferd|Stute|1;ein männliches Pferd (Zuchttier)|Hengst|2;eine männliche Ente|Erpel|1;eine männliche Katze|Kater|1;ein männliches Schwein|Eber|2;ein weibliches Schwein|Sau|2;eine männliche Ziege|Bock|2;ein weibliches Reh|Ricke|3;ein männliches Reh|Bock|3;ein weibliches Huhn|Henne|1;eine männliche Gans|Ganter|3`;
const SUPER = `
Welches ist das schnellste Landtier?|Gepard|1
Welches ist der schnellste Vogel im Sturzflug?|Wanderfalke|3
Welches ist das größte Landtier?|Afrikanischer Elefant|Elefant|1
Welches ist das größte Tier der Erde?|Blauwal|1
Welches ist das höchste Landtier?|Giraffe|1
Welches ist das langsamste Säugetier?|Faultier|2
Welcher ist der größte lebende Vogel?|Strauß|1
Welcher ist der kleinste Vogel der Welt?|Kolibri|Bienenelfe|2
Welches ist die größte Echse der Welt?|Komodowaran|2
Welches ist das größte Nagetier der Welt?|Wasserschwein|Capybara|3
Welcher Fisch ist der größte Fisch der Welt?|Walhai|3
Welches Tier ernährt sich fast nur von Eukalyptusblättern?|Koala|1
Welches Tier ernährt sich fast nur von Bambus?|Panda|Großer Panda|1
Welches Tier hat drei Herzen?|Oktopus|Tintenfisch|3
Welches Tier kann sein Aussehen der Umgebung anpassen und hat eine lange Zunge?|Chamäleon|1
Welches Tier legt als Säugetier Eier?|Schnabeltier|3
Welcher Vogel kann nicht fliegen und lebt in der Antarktis?|Pinguin|1
Welcher Vogel baut sein Nest oft auf Schornsteinen und bringt laut Legende die Babys?|Storch|1
Welcher Vogel ahmt Stimmen nach und lebt in tropischen Wäldern?|Papagei|1
Welcher Vogel kann rückwärts fliegen?|Kolibri|3
Welches Tier trägt sein Haus auf dem Rücken?|Schnecke|Weinbergschnecke|1
Welches Tier hat einen Rüssel und große Ohren?|Elefant|1
Welches Tier ist als „Wüstenschiff“ bekannt?|Kamel|1
Welches Tier hat schwarz-weiße Streifen?|Zebra|1
Welches Tier nutzt Echoortung, um im Dunkeln zu navigieren (zum Beispiel ein Säugetier mit Flügeln)?|Fledermaus|2
Welches Tier ist das Wappentier Berlins?|Bär|Berliner Bär|1
Welcher Vogel ist das Wappentier Deutschlands?|Adler|Bundesadler|1
Wie heißt das größte Raubtier an Land?|Eisbär|2
Welche Schlange ist die längste der Welt?|Netzpython|3
Welches Insekt kann ein Vielfaches seines Körpergewichts tragen und lebt in einem Staat?|Ameise|2
Welches Tier gibt Honig?|Biene|Honigbiene|1
Welches Tier wird oft als „bester Freund des Menschen“ bezeichnet?|Hund|1
Welcher Fisch wandert zum Laichen die Flüsse hinauf und ist für seinen Sprung bekannt?|Lachs|2
Welcher Fisch ist für sein Leuchtorgan an der Tiefsee-Angel bekannt?|Anglerfisch|3
Welches Säugetier kann fliegen?|Fledermaus|1
Welches Tier ist ein Beuteltier aus Australien mit Eukalyptus-Diät?|Koala|1
Welches Tier ist das Maskottchen des WWF?|Panda|Großer Panda|2
Wie heißt das Männchen der Biene, das keinen Stachel hat?|Drohne|3
Wie heißt die Anführerin im Bienenstaat?|Königin|Bienenkönigin|1
Wie heißt der Vorgang, wenn sich eine Raupe in einen Schmetterling verwandelt?|Metamorphose|Verpuppung|2
Wie nennt man Tiere, die nur nachts aktiv sind?|nachtaktiv|Nachtaktiv|2
Wie nennt man Tiere, die ihren Winter verschlafen?|Winterschläfer|Winterschlaf|2
Wie nennt man Vögel, die im Winter in den Süden ziehen?|Zugvögel|1
Wie nennt man Tiere, die Pflanzen fressen?|Pflanzenfresser|Herbivoren|1
Wie nennt man Tiere, die Fleisch fressen?|Fleischfresser|Karnivoren|1
Wie nennt man Tiere, die beides fressen?|Allesfresser|Omnivoren|1
Wie nennt man Tiere ohne Wirbelsäule?|Wirbellose|2
Wie nennt man Säugetiere, die ihre Jungen in einem Beutel tragen?|Beuteltiere|2
Wie viele Beine hat eine Spinne?|8|acht|1
Wie viele Beine hat ein Insekt?|6|sechs|1
Wie viele Arme hat ein Oktopus?|8|acht|1
Wie viele Herzen hat ein Oktopus?|3|drei|3
Wie viele Mägen (Abteilungen) hat eine Kuh?|4|vier|3
Wie viele Höcker hat ein Dromedar?|1|einen|2
Wie viele Höcker hat ein Trampeltier?|2|zwei|2
Wie viele Flügel hat ein Schmetterling?|4|vier|1
`;
const PFLANZEN = `
Welche Frucht trägt die Eiche?|Eichel|1
Welche Frucht trägt die Rotbuche?|Bucheckern|Bucheckern|3
Welche Frucht trägt die Rosskastanie?|Kastanie|Rosskastanie|1
Welcher Nadelbaum wirft im Herbst seine Nadeln ab?|Lärche|3
Welcher Baum hat eine weiße Rinde mit dunklen Streifen?|Birke|2
Welcher ist der häufigste Baum in Deutschland?|Kiefer|Waldkiefer|Föhre|3
Welcher ist der größte Baum der Welt (nach Volumen)?|Mammutbaum|Riesenmammutbaum|3
Welche Pflanze ist als „Pusteblume“ bekannt?|Löwenzahn|1
Welche Pflanze wächst als Frühlingsblume aus einer Zwiebel und ist das Symbol der Niederlande?|Tulpe|1
Welche Blume folgt dem Lauf der Sonne?|Sonnenblume|1
Welche Blume hat Dornen und gilt als Symbol der Liebe?|Rose|1
Welche rote Blume wächst auf Feldern und ist ein Symbol des Gedenkens?|Mohn|Klatschmohn|2
Welche violette Pflanze duftet und wird für Duftsäckchen genutzt?|Lavendel|2
Welche Pflanze fängt Insekten mit klappbaren Blättern?|Venusfliegenfalle|2
Welche Pflanze speichert Wasser und hat Stacheln statt Blättern?|Kaktus|1
Welche Pflanze brennt bei Berührung auf der Haut?|Brennnessel|1
Welche Pflanze liefert Zucker in Europa (eine Rübe)?|Zuckerrübe|2
Welche Pflanze ist die Hauptzutat von Tofu?|Sojabohne|Soja|2
Welche Pflanze liefert Kautschuk?|Kautschukbaum|Gummibaum|3
Welche Pflanze liefert Kakao?|Kakaobaum|Kakao|2
Welche Pflanze liefert Kaffee?|Kaffeestrauch|Kaffeepflanze|2
Wie nennt man den Prozess, bei dem Pflanzen aus Licht, Wasser und CO₂ Zucker herstellen?|Photosynthese|Fotosynthese|1
Wie nennt man die Übertragung von Pollen auf die Blüte?|Bestäubung|2
Wie heißt der unterirdische Teil einer Pflanze?|Wurzel|1
Wie nennt man den Wald in den Tropen mit viel Regen?|Regenwald|1
Wie heißt der größte Regenwald der Erde?|Amazonas-Regenwald|Amazonas|1
Wie nennt man die baumlose, kalte Region im hohen Norden?|Tundra|2
Wie nennt man den riesigen Nadelwaldgürtel im Norden Russlands und Kanadas?|Taiga|3
Wie nennt man die baumlose Graslandschaft in Südosteuropa und Zentralasien?|Steppe|2
Wie nennt man die Graslandschaft Afrikas mit Löwen und Gnus?|Savanne|1
Wie heißt das größte Korallenriff der Welt?|Great Barrier Reef|1
Wie heißt das UNESCO-Weltnaturerbe mit Gezeiten an der Nordseeküste?|Wattenmeer|2
Wie nennt man den Wechsel von Ebbe und Flut?|Gezeiten|Tide|1
Wie nennt man Hochwasser bei Sturm an der Nordsee?|Sturmflut|2
Wie nennt man eine Wolke, die wie ein weißer Watteball aussieht?|Cumulus|Haufenwolke|3
Wie nennt man federartige, hohe Wolken?|Zirruswolken|Zirrus|Federwolken|3
Wie nennt man gefrorenen Regen, der als Eiskörner fällt?|Hagel|1
Wie nennt man einen Wirbelsturm über dem Atlantik?|Hurrikan|2
Wie nennt man einen Wirbelsturm im Pazifik?|Taifun|2
Wie nennt man einen Wirbelsturm über Land mit einem Rüssel aus Wolken?|Tornado|1
Wie nennt man eine Naturkatastrophe, bei der Wellen durch ein Seebeben entstehen?|Tsunami|1
Wie nennt man ein Gebirge, aus dem Lava austritt?|Vulkan|1
Wie nennt man den Teil eines Eisbergs, der über Wasser zu sehen ist (etwa 10 %)? Wie viel Prozent sieht man ungefähr?|10|3
In welcher Jahreszeit fallen die Blätter der Laubbäume?|Herbst|1
Welche Mondphase heißt, wenn der Mond nicht zu sehen ist?|Neumond|2
Wie nennt man den Zeitpunkt, an dem Tag und Nacht gleich lang sind?|Tagundnachtgleiche|Äquinoktium|3
Wie nennt man den längsten Tag des Jahres?|Sommersonnenwende|2
Wie nennt man ein Erdbebenzentrum an der Oberfläche?|Epizentrum|3
Wie nennt man die Gesamtheit aller Lebewesen in einem Lebensraum?|Ökosystem|3
Wie nennt man den Kreislauf des Wassers von Verdunstung bis Niederschlag?|Wasserkreislauf|1
Welches Gas gilt als Hauptursache des menschengemachten Treibhauseffekts?|Kohlendioxid|CO2|2
`;
module.exports = (api) => {
  const out = [];
  const L = (t) => t.trim().split("\n").map((l) => l.split("|"));
  const S = (t) => t.split(";").map((x) => x.trim()).filter(Boolean).map((x) => x.split("|"));
  const art = { Delfin: "ein", Känguru: "ein" };
  for (const [t, kl, nah, lv] of L(TIERE)) {
    out.push(api.T("Natur & Tiere", `Zu welcher Tierklasse gehört ${/^(Weißer Hai|Weinbergschnecke)$/.test(t) ? "die Art " : "das Tier "}${t}?`, kl, { lvl: +lv, d: ["Säugetier", "Vogel", "Reptil", "Amphibie", "Fisch", "Insekt", "Spinnentier", "Krebstier", "Weichtier"], f: "tierklasse" }));
    if (nah !== "Insektenfresser" && nah !== "-") out.push(api.T("Natur & Tiere", `Wie ernährt sich überwiegend das Tier „${t}“ – als Pflanzenfresser, Fleischfresser oder Allesfresser?`, nah, { lvl: Math.min(3, +lv + 1), d: ["Pflanzenfresser", "Fleischfresser", "Allesfresser"], f: "ernaehrung" }));
  }
  const DAT = { Hund: "einem Hund", Katze: "einer Katze", Pferd: "einem Pferd", Rind: "einem Rind", Schwein: "einem Schwein", Schaf: "einem Schaf", Ziege: "einer Ziege", Huhn: "einem Huhn", Hase: "einem Hasen", Reh: "einem Reh", Fuchs: "einem Fuchs", Wolf: "einem Wolf", Elefant: "einem Elefanten", Giraffe: "einer Giraffe", Känguru: "einem Känguru", Frosch: "einem Frosch", Schmetterling: "einem Schmetterling", Delfin: "einem Delfin", Gans: "einer Gans", Hirsch: "einem Hirsch", Eichhörnchen: "einem Eichhörnchen", Bär: "einem Bären", Esel: "einem Esel", Biene: "einer Biene", Aal: "einem Aal", Löwe: "einem Löwen", Pinguin: "einem Pinguin", Igel: "einem Igel", Fledermaus: "einer Fledermaus" };
  for (const [t, j, ...rest] of S(JUNG)) { const lv = +rest[rest.length - 1], alts = rest.slice(0, -1); out.push(api.T("Natur & Tiere", `Wie nennt man das Jungtier von ${DAT[t]}?`, [j, ...alts], { lvl: lv, g: "jungtier", f: "jungtier" })); }
  api.extra("jungtier", ["Welpe", "Fohlen", "Kalb", "Ferkel", "Lamm", "Küken", "Kitz", "Kätzchen", "Zicklein", "Raupe", "Kaulquappe", "Larve", "Frischling", "Junges", "Joey", "Häschen", "Gössel", "Kobel", "Insel"].filter((x) => x !== "Insel"));
  for (const [t, v, lv] of S(LAUT)) out.push(api.T("Natur & Tiere", `Wie nennt man den Laut, den ${/^(Katze|Kuh|Ente|Biene|Schlange|Taube|Grille|Maus|Ziege|Eule|Gans|Mücke)$/.test(t) ? "eine" : "ein"} ${t} von sich gibt?`, [v, v.replace(/en$/, "t"), v.charAt(0).toUpperCase() + v.slice(1)], { lvl: +lv, g: "tierlaut", f: "tierlaut" }));
  api.extra("tierlaut", ["bellen", "miauen", "muhen", "grunzen", "blöken", "wiehern", "krähen", "quaken", "brüllen", "heulen", "summen", "zischen", "trompeten", "gurren", "zirpen", "piepsen", "röhren", "meckern", "schnurren", "knurren", "fauchen", "krächzen", "zwitschern", "gackern"]);
  for (const [g, v, lv] of S(GRUPPE)) out.push(api.T("Natur & Tiere", `Wie nennt man eine Gruppe von ${g}?`, v, { lvl: +lv, g: "tiergruppe", f: "tiergruppe" }));
  api.extra("tiergruppe", ["Rudel", "Herde", "Schwarm", "Volk", "Staat", "Schule", "Horde", "Kolonie", "Meute", "Gruppe", "Familie"]);
  for (const [g, v, lv] of S(GESCHLECHT)) out.push(api.T("Natur & Tiere", `Wie nennt man ${g}?`, v, { lvl: +lv, g: "tiername", f: "tiergeschlecht" }));
  api.extra("tiername", ["Widder", "Stute", "Hengst", "Erpel", "Kater", "Eber", "Sau", "Bock", "Ricke", "Henne", "Ganter", "Hahn", "Fähe", "Rammler", "Täuberich", "Gockel"]);
  for (const l of L(SUPER)) {
    if (l.length < 3) continue;
    const lv = +l[l.length - 1], q = l[0], a = l.slice(1, -1);
    if (/\?.*\?/.test(q) || /Wie viele Zähne hat ein Haifisch/.test(q) || /Wappentier Schleswig/.test(q) || /Wie nennt man den Teil eines Eisbergs/.test(q) || /Welches Tier wechselt mehrmals/.test(q) || /Wie viele Beine hat ein Tintenfisch/.test(q) || /Wie viele Zehen/.test(q)) continue;
    out.push(api.T("Natur & Tiere", q, a, { lvl: lv, f: /^Wie viele/.test(q) ? "tier-zahl" : /Superlativ|schnellste|größte|kleinste|höchste|langsamste|längste/.test(q) ? "tier-rekord" : /^Wie nennt|^Wie heißt/.test(q) ? "tier-begriff" : "tier-wissen", ...(/^\d+$/.test(a[0]) ? { type: "num", tol: 0 } : {}) }));
  }
  for (const l of L(PFLANZEN)) {
    if (l.length < 3) continue;
    const lv = +l[l.length - 1], q = l[0], a = l.slice(1, -1);
    if (/\?.*\?/.test(q)) continue;
    out.push(api.T("Natur & Tiere", q, a, { lvl: lv, f: /Pflanze|Blume|Baum|Frucht|Wurzel|Nadel|Blatt|Photosynthese|Bestäubung/.test(q) ? "pflanze" : "natur", ...(/^\d+$/.test(a[0]) ? { type: "num", tol: 0 } : {}) }));
  }
  const est = `
Lebenserwartung eines Hundes in Jahren (Durchschnitt)|12|.25
Höchstalter einer Galápagos-Riesenschildkröte in Jahren (ungefähr)|150|.3
Länge eines Blauwals in Metern|28|.15
Gewicht eines Blauwals in Tonnen|150|.3
Höhe einer ausgewachsenen Giraffe in Metern|5.5|.15
Höchstgeschwindigkeit eines Geparden in Kilometern pro Stunde|110|.1
Sturzfluggeschwindigkeit eines Wanderfalken in Kilometern pro Stunde|320|.15
Tragzeit eines Elefanten in Monaten|22|.1
Tragzeit eines Pferdes in Monaten|11|.1
Tragzeit einer Kuh in Monaten|9|.1
Schlafdauer eines Koalas in Stunden pro Tag|20|.15
Gewicht eines Straußeneis in Kilogramm|1.5|.2
Anzahl der Beine eines Tausendfüßlers (Rekord: Illacme plenipes) – ungefähr|750|.2
Herzschläge einer Maus pro Minute|600|.3
Länge einer Anakonda in Metern (maximal)|6|.3
Anzahl der Zähne eines erwachsenen Menschen (zum Vergleich: Haie wechseln Tausende)|32|.05
Spannweite eines Wanderalbatros in Metern|3|.15
Tauchtiefe eines Pottwals in Metern (maximal, ungefähr)|2000|.3
Höhe eines Mammutbaums in Metern (höchster Baum der Erde, Hyperion)|115|.1
Alter der ältesten bekannten Bäume (Grannenkiefern) in Jahren|4800|.15
Anteil der Erdoberfläche, der von Wasser bedeckt ist, in Prozent|71|.05
Anteil des Süßwassers am gesamten Wasser der Erde in Prozent|3|.5
Länge des Great Barrier Reefs in Kilometern|2300|.1
Höhe des höchsten Wasserfalls der Erde (Salto Ángel) in Metern|979|.1
`;
  out.push(...api.estLines("Natur & Tiere", est).filter((x) => !/Zähne eines erwachsenen|Beine eines Tausend|Alter der ältesten/.test(x.q)));
  return out;
};
