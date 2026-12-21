// Sport: Turniere, Vereine, Rekorde, Regeln.
const WM = `1930 Uruguay|1934 Italien|1938 Italien|1950 Uruguay|1954 Deutschland|1958 Brasilien|1962 Brasilien|1966 England|1970 Brasilien|1974 Deutschland|1978 Argentinien|1982 Italien|1986 Argentinien|1990 Deutschland|1994 Brasilien|1998 Frankreich|2002 Brasilien|2006 Italien|2010 Spanien|2014 Deutschland|2018 Frankreich|2022 Argentinien`;
const WMORT = `1930 Uruguay|1934 Italien|1938 Frankreich|1950 Brasilien|1954 in der Schweiz|1958 Schweden|1962 Chile|1966 England|1970 Mexiko|1974 Deutschland|1978 Argentinien|1982 Spanien|1986 Mexiko|1990 Italien|1994 USA|1998 Frankreich|2002 Südkorea und Japan|2006 Deutschland|2010 Südafrika|2014 Brasilien|2018 Russland|2022 Katar`;
const EM = `1960 Sowjetunion|1964 Spanien|1968 Italien|1972 Westdeutschland|1976 Tschechoslowakei|1980 Westdeutschland|1984 Frankreich|1988 Niederlande|1992 Dänemark|1996 Deutschland|2000 Frankreich|2004 Griechenland|2008 Spanien|2012 Spanien|2016 Portugal|2020 Italien|2024 Spanien`;
const FWM = `1991 USA|1995 Norwegen|1999 USA|2003 Deutschland|2007 Deutschland|2011 Japan|2015 USA|2019 USA|2023 Spanien`;
const SOMMER = `1896 Athen|1900 Paris|1904 St. Louis|1908 London|1912 Stockholm|1920 Antwerpen|1924 Paris|1928 Amsterdam|1932 Los Angeles|1936 Berlin|1948 London|1952 Helsinki|1956 Melbourne|1960 Rom|1964 Tokio|1968 Mexiko-Stadt|1972 München|1976 Montreal|1980 Moskau|1984 Los Angeles|1988 Seoul|1992 Barcelona|1996 Atlanta|2000 Sydney|2004 Athen|2008 Peking|2012 London|2016 Rio de Janeiro|2024 Paris`;
const WINTER = `1924 Chamonix|1928 St. Moritz|1932 Lake Placid|1936 Garmisch-Partenkirchen|1952 Oslo|1956 Cortina d’Ampezzo|1964 Innsbruck|1968 Grenoble|1972 Sapporo|1984 Sarajevo|1988 Calgary|1992 Albertville|1994 Lillehammer|1998 Nagano|2002 Salt Lake City|2006 Turin|2010 Vancouver|2014 Sotschi|2018 Pyeongchang|2022 Peking`;
const CL = `1997 Borussia Dortmund|1999 Manchester United|2001 FC Bayern München|2005 FC Liverpool|2007 AC Mailand|2008 Manchester United|2009 FC Barcelona|2010 Inter Mailand|2011 FC Barcelona|2012 FC Chelsea|2013 FC Bayern München|2014 Real Madrid|2015 FC Barcelona|2016 Real Madrid|2017 Real Madrid|2018 Real Madrid|2019 FC Liverpool|2020 FC Bayern München|2021 FC Chelsea|2022 Real Madrid|2023 Manchester City|2024 Real Madrid|2025 Paris Saint-Germain`;
const MEISTER = `2003/04 Werder Bremen|2006/07 VfB Stuttgart|2007/08 FC Bayern München|2008/09 VfL Wolfsburg|2010/11 Borussia Dortmund|2011/12 Borussia Dortmund|2023/24 Bayer 04 Leverkusen|2024/25 FC Bayern München|1997/98 1. FC Kaiserslautern|1995/96 Borussia Dortmund`;
// Stadion|Verein|Stufe
const STADIEN = `
Allianz Arena|FC Bayern München|1
Signal Iduna Park|Borussia Dortmund|1
Veltins-Arena|FC Schalke 04|2
Volksparkstadion|Hamburger SV|2
Weserstadion|Werder Bremen|2
Olympiastadion Berlin|Hertha BSC|2
Stadion An der Alten Försterei|1. FC Union Berlin|2
Millerntor-Stadion|FC St. Pauli|2
Deutsche Bank Park|Eintracht Frankfurt|2
RheinEnergieStadion|1. FC Köln|2
Borussia-Park|Borussia Mönchengladbach|2
BayArena|Bayer 04 Leverkusen|2
Europa-Park Stadion|SC Freiburg|3
Red Bull Arena (Leipzig)|RB Leipzig|2
Volkswagen Arena|VfL Wolfsburg|3
Santiago Bernabéu|Real Madrid|1
Camp Nou|FC Barcelona|1
Old Trafford|Manchester United|1
Anfield|FC Liverpool|1
Emirates Stadium|FC Arsenal|2
Stamford Bridge|FC Chelsea|2
Etihad Stadium|Manchester City|2
San Siro|AC Mailand und Inter Mailand|2
Johan-Cruyff-Arena|Ajax Amsterdam|2
Parc des Princes|Paris Saint-Germain|2
La Bombonera|Boca Juniors|3
Estádio da Luz|Benfica Lissabon|3
Celtic Park|Celtic Glasgow|3
Wembley-Stadion|englische Nationalmannschaft|2
Maracanã|Rio de Janeiro (berühmtes Fußballstadion)|2
`;
const SPITZ = `
Die Knappen|FC Schalke 04|2
Die Eisernen|1. FC Union Berlin|2
Die Roten Teufel|1. FC Kaiserslautern|2
Die Fohlen|Borussia Mönchengladbach|2
Die Löwen|TSV 1860 München|3
Die Gunners|FC Arsenal|2
Die Red Devils|Manchester United|2
Die Königlichen|Real Madrid|2
Die Alte Dame|Juventus Turin|3
Die Geißböcke|1. FC Köln|2
Die Werkself|Bayer 04 Leverkusen|2
Die Wölfe|VfL Wolfsburg|2
Die Breisgau-Brasilianer|SC Freiburg|3
Die Rothosen|Hamburger SV|3
Die Bullen|RB Leipzig|2
Die Kiezkicker|FC St. Pauli|3
Die Roten|FC Bayern München|1
Die Schwarz-Gelben|Borussia Dortmund|1
Die Blues|FC Chelsea|2
Die Spurs|Tottenham Hotspur|3
`;
const NBA = `Los Angeles Lakers|Los Angeles|1;Chicago Bulls|Chicago|1;Boston Celtics|Boston|1;Golden State Warriors|San Francisco|2;Miami Heat|Miami|1;New York Knicks|New York|1;San Antonio Spurs|San Antonio|2;Dallas Mavericks|Dallas|2;Toronto Raptors|Toronto|2;Brooklyn Nets|Brooklyn|2;Denver Nuggets|Denver|2;Phoenix Suns|Phoenix|3;Milwaukee Bucks|Milwaukee|3;Philadelphia 76ers|Philadelphia|2;Houston Rockets|Houston|2;Utah Jazz|Salt Lake City|3;Oklahoma City Thunder|Oklahoma City|3;Portland Trail Blazers|Portland|3`;
const NFL = `New England Patriots|Boston (Foxborough)|2;Dallas Cowboys|Dallas|1;Green Bay Packers|Green Bay|2;Kansas City Chiefs|Kansas City|2;San Francisco 49ers|San Francisco|2;Pittsburgh Steelers|Pittsburgh|2;Seattle Seahawks|Seattle|2;Miami Dolphins|Miami|3;Denver Broncos|Denver|3;Philadelphia Eagles|Philadelphia|3;Chicago Bears|Chicago|2;Las Vegas Raiders|Las Vegas|2`;
const LINES = `
Wie viele Spieler stehen beim Fußball pro Mannschaft auf dem Feld?|11|elf|1
Wie viele Spieler stehen beim Volleyball pro Mannschaft auf dem Feld?|6|sechs|1
Wie viele Spieler stehen beim Basketball pro Mannschaft auf dem Feld?|5|fünf|1
Wie viele Spieler stehen beim Handball pro Mannschaft auf dem Feld (inklusive Torwart)?|7|sieben|2
Wie viele Spieler stehen beim Eishockey pro Mannschaft auf dem Eis (inklusive Torwart)?|6|sechs|2
Wie viele Spieler stehen beim Rugby Union pro Mannschaft auf dem Feld?|15|fünfzehn|3
Wie viele Spieler stehen beim Baseball pro Team in der Verteidigung auf dem Feld?|9|neun|2
Wie viele Spieler stehen beim American Football pro Team auf dem Feld?|11|elf|2
Wie viele Punkte gibt ein Touchdown im American Football (ohne Zusatzpunkt)?|6|sechs|2
Wie viele Löcher hat ein Golfplatz normalerweise?|18|achtzehn|1
Wie lang ist ein Marathonlauf in Kilometern (gerundet auf eine Dezimalstelle)?|42.2|42,195|42|1
Wie hoch hängt der Basketballkorb in Metern?|3.05|3,05|3|2
Wie viele Disziplinen hat der Zehnkampf?|10|zehn|1
Wie heißen die vier Grand-Slam-Turniere im Tennis (eines davon wird auf Rasen gespielt)?|Wimbledon|2
Auf welchem Belag wird das Turnier in Roland Garros gespielt?|Sand|Asche|1
Auf welchem Belag wird Wimbledon gespielt?|Rasen|1
In welcher Stadt wird das French Open gespielt?|Paris|1
In welcher Stadt wird der Wimbledon-Sieger gekürt?|London|1
In welchem Land wird das Australian Open gespielt?|Australien|1
Welcher Spieler hat die meisten Grand-Slam-Titel bei den Herren (24, Stand 2024)?|Novak Đoković|Novak Djokovic|Djokovic|2
Wie heißt der Schweizer Tennisspieler mit acht Wimbledon-Titeln?|Roger Federer|Federer|1
Wie heißt der spanische „Sandplatzkönig“ mit 14 French-Open-Titeln?|Rafael Nadal|Nadal|1
Welche deutsche Tennisspielerin gewann 1988 den „Golden Slam“?|Steffi Graf|Graf|1
Wer gewann 1985 mit 17 Jahren als erster Deutscher Wimbledon?|Boris Becker|Becker|1
Welche US-Amerikanerin gewann 23 Grand-Slam-Einzeltitel?|Serena Williams|2
Wie heißt der deutsche Tennisprofi aus Hamburg, Olympiasieger 2021?|Alexander Zverev|Zverev|2
Wie viele Weltmeistertitel in der Formel 1 haben Michael Schumacher und Lewis Hamilton jeweils?|7|sieben|2
Welcher Rennstall fährt in Rot und hat seinen Sitz in Maranello?|Ferrari|1
Wer war der erste Deutsche, der Formel-1-Weltmeister wurde?|Michael Schumacher|Schumacher|2
Welcher Deutsche wurde von 2010 bis 2013 vier Mal Formel-1-Weltmeister?|Sebastian Vettel|Vettel|1
Welcher Niederländer gewann von 2021 bis 2024 vier Mal die Formel-1-Weltmeisterschaft?|Max Verstappen|Verstappen|1
Wie heißt der Brasilianer, der drei Mal Formel-1-Weltmeister war und 1994 starb?|Ayrton Senna|Senna|2
In welchem Fürstentum findet der berühmteste Stadtkurs der Formel 1 statt?|Monaco|1
Wie heißt die berühmteste Rennstrecke Deutschlands in der Eifel?|Nürburgring|1
Wie heißt das berühmte 24-Stunden-Rennen in Frankreich?|24 Stunden von Le Mans|Le Mans|2
Wer wurde 1997 als erster Deutscher Tour-de-France-Sieger?|Jan Ullrich|Ullrich|2
Welche Farbe hat das Trikot des Führenden der Tour de France?|Gelb|1
In welcher Stadt endet die Tour de France traditionell?|Paris|1
Wie nennt man die vier Skisprung-Wettkämpfe zum Jahreswechsel?|Vierschanzentournee|1
Welcher Skispringer gewann 2002 alle vier Springen der Vierschanzentournee?|Sven Hannawald|Hannawald|2
In welcher österreichischen Stadt findet das berühmte Hahnenkamm-Rennen statt?|Kitzbühel|2
Wie heißt der Basketballer, der mit den Chicago Bulls sechs Titel gewann?|Michael Jordan|Jordan|1
Wie heißt der deutsche Basketballer, der 2011 mit Dallas NBA-Champion wurde?|Dirk Nowitzki|Nowitzki|1
Welcher Eishockeyspieler wird „The Great One“ genannt?|Wayne Gretzky|Gretzky|3
Wie heißt der Pokal der NHL?|Stanley Cup|3
Wie heißt das Finale der NFL?|Super Bowl|1
Welcher Quarterback gewann sieben Super Bowls?|Tom Brady|Brady|2
Welcher Boxer wurde „The Greatest“ genannt?|Muhammad Ali|Ali|1
Welche deutschen Brüder waren lange Schwergewichtsweltmeister im Boxen?|Klitschko|Wladimir und Vitali Klitschko|Die Klitschkos|2
Wie heißt der schnellste Sprinter der Welt über 100 Meter (Weltrekord 9,58 s)?|Usain Bolt|Bolt|1
Welcher Schwimmer gewann insgesamt 23 olympische Goldmedaillen?|Michael Phelps|Phelps|2
Wer ist Rekordtorschütze der Fußball-Weltmeisterschaften mit 16 Toren?|Miroslav Klose|Klose|2
Wer ist Rekordtorschütze der Bundesliga mit 365 Toren?|Gerd Müller|Müller|2
Wer hat die meisten Länderspiele für Deutschland (150)?|Lothar Matthäus|Matthäus|3
Wer wird „Der Kaiser“ genannt?|Franz Beckenbauer|Beckenbauer|1
Welcher argentinische Spieler erzielte 1986 das Tor mit der „Hand Gottes“?|Diego Maradona|Maradona|1
Welcher Brasilianer wurde mit drei WM-Titeln als „König des Fußballs“ bekannt?|Pelé|Pele|1
Welcher französische Spieler bekam im WM-Finale 2006 die Rote Karte nach einem Kopfstoß?|Zinedine Zidane|Zidane|2
Welcher argentinische Spieler wurde 2022 Weltmeister und hat acht Ballons d’Or?|Lionel Messi|Messi|1
Welcher portugiesische Stürmer ist als „CR7“ bekannt?|Cristiano Ronaldo|Ronaldo|1
Welcher norwegische Stürmer spielt für Manchester City und ist für viele Tore bekannt?|Erling Haaland|Haaland|1
Welcher französische Stürmer wurde 2018 Weltmeister und spielt später bei Real Madrid?|Kylian Mbappé|Mbappé|Mbappe|1
Welcher deutsche Torwart wurde 2014 Weltmeister?|Manuel Neuer|Neuer|1
Welcher Torwart wurde „Titan“ genannt?|Oliver Kahn|Kahn|2
Wie heißt der Stadtteil, in dem das Wunder von Bern 1954 stattfand (Wankdorfstadion)?|Bern|2
Wie heißt der Mannschaftsführer Deutschlands bei der WM 1990, der den Pokal entgegennahm?|Lothar Matthäus|Matthäus|3
Wer schoss 1990 im WM-Finale den entscheidenden Elfmeter für Deutschland?|Andreas Brehme|Brehme|3
Wer erzielte 1954 das Siegtor im „Wunder von Bern“?|Helmut Rahn|Rahn|3
Wer erzielte 2014 im WM-Finale das Siegtor für Deutschland?|Mario Götze|Götze|2
Gegen welche Mannschaft gewann Deutschland 2014 im Halbfinale mit 7:1?|Brasilien|1
Wie viele Mannschaften nehmen ab 2026 an der Fußball-WM der Männer teil?|48|2
Wie viele Mannschaften spielen in der Fußball-Bundesliga der Männer?|18|achtzehn|1
Wie heißt der Pokalwettbewerb im deutschen Fußball?|DFB-Pokal|1
Wie heißt der Fußball-Weltverband?|FIFA|1
Wie heißt der europäische Fußballverband?|UEFA|1
Wie lang ist das Fußballtor (Innenmaß) in Metern?|7.32|7,32|3
Wie hoch ist ein Fußballtor in Metern?|2.44|2,44|3
Wie viele Minuten dauert ein reguläres Fußballspiel (ohne Nachspielzeit)?|90|1
Wie nennt man im Fußball drei Tore eines Spielers in einem Spiel?|Hattrick|Hat-Trick|1
Wie nennt man im Golf einen Schlag unter Par am Loch?|Birdie|2
Wie nennt man im Golf zwei Schläge unter Par am Loch?|Eagle|3
Wie heißt das berühmteste Golfturnier mit dem Grünen Jackett?|Masters|US Masters|The Masters|2
Wie viele Punkte hat die höchste Zahl im Darts, wenn man drei Mal die Triple 20 trifft?|180|2
Wie viele Felder hat ein Schachbrett?|64|1
Wie viele Figuren hat jeder Spieler am Anfang einer Schachpartie?|16|sechzehn|2
Wer war von 2013 bis 2023 Schachweltmeister aus Norwegen?|Magnus Carlsen|Carlsen|2
Wie heißt der Ort, an dem die ersten antiken Olympischen Spiele stattfanden?|Olympia|1
Wie viele Ringe hat die olympische Flagge?|5|fünf|1
Welche Stadt richtete die Olympischen Sommerspiele 2024 aus?|Paris|1
Welche Stadt richtet die Olympischen Sommerspiele 2028 aus?|Los Angeles|2
Welche Stadt richtet 2032 die Olympischen Sommerspiele aus?|Brisbane|3
In welcher Disziplin wird eine Stange übersprungen und der Weltrekordhalter heißt Armand Duplantis?|Stabhochsprung|2
Wie nennt man den Sport, bei dem Steine über Eis gleiten?|Curling|1
Wie heißt die Sportart, bei der man mit Schläger und Federball spielt?|Badminton|1
Wie heißt die Sportart mit einem Schläger und einem kleinen Ball auf einer Tischplatte mit Netz?|Tischtennis|1
Wie heißt der Sport mit Pferden und Hindernissen?|Springreiten|Reiten|2
Wie heißt die Sportart, bei der man auf Brettern über Wellen gleitet?|Surfen|1
Wie heißt der Kampfsport aus Japan, dessen Name „leere Hand“ bedeutet?|Karate|2
Wie heißt der Kampfsport aus Korea?|Taekwondo|2
Wie heißt die Sportart, die auf einem Brett mit Rollen betrieben wird?|Skateboard|Skateboarden|1
Wie heißt die Bewegung beim Schwimmen, bei der man auf dem Rücken liegt?|Rückenschwimmen|Rücken|1
In welcher Sportart gibt es „Ass“, „Satz“ und „Tie-Break“?|Tennis|1
In welcher Sportart gibt es „Birdie“ und „Par“?|Golf|1
In welcher Sportart gibt es „Slam Dunk“ und „Dribbling“?|Basketball|1
In welcher Sportart gibt es „Touchdown“ und „Field Goal“?|American Football|1
In welcher Sportart gibt es „Strike“ und „Spare“?|Bowling|2
In welcher Sportart gibt es „Mittellinie“ und „Abseits“?|Fußball|1
In welcher Sportart gibt es „Pommelpferd“ und „Barren“?|Turnen|2
In welcher Sportart gibt es „Check“ und „Puck“?|Eishockey|1
In welcher Sportart gibt es „Home Run“ und „Pitcher“?|Baseball|1
In welcher Sportart gibt es „Scrum“ und „Try“?|Rugby|2
In welcher Sportart gibt es „Ippon“ und „Matte“?|Judo|3
In welcher Sportart gibt es „Anker“ und „Skipper“?|Segeln|3
`;
module.exports = (api) => {
  const out = [];
  const Y = (t) => t.split("|").map((x) => { const i = x.indexOf(" "); return [x.slice(0, i), x.slice(i + 1)]; });
  const wm = Y(WM), wo = Y(WMORT);
  for (const [y, w] of wm) out.push(api.T("Sport", `Wer wurde ${y} Fußball-Weltmeister der Männer?`, w, { lvl: +y >= 1990 ? 1 : 2, g: "wm-land", f: "wm-sieger" }));
  for (const [y, w] of wo) out.push(api.T("Sport", `In welchem Land (oder in welchen Ländern) fand die Fußball-WM ${y} statt?`, [w.replace("in der ", ""), ...w.split(" und ")], { lvl: +y >= 1998 ? 1 : 2, g: "wm-land", f: "wm-ort" }));
  api.extra("wm-land", ["Deutschland", "Italien", "Frankreich", "Spanien", "England", "Brasilien", "Argentinien", "Uruguay", "Niederlande", "Portugal", "Kroatien", "Russland", "Mexiko", "USA", "Schweden", "Belgien"]);
  for (const [y, w] of Y(EM)) out.push(api.T("Sport", `Wer wurde ${y} Fußball-Europameister der Männer?`, w === "Westdeutschland" ? [w, "Deutschland", "BRD"] : w, { lvl: +y >= 1996 ? 1 : 3, g: "wm-land", f: "em-sieger" }));
  for (const [y, w] of Y(FWM)) out.push(api.T("Sport", `Wer wurde ${y} Fußball-Weltmeister der Frauen?`, w, { lvl: +y >= 2011 ? 2 : 3, g: "wm-land", f: "fwm-sieger" }));
  for (const [y, c] of Y(SOMMER)) out.push(api.T("Sport", `In welcher Stadt fanden die Olympischen Sommerspiele ${y} statt?`, c, { lvl: +y >= 1992 ? 1 : 2, g: "olympia-stadt", f: "olympia-sommer" }));
  for (const [y, c] of Y(WINTER)) out.push(api.T("Sport", `In welcher Stadt fanden die Olympischen Winterspiele ${y} statt?`, c, { lvl: +y >= 1998 ? 2 : 3, g: "olympia-winter", f: "olympia-winter" }));
  api.extra("olympia-stadt", ["Athen", "Paris", "London", "Tokio", "Peking", "Rio de Janeiro", "Sydney", "Barcelona", "Moskau", "Los Angeles", "Berlin", "München", "Seoul", "Atlanta", "Rom", "Amsterdam", "Helsinki", "Mexiko-Stadt"]);
  api.extra("olympia-winter", ["Innsbruck", "Oslo", "Lillehammer", "Nagano", "Sapporo", "Albertville", "Calgary", "Turin", "Sotschi", "Vancouver", "Lake Placid", "Salt Lake City", "Peking", "Pyeongchang", "Garmisch-Partenkirchen", "Sarajevo", "Cortina d’Ampezzo", "St. Moritz"]);
  for (const [y, w] of Y(CL)) out.push(api.T("Sport", `Wer gewann ${y} die Champions League?`, w, { lvl: +y >= 2010 ? 2 : 3, g: "club", f: "cl-sieger" }));
  for (const [s, w] of Y(MEISTER)) out.push(api.T("Sport", `Wer wurde in der Saison ${s} deutscher Fußballmeister der Männer?`, w, { lvl: 3, g: "club", f: "meister" }));
  const ST = STADIEN.trim().split("\n").map((l) => l.split("|"));
  for (const [s, v, lv] of ST) {
    out.push(api.T("Sport", `Welcher Verein ist im Stadion „${s.replace(/ \(.*\)/, "")}“ zu Hause?`, v.includes(" und ") ? [v, ...v.split(" und ")] : v, { lvl: +lv, g: "club", f: "stadion-verein" }));
    if (!/Wembley|Maracanã/.test(s)) out.push(api.T("Sport", `In welchem Stadion spielt ${v.includes(" und ") ? v.split(" und ")[0] : v}?`, s.replace(/ \(.*\)/, ""), { lvl: +lv, g: "stadion", f: "verein-stadion" }));
  }
  api.extra("stadion", ["Allianz Arena", "Signal Iduna Park", "Veltins-Arena", "Weserstadion", "Volksparkstadion", "Olympiastadion", "Camp Nou", "Santiago Bernabéu", "Old Trafford", "Anfield", "San Siro", "Emirates Stadium", "Stamford Bridge", "Wembley-Stadion", "Parc des Princes"]);
  api.extra("club", ["FC Bayern München", "Borussia Dortmund", "FC Schalke 04", "Werder Bremen", "Hamburger SV", "VfB Stuttgart", "RB Leipzig", "Bayer 04 Leverkusen", "Eintracht Frankfurt", "Real Madrid", "FC Barcelona", "Atlético Madrid", "FC Liverpool", "Manchester City", "Manchester United", "FC Chelsea", "FC Arsenal", "Juventus Turin", "AC Mailand", "Inter Mailand", "Paris Saint-Germain", "Ajax Amsterdam", "FC Porto", "Benfica Lissabon"]);
  for (const [n, v, lv] of SPITZ.trim().split("\n").map((l) => l.split("|"))) out.push(api.T("Sport", `Welcher Verein trägt den Spitznamen „${n}“?`, v, { lvl: +lv, g: "club", f: "spitzname" }));
  for (const row of NBA.split(";")) { const [t, c, lv] = row.split("|"); out.push(api.T("Sport", `In welcher Stadt ist das NBA-Team ${t} zu Hause?`, c, { lvl: +lv, g: "us-stadt", f: "nba" })); }
  for (const row of NFL.split(";")) { const [t, c, lv] = row.split("|"); out.push(api.T("Sport", `In welcher Stadt ist das NFL-Team ${t} zu Hause?`, c.includes("(") ? [c, c.split(" (")[0]] : c, { lvl: +lv, g: "us-stadt", f: "nfl" })); }
  api.extra("us-stadt", ["Los Angeles", "Chicago", "Boston", "New York", "Dallas", "Houston", "Miami", "Seattle", "Denver", "Atlanta", "Philadelphia", "San Francisco", "Detroit", "Cleveland", "Pittsburgh", "Phoenix", "Toronto", "Washington"]);
  for (const l of LINES.trim().split("\n")) {
    const p = l.split("|"), lv = +p[p.length - 1], q = p[0], a = p.slice(1, -1);
    if (/Wie heißen die vier Grand-Slam/.test(q)) continue;
    out.push(api.T("Sport", q, a, { lvl: lv, f: /^Wie viele/.test(q) ? "sport-zahl" : /^In welcher Sportart/.test(q) ? "sportart" : "sport-person", ...(/^\d+$/.test(a[0]) ? { type: "num", tol: 0 } : /^\d+[.,]\d+$/.test(a[0]) ? { type: "num", tol: 0.005 } : {}) }));
  }
  api.extra("sportart", ["Fußball", "Tennis", "Basketball", "Handball", "Eishockey", "Golf", "Rugby", "Baseball", "Volleyball", "Boxen", "Judo", "Turnen", "Schwimmen", "Leichtathletik", "Radsport", "Skispringen", "Biathlon"]);
  const est = `
Länge eines Marathons in Kilometern|42.2|.01
Anzahl der Weltmeistertitel von Michael Schumacher in der Formel 1|7|.01
Anzahl der Tore von Gerd Müller in der Bundesliga|365|.05
Anzahl der Länderspiele von Lothar Matthäus|150|.05
Anzahl der Tore von Miroslav Klose bei Weltmeisterschaften|16|.05
Anzahl der olympischen Goldmedaillen von Michael Phelps|23|.05
Weltrekord über 100 Meter in Sekunden|9.58|.02
Anzahl der Ballon-d’Or-Titel von Lionel Messi|8|.02
Anzahl der Grand-Slam-Titel von Steffi Graf im Einzel|22|.05
Anzahl der Bundesliga-Meisterschaften des FC Bayern München in Folge von 2013 bis 2023|11|.01
Länge einer Fußball-Weltmeisterschaft-Gruppenphase-Partie in Minuten (ohne Nachspielzeit)|90|.01
Anzahl der Teilnehmer an der EM 2024|24|.01
Anzahl der Etappen der Tour de France (meist)|21|.05
Gesamtlänge der Tour de France in Kilometern (gerundet)|3400|.1
Anzahl der Felder auf einem Dartboard|20|.01
Höhe des Volleyballnetzes bei den Männern in Zentimetern|243|.01
Gewicht eines Fußballs in Gramm (ungefähr)|430|.1
Gewicht eines Eishockey-Pucks in Gramm|170|.1
Durchmesser eines Basketballkorbs in Zentimetern|45|.1
Länge eines olympischen Schwimmbeckens in Metern|50|.01
Länge einer Laufbahn im Stadion in Metern|400|.01
Länge der Strecke beim Biathlon-Einzel der Männer in Kilometern|20|.01
`;
  out.push(...api.estLines("Sport", est));
  return out;
};
