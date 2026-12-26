// Neue Fragetypen: Lücken in Titeln, umständlich gesagte Sprichwörter und Buchstabensalat.
const fnv = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
// Mischt die Buchstaben eines Wortes immer gleich (damit die Frage ihre Kennung behält), nie zum Wort selbst und nie mit gleichem Anfang
const salat = (w) => { const L = [...w.toUpperCase()]; let best = L; for (let k = 0; k < 40; k++) { const a = [...L]; let s = fnv(w + k); for (let i = a.length - 1; i > 0; i--) { s = Math.imul(s ^ (s >>> 13), 1540483477) >>> 0; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a[0] !== L[0] && a[a.length - 1] !== L[L.length - 1] && a.join("") !== L.join("")) { best = a; break; } } return best.join("-"); };
module.exports = (api) => [
...api.neu({ cat: "Film & Musik", t: "P", f: "luecke-film", g: "luecke-film", q: "Welches Wort fehlt im Filmtitel? „$“" }, `
1|Ringe|Der Herr der …
1|Löwen|Der König der …
1|Karibik|Fluch der …
1|Hai|Der weiße …
1|Nemo|Findet …
1|Dalmatiner|101 …
1|Haus|Kevin – Allein zu …
1|Zukunft|Zurück in die …
1|Glöckner|Der … von Notre-Dame
1|Manitu|Der Schuh des …
1|Prada|Der Teufel trägt …
1|Park|Jurassic …
1|Drachenzähmen|… leicht gemacht
1|Murmeltier|Und täglich grüßt das …
1|Haselnüsse|Drei … für Aschenbrödel
1|Bond|James … jagt Dr. No
1|Kerle;Hühner|Die wilden …
2|Wolf|Der mit dem … tanzt
2|Nacht|Die … der lebenden Toten
1|Tiffany|Frühstück bei …
2|Lämmer|Das Schweigen der …
2|Halunken|Zwei glorreiche …
2|Kuckucksnest|Einer flog über das …
1|Panther|Der rosarote …
2|Winde|Vom … verweht
1|Musketiere|Die drei …
2|Orient|Mord im …-Express
2|Nil|Tod auf dem …
2|Geschworenen|Die zwölf …
2|Zorn|Aguirre, der … Gottes
2|Himmel|Der … über Berlin
2|Feuerzangenbowle|Die … mit Heinz Rühmann
2|Ziegen|Männer, die auf … starren
1|Schatzes|Jäger des verlorenen …
2|Zauberland|Chihiros Reise ins …
3|Tomaten|Grüne …
1|Schokoladenfabrik|Charlie und die …
1|Biest|Die Schöne und das …
1|Museum|Nachts im …
2|Barbar|Conan der …
2|Paula|Die Legende von Paul und …
3|Blade|… Runner
3|Affen|Planet der …
3|Rabbit|Falsches Spiel mit Roger …
3|Fischer|König der …
3|Engel|Der blaue … mit Marlene Dietrich
3|Brücke|Die … am Kwai
3|Teufels|Des … General
3|Hauptmann|Der … von Köpenick
4|Blechtrommel|Die … von Volker Schlöndorff
4|Angst|… essen Seele auf
4|Maria;Marias|Die Ehe der … Braun
`),
...api.neu({ cat: "Film & Musik", t: "R", f: "luecke-lied", g: "luecke-lied", q: "Welches Wort fehlt im Liedtitel? „$“" }, `
1|Luftballons|99 …
1|Nacht|Atemlos durch die …
1|New York|Ich war noch niemals in …
1|Tannenbaum|O …
1|Weihnachtsbäckerei|In der …
1|Mond|Der … ist aufgegangen
1|Biene|Die … Maja
1|Badehose|Pack die … ein
1|Vögel|Alle … sind schon da
1|Entchen;Entlein|Alle meine …
1|Schneeflöckchen|…, Weißröckchen
1|Hänschen|… klein
1|Stern|Ein … (der deinen Namen trägt)
1|Sahne|Aber bitte mit …
1|Haus|… am See
1|Welt|Nur noch kurz die … retten
1|Tagen;Tage|An … wie diesen
1|Leise|… rieselt der Schnee
1|Marmor|…, Stein und Eisen bricht
2|Pankow|Sonderzug nach …
2|Horizont|Hinterm … geht’s weiter
2|Skandal|… im Sperrbezirk
2|Griechischer|… Wein
2|Kommissar|Der … von Falco
2|Codo|… (düse im Sauseschritt)
2|König|… von Deutschland
1|Wolken|Über den …
2|Nächte|Kreuzberger …
1|Liebe|Schrei nach …
1|Cowboy|Ich will ’nen … als Mann
2|Tulpen|… aus Amsterdam
2|Reeperbahn|Auf der … nachts um halb eins
2|Sommer|Wann wird’s mal wieder richtig …
2|Zug|Es fährt ein … nach nirgendwo
2|Haushalt|Das bisschen …
2|Alex|Hier kommt …
2|Donau|An der schönen blauen …
2|Rosen|Für mich soll’s rote … regnen
2|Fischer|Capri-…
3|Lili|… Marleen
2|Mambo|… No. 5
3|Mackie|Die Moritat von … Messer
`),
...api.neu({ cat: "Sprache & Logik", t: "s", f: "umstaendlich", g: "umstaendlich", q: "Umständlich gesagtes Sprichwort: $" }, `
1|Der frühe Vogel fängt den Wurm;früher Vogel;frühe Vogel|Ein zeitig startendes Federtier erbeutet das Kriechtier.
1|Aller guten Dinge sind drei;alle guten Dinge sind drei|Sämtliche erfreulichen Sachen treten im Trio auf.
1|Lügen haben kurze Beine|Unwahrheiten besitzen wenig Unterschenkel.
1|Ende gut, alles gut|Ist der Schluss erfreulich, war es das Ganze auch.
1|Übung macht den Meister|Ständiges Wiederholen erzeugt einen Profi.
1|Morgenstund hat Gold im Mund;Morgenstunde hat Gold im Mund|Früh um sechs findet man Edelmetall zwischen den Zähnen.
1|Der Apfel fällt nicht weit vom Stamm;Apfel fällt nicht weit vom Stamm|Obst landet beim Herunterfallen dicht am Holz.
1|Wer anderen eine Grube gräbt, fällt selbst hinein;Wer andern eine Grube gräbt;Wer anderen eine Grube gräbt|Wer Löcher für Mitmenschen aushebt, plumpst persönlich rein.
1|Viele Köche verderben den Brei|Zu viel Küchenpersonal ruiniert die Mahlzeit.
1|Hunde, die bellen, beißen nicht;Bellende Hunde beißen nicht|Laute Vierbeiner setzen ihr Gebiss nicht ein.
1|Es ist nicht alles Gold, was glänzt;Nicht alles Gold was glänzt|Manches schimmernde Ding ist gar kein Edelmetall.
1|Geteiltes Leid ist halbes Leid|Kummer mit zwei Trägern wiegt nur noch 50 Prozent.
1|Stille Wasser sind tief|Ruhige Gewässer haben einen weit entfernten Boden.
1|Kleider machen Leute|Textilien stellen Menschen her.
1|Reden ist Silber, Schweigen ist Gold|Plaudern bringt Platz zwei, Stillsein Platz eins.
1|Liebe macht blind|Zuneigung schadet der Sehkraft.
1|Die Zeit heilt alle Wunden;Zeit heilt alle Wunden|Der Kalender ist der beste Arzt für Verletzungen.
1|Was du heute kannst besorgen, das verschiebe nicht auf morgen;Was du heute kannst besorgen|Tagesaufgaben bitte nicht um 24 Stunden verlegen.
2|Wer im Glashaus sitzt, soll nicht mit Steinen werfen;Wer im Glashaus sitzt|Bewohner durchsichtiger Gebäude verzichten besser auf Wurfgeschosse.
2|Steter Tropfen höhlt den Stein|Geduldige Flüssigkeit macht Löcher in Felsen.
2|Einem geschenkten Gaul schaut man nicht ins Maul;geschenkter Gaul|Bei Gratispferden entfällt die Zahnkontrolle.
1|Wer zuletzt lacht, lacht am besten|Der späteste Kicherer hat die höchste Qualität.
2|Wer zuerst kommt, mahlt zuerst|Der erste Besucher der Mühle hat Vorrang.
2|Hochmut kommt vor dem Fall|Auf Arroganz folgt ein Sturz.
2|Gegensätze ziehen sich an|Unterschiedliche Typen wirken wie Magnete.
1|Ohne Fleiß kein Preis|Fehlt die Mühe, bleibt die Belohnung aus.
2|Kommt Zeit, kommt Rat|Mit den Stunden trifft auch der Tipp ein.
1|Doppelt hält besser|Zweifache Befestigung überzeugt mehr.
2|Alte Liebe rostet nicht|Frühere Romanzen sind korrosionsfrei.
2|Wo gehobelt wird, da fallen Späne;Wo gehobelt wird, fallen Späne|In der Tischlerei entsteht zwangsläufig Abfall.
2|Andere Länder, andere Sitten|Hinter der Grenze gelten neue Bräuche.
2|Der Klügere gibt nach|Die Person mit dem höheren IQ beendet den Streit.
2|Gut Ding will Weile haben|Qualität verlangt nach Geduld.
2|Eine Hand wäscht die andere|Greiforgane helfen sich gegenseitig bei der Hygiene.
2|Aus den Augen, aus dem Sinn|Unsichtbares wird auch vergessen.
2|Aus Schaden wird man klug|Pannen erhöhen die Intelligenz.
1|Scherben bringen Glück|Kaputtes Geschirr sorgt für Erfolg.
2|Eile mit Weile|Beeil dich bitte gemütlich.
2|Angriff ist die beste Verteidigung|Offensive schlägt jede Abwehr.
2|Der Ton macht die Musik|Erst die Stimmlage erzeugt das Lied.
2|Probieren geht über Studieren|Ein Test ist besser als acht Semester.
2|Wie man in den Wald hineinruft, so schallt es heraus;Wie man in den Wald ruft, so schallt es heraus|Bäume antworten im selben Tonfall.
2|Es ist noch kein Meister vom Himmel gefallen;kein Meister vom Himmel gefallen|Profis landen nie per Absturz aus den Wolken.
2|Alle Wege führen nach Rom;viele Wege führen nach Rom|Jede Straße endet in Italiens Hauptstadt.
2|Der Zweck heiligt die Mittel|Ein gutes Ziel rechtfertigt fragwürdige Methoden.
2|Kleinvieh macht auch Mist|Auch winzige Nutztiere produzieren Dünger.
2|Wer nicht hören will, muss fühlen|Bei Ohrenproblemen hilft der Tastsinn.
2|Vorsicht ist besser als Nachsicht;Vorsicht ist die Mutter der Porzellankiste|Achtgeben schlägt späteres Verzeihen.
2|Vertrauen ist gut, Kontrolle ist besser|Glauben ist nett, Nachprüfen netter.
2|Den Letzten beißen die Hunde|Schlusslichter bekommen Ärger mit Vierbeinern.
2|Trautes Heim, Glück allein|Die gemütliche Wohnung reicht zum Frohsein.
2|Man soll den Tag nicht vor dem Abend loben|Komplimente ans Datum bitte erst nach Sonnenuntergang.
2|Was Hänschen nicht lernt, lernt Hans nimmermehr|Verpasste Kindheitsbildung holt der Erwachsene nie auf.
2|Schuster, bleib bei deinem Leisten;Schuster bleib bei deinen Leisten|Der Schuhmacher soll das Fachgebiet nicht wechseln.
2|In der Kürze liegt die Würze|Knappe Texte schmecken pikanter.
2|Gebranntes Kind scheut das Feuer|Minderjährige mit Brandblasen meiden Flammen.
2|Ist die Katze aus dem Haus, tanzen die Mäuse auf dem Tisch;Wenn die Katze aus dem Haus ist, tanzen die Mäuse auf dem Tisch|Verlässt das Raubtier die Wohnung, feiern die Nager.
2|Eine Schwalbe macht noch keinen Sommer|Ein einzelner Zugvogel begründet keine Badesaison.
2|Der Krug geht so lange zum Brunnen, bis er bricht|Ein Tongefäß holt Wasser, bis es kaputt ist.
2|Lieber den Spatz in der Hand als die Taube auf dem Dach;Besser den Spatz in der Hand als die Taube auf dem Dach|Kleiner gefangener Vogel schlägt großen auf dem Ziegel.
`),
...[["Welche Stadt", "Geografie", "p", "1 Berlin;1 Hamburg;1 Bremen;1 Dresden;1 London;1 Madrid;2 Leipzig;2 Stuttgart;2 Lissabon;2 Potsdam;2 Venedig;2 Istanbul;2 Budapest;3 Hannover;3 Dortmund;3 Helsinki;3 Sydney;4 Augsburg;4 Edinburgh;5 Heidelberg;5 Reykjavik;5 Bratislava"],
["Welches Land", "Geografie", "p", "1 Italien;1 Spanien;1 Polen;1 Kanada;2 Schweden;2 Norwegen;2 Ungarn;2 Belgien;2 Mexiko;3 Portugal;3 Brasilien;3 Finnland;4 Australien;4 Kolumbien;5 Indonesien;5 Kasachstan;5 Madagaskar"],
["Welches Tier", "Natur & Tiere", "p", "1 Tiger;1 Elefant;1 Giraffe;1 Hamster;1 Delfin;2 Leopard;2 Papagei;2 Krokodil;2 Nashorn;2 Pinguin;3 Gorilla;3 Kamel;3 Schildkröte;4 Eichhörnchen;4 Chamäleon;5 Meerschweinchen;5 Murmeltier;5 Flusspferd"],
["Welches Obst", "Essen & Trinken", "p", "1 Banane;1 Apfel;1 Kirsche;2 Zitrone;1 Orange;3 Ananas;4 Pfirsich;5 Granatapfel;5 Johannisbeere"],
["Welches Gemüse", "Essen & Trinken", "p", "1 Tomate;1 Gurke;2 Karotte;2 Paprika;2 Spinat;3 Brokkoli;3 Aubergine;4 Blumenkohl;5 Radieschen"],
["Welcher Beruf", "Sprache & Logik", "p", "1 Lehrer;1 Polizist;1 Bäcker;2 Friseur;2 Tischler;2 Gärtner;2 Kellner;2 Richter;3 Metzger;3 Architekt;3 Journalist;4 Apotheker;4 Elektriker;5 Schornsteinfeger;5 Steuerberater;5 Dachdecker"],
["Welche Sportart", "Sport", "p", "1 Fußball;1 Tennis;1 Boxen;1 Turnen;2 Handball;2 Eishockey;2 Schwimmen;2 Segeln;3 Biathlon;3 Badminton;3 Volleyball;4 Wasserball;4 Marathon;5 Skispringen;5 Triathlon;5 Bogenschießen"],
["Welches Musikinstrument", "Film & Musik", "p", "1 Gitarre;1 Klavier;1 Trommel;2 Trompete;2 Geige;2 Harfe;3 Akkordeon;3 Saxofon;4 Klarinette;4 Posaune;5 Xylophon;5 Mundharmonika"],
["Welche Comicfigur", "Comics & Märchen", "p", "1 Batman;1 Garfield;1 Obelix;2 Popeye;2 Snoopy;3 Spiderman;3 Lucky Luke;4 Superman"],
["Welche Märchenfigur", "Comics & Märchen", "p", "2 Pinocchio;2 Aschenputtel;3 Dornröschen;4 Rotkäppchen;5 Rumpelstilzchen;5 Schneewittchen"],
].flatMap(([art, cat, t, l]) => l.split(";").map((z) => { const s = +z[0], w = z.slice(2); return { cat: "Sprache & Logik", q: "Buchstabensalat: " + art + " steckt in " + salat(w.replace(/ß/g, "SS").replace(/ /g, "")) + "?", a: [w], type: "text", lvl: [1, 2, 2, 2, 3][s - 1], fixed: true, show: true, th: t + s, f: "salat" }; })),
];
