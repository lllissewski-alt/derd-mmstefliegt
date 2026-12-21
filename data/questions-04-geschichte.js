// Geschichte: Jahreszahlen (als Zahl), Personen, Epochen, Deutschland. Format Frage|Antwort|Alternative|@Stufe
// Ereignis|Jahr|Stufe   (negative Jahre = v. Chr.)
const EREIGNISSE = `
der Bau der Berliner Mauer begann|1961|1
die Berliner Mauer fiel|1989|1
die Wiedervereinigung Deutschlands vollzogen wurde|1990|1
der Zweite Weltkrieg in Europa endete|1945|1
der Zweite Weltkrieg begann|1939|1
der Erste Weltkrieg begann|1914|1
der Erste Weltkrieg endete|1918|1
die Bundesrepublik Deutschland gegründet wurde|1949|1
die DDR gegründet wurde|1949|2
Hitler zum Reichskanzler ernannt wurde|1933|2
die Französische Revolution begann|1789|1
die Amerikanische Unabhängigkeitserklärung unterzeichnet wurde|1776|1
Kolumbus Amerika erreichte|1492|1
Luther seine 95 Thesen veröffentlicht haben soll|1517|1
der Dreißigjährige Krieg begann|1618|2
der Westfälische Frieden den Dreißigjährigen Krieg beendete|1648|2
der Wiener Kongress begann|1814|3
die Schlacht bei Waterloo stattfand|1815|2
das Deutsche Kaiserreich gegründet wurde|1871|2
Napoleon sich zum Kaiser der Franzosen krönte|1804|2
die Völkerschlacht bei Leipzig stattfand|1813|3
die Märzrevolution in Deutschland stattfand|1848|2
die Oktoberrevolution in Russland stattfand|1917|2
der „Schwarze Donnerstag“ an der New Yorker Börse stattfand|1929|3
die erste Mondlandung mit Menschen stattfand|1969|1
John F. Kennedy ermordet wurde|1963|1
die Terroranschläge vom 11. September stattfanden|2001|1
der Euro als Bargeld eingeführt wurde|2002|1
der Euro als Buchgeld eingeführt wurde|1999|3
der Vertrag von Maastricht unterzeichnet wurde|1992|3
die Römischen Verträge unterzeichnet wurden|1957|3
das Weströmische Reich unterging|476|3
Karl der Große zum Kaiser gekrönt wurde|800|2
die Schlacht bei Hastings stattfand|1066|2
die Magna Carta unterzeichnet wurde|1215|3
Konstantinopel von den Osmanen erobert wurde|1453|3
Vasco da Gama Indien auf dem Seeweg erreichte|1498|3
die Expedition von Magellan zur ersten Weltumsegelung aufbrach|1519|3
der Gründungsmythos Roms datiert (nach der Legende) Rom wurde gegründet|-753|3
Julius Caesar ermordet wurde|-44|2
die Varusschlacht im Teutoburger Wald stattfand|9|3
der Vesuv Pompeji verschüttete|79|2
die modernen Olympischen Spiele erstmals in Athen stattfanden|1896|2
die Titanic sank|1912|1
das Luftschiff Hindenburg in Lakehurst verbrannte|1937|3
die Brüder Wright ihren ersten Motorflug machten|1903|2
das Atomkraftwerk Tschernobyl explodierte|1986|2
die Berliner Luftbrücke begann|1948|2
die Kubakrise stattfand|1962|2
der Prager Frühling stattfand|1968|3
Nelson Mandela aus der Haft entlassen wurde|1990|2
die Sowjetunion aufgelöst wurde|1991|2
die Atombombe auf Hiroshima abgeworfen wurde|1945|2
die Vereinten Nationen gegründet wurden|1945|2
die NATO gegründet wurde|1949|2
das Brexit-Referendum stattfand|2016|1
das erste iPhone vorgestellt wurde|2007|1
Facebook gegründet wurde|2004|2
Wikipedia gegründet wurde|2001|2
die Corona-Pandemie von der WHO zur Pandemie erklärt wurde|2020|1
der Eiffelturm fertiggestellt wurde|1889|2
der Suezkanal eröffnet wurde|1869|3
der Panamakanal eröffnet wurde|1914|3
die erste deutsche Eisenbahn zwischen Nürnberg und Fürth fuhr|1835|3
der amerikanische Bürgerkrieg begann|1861|3
die Sklaverei in den USA per Verfassungszusatz abgeschafft wurde|1865|3
das Rote Kreuz gegründet wurde|1863|3
die Weimarer Verfassung in Kraft trat|1919|3
die Hyperinflation in Deutschland ihren Höhepunkt erreichte|1923|3
die Olympischen Spiele in Berlin stattfanden|1936|2
die Schlacht von Stalingrad endete|1943|3
die Landung der Alliierten in der Normandie (D-Day) stattfand|1944|2
die Währungsreform in Westdeutschland stattfand|1948|3
der Volksaufstand in der DDR stattfand|1953|3
Willy Brandt in Warschau auf die Knie fiel|1970|3
die erste Montagsdemonstration in Leipzig stattfand|1989|3
der erste Satellit Sputnik ins All geschossen wurde|1957|2
Juri Gagarin als erster Mensch im All war|1961|2
Michail Gorbatschow Generalsekretär der KPdSU wurde|1985|3
das Erdbeben von Lissabon stattfand|1755|3
die US-Verfassung unterzeichnet wurde|1787|3
Ludwig XVI. hingerichtet wurde|1793|3
Friedrich der Große König von Preußen wurde|1740|3
Bismarck als Reichskanzler entlassen wurde|1890|3
der Berliner Reichstag brannte|1933|3
Deutschland Fußball-Weltmeister im Heimturnier wurde und Sommermärchen feierte (Weltmeisterschaft in Deutschland)|2006|1
die erste Fußball-Weltmeisterschaft stattfand|1930|3
die Pest („Schwarzer Tod“) Europa besonders stark traf (Höhepunkt um)|1350|3
die Kreuzzüge mit dem ersten Aufruf des Papstes begannen|1095|3
die Reformation mit der Bibelübersetzung Luthers (Neues Testament) vorankam|1522|3
der Augsburger Religionsfrieden geschlossen wurde|1555|3
Johannes Gutenberg etwa die Gutenberg-Bibel druckte|1455|3
Albert Einstein die Allgemeine Relativitätstheorie veröffentlichte|1915|3
Alexander Fleming Penicillin entdeckte|1928|3
die Mauer in Berlin 155 Kilometer um West-Berlin gebaut wurde und das Brandenburger Tor wieder geöffnet wurde|1989|3
Angela Merkel zum ersten Mal Bundeskanzlerin wurde|2005|2
Barack Obama zum ersten Mal US-Präsident wurde|2009|2
die Fußball-WM der Herren in Südafrika stattfand|2010|2
Neil Armstrong den Mond betrat|1969|1
die Olympischen Spiele in München stattfanden|1972|2
die Weltausstellung in London im Kristallpalast stattfand|1851|3
der Mauerfall in Berlin war ein Wochenende vor dem|1989|3
`;
const LINES = `
Wer war der erste Bundeskanzler der Bundesrepublik Deutschland?|Konrad Adenauer|Adenauer|1
Wer war Bundeskanzler von 1982 bis 1998?|Helmut Kohl|Kohl|1
Wer war Bundeskanzler von 1998 bis 2005?|Gerhard Schröder|Schröder|1
Wer war Bundeskanzler von 1969 bis 1974?|Willy Brandt|Brandt|2
Wer war Bundeskanzler von 1974 bis 1982?|Helmut Schmidt|Schmidt|2
Wer war Bundeskanzler von 1963 bis 1966?|Ludwig Erhard|Erhard|3
Wer war Bundeskanzler von 1966 bis 1969?|Kurt Georg Kiesinger|Kiesinger|3
Wer war von 2005 bis 2021 Bundeskanzlerin?|Angela Merkel|Merkel|1
Wer war von 2021 bis 2025 Bundeskanzler?|Olaf Scholz|Scholz|1
Wer wurde 2025 zum Bundeskanzler gewählt?|Friedrich Merz|Merz|1
Wer war der erste Bundespräsident der Bundesrepublik Deutschland?|Theodor Heuss|Heuss|3
Wer war der erste Präsident der USA?|George Washington|Washington|1
Wer war der 16. Präsident der USA und führte das Land durch den Bürgerkrieg?|Abraham Lincoln|Lincoln|1
Welcher US-Präsident wurde 1963 in Dallas ermordet?|John F. Kennedy|Kennedy|JFK|1
Welcher US-Präsident trat nach der Watergate-Affäre zurück?|Richard Nixon|Nixon|2
Welcher US-Präsident führte den „New Deal“ ein?|Franklin D. Roosevelt|Roosevelt|F. D. Roosevelt|2
Welcher US-Präsident war von 1981 bis 1989 im Amt?|Ronald Reagan|Reagan|2
Welcher US-Präsident war der erste afroamerikanische Präsident?|Barack Obama|Obama|1
Wer war der 46. Präsident der USA?|Joe Biden|Biden|1
Wer war britischer Premierminister im Zweiten Weltkrieg?|Winston Churchill|Churchill|1
Wie hieß die „Eiserne Lady“, britische Premierministerin von 1979 bis 1990?|Margaret Thatcher|Thatcher|2
Wie lange regierte Queen Elizabeth II. in etwa?|70 Jahre|70|2
Welcher englische König ließ zwei seiner sechs Ehefrauen hinrichten?|Heinrich VIII.|Henry VIII|Heinrich der Achte|2
Welche Königin regierte Großbritannien von 1837 bis 1901?|Königin Victoria|Victoria|2
Welcher Feldherr krönte sich 1804 zum Kaiser der Franzosen?|Napoleon Bonaparte|Napoleon|1
Wer war der erste Kaiser des Römischen Reiches?|Augustus|Octavian|2
Welcher römische Herrscher soll Rom brennen gesehen haben?|Nero|2
Welche ägyptische Königin verbündete sich mit Cäsar und Marcus Antonius?|Kleopatra|1
Wie hieß der junge Pharao, dessen Grab 1922 entdeckt wurde?|Tutanchamun|2
Wer eroberte als König von Makedonien ein Weltreich bis nach Indien?|Alexander der Große|1
Wie hieß der karthagische Feldherr, der mit Elefanten die Alpen überquerte?|Hannibal|2
Wer ließ sich im Jahr 800 zum Kaiser krönen und herrschte über das Frankenreich?|Karl der Große|1
Welchen Beinamen hatte Friedrich I., der Stauferkaiser?|Barbarossa|Rotbart|2
Welcher preußische König wurde „der Alte Fritz“ genannt?|Friedrich der Große|Friedrich II.|1
Wer war der „Eiserne Kanzler“ des Deutschen Kaiserreichs?|Otto von Bismarck|Bismarck|1
Wer war der letzte deutsche Kaiser?|Wilhelm II.|Kaiser Wilhelm II.|2
Wer war die österreichische Kaiserin, die als „Sisi“ bekannt ist?|Elisabeth von Österreich-Ungarn|Elisabeth|Kaiserin Elisabeth|2
Welcher bayerische König wird „Märchenkönig“ genannt?|Ludwig II.|2
Wer war die Herrscherin Österreichs, die 16 Kinder hatte?|Maria Theresia|3
Wer übersetzte die Bibel ins Deutsche und löste die Reformation aus?|Martin Luther|Luther|1
Welcher Entdecker segelte im Auftrag Spaniens nach Westen und erreichte 1492 Amerika?|Christoph Kolumbus|Kolumbus|1
Welcher portugiesische Seefahrer leitete die erste Weltumsegelung (bis zu seinem Tod)?|Ferdinand Magellan|Magellan|2
Welcher Wikinger gilt als erster Europäer in Nordamerika?|Leif Eriksson|Leif Erikson|3
Welcher Venezianer bereiste im 13. Jahrhundert China?|Marco Polo|2
Welcher mongolische Herrscher gründete im 13. Jahrhundert ein riesiges Weltreich?|Dschingis Khan|Genghis Khan|2
Wer führte die indische Unabhängigkeitsbewegung mit gewaltlosem Widerstand an?|Mahatma Gandhi|Gandhi|1
Wer wurde 1994 erster schwarzer Präsident Südafrikas?|Nelson Mandela|Mandela|1
Wer hielt 1963 die Rede „I have a dream“?|Martin Luther King|Martin Luther King Jr.|1
Welche Frau weigerte sich 1955, ihren Sitz im Bus zu räumen, und wurde zur Symbolfigur der Bürgerrechtsbewegung?|Rosa Parks|2
Welches jüdische Mädchen schrieb ein berühmtes Tagebuch im Versteck in Amsterdam?|Anne Frank|1
Wie hieß die Widerstandskämpferin der „Weißen Rose“ aus München?|Sophie Scholl|2
Wer führte die Sowjetunion von 1985 bis 1991?|Michail Gorbatschow|Gorbatschow|2
Wer war der sowjetische Revolutionsführer von 1917?|Lenin|Wladimir Iljitsch Lenin|2
Wer war der chinesische Revolutionsführer, der 1949 die Volksrepublik ausrief?|Mao Zedong|Mao Tse-tung|Mao|2
Wer war der französische General und Präsident, der die Fünfte Republik gründete?|Charles de Gaulle|de Gaulle|3
Wer baute das Römische Reich in den Bürgerkriegen aus und wurde 44 v. Chr. ermordet?|Julius Caesar|Cäsar|Caesar|1
Wer war der „Sonnenkönig“ von Frankreich?|Ludwig XIV.|Ludwig der Vierzehnte|2
Welche französische Heldin wurde 1431 verbrannt?|Jeanne d’Arc|Johanna von Orléans|Jeanne d'Arc|2
Welcher Maler und Erfinder schuf die „Mona Lisa“ und ist ein Universalgenie der Renaissance?|Leonardo da Vinci|Da Vinci|1
Wer schrieb im 18. Jahrhundert „Kritik der reinen Vernunft“?|Immanuel Kant|Kant|2
Welcher Philosoph lehrte Alexander den Großen?|Aristoteles|2
Wer war der Lehrer von Platon und starb durch den Schierlingsbecher?|Sokrates|2
Wie hieß das Schiff, mit dem Kolumbus 1492 aufbrach (Flaggschiff)?|Santa María|Santa Maria|2
Wie hieß das Schiff der Pilgerväter, das 1620 nach Amerika segelte?|Mayflower|2
Wie hieß das Schiff, das 1912 auf Jungfernfahrt sank?|Titanic|1
Wie nennt man den Zeitraum zwischen der Antike und der Neuzeit?|Mittelalter|1
Wie nennt man die Epoche des „Wiedererwachens“ von Kunst und Wissenschaft im 14. bis 16. Jahrhundert?|Renaissance|2
Wie nennt man die Epoche, in der Vernunft und Bildung betont wurden (18. Jahrhundert)?|Aufklärung|2
Wie nennt man die Epoche der Umwälzung durch Maschinen, Fabriken und Dampfkraft?|Industrielle Revolution|Industrialisierung|2
Wie nennt man die Zeit des Spannungsverhältnisses zwischen USA und Sowjetunion nach 1945?|Kalter Krieg|1
Wie hieß das Kriegsbündnis aus Deutschland, Italien und Japan im Zweiten Weltkrieg?|Achsenmächte|Achse|3
Wie hieß der berühmteste Grenzübergang zwischen Ost- und West-Berlin?|Checkpoint Charlie|1
Wie hieß der Geheimdienst der DDR?|Stasi|Staatssicherheit|Ministerium für Staatssicherheit|1
Wie hieß das berühmteste Auto der DDR?|Trabant|Trabi|1
Wie nennt man den Schutzwall, den die DDR um West-Berlin baute, im Volksmund?|Berliner Mauer|Mauer|1
Wie hieß die Hauptstadt der DDR?|Ost-Berlin|Berlin|1
Wie hieß die Hauptstadt der Bundesrepublik Deutschland vor 1990?|Bonn|1
In welcher Stadt fanden die Prozesse gegen die NS-Hauptkriegsverbrecher statt?|Nürnberg|2
In welcher Stadt wurde 1919 der Friedensvertrag nach dem Ersten Weltkrieg unterzeichnet?|Versailles|2
In welcher Stadt wurde die deutsche Nationalversammlung 1848 abgehalten?|Frankfurt am Main|Frankfurt|Paulskirche|3
Wie heißt die Kirche in Wittenberg, an deren Tür Luther der Legende nach seine Thesen schlug?|Schlosskirche|3
Welches Volk baute im alten Mexiko Stufenpyramiden und Sonnenkalender?|Maya|Azteken|2
Welches Volk errichtete Machu Picchu?|Inka|Inkas|2
Welches Volk gilt als Erfinder des Alphabets in der Antike (Phönizier)?|Phönizier|3
Wie hieß die antike Stadt, die 79 n. Chr. unter Vulkanasche begraben wurde?|Pompeji|1
Wie hieß der Hafen von Athen?|Piräus|3
Wie nannte man die Gladiatorenkämpfe im Römischen Reich im Kolosseum?|Gladiatorenspiele|Gladiatorenkämpfe|2
Wie hießen die römischen Soldaten, die 100 Mann befehligten?|Zenturio|Centurio|3
Wie nannte man in Athen die Volksversammlung?|Ekklesia|Volksversammlung|3
Wie nannte man die Priester im alten Ägypten bei der Mumifizierung?|Balsamierer|3
Wie hießen die Schriftzeichen der alten Ägypter?|Hieroglyphen|2
Welcher Stein half, die Hieroglyphen zu entziffern?|Stein von Rosetta|Rosetta-Stein|Rosettastein|3
Wie hieß die berühmte Stadtmauer der Ming-Dynastie, die China im Norden schützt?|Chinesische Mauer|Große Mauer|1
Wie nannte man die Krieger im mittelalterlichen Japan?|Samurai|1
Wie hießen die Seefahrer aus Skandinavien, die ab 793 England überfielen?|Wikinger|1
Wie hießen die Truppen der Kreuzzüge, die ein rotes Kreuz trugen?|Kreuzfahrer|Kreuzritter|3
Wie nannte man Händlervereinigungen im Mittelalter, die Handel in der Ostsee beherrschten?|Hanse|2
Wie hieß die reiche Augsburger Kaufmannsfamilie der Renaissance?|Fugger|3
Wie nennt man den Ablass, den die Kirche gegen Geld versprach?|Ablasshandel|Ablass|3
Wie nennt man den „Schwarzen Tod“ des Mittelalters?|Pest|1
Wie hieß die römische Göttin der Liebe?|Venus|2
Wie hieß der römische Kriegsgott?|Mars|2
Wie hieß der oberste römische Gott?|Jupiter|2
Wie nannte man das älteste Kaiserreich in Europa, das 962 von Otto I. begründet wurde (Heiliges Römisches Reich)?|Heiliges Römisches Reich|Heiliges Römisches Reich Deutscher Nation|3
Wie hieß der letzte Zar von Russland?|Nikolaus II.|Nikolaus der Zweite|3
Wie hieß die russische Kaiserin, die im 18. Jahrhundert „die Große“ genannt wurde?|Katharina die Große|Katharina II.|3
Welcher österreichische Kaiser regierte von 1848 bis 1916?|Franz Joseph I.|Franz Joseph|3
Wer war der erste Kanzler des Norddeutschen Bundes und Reichsgründer?|Otto von Bismarck|Bismarck|2
Welcher General führte die Truppen der Südstaaten im amerikanischen Bürgerkrieg an?|Robert E. Lee|Lee|3
Wer erklärte 1776 mit anderen Gründervätern die Unabhängigkeit der USA und schrieb die Erklärung?|Thomas Jefferson|Jefferson|3
Welcher Gründervater ist auf dem Hundert-Dollar-Schein abgebildet?|Benjamin Franklin|Franklin|3
Wie hieß der Konflikt zwischen Nord- und Südvietnam mit Beteiligung der USA?|Vietnamkrieg|1
Wie hieß der Krieg zwischen Nord- und Südkorea von 1950 bis 1953?|Koreakrieg|2
Wie hieß die Politik der Offenheit unter Gorbatschow?|Glasnost|3
Wie hieß die Umbaupolitik unter Gorbatschow?|Perestroika|3
Welche Partei gründete Adolf Hitler später zur NSDAP um (Vorläufer: DAP)?|NSDAP|3
Wie nannte man die Abstimmung der Briten über den EU-Austritt?|Brexit|1
Wie nennt man den Zusammenschluss europäischer Staaten, der 1993 mit dem Vertrag von Maastricht entstand?|Europäische Union|EU|1
Welches Land trat 2013 als 28. Mitglied der EU bei?|Kroatien|3
Welches Land verließ 2020 die EU?|Vereinigtes Königreich|Großbritannien|Brexit|1
Wie hieß der letzte DDR-Staatschef vor dem Mauerfall?|Egon Krenz|Krenz|3
Wie hieß der langjährige DDR-Staatsratsvorsitzende?|Erich Honecker|Honecker|2
Wer war der erste Mann im Weltall von der Sowjetunion?|Juri Gagarin|Gagarin|2
Wer war die erste Frau im Weltall?|Walentina Tereschkowa|Tereschkowa|3
Wer war der zweite Mensch auf dem Mond?|Buzz Aldrin|Aldrin|3
Wer war der erste deutsche Astronaut?|Sigmund Jähn|Jähn|3
`;
// Macht aus „der Mauerbau begann“ die Fragestellung „begann der Mauerbau“
function v2(ev) {
  const t = ev.split(" "), last = t[t.length - 1], prev = t[t.length - 2];
  if (["wurde", "wurden", "war"].includes(last) && /^(ge|er|ver|ent|be|ab|an|auf|aus|ein|vor|zu)?[a-zäöüß-]+(t|en)$/.test(prev) && last !== "war") return `${last} ${t.slice(0, -2).join(" ")} ${prev}`;
  if (last === "stattfand") return `fand ${t.slice(0, -1).join(" ")} statt`;
  if (last === "stattfanden") return `fanden ${t.slice(0, -1).join(" ")} statt`;
  if (last === "unterging") return `ging ${t.slice(0, -1).join(" ")} unter`;
  if (last === "aufbrach") return `brach ${t.slice(0, -1).join(" ")} auf`;
  return `${last} ${t.slice(0, -1).join(" ")}`;
}
module.exports = (api) => {
  const out = [];
  for (const l of EREIGNISSE.trim().split("\n")) {
    const [ev, y, lv] = l.split("|");
    if (/Gründungsmythos|Mauer in Berlin 155|Mauerfall in Berlin war|Weltmeisterschaft in Deutschland|Pest|Johannes Gutenberg etwa|Luther seine 95|Bibelübersetzung/.test(ev)) continue;
    const yr = +y;
    out.push({ cat: "Geschichte", q: `In welchem Jahr${yr < 0 ? " vor Christus" : ""} ${v2(ev)}?`, a: [String(Math.abs(yr))], type: "num", tol: 0, lvl: +lv, f: "jahr" });
  }
  for (const l of LINES.trim().split("\n")) {
    const p = l.split("|"), lv = +p[p.length - 1], q = p[0], a = p.slice(1, -1);
    const f = /Bundeskanzler|Bundespräsident|Präsident der USA|US-Präsident|Premier/.test(q) ? "politiker" : /^Wer /.test(q) ? "person" : /^(Wie hieß|Wie nennt|Wie hießen|Welches Volk)/.test(q) ? "begriff" : "geschichte-sonst";
    out.push(api.T("Geschichte", q, a, { lvl: lv, f, ...(/^\d+$/.test(a[0]) ? { type: "num", tol: 0 } : {}), ...(f === "politiker" ? { g: "politiker" } : f === "person" ? { g: "person" } : {}) }));
  }
  api.extra("politiker", ["Konrad Adenauer", "Willy Brandt", "Helmut Kohl", "Helmut Schmidt", "Gerhard Schröder", "Angela Merkel", "Olaf Scholz", "Ludwig Erhard", "Kurt Georg Kiesinger", "Walter Scheel", "Richard von Weizsäcker", "Theodor Heuss", "Gustav Heinemann", "Horst Köhler", "Joachim Gauck", "Frank-Walter Steinmeier"]);
  api.extra("person", ["Napoleon Bonaparte", "Winston Churchill", "Abraham Lincoln", "Julius Caesar", "Karl der Große", "Otto von Bismarck", "Friedrich der Große", "Martin Luther", "Kolumbus", "Mahatma Gandhi", "Nelson Mandela", "Leonardo da Vinci", "Alexander der Große", "Dschingis Khan", "Kleopatra", "Maria Theresia"]);
  return out;
};
