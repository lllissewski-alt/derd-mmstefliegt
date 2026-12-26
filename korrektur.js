// Letzte Durchsicht der Fragen: holprige Sätze glätten, unklare oder falsche Fragen entfernen.
// Läuft ganz am Ende von questions.js. Die Kennung (x.h) bleibt gleich, damit Übersetzungen, Stufen und „schon gesehen“ weiter passen.
const DIE = "Schweiz|Slowakei|Türkei|Ukraine|Mongolei|Dominikanische Republik|Demokratische Republik Kongo|Republik Kongo|Elfenbeinküste|Zentralafrikanische Republik".split("|");
const DER = "Iran|Irak|Libanon|Jemen|Sudan|Südsudan|Niger|Tschad".split("|"), DAS = ["Vereinigtes Königreich", "Kosovo"];
const PL = "Niederlande|USA|Vereinigte Arabische Emirate|Philippinen|Malediven|Bahamas|Salomonen".split("|");
const adj = (l, e) => l.replace(/^(Dominikanische|Demokratische|Zentralafrikanische|Vereinigte) /, (m, a) => a + e + " ");   // „in der Dominikanischen Republik“
const IN = (l) => DIE.includes(l) ? "in der " + adj(l, "n") : DER.includes(l) ? "im " + l : l === "Vereinigtes Königreich" ? "im Vereinigten Königreich" : l === "Kosovo" ? "im Kosovo" : /^(Niederlande|Malediven|Salomonen|Bahamas|Philippinen)$/.test(l) ? "auf den ".replace("auf", l === "Niederlande" ? "in" : "auf") + l.replace(/e$/, "en") : PL.includes(l) ? "in den " + (l === "Vereinigte Arabische Emirate" ? "Vereinigten Arabischen Emiraten" : l) : "in " + l;
const VON = (l) => DIE.includes(l) ? "der " + adj(l, "n") : l === "Sudan" || l === "Südsudan" || l === "Kosovo" || l === "Tschad" || l === "Libanon" || l === "Jemen" ? "des " + l : DER.includes(l) ? "des " + l : l === "Vereinigtes Königreich" ? "des Vereinigten Königreichs" : PL.includes(l) ? "der " + (l === "Vereinigte Arabische Emirate" ? "Vereinigten Arabischen Emirate" : l) : "von " + l;
const LIEGT = (l) => PL.includes(l) ? "liegen die " + l.replace("Vereinigte Arabische", "Vereinigten Arabischen") : DIE.includes(l) ? "liegt die " + l : DER.includes(l) ? "liegt der " + l : DAS.includes(l) ? "liegt das " + l.replace("Vereinigtes", "Vereinigte") : "liegt " + l;

