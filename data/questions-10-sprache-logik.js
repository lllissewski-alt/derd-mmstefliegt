// Sprache & Logik
// Anfang … |Ende|Stufe
const SPRUECHE = `
Der Apfel fällt nicht weit vom|Stamm|1
Wer anderen eine Grube gräbt, fällt selbst|hinein|1
Ohne Fleiß kein|Preis|1
Aller Anfang ist|schwer|1
Morgenstund hat Gold im|Mund|1
Übung macht den|Meister|1
Hunde, die bellen, beißen|nicht|1
Gelegenheit macht|Diebe|1
Was ich nicht weiß, macht mich nicht|heiß|1
Lügen haben kurze|Beine|1
Der frühe Vogel fängt den|Wurm|1
Wer rastet, der|rostet|1
Eigener Herd ist Goldes|wert|2
Kleinvieh macht auch|Mist|1
Die Ausnahme bestätigt die|Regel|1
Reden ist Silber, Schweigen ist|Gold|1
Man soll den Tag nicht vor dem Abend|loben|1
Alles Gute kommt von|oben|1
Ein Unglück kommt selten|allein|1
Not macht|erfinderisch|2
Zeit ist|Geld|1
Wo gehobelt wird, da fallen|Späne|1
In der Kürze liegt die|Würze|1
Steter Tropfen höhlt den|Stein|1
Der Klügere gibt|nach|1
Ende gut, alles|gut|1
Wie man in den Wald hineinruft, so schallt es|heraus|1
Wer zuletzt lacht, lacht|am besten|1
Jeder ist seines Glückes|Schmied|1
Nach dem Regen kommt|Sonnenschein|1
Was Hänschen nicht lernt, lernt Hans|nimmermehr|2
Viele Köche verderben den|Brei|1
Es ist nicht alles Gold, was|glänzt|1
Wer die Wahl hat, hat die|Qual|1
Auge um Auge, Zahn um|Zahn|1
Liebe geht durch den|Magen|1
Gleich und gleich gesellt sich|gern|1
Probieren geht über|Studieren|1
Wer A sagt, muss auch|B sagen|1
Einem geschenkten Gaul schaut man nicht ins|Maul|1
Mit Speck fängt man|Mäuse|1
Wo ein Wille ist, ist auch ein|Weg|1
Aufgeschoben ist nicht|aufgehoben|1
Ein Bild sagt mehr als tausend|Worte|1
Jeder Topf findet seinen|Deckel|1
Lieber den Spatz in der Hand als die Taube auf dem|Dach|1
Wer im Glashaus sitzt, sollte nicht mit Steinen|werfen|1
Doppelt hält|besser|1
Frisch gewagt ist halb|gewonnen|2
Hochmut kommt vor dem|Fall|1
Der Ton macht die|Musik|1
Besser spät als|nie|1
Neue Besen kehren|gut|2
Man soll das Eisen schmieden, solange es|heiß ist|2
Kommt Zeit, kommt|Rat|2
Jedem Tierchen sein|Pläsierchen|3
Der Mensch denkt, Gott|lenkt|2
Stille Wasser sind|tief|1
Ein blindes Huhn findet auch mal ein|Korn|2
Wer nicht wagt, der nicht|gewinnt|1
Ein Geben und|Nehmen|1
Von nichts kommt|nichts|1
Der Zweck heiligt die|Mittel|2
Wer den Pfennig nicht ehrt, ist des Talers|nicht wert|3
Rom wurde nicht an einem|Tag erbaut|1
Alle Wege führen nach|Rom|1
Vorsicht ist besser als|Nachsicht|2
Das Auge isst|mit|2
`;
// Redewendung|Bedeutung|Stufe
const REDEN = `
den Nagel auf den Kopf treffen|genau das Richtige sagen|1
die Daumen drücken|Glück wünschen|1
ins Gras beißen|sterben|1
das Herz auf der Zunge tragen|offen alles sagen|2
Tomaten auf den Augen haben|etwas Offensichtliches nicht sehen|1
nur Bahnhof verstehen|nichts verstehen|1
Schwein haben|Glück haben|1
die Flinte ins Korn werfen|vorschnell aufgeben|1
jemandem einen Bären aufbinden|jemanden anlügen, veralbern|2
Eulen nach Athen tragen|etwas Überflüssiges tun|2
Hals- und Beinbruch|viel Glück|1
zwei Fliegen mit einer Klappe schlagen|zwei Dinge auf einmal erledigen|1
auf dem Holzweg sein|sich irren|1
unter einer Decke stecken|heimlich zusammenarbeiten|2
Das ist mir Wurst|Das ist mir egal|1
jemandem auf den Zahn fühlen|jemanden genau befragen|2
die Katze im Sack kaufen|etwas ungeprüft kaufen|2
den Löffel abgeben|sterben|1
blau machen|nicht zur Arbeit gehen|1
die Kirche im Dorf lassen|nicht übertreiben|2
sich ins Fäustchen lachen|heimlich schadenfroh sein|2
auf den Hund gekommen sein|heruntergekommen sein|2
auf großem Fuß leben|verschwenderisch leben|2
ein Auge zudrücken|nachsichtig sein|1
kalte Füße bekommen|Angst bekommen|1
jemanden auf die Palme bringen|jemanden wütend machen|1
das Handtuch werfen|aufgeben|1
Das geht auf keine Kuhhaut|Das ist unerhört|3
ein Rabenvater sein|ein schlechter Vater sein|3
mit den Wölfen heulen|sich der Mehrheit anpassen|3
in den sauren Apfel beißen|etwas Unangenehmes tun|1
die Perlen vor die Säue werfen|Wertvolles an Unwürdige verschwenden|3
einen Narren an jemandem gefressen haben|jemanden besonders mögen|3
Himmel und Hölle in Bewegung setzen|alles versuchen|2
im Trüben fischen|eine unklare Lage zum eigenen Vorteil nutzen|3
etwas auf die lange Bank schieben|etwas verzögern|2
das Kind mit dem Bade ausschütten|mit dem Schlechten auch das Gute wegwerfen|3
sich die Zähne an etwas ausbeißen|an etwas scheitern|3
jemandem den Rücken stärken|jemanden unterstützen|2
Öl ins Feuer gießen|einen Streit anheizen|1
`;
// Fremdwort|Bedeutung|Stufe
const FREMD = `
Ambiente|Atmosphäre, Umgebung|2
Prozedere|Verfahren, Ablauf|3
Anomalie|Abweichung von der Regel|3
Fauxpas|peinlicher Fehler, Taktlosigkeit|2
Hybrid|Mischung aus zwei Dingen|2
Kontrovers|umstritten|2
Prägnant|kurz und treffend|3
Eloquent|redegewandt|3
Pragmatisch|sachbezogen und praktisch|3
Redundant|überflüssig|3
Subtil|fein und unaufdringlich|3
Ambivalent|zwiespältig|3
Konsens|Übereinstimmung|2
Quintessenz|Kern, Wesentliches|3
Antagonist|Gegenspieler|3
Chronologisch|zeitlich geordnet|2
Euphorie|Hochstimmung|2
Idylle|friedliche, ländliche Szene|2
Inflation|Geldentwertung|1
Nostalgie|Sehnsucht nach Vergangenem|2
Tabu|Verbotenes, worüber man nicht spricht|1
Zenit|Höhepunkt|2
Lapidar|knapp und schlicht|3
Plausibel|einleuchtend|2
Vehement|heftig, nachdrücklich|3
Zynisch|bitter-spöttisch|3
Prokrastination|ständiges Aufschieben|3
Resilienz|seelische Widerstandskraft|2
Empathie|Einfühlungsvermögen|2
Paradoxon|scheinbarer Widerspruch|3
Metapher|Bild, übertragener Ausdruck|2
Ironie|das Gegenteil des Gemeinten sagen|2
Sarkasmus|beißender Spott|3
Kompromiss|Einigung durch gegenseitiges Nachgeben|1
Initiative|erster Schritt, Anstoß|2
Kuriosität|seltsames Ding|2
Rarität|Seltenheit|2
Pointe|überraschender Schluss eines Witzes|1
Fiasko|völliger Misserfolg|2
Monotonie|Eintönigkeit|2
Konflikt|Streit, Zusammenstoß|1
Souverän|überlegen und sicher|3
Skurril|sonderbar|2
Trivial|unbedeutend, alltäglich|3
Spontan|aus dem Augenblick heraus|1
Motivation|Antrieb|1
Aggressiv|angriffslustig|1
Authentisch|echt, glaubwürdig|2
Eklatant|offenkundig, auffällig|3
Famos|großartig|2
`;
// Deutsch|Englisch|Französisch|Spanisch|Italienisch|Latein|Stufe
const WOERTER = `
Hund|dog|chien|perro|cane|canis|1
Katze|cat|chat|gato|gatto|felis|1
Haus|house|maison|casa|casa|domus|1
Wasser|water|eau|agua|acqua|aqua|1
Brot|bread|pain|pan|pane|panis|1
Buch|book|livre|libro|libro|liber|1
Sonne|sun|soleil|sol|sole|sol|1
Mond|moon|lune|luna|luna|luna|1
Freund|friend|ami|amigo|amico|amicus|1
Apfel|apple|pomme|manzana|mela|malum|1
Milch|milk|lait|leche|latte|lac|1
Baum|tree|arbre|árbol|albero|arbor|1
Blume|flower|fleur|flor|fiore|flos|1
Schule|school|école|escuela|scuola|schola|1
Liebe|love|amour|amor|amore|amor|1
Zeit|time|temps|tiempo|tempo|tempus|2
Stadt|city|ville|ciudad|città|urbs|2
Schmetterling|butterfly|papillon|mariposa|farfalla|papilio|2
Regenbogen|rainbow|arc-en-ciel|arcoíris|arcobaleno|iris|3
Rot|red|rouge|rojo|rosso|ruber|1
Blau|blue|bleu|azul|blu|caeruleus|2
Grün|green|vert|verde|verde|viridis|1
Gelb|yellow|jaune|amarillo|giallo|flavus|2
Schwarz|black|noir|negro|nero|niger|1
Weiß|white|blanc|blanco|bianco|albus|1
Eins|one|un|uno|uno|unus|1
Zwei|two|deux|dos|due|duo|1
Drei|three|trois|tres|tre|tres|1
Danke|thank you|merci|gracias|grazie|gratias|1
Guten Tag|good day|bonjour|buenos días|buongiorno|bonum diem|1
Bitte (höfliche Bitte)|please|s’il vous plaît|por favor|per favore|quaeso|2
Pferd|horse|cheval|caballo|cavallo|equus|2
Wein|wine|vin|vino|vino|vinum|1
Stern|star|étoile|estrella|stella|stella|2
Feuer|fire|feu|fuego|fuoco|ignis|2
Erde|earth|terre|tierra|terra|terra|2
Himmel|sky|ciel|cielo|cielo|caelum|2
Mensch|human|humain|humano|umano|homo|2
Wort|word|mot|palabra|parola|verbum|2
Herz|heart|cœur|corazón|cuore|cor|2
Meer|sea|mer|mar|mare|mare|2
`;
const LANGS = { 1: "Englisch", 2: "Französisch", 3: "Spanisch", 4: "Italienisch", 5: "Latein" };
const MEHR = `
Atlas|Atlanten|3
Virus|Viren|2
Kaktus|Kakteen|2
Lexikon|Lexika|3
Museum|Museen|2
Thema|Themen|2
Maus|Mäuse|1
Haus|Häuser|1
Mann|Männer|1
Bruder|Brüder|1
Zeugnis|Zeugnisse|3
Praxis|Praxen|3
Visum|Visa|3
Index|Indizes|3
Material|Materialien|2
Stadt|Städte|1
Rad|Räder|1
Baum|Bäume|1
Buch|Bücher|1
Fuß|Füße|1
Wald|Wälder|1
Kind|Kinder|1
Ei|Eier|1
Dorf|Dörfer|1
Glas|Gläser|1
Lamm|Lämmer|2
Gedanke|Gedanken|2
Mensch|Menschen|1
Zahn|Zähne|1
`;
const ARTIKEL = `
Mädchen|das|2
Löffel|der|1
Gabel|die|1
Messer|das|1
Wetter|das|1
Mond|der|1
Sonne|die|1
Tisch|der|1
Lampe|die|1
Kind|das|1
Salat|der|1
Banane|die|1
Foto|das|1
Computer|der|1
Maus|die|1
Auto|das|1
Donau|die|2
Rhein|der|2
Schatten|der|2
Spaß|der|2
Käse|der|1
Butter|die|2
Fenster|das|1
Gesetz|das|2
Zucker|der|2
Bank (zum Sitzen)|die|2
See (Gewässer)|der|3
Meer|das|1
Eis|das|1
Schokolade|die|1
`;
const LINES = `
Was wird nasser, je mehr es trocknet?|Handtuch|Das Handtuch|2
Was hat Hände, aber kann nicht klatschen?|Uhr|Eine Uhr|2
Was hat einen Hals, aber keinen Kopf?|Flasche|Eine Flasche|2
Was hat Zähne, aber beißt nicht?|Kamm|Ein Kamm|Säge|2
Was hat ein Auge, aber kann nicht sehen?|Nadel|Eine Nadel|2
Was hat Städte ohne Häuser, Wälder ohne Bäume und Flüsse ohne Wasser?|Landkarte|Karte|Eine Landkarte|3
Was gehört dir, wird aber meist von anderen benutzt?|Name|Dein Name|2
Was kann man brechen, ohne es zu berühren?|Versprechen|Ein Versprechen|Schweigen|3
Was hat vier Beine, aber kann nicht laufen?|Tisch|Ein Tisch|Stuhl|1
Was ist leichter als eine Feder, aber auch der stärkste Mann kann es nicht lange halten?|Atem|Der Atem|3
Was kann man nicht essen: Frühstück, Mittagessen oder Abendessen?|Nichts davon|Das Frühstück ist die erste Mahlzeit|3
Welcher Monat hat 28 Tage?|Alle|Jeder|Alle Monate|2
Wie viele Monate haben 28 Tage?|12|zwölf|2
Wie viele Sekunden hat eine Stunde?|3600|2
Wie viele Minuten hat ein Tag?|1440|2
Wie viele Tage hat ein Schaltjahr?|366|1
Wie viele Wochen hat ein Jahr (ungefähr)?|52|1
Wie viele Stunden hat ein Tag?|24|1
Wie viele Tage hat der Februar in einem normalen Jahr?|28|1
Wie viel ist ein Gros (in Dutzend ausgedrückt)?|12|3
Wie viel ist ein Schock (alte Mengeneinheit)?|60|3
Wie lautet die nächste Zahl? 1, 1, 2, 3, 5, 8, …|13|2
Wie lautet die nächste Zahl? 2, 4, 8, 16, …|32|1
Wie lautet die nächste Zahl? 1, 4, 9, 16, …|25|2
Wie lautet die nächste Zahl? 3, 6, 9, 12, …|15|1
Wie lautet die nächste Zahl? 100, 90, 80, 70, …|60|1
Wie lautet die nächste Zahl? 1, 3, 6, 10, 15, …|21|3
Wie lautet die nächste Zahl? 2, 3, 5, 7, 11, …|13|3
Welche Zahl ist XIV im römischen Zahlensystem?|14|1
Welche Zahl ist XL im römischen Zahlensystem?|40|2
Welche Zahl ist XIX im römischen Zahlensystem?|19|2
Welche Zahl ist C im römischen Zahlensystem?|100|1
Welche Zahl ist D im römischen Zahlensystem?|500|2
Welche Zahl ist M im römischen Zahlensystem?|1000|1
Welche Zahl ist L im römischen Zahlensystem?|50|1
Wie schreibt man 1999 in römischen Zahlen?|MCMXCIX|3
Wie schreibt man 2024 in römischen Zahlen?|MMXXIV|3
Welcher Tag kommt nach Donnerstag?|Freitag|1
Welcher Tag kommt vor Mittwoch?|Dienstag|1
Der wievielte Monat im Jahr ist der Juli?|7|siebte|1
Der wievielte Buchstabe im Alphabet ist das M?|13|2
Der wievielte Buchstabe im Alphabet ist das Z?|26|2
Wie viele Buchstaben hat das deutsche Alphabet (ohne Umlaute und ß)?|26|1
Welche Farbe entsteht, wenn man Blau und Gelb mischt?|Grün|1
Welche Farbe entsteht, wenn man Rot und Gelb mischt?|Orange|1
Welche Farbe entsteht, wenn man Rot und Blau mischt?|Violett|Lila|1
Welche Farbe entsteht, wenn man Rot und Weiß mischt?|Rosa|2
Welche Farbe entsteht, wenn man Schwarz und Weiß mischt?|Grau|1
Wie heißt die Hauptfarbe zwischen Rot und Gelb im Regenbogen?|Orange|1
Wie heißt der Gegensatz von „hell“?|dunkel|1
Wie heißt der Gegensatz von „leise“?|laut|1
Wie heißt der Gegensatz von „früh“?|spät|1
Wie heißt das Gegenteil von „Vorteil“?|Nachteil|1
Wie heißt ein anderes Wort für „schnell“?|rasch|flink|zügig|1
Wie heißt ein anderes Wort für „Arzt“?|Doktor|Mediziner|1
Wie heißt ein anderes Wort für „Auto“?|Wagen|PKW|Fahrzeug|1
Wie nennt man Wörter mit gleicher Bedeutung?|Synonyme|1
Wie nennt man Wörter mit entgegengesetzter Bedeutung?|Antonyme|2
Wie nennt man Wörter, die gleich klingen, aber anders geschrieben werden (z. B. Meer – mehr)?|Homophone|3
Wie nennt man Wörter, die rückwärts gelesen genauso lauten (z. B. Anna)?|Palindrome|Palindrom|2
Wie nennt man ein Wort, das aus den Anfangsbuchstaben mehrerer Wörter besteht (zum Beispiel NATO)?|Akronym|Abkürzung|3
Wie nennt man einen Satz ohne Verb?|Ellipse|3
Wie nennt man die Zeitform „Ich ging“?|Präteritum|Imperfekt|2
Wie nennt man die Zeitform „Ich habe gesehen“?|Perfekt|2
Wie nennt man die Zeitform „Ich werde gehen“?|Futur|Futur I|2
Wie nennt man Wörter wie „schnell“ oder „schön“?|Adjektive|Eigenschaftswörter|1
Wie nennt man Wörter wie „laufen“ oder „denken“?|Verben|Tätigkeitswörter|1
Wie nennt man Wörter wie „Haus“ oder „Baum“?|Nomen|Substantive|Hauptwörter|1
Wie viele Fälle gibt es im Deutschen?|4|vier|1
Wie heißen die vier Fälle im Deutschen?|Nominativ, Genitiv, Dativ, Akkusativ|Nominativ|2
Welcher Fall antwortet auf die Frage „Wem?“|Dativ|2
Welcher Fall antwortet auf die Frage „Wen oder was?“|Akkusativ|2
Welcher Fall antwortet auf die Frage „Wessen?“|Genitiv|2
Wie nennt man das Satzzeichen „;“?|Semikolon|Strichpunkt|2
Wie nennt man das Satzzeichen „…“?|Auslassungspunkte|Ellipse|3
Wie nennt man das Satzzeichen „-“?|Bindestrich|Divis|1
Wie nennt man das Satzzeichen „'“ in „geht’s“?|Apostroph|2
Wie nennt man ein Gedicht mit 14 Zeilen?|Sonett|3
Wie nennt man ein japanisches Gedicht mit 17 Silben?|Haiku|3
Wie nennt man ein Gedicht mit fünf Zeilen aus Limerick-Art, oft witzig?|Limerick|3
Wie nennt man eine Geschichte, in der Tiere sprechen und eine Lehre vermittelt wird?|Fabel|2
Wie nennt man eine kurze, lustige Geschichte mit Pointe?|Witz|Anekdote|1
Wie heißt der Fachbegriff für eine Vorsilbe wie „un-“ oder „miss-“?|Präfix|3
Wie heißt der Fachbegriff für eine Nachsilbe wie „-heit“ oder „-keit“?|Suffix|3
Wie viele Silben hat das Wort „Schmetterling“?|3|drei|2
Wie viele Buchstaben hat das Wort „Rhabarber“?|9|neun|3
Wie viele Vokale hat das deutsche Alphabet, wenn man die Umlaute nicht mitzählt?|5|fünf|1
Wie heißt der Fachbegriff für „Rechtschreibung“?|Orthografie|Orthographie|3
Welche Sprache hat die meisten Muttersprachler weltweit?|Chinesisch|Mandarin|2
Welche Sprache spricht man in Brasilien?|Portugiesisch|1
Welche Sprache spricht man in Österreich?|Deutsch|1
Welche Sprache spricht man in Ägypten überwiegend?|Arabisch|2
Welche Sprache ist die Amtssprache in Indien neben Englisch?|Hindi|2
Wie nennt man eine Sprache, die künstlich entwickelt wurde (zum Beispiel Esperanto)?|Plansprache|Kunstsprache|3
Wie heißt die Schrift der alten Römer?|Lateinisch|Latein|2
Wie heißt die Schrift, die in Russland benutzt wird?|Kyrillisch|2
Wie heißt die Schrift, mit der Blinde lesen?|Braille|Blindenschrift|2
`;
module.exports = (api) => {
  const out = [];
  const L = (t) => t.trim().split("\n").map((l) => l.split("|"));
  const SP = L(SPRUECHE);
  for (const [a, e, lv] of SP) out.push(api.T("Sprache & Logik", `Ergänze das Sprichwort: „${a} …“`, e, { lvl: +lv, f: "sprichwort", d: SP.map((x) => x[1]).filter((x) => x !== e).slice(0, 30) }));
  const RW = L(REDEN);
  for (const [r, b, lv] of RW) out.push(api.T("Sprache & Logik", `Was bedeutet die Redewendung „${r}“?`, b, { lvl: +lv, f: "redewendung", g: "bedeutung" }));
  for (const [r, b, lv] of RW) out.push(api.T("Sprache & Logik", `Welche Redewendung bedeutet „${b}“?`, r, { lvl: Math.min(3, +lv + 1), f: "redewendung-rev", g: "redewendung" }));
  for (const [w, b, lv] of L(FREMD)) out.push(api.T("Sprache & Logik", `Was bedeutet das Fremdwort „${w}“?`, b, { lvl: +lv, f: "fremdwort", g: "fremdwort-bed" }));
  for (const l of L(WOERTER)) {
    const lv = +l[l.length - 1];
    for (let i = 1; i <= 5; i++) {
      if (i === 5 && lv > 2) continue;
      out.push(api.T("Sprache & Logik", `Wie heißt „${l[0].replace(/ \(.*\)/, "")}“ auf ${LANGS[i]}?`, l[i], { lvl: Math.min(3, lv + (i >= 5 ? 1 : 0)), g: "wort-" + i, f: "uebersetzung-" + LANGS[i] }));
    }
  }
  for (const [s, m, lv] of L(MEHR)) out.push(api.T("Sprache & Logik", `Wie lautet die Mehrzahl von „${s}“?`, m, { lvl: +lv, f: "plural" }));
  for (const [n, a, lv] of L(ARTIKEL)) out.push(api.T("Sprache & Logik", `Welcher Artikel gehört zu „${n.replace(/ \(.*\)/, "")}${/\(/.test(n) ? " (" + n.match(/\((.*)\)/)[1] + ")" : ""}“ – der, die oder das?`, a, { lvl: +lv, d: ["der", "die", "das"], f: "artikel" }));
  for (const l of L(LINES)) {
    if (l.length < 3) continue;
    const lv = +l[l.length - 1], q = l[0], a = l.slice(1, -1);
    out.push(api.T("Sprache & Logik", q, a, { lvl: lv, f: /Wie lautet die nächste Zahl/.test(q) ? "zahlenreihe" : /römischen/.test(q) ? "roemisch" : /^Was |^Welcher Monat/.test(q) ? "raetsel" : /Wie nennt man|Fall|Satzzeichen|Wort|Zeitform/.test(q) ? "grammatik" : /Wie viele|Wie viel/.test(q) ? "logik-zahl" : "sprache-sonst", ...(/^\d+$/.test(a[0]) ? { type: "num", tol: 0 } : {}) }));
  }
  return out;
};
