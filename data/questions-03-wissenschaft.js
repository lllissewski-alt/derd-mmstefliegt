// Wissenschaft: Elemente, Formeln, Einheiten, Weltraum, Körper, Erde, Mathe, Erfinder.
// Element: Ordnungszahl|Symbol|Name|Stufe
const ELEMENTE = `
1|H|Wasserstoff|1
2|He|Helium|1
3|Li|Lithium|2
4|Be|Beryllium|3
5|B|Bor|3
6|C|Kohlenstoff|1
7|N|Stickstoff|1
8|O|Sauerstoff|1
9|F|Fluor|2
10|Ne|Neon|2
11|Na|Natrium|1
12|Mg|Magnesium|2
13|Al|Aluminium|1
14|Si|Silizium|2
15|P|Phosphor|2
16|S|Schwefel|1
17|Cl|Chlor|1
18|Ar|Argon|3
19|K|Kalium|2
20|Ca|Calcium|1
22|Ti|Titan|2
24|Cr|Chrom|2
25|Mn|Mangan|3
26|Fe|Eisen|1
27|Co|Kobalt|3
28|Ni|Nickel|2
29|Cu|Kupfer|1
30|Zn|Zink|1
33|As|Arsen|3
35|Br|Brom|2
36|Kr|Krypton|3
47|Ag|Silber|1
48|Cd|Cadmium|3
50|Sn|Zinn|1
53|I|Iod|2
54|Xe|Xenon|3
56|Ba|Barium|3
74|W|Wolfram|2
78|Pt|Platin|2
79|Au|Gold|1
80|Hg|Quecksilber|1
82|Pb|Blei|1
86|Rn|Radon|3
88|Ra|Radium|3
92|U|Uran|2
94|Pu|Plutonium|3
`;
const FORMELN = `
Wasser|H2O|1
Kochsalz|NaCl|1
Kohlendioxid|CO2|1
Methan|CH4|2
Ammoniak|NH3|2
Ozon|O3|2
Traubenzucker (Glucose)|C6H12O6|3
Schwefelsäure|H2SO4|2
Salzsäure|HCl|2
Natron (Natriumhydrogencarbonat)|NaHCO3|3
Kalk (Calciumcarbonat)|CaCO3|2
Lachgas|N2O|3
Kohlenmonoxid|CO|2
Wasserstoffperoxid|H2O2|2
Essigsäure|CH3COOH|3
Salpetersäure|HNO3|3
Natronlauge|NaOH|2
Propan|C3H8|3
Quarz (Siliziumdioxid)|SiO2|3
Ethanol (Trinkalkohol)|C2H5OH|3
Rost (Eisen(III)-oxid)|Fe2O3|3
Schwefeldioxid|SO2|3
`;
const EINHEITEN = `
Kraft|Newton|2
Energie|Joule|2
Leistung|Watt|1
elektrische Spannung|Volt|1
elektrische Stromstärke|Ampere|1
elektrischer Widerstand|Ohm|2
Frequenz|Hertz|1
Druck|Pascal|2
Temperatur (SI-Einheit)|Kelvin|2
Lichtstärke|Candela|3
Stoffmenge|Mol|2
elektrische Ladung|Coulomb|3
elektrische Kapazität|Farad|3
magnetische Flussdichte|Tesla|3
radioaktive Aktivität|Becquerel|3
Beleuchtungsstärke|Lux|3
Lautstärke|Dezibel|1
Masse (SI-Einheit)|Kilogramm|1
Zeit (SI-Einheit)|Sekunde|1
Länge (SI-Einheit)|Meter|1
`;
const MONDE = `
Mars|Phobos|2
Mars|Deimos|3
Jupiter|Io|3
Jupiter|Europa|2
Jupiter|Ganymed|2
Jupiter|Kallisto|3
Saturn|Titan|2
Saturn|Enceladus|3
Neptun|Triton|3
Uranus|Titania|3
Erde|Mond|1
Pluto|Charon|3
`;
const FAKTEN = `
Welcher Planet ist der größte im Sonnensystem?|Jupiter|1
Welcher Planet ist der kleinste im Sonnensystem?|Merkur|1
Welcher Planet ist der heißeste im Sonnensystem?|Venus|2
Welcher Planet wird „der Rote Planet“ genannt?|Mars|1
Welcher Planet ist für seine auffälligen Ringe bekannt?|Saturn|1
Welcher Planet dreht sich fast „auf der Seite liegend“ um die Sonne?|Uranus|3
Welcher Planet ist der sonnenfernste im Sonnensystem?|Neptun|2
Welcher Planet ist der Sonne am nächsten?|Merkur|1
Wie heißt unsere Galaxie?|Milchstraße|1
Wie heißt die nächstgelegene große Spiralgalaxie?|Andromeda-Galaxie|Andromeda|3
Welcher Stern ist von der Erde aus der hellste am Nachthimmel (ohne die Sonne)?|Sirius|3
Wie heißt der der Sonne nächste Stern?|Proxima Centauri|3
Wie heißt der Stern, der fast genau im Norden steht?|Polarstern|2
Wie heißt der berühmte Komet, der etwa alle 76 Jahre sichtbar ist?|Halleyscher Komet|Halley|2
Wer war der erste Mensch im Weltall?|Juri Gagarin|Gagarin|2
Wer betrat als erster Mensch den Mond?|Neil Armstrong|Armstrong|1
Wie hieß die erste Mondlandung der NASA mit Menschen?|Apollo 11|2
Wie hieß die Hündin, die als erstes Lebewesen die Erde umkreiste?|Laika|2
Wie heißt das berühmte Weltraumteleskop der NASA, das 1990 gestartet wurde?|Hubble|Hubble-Teleskop|2
Wie heißt das Nachfolgeteleskop, das 2021 gestartet wurde?|James Webb|James-Webb-Weltraumteleskop|3
Wie heißt die bemannte Raumstation, die die Erde umkreist?|ISS|Internationale Raumstation|1
Welches Gas macht den größten Teil der Luft aus?|Stickstoff|1
Welches Gas atmen Menschen zum Leben ein?|Sauerstoff|1
Welches Gas nehmen Pflanzen für die Photosynthese auf?|Kohlendioxid|CO2|1
Wie heißt der grüne Pflanzenfarbstoff?|Chlorophyll|1
Wie heißt der Zellbestandteil, der als „Kraftwerk der Zelle“ gilt?|Mitochondrium|Mitochondrien|2
Wie heißt der Träger der Erbinformation?|DNA|DNS|1
Wie heißt der rote Blutfarbstoff?|Hämoglobin|2
Welches Organ pumpt das Blut durch den Körper?|Herz|1
Welches ist das größte Organ des Menschen?|Haut|2
Welches Organ filtert das Blut und bildet den Urin?|Niere|Nieren|2
Welches Organ produziert Galle?|Leber|2
Welche Drüse produziert das Hormon Insulin?|Bauchspeicheldrüse|Pankreas|2
Welches Vitamin wird durch Sonnenlicht in der Haut gebildet?|Vitamin D|2
Welcher Vitaminmangel verursacht Skorbut?|Vitamin C|2
Wie heißt der kleinste Knochen im menschlichen Körper?|Steigbügel|3
Wie heißt der längste Knochen im menschlichen Körper?|Oberschenkelknochen|Femur|2
Wie nennt man Zellen, die Krankheitserreger bekämpfen?|weiße Blutkörperchen|Leukozyten|2
Welches Blutgruppensystem kennt A, B, AB und 0?|AB0-System|AB0|2
Wie nennt man die Lehre von den Zellen?|Zytologie|3
Wie nennt man die Lehre von den Pilzen?|Mykologie|3
Wie nennt man die Lehre vom Wetter?|Meteorologie|2
Wie nennt man die Lehre von den Tieren?|Zoologie|1
Wie nennt man die Lehre von den Gesteinen?|Petrologie|3
Wie nennt man die Lehre von den Sternen und Planeten?|Astronomie|1
Wie heißt der härteste natürliche Stoff?|Diamant|1
Welches Metall ist bei Zimmertemperatur flüssig?|Quecksilber|1
Wie heißt die Schicht der Atmosphäre, in der das Wetter stattfindet?|Troposphäre|3
Wie heißt die Schicht der Atmosphäre mit der Ozonschicht?|Stratosphäre|3
Wie heißt die Skala zur Messung der Erdbebenstärke?|Richterskala|Richter-Skala|2
Wie heißt die Skala, die die Härte von Mineralien angibt?|Mohs-Skala|Mohssche Härteskala|3
Wie nennt man ein Gestein, das aus erkaltetem Magma entsteht?|Magmatit|Erstarrungsgestein|3
Wie nennt man die Schicht unter der Erdkruste?|Erdmantel|Mantel|2
Woraus besteht der Erdkern hauptsächlich?|Eisen und Nickel|Eisen|3
Wie heißt der Superkontinent, der vor etwa 250 Millionen Jahren existierte?|Pangäa|Pangaea|3
Wie nennt man die Bewegung großer Erdplatten?|Plattentektonik|2
Wie heißt der Prozess, bei dem Wasser zu Dampf wird?|Verdampfen|Verdunsten|Verdampfung|2
Wie nennt man den Übergang von fest zu gasförmig ohne flüssige Phase?|Sublimation|3
Wie nennt man den Übergang von flüssig zu fest?|Erstarren|Gefrieren|2
Wie heißt das kleinste Teilchen eines chemischen Elements?|Atom|1
Wie heißen die positiv geladenen Teilchen im Atomkern?|Protonen|Proton|2
Wie heißen die negativ geladenen Teilchen der Atomhülle?|Elektronen|Elektron|1
Wie heißt der Physiker, der die Relativitätstheorie entwickelte?|Albert Einstein|Einstein|1
Wie lautet die berühmte Formel von Einstein?|E=mc²|E=mc2|E = mc²|1
Wie nennt man die Anziehungskraft der Erde?|Schwerkraft|Gravitation|Erdanziehung|1
Wie heißt das Gerät zur Messung des Luftdrucks?|Barometer|2
Wie heißt das Gerät zur Messung der Luftfeuchtigkeit?|Hygrometer|3
Wie heißt das Gerät zur Messung von Erdbeben?|Seismograph|Seismograf|3
Wie heißt das Gerät zur Messung der Windgeschwindigkeit?|Anemometer|3
Wie nennt man eine Verbindung aus Metallen, z. B. Bronze?|Legierung|2
Aus welchen beiden Metallen besteht Bronze hauptsächlich?|Kupfer und Zinn|Kupfer, Zinn|3
Aus welchen beiden Metallen besteht Messing hauptsächlich?|Kupfer und Zink|Kupfer, Zink|3
Wie viele Knochen hat ein erwachsener Mensch?|206|2
Wie viele Zähne hat ein erwachsenes Gebiss (mit Weisheitszähnen)?|32|2
Wie viele Chromosomen hat ein Mensch in einer Körperzelle?|46|2
Wie viele Planeten hat unser Sonnensystem?|8|acht|1
Wie viele Farben hat ein Regenbogen traditionell?|7|sieben|1
Wie viele Grad hat ein rechter Winkel?|90|1
Wie viele Grad hat die Winkelsumme in einem Dreieck?|180|1
Wie viele Kanten hat ein Würfel?|12|1
Wie viele Ecken hat ein Würfel?|8|1
Wie viele Seiten hat ein Sechseck?|6|1
Wie viele Seiten hat ein Achteck?|8|1
Welches ist die kleinste Primzahl?|2|1
Wie lautet die Quadratwurzel aus 144?|12|1
Wie viel ist 2 hoch 10?|1024|2
Wie viel ist 5 Fakultät (5!)?|120|3
Wie heißt der Satz, der in rechtwinkligen Dreiecken a² + b² = c² besagt?|Satz des Pythagoras|Pythagoras|1
Wie nennt man eine Zahl, die nur durch 1 und sich selbst teilbar ist?|Primzahl|1
Wie nennt man das Verhältnis von Kreisumfang zu Durchmesser?|Pi|π|1
Wie heißt der Name für die Zahl 10 hoch 9?|Milliarde|2
Wie heißt der Name für die Zahl 10 hoch 12?|Billion|3
Wie nennt man den Mittelwert aller Zahlen einer Reihe?|Durchschnitt|Mittelwert|Arithmetisches Mittel|1
`;
const ERFINDER = `
Johannes Gutenberg|den Buchdruck mit beweglichen Lettern|1
Thomas Edison|die praktische Glühbirne|1
Alexander Graham Bell|das Telefon|2
Wilhelm Conrad Röntgen|die Röntgenstrahlen|1
Carl Benz|das erste Automobil mit Verbrennungsmotor|1
Rudolf Diesel|den Dieselmotor|1
Nikolaus Otto|den Viertakt-Ottomotor|3
Ferdinand von Zeppelin|das starre Luftschiff|2
die Brüder Wright|den ersten Motorflug|2
Guglielmo Marconi|die drahtlose Telegrafie (Funk)|3
Konrad Zuse|den ersten programmierbaren Computer (Z3)|2
Tim Berners-Lee|das World Wide Web|2
Alexander Fleming|das Penicillin|1
Louis Pasteur|die Pasteurisierung und die Tollwut-Impfung|2
Robert Koch|den Erreger der Tuberkulose|2
Marie Curie|die Entdeckung von Polonium und Radium|1
Albert Einstein|die Relativitätstheorie|1
Isaac Newton|das Gravitationsgesetz|1
Galileo Galilei|Beobachtungen der Jupitermonde mit dem Fernrohr|2
Nikolaus Kopernikus|das heliozentrische Weltbild|2
Johannes Kepler|die Gesetze der Planetenbewegung|3
Charles Darwin|die Evolutionstheorie|1
Gregor Mendel|die Vererbungsregeln|2
Alessandro Volta|die erste Batterie (Voltasche Säule)|3
Michael Faraday|die elektromagnetische Induktion|3
Werner von Siemens|den Dynamo (elektrodynamisches Prinzip)|3
Alfred Nobel|das Dynamit|1
James Watt|die verbesserte Dampfmaschine|2
George Stephenson|die erste praktisch nutzbare Dampflokomotive|3
Samuel Morse|den Morse-Telegrafen|2
Archimedes|das Gesetz vom Auftrieb|2
Heinrich Hertz|den Nachweis elektromagnetischer Wellen|3
Werner Heisenberg|die Unschärferelation|3
Max Planck|die Quantentheorie|2
Niels Bohr|das Bohrsche Atommodell|3
Otto Hahn|die Kernspaltung|2
Georg Simon Ohm|das Ohmsche Gesetz|3
Anders Celsius|die Celsius-Temperaturskala|2
Gerhard Mercator|die Mercator-Kartenprojektion|3
Otto Lilienthal|den Gleitflug|2
Karl Drais|das Laufrad, den Vorläufer des Fahrrads|3
John Boyd Dunlop|den Luftreifen|3
Hedy Lamarr|ein Frequenzsprungverfahren, Grundlage von WLAN und Bluetooth|3
Nikola Tesla|den Wechselstrommotor|2
Wilhelm Maybach|den Vergaser und den Mercedes-Motor|3
Philipp Reis|ein frühes Telefon (1861)|3
Sir Frederick Banting|die Insulinbehandlung (mit Best)|3
Sigmund Freud|die Psychoanalyse|1
Alexander von Humboldt|Reisen und die Begründung der modernen Geografie|2
`;
module.exports = (api) => {
  const out = [];
  const L = (txt) => txt.trim().split("\n").map((l) => l.split("|"));
  const els = L(ELEMENTE);
  for (const [z, sy, nm, lv] of els) {
    out.push(api.T("Wissenschaft", `Welches chemische Symbol hat das Element ${nm}?`, sy, { lvl: +lv, g: "elem-symbol", f: "element-symbol" }));
    out.push(api.T("Wissenschaft", `Welches Element hat das chemische Symbol ${sy}?`, nm, { lvl: +lv, g: "elem-name", f: "element-name" }));
    if (+z <= 30 || [47, 50, 79, 80, 82, 92].includes(+z)) out.push(api.T("Wissenschaft", `Welche Ordnungszahl hat das Element ${nm}?`, String(z), { lvl: Math.min(3, +lv + 1), type: "num", tol: 0, f: "element-zahl" }));
  }
  api.extra("elem-symbol", ["Fe", "Au", "Ag", "Cu", "Pb", "Sn", "Zn", "Na", "K", "Ca", "Mg", "Al", "Si", "Hg", "Ni", "Cr", "Co", "Ti", "He", "Ne", "Ar", "Kr", "Xe", "Li", "Be", "Br", "Cl", "Mn", "W", "Pt"]);
  for (const [nm, f, lv] of L(FORMELN)) {
    out.push(api.T("Wissenschaft", `Wie lautet die chemische Formel von ${nm}?`, [f, f.replace(/\d+/g, (d) => [...d].map((c) => "₀₁₂₃₄₅₆₇₈₉"[+c]).join(""))], { lvl: +lv, g: "formel", f: "formel" }));
    out.push(api.T("Wissenschaft", `Welcher Stoff hat die Formel ${f}?`, nm.replace(/ \(.*\)$/, ""), { lvl: +lv, g: "stoff", f: "formel-stoff" }));
  }
  api.extra("formel", ["H2O", "CO2", "NaCl", "CH4", "NH3", "O2", "N2", "H2", "HCl", "SO2", "NO2", "C2H6", "H2S", "CaO", "KCl", "MgO"]);
  api.extra("stoff", ["Wasser", "Kochsalz", "Kohlendioxid", "Methan", "Ammoniak", "Ozon", "Salzsäure", "Schwefelsäure", "Essig", "Alkohol", "Zucker", "Branntkalk", "Kupfersulfat", "Soda"]);
  for (const [g, e, lv] of L(EINHEITEN)) {
    out.push(api.T("Wissenschaft", `Wie heißt die Einheit für ${g}?`.replace("Lautstärke", "die Lautstärke").replace("Einheit für die ", "Einheit der ").replace("Einheit für Lautstärke", "Einheit der Lautstärke"), e, { lvl: +lv, g: "einheit", f: "einheit" }));
    out.push(api.T("Wissenschaft", `Wofür steht die Einheit ${e}?`, g.replace(/ \(.*\)/, ""), { lvl: +lv + (+lv < 3 ? 1 : 0), g: "einheit-groesse", f: "einheit-groesse" }));
  }
  api.extra("einheit", ["Newton", "Joule", "Watt", "Volt", "Ampere", "Ohm", "Hertz", "Pascal", "Kelvin", "Coulomb", "Tesla", "Lumen", "Farad", "Henry", "Weber", "Siemens", "Becquerel"]);
  for (const [pl, mo, lv] of L(MONDE)) out.push(api.T("Wissenschaft", `Zu welchem Himmelskörper gehört der Mond ${mo}?`.replace("Mond Mond", "Mond"), pl, { lvl: +lv, g: "planet", f: "mond" }));
  api.extra("planet", ["Mars", "Jupiter", "Saturn", "Uranus", "Neptun", "Venus", "Merkur", "Erde", "Pluto"]);
  for (const l of L(FAKTEN)) {
    const lv = +l[l.length - 1], q = l[0], a = l.slice(1, -1);
    const isNum = /^\d+$/.test(a[0]);
    out.push(api.T("Wissenschaft", q, a, { lvl: lv, ...(isNum ? { type: "num", tol: 0 } : {}), f: "wissen-" + (/Welcher Planet|Stern|Galaxie|Komet|Mond|Weltall|ISS|Raum/.test(q) ? "all" : /Organ|Blut|Knochen|Zahn|Vitamin|Zelle|DNA|Hormon|Chromosom/.test(q) ? "koerper" : /Lehre/.test(q) ? "lehre" : /Gerät/.test(q) ? "geraet" : "allgemein") }));
  }
  const ER = L(ERFINDER);
  for (const [wer, was, lv] of ER) {
    out.push(api.T("Wissenschaft", `Wofür ist ${wer} vor allem bekannt?`.replace("ist die Brüder", "sind die Brüder"), was, { lvl: +lv, f: "erfinder-was", d: ER.map((x) => x[1]).filter((x) => x !== was) }));
    out.push(api.T("Wissenschaft", `Wer entwickelte ${was.startsWith("den ") || was.startsWith("das ") || was.startsWith("die ") || was.startsWith("ein") ? was : was}?`, wer, { lvl: +lv, g: "erfinder", f: "erfinder-wer" }));
  }
  api.extra("erfinder", ["Albert Einstein", "Isaac Newton", "Thomas Edison", "Nikola Tesla", "Marie Curie", "Galileo Galilei", "Charles Darwin", "Max Planck", "Werner von Siemens", "Carl Benz", "Rudolf Diesel", "Wilhelm Röntgen", "Louis Pasteur", "Alexander Graham Bell"]);
  // Schätzfragen Wissenschaft
  const est = `
Lichtgeschwindigkeit in Tausend Kilometern pro Sekunde|300|.05
Schallgeschwindigkeit in Luft in Metern pro Sekunde|343|.1
Erdbeschleunigung in Metern pro Sekunde zum Quadrat (eine Nachkommastelle)|9.8|.03
Siedepunkt von Wasser in Grad Celsius auf Meereshöhe|100|.01
Absoluter Nullpunkt in Grad Celsius (ohne Vorzeichen)|273|.02
Entfernung Erde–Sonne in Millionen Kilometern|150|.05
Alter der Erde in Milliarden Jahren|4.5|.1
Alter des Universums in Milliarden Jahren|13.8|.05
Umfang der Erde am Äquator in Kilometern|40075|.03
Durchmesser der Erde in Kilometern|12742|.03
Durchmesser der Sonne in Tausend Kilometern|1392|.1
Lichtlaufzeit von der Sonne zur Erde in Minuten|8|.15
Dauer eines Jahres auf dem Mars in Erdtagen|687|.05
Dauer eines Jahres auf dem Merkur in Erdtagen|88|.05
Dauer eines Jahres auf dem Jupiter in Erdjahren|12|.1
Dauer eines Jahres auf dem Saturn in Erdjahren|29|.1
Dauer eines Jahres auf dem Neptun in Erdjahren|165|.05
Anzahl der Herzschläge pro Minute in Ruhe beim Erwachsenen|70|.15
Blutmenge eines Erwachsenen in Litern|5|.2
Körpertemperatur des Menschen in Grad Celsius|36.6|.02
Länge des Dünndarms eines Erwachsenen in Metern|5|.3
Wasseranteil des menschlichen Körpers in Prozent|60|.1
Anzahl der Sauerstoffatome im Wassermolekül|1|.01
Anteil des Stickstoffs in der Luft in Prozent|78|.05
Anteil des Sauerstoffs in der Luft in Prozent|21|.05
Schmelzpunkt von Eisen in Grad Celsius|1538|.05
Siedepunkt von Ethanol in Grad Celsius|78|.05
Dichte von Wasser in Kilogramm pro Kubikmeter|1000|.02
Anzahl der Elemente im Periodensystem|118|.03
Höhe der Internationalen Raumstation über der Erde in Kilometern|400|.1
Geschwindigkeit der ISS in Kilometern pro Stunde (gerundet)|27600|.05
Entfernung Erde–Mond in Tausend Kilometern|384|.05
Dauer, bis das Licht vom Mond zur Erde kommt, in Sekunden|1.3|.1
Temperatur der Sonnenoberfläche in Grad Celsius (gerundet)|5500|.1
Anzahl der Monde des Saturns (über 140; Schätzung in Hunderten)|1.5|.5
`;
  out.push(...api.estLines("Wissenschaft", est).filter((x) => !/Monde des Saturns|Sauerstoffatome/.test(x.q)));
  return out;
};
