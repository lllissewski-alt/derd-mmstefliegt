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
Object.assign(FIX, {
  "Welche Sängerin ist für den „Eras Tour“ bekannt?": "Welche Sängerin ist für die „Eras Tour“ bekannt?",
  "Wie heißt der Todesstern-Planet, der in „Eine neue Hoffnung“ zerstört wird?": "Welchen Planeten zerstört der Todesstern in „Eine neue Hoffnung“?",
  "In welcher Sportart gibt es „Pommelpferd“ und „Barren“?": "In welcher Sportart gibt es „Pauschenpferd“ und „Barren“?",
  "Wie nannte man die Truppentransporter der Alliierten Luftbrücke umgangssprachlich?": "Wie nannte man die Transportflugzeuge der Berliner Luftbrücke umgangssprachlich?",
  "Welches Ereignis am 17. Juni 1953 gedenkt man in Deutschland?": "Woran erinnert in Deutschland der 17. Juni 1953?",
  "Aus welchem Kontinent stammt die Tomate ursprünglich?": "Von welchem Kontinent stammt die Tomate ursprünglich?",
});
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
const DOPPELT = require("./data/doppelt");
const LAUT = (t) => `Wie nennt man den Laut, den ${t} von sich gibt?`;
Object.assign(AUCH, {
  "Auf welchem Kontinent liegt die Türkei?": ["Europa"], "Auf welchem Kontinent liegt Russland?": ["Asien"], "Auf welchem Kontinent liegt Zypern?": ["Asien"],
  "Wohin mündet der Fluss Tiber?": ["Mittelmeer"], "Wohin mündet der Fluss Po?": ["Mittelmeer", "Adriatisches Meer"],
  "Woran erinnert in Deutschland der 17. Juni 1953?": ["Volksaufstand", "Volksaufstand in der DDR", "Aufstand in der DDR", "Arbeiteraufstand", "Aufstand"],
  "Wessen Expedition umsegelte 1519 bis 1522 erstmals die Erde?": ["Magellan", "Ferdinand Magellan"],
  "Wann begann die Industrielle Revolution?": ["Im 18. Jahrhundert", "18. Jahrhundert"],
  "Aus welchem Land stammt das Gericht „Pavlova“?": ["Australien"], "Wer gründete Netflix?": ["Marc Randolph", "Randolph"], "Wer gründete Apple?": ["Steve Wozniak", "Wozniak"],
  "Wie nennt man Kaffee mit viel aufgeschäumter Milch auf Espresso?": ["Latte macchiato", "Latte"], "Wie nennt man Kaffee mit viel aufgeschäumter Milch in Italien?": ["Latte macchiato", "Latte"],
  "Was bedeutet das Fremdwort „Prokrastination“?": ["Aufschieben", "Aufschieberitis"],
  "Wie nennt man das Jungtier von einer Ziege?": ["Kitz", "Geißlein", "Ziegenkitz"], "Wie nennt man ein männliches Schaf?": ["Schafbock", "Bock"], "Wie nennt man das Jungtier von einem Löwen?": ["Löwenjunges", "Junges", "Löwenbaby"],
  "Wie geht es weiter? Major, Oberstleutnant, Oberst, …": ["General", "Brigadegeneral"],
  [LAUT("eine Ente")]: ["quaken", "quakt"], [LAUT("eine Gans")]: ["schnattert"], [LAUT("eine Ziege")]: ["meckert"], [LAUT("ein Pferd")]: ["wiehert"], [LAUT("ein Elefant")]: ["trompetet"], [LAUT("ein Schwein")]: ["quieken", "quiekt"], [LAUT("eine Maus")]: ["fiepen", "fiept", "quieken"], [LAUT("eine Eule")]: ["heulen", "rufen", "ruft"],
  // dieselben Fragen auf Englisch
  "Which continent is Turkey on?": ["Europe"], "Which continent is Russia on?": ["Asia"], "Which continent is Cyprus on?": ["Asia"],
  "Where does the river Tiber flow into?": ["Mediterranean Sea", "Mediterranean"], "Where does the river Po flow into?": ["Mediterranean Sea", "Mediterranean"],
  "Which country does the dish \"pavlova\" come from?": ["Australia"], "Who founded Netflix?": ["Marc Randolph", "Randolph"], "Who founded Apple?": ["Steve Wozniak", "Wozniak"],
  "What is Italian coffee with a lot of frothed milk called?": ["latte macchiato", "latte"],
});
// Antworten, die nicht (oder nicht eindeutig) stimmen
const RAUS = {
  "Auf welchem Kontinent liegt Kanada?": ["Mittelamerika"], "Auf welchem Kontinent liegt Mexiko?": ["Mittelamerika"],
  "Welches Wort fehlt im Liedtitel? „Aber bitte mit …“": ["Milch", "Rahm"], [LAUT("ein Elefant")]: ["trompett"],
  "Ein Wort, zwei Bedeutungen: Schachfigur und höfliches Wort für eine Frau?": ["Königin"], "Ein Wort, zwei Bedeutungen: Schachfigur und Sportler auf der Skischanze?": ["Pferd"],
  "Which country has the largest population?": ["China"],
};
const FALSCH_RAUS = { "In welcher Sportart gibt es „Mittellinie“ und „Abseits“?": ["Eishockey"], "In which sport do you find \"halfway line\" and \"offside\"?": ["Ice hockey"] };   // könnte auch stimmen
const extra = (x) => {
  const g = (o) => (Object.hasOwn(o, x.q) ? o[x.q] : null), w = g(RAUS), f = g(FALSCH_RAUS), a = g(AUCH), low = (s) => String(s).toLowerCase().trim();
  if (w) for (let i = x.a.length - 1; i >= 0; i--) if (w.some((s) => low(s) === low(x.a[i])) && x.a.length > 1) x.a.splice(i, 1);
  if (a) x.a.push(...a.filter((s) => !x.a.some((y) => low(y) === low(s))));
  if (f && x.d) x.d = x.d.filter((s) => !f.some((y) => low(y) === low(s)));
  if (x.d) { const own = new Set(x.a.map(low)); x.d = x.d.filter((s) => !own.has(low(s))); if (!x.d.length) delete x.d; }   // eine richtige Antwort steht nie bei den falschen
};
module.exports = (BASE, en) => {
  const da = new Set();
  for (const x of BASE) if (!x.img) da.add(x.q);
  for (let i = BASE.length - 1; i >= 0; i--) {
    const x = BASE[i];
    if (!en) {
      if (WEG.test(x.q) || DOPPELT.has(x.h)) { BASE.splice(i, 1); continue; }
      const q = text(x.q); if (q !== x.q) { if (da.has(q)) { BASE.splice(i, 1); continue; } da.add(q); x.q = q; }   // gibt es den Satz schon, reicht eine Frage
    }
    extra(x); if (x.en) extra(x.en);
  }
};