const ERF = {
  "die Relativitätstheorie": "Wer stellte die Relativitätstheorie auf?", "das heliozentrische Weltbild": "Wer stellte im 16. Jahrhundert das heliozentrische Weltbild auf?", "den Buchdruck mit beweglichen Lettern": "Wer erfand in Europa den Buchdruck mit beweglichen Lettern?",
  "das Telefon": "Wer bekam 1876 das Patent auf das Telefon?", "den ersten Motorflug": "Wem gelang 1903 der erste Motorflug?", "den Erreger der Tuberkulose": "Wer entdeckte den Erreger der Tuberkulose?", "das Penicillin": "Wer entdeckte das Penicillin?",
  "die Entdeckung von Polonium und Radium": "Wer entdeckte Polonium und Radium?", "das Gravitationsgesetz": "Wer stellte das Gravitationsgesetz auf?", "die Gesetze der Planetenbewegung": "Wer fand die Gesetze der Planetenbewegung?",
  "Beobachtungen der Jupitermonde mit dem Fernrohr": "Wer entdeckte 1610 mit dem Fernrohr die vier großen Jupitermonde?", "die Vererbungsregeln": "Wer entdeckte die Vererbungsregeln?", "die elektromagnetische Induktion": "Wer entdeckte die elektromagnetische Induktion?",
  "das Gesetz vom Auftrieb": "Wer fand in der Antike das Gesetz vom Auftrieb?", "den Nachweis elektromagnetischer Wellen": "Wer wies als Erster elektromagnetische Wellen nach?", "die Unschärferelation": "Wer formulierte die Unschärferelation?", "die Quantentheorie": "Wer begründete die Quantentheorie?",
  "die Kernspaltung": "Wer entdeckte 1938 mit Fritz Straßmann die Kernspaltung?", "den Gleitflug": "Welcher Deutsche flog ab 1891 mit selbst gebauten Gleitern?", "ein frühes Telefon (1861)": "Wer führte 1861 in Frankfurt ein frühes Telefon vor?",
  "Reisen und die Begründung der modernen Geografie": "Welcher deutsche Forscher bereiste um 1800 Südamerika und begründete die moderne Geografie?", "die Psychoanalyse": "Wer begründete die Psychoanalyse?", "die Insulinbehandlung (mit Best)": "Wer entdeckte 1921 zusammen mit Charles Best das Insulin?",
  "die drahtlose Telegrafie (Funk)": "Wer gilt als Pionier der drahtlosen Telegrafie (Funk)?", "ein Frequenzsprungverfahren, Grundlage von WLAN und Bluetooth": "Welche Schauspielerin erfand das Frequenzsprungverfahren, eine Grundlage von WLAN und Bluetooth?",
};
const ORT = /^In (welcher Stadt|welchem Land) steht (der Rote Platz|der Markusplatz|die Copacabana|der Times Square|der Central Park|Fisherman’s Wharf|die Hollywood Walk of Fame|der Zuckerhut|der Tafelberg|die Plaza de Mayo|der Bund \(Uferpromenade\)|die Speicherstadt|die Museumsinsel|der Park Güell|die Verbotene Stadt|die Gefängnisinsel Alcatraz|die Akropolis|die Spanische Treppe|der Pfad der Tausend Torii-Tore \(Fushimi Inari\)|das Hollywood-Schild)\?$/;
const FIX = {
  "Was muss der Frosch im Märchen „Der Froschkönig“ tun, damit er zum Prinzen wird? (Nach dem Märchen der Brüder Grimm)": "Was passiert bei den Brüdern Grimm mit dem Frosch im „Froschkönig“, bevor er zum Prinzen wird?",
  "Wie heißt der sprechende Kürbis-Charakter bei Nightmare Before Christmas?": "Wie heißt der Kürbiskönig in „Nightmare Before Christmas“?",
  "Wie nennt man null Punkte beim Tennis?": "Wie heißen null Punkte beim Tennis auf Englisch?",
  "Von wem stammt der Song „Ohne dich“?": "Von wem stammt der Song „Ohne dich (schlaf’ ich heut Nacht nicht ein)“?",
  "In welchem Jahr erschien die erste SMS?": "In welchem Jahr wurde die erste SMS verschickt?", "In welchem Jahr erschien Game Boy (Nintendo)?": "In welchem Jahr erschien der Game Boy?", "In welchem Jahr erschien Nintendo Switch 2?": "In welchem Jahr erschien die Nintendo Switch 2?",
  "Zu welchem Land gehört die Insel Azoren?": "Zu welchem Land gehören die Azoren?", "Zu welchem Land gehört die Insel Lofoten?": "Zu welchem Land gehören die Lofoten?", "Zu welchem Land gehört die Insel Galápagos?": "Zu welchem Land gehören die Galápagos-Inseln?",
  "Zu welcher Tierklasse gehört die Art Weißer Hai?": "Zu welcher Tierklasse gehört der Weiße Hai?", "Zu welcher Tierklasse gehört die Art Weinbergschnecke?": "Zu welcher Tierklasse gehört die Weinbergschnecke?",
  "In welcher Stadt steht die Skyline mit dem Wolkenkratzer Willis Tower?": "In welcher Stadt steht der Willis Tower?", "In welchem Land steht die Skyline mit dem Wolkenkratzer Willis Tower?": "In welchem Land steht der Willis Tower?",
};
const WEG = new RegExp([
  "^In welcher Stadt steht (das Ulmer Münster|die Chinesische Mauer)", "^In welchem Land steht (die Klagemauer|der Felsendom)",   // verrät sich selbst / umstritten
  "^Wer gründete (SAP|Volkswagen)\\?", "Ohmsche Gesetz\\?$", "^Wofür ist Georg Simon Ohm", "^In welchem Land liegt der Gipfel Mount Vinson",
  "Jungtier von einer Fledermaus", "Hauptsitz.*SpaceX|SpaceX seinen Hauptsitz", "Song „Ein Hoch auf uns“", "^Welches Wort passt nicht",
].join("|"));
function text(q) {
  let m;
  if (FIX[q]) return FIX[q];
  if ((m = /^Auf welchem Kontinent liegt ([^?]+)\?$/.exec(q)) && !/^(der|die|das) /.test(m[1])) return "Auf welchem Kontinent " + LIEGT(m[1]) + "?";
  if ((m = /^Welche Währung gilt in ([^?]+)\?$/.exec(q))) return "Welche Währung gilt " + IN(m[1]) + "?";
  if ((m = /^Welche Sprache ist Amtssprache in ([^?]+)\?$/.exec(q))) return "Welche Sprache ist Amtssprache " + IN(m[1]) + "?";
  if ((m = /^Wie heißt die Hauptstadt von ([^?]+)\?$/.exec(q))) return "Wie heißt die Hauptstadt " + VON(m[1]) + "?";
  if ((m = /^Wer entwickelte (.+)\?$/.exec(q)) && ERF[m[1]]) return ERF[m[1]];
  if (ORT.test(q)) return q.replace(" steht ", " liegt ").replace("die Hollywood Walk of Fame", "der Hollywood Walk of Fame");
  if ((m = /^Wie heißt der römische Name des griechischen Gottes bzw\. der Göttin (.+)\?$/.exec(q))) return "Wie hieß " + m[1] + " bei den alten Römern?";
  if ((m = /^Wie heißt der griechische Name des römischen Gottes bzw\. der Göttin (.+)\?$/.exec(q))) return "Wie hieß " + m[1] + " bei den alten Griechen?";
  return q;
}
// Antworten, die beim Tippen ebenfalls stimmen
const AUCH = {
  "Was passiert bei den Brüdern Grimm mit dem Frosch im „Froschkönig“, bevor er zum Prinzen wird?": ["Wand", "an die Wand geworfen werden", "gegen die Wand geworfen", "Die Prinzessin wirft ihn an die Wand"],
  "Von wem stammt der Song „Hello“?": ["Lionel Richie", "Richie"], "Von wem stammt der Song „Stay“?": ["Rihanna"],
  "Wer schrieb „Dornröschen“?": ["die Brüder Grimm", "Brüder Grimm", "Grimm", "Gebrüder Grimm"], "Wer schrieb „Der gestiefelte Kater“?": ["die Brüder Grimm", "Brüder Grimm", "Grimm", "Gebrüder Grimm"],
  "Welcher flugunfähige Vogel lebt in Australien?": ["Kasuar"], "In welcher Stadt steht der Petersdom?": ["Rom"],
};
module.exports = (BASE, en) => {
  const da = new Set();
  for (const x of BASE) if (!x.img) da.add(x.q);
  for (let i = BASE.length - 1; i >= 0; i--) {
    const x = BASE[i];
    if (!en) {
      if (WEG.test(x.q)) { BASE.splice(i, 1); continue; }
      const q = text(x.q); if (q !== x.q) { if (da.has(q)) { BASE.splice(i, 1); continue; } da.add(q); x.q = q; }   // gibt es den Satz schon, reicht eine Frage
    }
    if (!en && AUCH[x.q]) x.a.push(...AUCH[x.q].filter((s) => !x.a.includes(s)));
    if (x.d) { const own = new Set(x.a.map((s) => String(s).toLowerCase().trim())); x.d = x.d.filter((s) => !own.has(String(s).toLowerCase().trim())); if (!x.d.length) delete x.d; }   // eine richtige Antwort steht nie bei den falschen
  }
};
