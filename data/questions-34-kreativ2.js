// Sieben weitere kreative Fragetypen: Schlagzeile, Berufe, schlecht erklärte Sportarten, Jugendsprache, Körperteile, Erfindungen, Stoffe und Himmelskörper.
module.exports = (api) => [
...api.neu({ cat: "Geschichte", t: "Y", f: "kreativ-zeitung", g: "kreativ-zeitung", q: "Schlagzeile: „$“ Worum geht es?" }, `
1|Untergang der Titanic;Titanic|Eisberg gewinnt gegen das unsinkbare Schiff
1|Fall der Berliner Mauer;Mauerfall;Berliner Mauer|Zettel falsch vorgelesen, plötzlich feiern alle auf Beton
1|Erste Mondlandung;Mondlandung;Apollo 11|Zwei Männer gehen spazieren, 600 Millionen schauen zu
1|Aussterben der Dinosaurier;Dinosaurier|Stein fällt vom Himmel, Mieter nach 160 Millionen Jahren weg
1|Bau der Pyramiden;Pyramiden|Größtes Grab der Welt fertig, der Chef liegt schon drin
2|Trojanisches Pferd;Trojanischer Krieg;Troja|Riesiges Geschenk aus Holz angenommen, Stadt weg
2|Schlacht bei Waterloo;Waterloo|Kleiner Kaiser verliert in Belgien, ABBA singt später darüber
2|Boston Tea Party;Tea Party|Siedler machen aus dem Hafen eine riesige Teekanne
2|Französische Revolution;Sturm auf die Bastille|Volk hat Hunger, König verliert den Kopf
2|Ausbruch des Vesuv;Untergang von Pompeji;Vesuv;Pompeji|Berg explodiert, Stadt für 1700 Jahre verschwunden
2|Entdeckung Amerikas;Kolumbus entdeckt Amerika|Seemann sucht Indien und findet etwas viel Größeres
2|Watergate-Affäre;Watergate|Einbruch im Hotel kostet US-Präsidenten den Job
2|Erfindung des Buchdrucks;Buchdruck|Mainzer macht tausende Schreiber arbeitslos
2|Reaktorunglück von Tschernobyl;Tschernobyl|Sicherheitstest geht schief, ganze Stadt muss umziehen
2|Wunder von Bern;WM-Finale 1954|Außenseiter schlagen Ungarn im Regen
2|Mord an Julius Cäsar;Ermordung Cäsars;Cäsar|Sitzung im Senat endet mit 23 Messerstichen
2|Wiedervereinigung;Deutsche Einheit|Zwei Länder heiraten nach 41 Jahren Trennung
3|Prager Fenstersturz;Fenstersturz|Drei Männer fallen 17 Meter tief auf einen Misthaufen, danach 30 Jahre Krieg
3|Apollo 13|Mission abgebrochen: „Wir hatten gerade ein Problem“
3|Berliner Luftbrücke;Luftbrücke;Rosinenbomber|Flugzeuge werfen Schokolade statt Bomben ab
3|Unglück der Hindenburg;Hindenburg|Riesige Zigarre aus Deutschland brennt in 34 Sekunden ab
3|Tulpenmanie;Tulpenkrise|Holländer verkauft sein Haus für eine Blume
3|Brexit|Insel verlässt den Club, streitet aber noch Jahre über die Tür
4|Großer Postzugraub;Postzugraub|15 Männer halten Zug an und steigen mit Millionen aus
4|Emu-Krieg;Emukrieg;Großer Emu-Krieg|Australische Armee kämpft gegen Laufvögel und verliert
4|Gang nach Canossa;Canossa|König steht drei Tage barfuß im Schnee und sagt Entschuldigung
5|Westfälischer Frieden;Westfälischer Friede|Nach 30 Jahren Streit endlich Unterschrift in Münster und Osnabrück
5|Die Melasse-Flut von Boston;Melasseflut;Große Melasse-Flut|Tank platzt, süße Welle rollt durch eine US-Stadt
`),
...api.neu({ cat: "Sprache & Logik", t: "Y", f: "kreativ-beruf", g: "kreativ-beruf", q: "Welcher Beruf klagt hier: „$“" }, `
1|Zahnarzt;Zahnärztin|Ich stelle Fragen, wenn keiner antworten kann.
1|Friseur;Friseurin;Frisör;Frisörin|Alle sagen „nur die Spitzen“ und weinen danach.
1|Lehrer;Lehrerin|Der Gong beendet nicht die Stunde, das mache ich!
1|Taxifahrer;Taxifahrerin|Folgen Sie dem Wagen! Das hat in 20 Jahren keiner gesagt.
1|Bäcker;Bäckerin|Mein Wecker klingelt, wenn ihr gerade ins Bett geht.
1|Schiedsrichter;Schiedsrichterin|80.000 Leute wissen es besser als ich.
1|Kellner;Kellnerin|Alle zahlen getrennt. Zwölf Leute. Mit Karte.
1|Pilot;Pilotin|Mein Büro hat die beste Aussicht, aber das Fenster geht nicht auf.
2|Clown|Ich habe die größten Schuhe und das kleinste Auto.
2|Bademeister;Bademeisterin;Rettungsschwimmer;Rettungsschwimmerin|Nicht vom Rand springen! NICHT vom Rand springen!
2|Optiker;Optikerin|Besser so? Oder so? Oder doch lieber so?
2|Souffleur;Souffleuse|Ich kenne das ganze Stück auswendig und darf nur flüstern.
2|Archäologe;Archäologin|Meine Karriere liegt in Trümmern, und ich bin stolz darauf.
2|Dachdecker;Dachdeckerin|Mir geht es gut, solange ich oben bleibe.
2|Hausmeister;Hausmeisterin|Ich habe 200 Schlüssel und nie den richtigen.
2|Hebamme|Alle weinen, wenn sie mich treffen, und einer schreit.
2|Imker;Imkerin|Meine 50.000 Angestellten arbeiten umsonst und stechen.
2|Astronaut;Astronautin|Der Weg zur Arbeit dauert acht Minuten und braucht 500 Tonnen Treibstoff.
2|Schornsteinfeger;Schornsteinfegerin;Kaminkehrer|Alle fassen mich an, weil ich Glück bringe.
2|Dolmetscher;Dolmetscherin|Ich rede den ganzen Tag, aber nie von mir.
2|Bestatter;Bestatterin|Meine Kunden beschweren sich nie.
3|Sommelier;Sommelière|Ich rieche Leder, Kirsche und nasses Holz. Es ist nur Wein.
3|Statist;Statistin;Komparse;Komparsin|Ich bin in 40 Filmen. Immer hinten links, unscharf.
3|Stuntman;Stuntfrau;Stuntwoman|Ich falle vom Dach, und ein anderer kriegt den Applaus.
3|Glaser;Glaserin|Fußballspielende Kinder sind gut für mein Geschäft.
3|Notar;Notarin|Ich lese sehr schnell sehr lange vor, und keiner hört zu.
4|Lektor;Lektorin|Ich finde in jedem Buch einen Fehler, bevor du es kaufst.
4|Kürschner;Kürschnerin|Tierschützer mögen mich nicht, dabei halte ich nur warm.
5|Böttcher;Küfer;Fassbinder;Fassmacher|Bei mir läuft das Fass nicht über, weil ich es selbst gebaut habe.
`),
...api.neu({ cat: "Sport", t: "Y", f: "kreativ-sport", g: "kreativ-sport", q: "Schlecht erklärter Sport: „$“ Was ist das?" }, `
1|Fußball|22 Leute rennen einem Ball nach, zwei davon dürfen ihn anfassen.
1|Tennis|Zwei Leute stöhnen und schlagen etwas Gelbes hin und her.
1|Boxen|Man bekommt Handschuhe, damit es weniger wehtut. Tut es aber.
1|Golf|Teurer Spaziergang, bei dem man einen Ball verliert.
1|Bowling;Kegeln|Man wirft etwas Schweres auf Flaschen und trägt fremde Schuhe.
1|Schach|Alle opfern sich für einen, der nur ein Feld weit laufen kann.
1|Skispringen|Rampe runter, nicht bremsen, hoffen.
1|Marathon;Marathonlauf|42 Kilometer rennen, obwohl es eine U-Bahn gibt.
1|Formel 1;Formel Eins|20 Leute fahren zwei Stunden im Kreis und kommen da an, wo sie los sind.
2|Curling|Einer schiebt einen Stein, zwei putzen wie verrückt.
2|Sumo;Sumoringen|Zwei schwere Männer in Windeln schubsen sich aus einem Kreis.
2|Biathlon|Erst fast umkippen vor Anstrengung, dann ganz ruhig schießen.
2|Darts;Dart|Mathe mit Pfeilen, und das Publikum trägt Kostüme.
2|Baseball|Drei Stunden stehen, einmal schlagen, im Kreis nach Hause laufen.
2|Wasserball|Handball für Leute, die nicht untergehen wollen.
2|Synchronschwimmen;Artistic Swimming|Tanzen, lächeln und dabei fast ertrinken. Alle gleichzeitig.
2|Stabhochsprung|Mit einem langen Stock über etwas springen und ihn dann loslassen.
2|Judo|Zwei Leute in Bademänteln versuchen, sich hinzulegen.
2|Rugby|Man darf den Ball nur nach hinten werfen und wird trotzdem umgerannt.
2|Reiten;Springreiten;Dressurreiten|Das Tier macht die Arbeit, der Mensch bekommt die Medaille.
2|Tauziehen|Zwei Gruppen streiten sich um ein Seil.
2|Eiskunstlauf;Eiskunstlaufen|Glitzer, Drehungen und ein sehr harter Boden.
3|Bobfahren;Bob;Bobsport|Vier Erwachsene quetschen sich in eine Badewanne und rasen los.
3|Skeleton|Schlitten fahren, aber mit dem Kopf zuerst.
3|Fechten|Zwei Imker streiten sich mit Antennen.
3|Hammerwerfen;Hammerwurf|Im Kreis drehen und etwas loslassen, das gar kein Werkzeug ist.
3|Polo|Golf vom Pferd aus.
3|Quidditch;Quadball|Besen zwischen den Beinen, sieben Leute, und der Kleinste entscheidet alles.
4|Cricket;Kricket|Fünf Tage spielen, Teepause machen, am Ende unentschieden.
4|Moderner Fünfkampf;Fünfkampf|Schwimmen, schießen, laufen, fechten. Und lange auch ein fremdes Pferd.
5|Pelota;Jai Alai|Ball mit einem gebogenen Korb gegen die Wand schleudern, im Baskenland.
`),
...api.neu({ cat: "Sprache & Logik", t: "Y", f: "kreativ-jugend", g: "kreativ-jugend", q: "Opa fragt: Welches Jugendwort bedeutet „$“?" }, `
1|Rizz|gut flirten können
1|Cringe|so peinlich, dass man selbst leidet
1|Sus|verdächtig, bekannt aus „Among Us“
1|Bro;Digga;Bruder;Diggah|Kumpel, sagt man vor jedem Satz
1|Lost|ahnungslos und völlig verwirrt
1|Goofy|albern und tollpatschig, wie ein Disney-Hund
2|Ghosten;Ghosting|sich nach dem Date nie wieder melden
2|NPC|jemand, der sich wie eine Computerfigur verhält
2|Aura;Aura-Punkte|Ausstrahlung, von der man Punkte verlieren kann
2|Slay|etwas richtig stark machen, eigentlich „erschlagen“
2|Flexen;Flex|mit teuren Sachen angeben
2|Crush|die Person, in die man heimlich verknallt ist
2|Simp;simpen|jemand, der für seinen Schwarm wirklich alles tut
2|Tuff|richtig cool, klingt wie „hart“ auf Englisch
2|Delulu|sich etwas völlig Unrealistisches einbilden
2|Red Flag;Redflag|Warnzeichen bei einem Menschen
2|Stabil|sehr gut und verlässlich
3|Side Eye;Sideeye;Side-Eye|abschätziger Blick von der Seite
3|Yolo;YOLO|Man lebt nur einmal
3|Gönnung;Gönn dir;gönnen|sich ohne schlechtes Gewissen etwas Schönes leisten
3|Smombie|jemand, der beim Laufen nur aufs Handy schaut
3|Babo|der Chef, bekannt aus einem Lied von Haftbefehl
4|Lauch|schmaler Typ ohne Muskeln, eigentlich ein Gemüse
4|Finsta;Second Account;Zweitaccount;Spam-Account|zweites, geheimes Profil nur für enge Freunde
`),
...api.neu({ cat: "Wissenschaft", t: "Y", f: "kreativ-koerper", g: "kreativ-koerper", q: "Dein Körper schreibt: „$“ Wer ist das?" }, `
1|Herz|Ich arbeite seit vor deiner Geburt, etwa 100.000 Mal am Tag. Urlaub: nie.
1|Gehirn;Hirn|Ich habe mir selbst einen Namen gegeben.
1|Lunge;Lungen;Lungenflügel|Wir sind zu zweit und blasen uns 20.000 Mal am Tag auf.
1|Magen|Ich knurre, obwohl ich kein Hund bin.
1|Haut|Ich bin dein größtes Organ und passe immer genau.
1|Zunge|Ich kann süß, sauer, salzig, bitter und dich bei jedem Streit reinreiten.
1|Weisheitszahn;Weisheitszähne|Ich komme als Letzter zur Party und werde oft gleich rausgeworfen.
2|Blinddarm;Wurmfortsatz;Appendix|Keiner beachtet mich, bis ich mich entzünde.
2|Leber|Ich räume nach jeder Party auf und wachse sogar nach.
2|Nieren;Niere|Uns gibt es doppelt, eine kannst du verschenken.
2|Ohr;Ohren;Ohrmuschel|An mir hängt Schmuck, und nachts höre ich weiter zu.
2|Bauchnabel;Nabel|Ich war deine erste Futterstelle, jetzt sammle ich Fusseln.
2|Augenlid;Augenlider;Lid;Lider|Ich gehe jede Minute etwa 15 Mal auf und zu.
2|Zwerchfell|Wenn ich zucke, bekommst du Schluckauf.
2|Fingernägel;Fingernagel;Nägel;Nagel|Du schneidest an mir herum, und ich wachse einfach weiter.
2|Gänsehaut|Ich komme bei Kälte und bei besonders schönen Liedern.
2|Oberschenkelknochen;Femur|Ich sitze über dem Knie und bin der Längste im ganzen Skelett.
2|Blase;Harnblase|Ich melde mich immer genau dann, wenn der Film spannend wird.
3|Steigbügel|Ich bin dein kleinster Knochen und heiße wie etwas zum Reiten.
3|Milz|Ich melde mich mit Seitenstechen, sagen viele. Keiner weiß, wo ich bin.
3|Bauchspeicheldrüse;Pankreas|Ich mache Insulin, und keiner kann mich malen.
3|Dünndarm;Darm|Ich bin mehrere Meter lang und trotzdem in deinen Bauch gefaltet.
3|Achillessehne|Ich ziehe über der Ferse und heiße nach einem Helden aus Troja.
4|Iris;Regenbogenhaut|Ich gebe deinem Auge die Farbe und trage den Namen einer Blume.
4|Kniescheibe;Patella|Ich bin eine Scheibe, die man nicht essen kann, und sitze mitten im Bein.
5|Hypophyse;Hirnanhangdrüse|Ich bin erbsengroß und steuere von oben fast alle Hormone.
`),
...api.neu({ cat: "Technik & Games", t: "Y", f: "kreativ-erfindung", g: "kreativ-erfindung", q: "Erfinder erklärt schlecht: „$“ Was ist es?" }, `
1|Regenschirm;Schirm|Ein kleines Dach zum Mitnehmen und im Bus Vergessen.
1|Wecker|Ich hasse dich, aber ich habe dich selbst gestellt.
1|Fernbedienung|Damit man nicht aufstehen muss. Liegt immer in der Sofaritze.
1|Staubsauger|Macht Krach, frisst Dreck und eine Socke, und der Hund hasst ihn.
1|Kühlschrank|Man schaut alle zehn Minuten rein, ob etwas Neues da ist.
1|Mikrowelle|Außen kochend heiß, innen gefroren. Macht „Ping“.
1|Rolltreppe|Laufen für Leute, die nicht laufen. Links gehen, rechts stehen!
1|Selfiestick;Selfie-Stick|Ein längerer Arm für Leute ohne Freunde mit Kamera.
2|Navi;Navigationsgerät;GPS|Eine Stimme, die sagt: Bitte wenden. Bitte wenden. Bitte wenden.
2|Drucker|Druckt nicht schwarz, weil das Gelb leer ist.
2|Klettverschluss|Schuhe zumachen für Leute, die keine Schleife können. Ratsch!
2|Reißverschluss|Zwei Reihen Zähne beißen sich fest, am liebsten im Pullover.
2|Büroklammer|Ein Stück Draht, das drei Kurven kann.
2|Post-it;Haftnotiz;Klebezettel;Post-its|Ein gelber Zettel mit Kleber, der eigentlich nicht gut genug klebte.
2|Thermoskanne;Thermosflasche|Hält Heißes heiß und Kaltes kalt. Woher weiß sie das?
2|Airbag|Ein Kissen, das man bezahlt und nie sehen möchte.
2|Tamagotchi|Ein Ei, das stirbt, wenn du in Mathe aufpasst.
2|Fidget Spinner;Fidget-Spinner|Dreht sich. Mehr nicht. 2017 brauchte es jeder.
2|Laubbläser|Schiebt den Müll zum Nachbarn, aber mit Motor.
2|Luftpolsterfolie;Knallfolie;Noppenfolie|Schützt Pakete und macht Erwachsene glücklich. Plopp.
2|Teleskop;Fernrohr|Man schaut in ein Rohr und sieht, was vor Jahren war.
3|Discokugel;Diskokugel;Spiegelkugel|Tausend kleine Spiegel, und keiner kann sich darin sehen.
3|Metronom|Tickt den ganzen Tag, kennt aber keine Uhrzeit.
3|Lavalampe;Lava-Lampe|Macht kaum Licht, aber Blubberblasen in Zeitlupe.
3|Schuhlöffel|Ein Besteckteil, mit dem man nie essen sollte.
4|Theremin|Ein Instrument, das man spielt, ohne es zu berühren.
4|Sextant|Damit findet man mitten auf dem Meer heraus, wo man ist. Ohne Akku.
5|Enigma|Eine Schreibmaschine, die nur Unsinn schreibt, und Alan Turing las ihn doch.
`),
...api.neu({ cat: "Wissenschaft", t: "Y", f: "kreativ-all", g: "kreativ-all", q: "Dating-Profil aus dem All: „$“ Wer sucht hier?" }, `
1|Sonne;Die Sonne|Heißer Typ, acht feste Begleiter, komm mir aber nicht zu nah.
1|Mond;Der Mond|Ich zeige dir immer nur eine Seite von mir.
1|Saturn|Ringe habe ich schon, fehlt nur noch die Hochzeit.
1|Mars|Roter Teint, etwas rostig, suche Mitbewohner mit eigenem Sauerstoff.
1|Jupiter|Groß, stürmisch, mit einem roten Fleck, der nie weggeht.
2|Pluto|2006 aus der Gruppe geworfen. Immer noch verletzt.
2|Venus|Heiße Atmosphäre, bei mir dauert ein Tag länger als ein Jahr.
2|Merkur|Schnell unterwegs, nach 88 Tagen feiere ich schon wieder Geburtstag.
2|Uranus|Ich liege einfach auf der Seite und rolle durchs Leben.
2|Neptun|Kühl, blau, sehr weit weg. 165 Jahre für eine Runde.
2|Schwarzes Loch;Ein Schwarzes Loch|Wer zu mir kommt, geht nie wieder.
2|Sternschnuppe;Meteor|Kurzer Auftritt, aber alle wünschen sich etwas.
2|Erde;Die Erde|Bewohnt, zu zwei Dritteln aus Wasser, leichtes Fieber.
2|Halleyscher Komet;Komet;Halley|Ich melde mich nur etwa alle 76 Jahre, zuletzt 1986.
3|Milchstraße|Spirale mit über 100 Milliarden Sternen, und alle denken an Kakao.
3|Polarstern;Nordstern|Ich bleibe immer am gleichen Platz. Auf mich kann man sich verlassen.
4|Titan|Ich bin der größte Mond vom Planeten mit den Ringen, mit eigener Atmosphäre.
4|Europa|Mond mit Eispanzer. Nein, nicht der Kontinent!
5|Proxima Centauri|Dein nächster Nachbar nach der Sonne. Nur gut vier Lichtjahre.
`),
...api.neu({ cat: "Wissenschaft", t: "Y", f: "kreativ-stoff", g: "kreativ-stoff", q: "Dating-Profil aus dem Chemiebuch: „$“ Wer sucht hier?" }, `
1|Gold|Edel, glänzend, sehr teuer. Olympiasieger beißen mich.
1|Helium|Ich bin leicht, lustig und mache deine Stimme hoch.
1|Sauerstoff|Ohne mich hältst du es keine zehn Minuten aus.
2|Quecksilber|Metall, aber flüssig. Lebte früher im Thermometer.
2|Eisen|Stark, aber bei Regen werde ich schnell rostig.
2|Kohlenstoff|Mal Bleistift, mal Diamant. Kommt auf meine Laune an.
2|Uran|Strahlende Persönlichkeit. Abstand halten.
2|Wasserstoff|Nummer 1 im Periodensystem, leicht entflammbar.
2|Schwefel|Gelb, und ich rieche nach faulen Eiern, sagen alle.
2|Kochsalz;Salz;Natriumchlorid|Zwei gefährliche Typen, zusammen landen wir auf deinen Pommes.
2|Kupfer|Rötlich, sehr leitfähig, im Alter werde ich grün.
2|Chlor|Du kennst mich aus dem Schwimmbad. Rote Augen inklusive.
2|Aluminium;Alu|Leicht, silbern, und ich wickle gern Pausenbrote ein.
3|Neon|Edles Gas, leuchte nachts über Bars und Tankstellen.
3|Kalzium;Calcium|Ich mache starke Knochen und stecke in der Milch.
3|Silizium;Silicium|Nach mir ist ein berühmtes Tal in Kalifornien benannt.
4|Plutonium|Brauchte Doc Brown für seinen DeLorean.
4|Arsen|Der Klassiker aus alten Krimis, gern im Tee serviert.
`),
];
