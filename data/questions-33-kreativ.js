// Zwölf kreative Fragetypen: Ein-Stern-Bewertung, ehrliche Werbung, Kleinanzeige, Stellenanzeige, Suchverlauf, Sprachnachricht,
// wörtliche Speisekarte, Gruppenchat, Postkarte, Titel im Gegenteil, Einkaufszettel und Nachbarschaftsstreit.
module.exports = (api) => [
...api.neu({ cat: "Geografie", t: "Y", f: "kreativ-stern", g: "kreativ-stern", q: "Ein-Stern-Bewertung: „$“ Was wurde bewertet?" }, `
1|Schiefer Turm von Pisa;Schiefe Turm von Pisa;Turm von Pisa;Pisa|Pfusch am Bau. Steht nicht mal gerade.
1|Eiffelturm;Paris|Viel zu viel Metall, und alle wollen sich hier verloben.
1|Pyramiden von Gizeh;Pyramiden;Gizeh;Cheops-Pyramide|Riesiges Haus, aber keine Fenster. Der Besitzer ist seit Jahrtausenden tot.
1|Titanic;RMS Titanic|Buffet super, aber die Fahrt endete vorzeitig. Nie wieder.
1|Nordpol|Kein Hotel, kein Land, nur Eis im Meer. Und der Weihnachtsmann war nicht da.
2|Stonehenge|Nur ein paar Steine im Kreis. Keiner weiß, wozu.
2|Chinesische Mauer;Große Mauer|Zwei Tage gewandert: Steine, Wachturm, Steine. Und kein einziger Mongole.
2|Totes Meer|Tauchen unmöglich! Ich treibe immer oben.
2|Mount Everest;Everest|Schöne Aussicht, aber kaum Luft und Stau vor dem Gipfel.
2|Big Ben;Elizabeth Tower;London|Der Wecker im Zimmer nebenan ist 96 Meter hoch und geht jede Viertelstunde.
2|Loch Ness;Schottland|Drei Tage aufs Wasser gestarrt. Kein Monster.
2|Niagarafälle;Niagara|Da hat jemand das Wasser laufen lassen. Alles nass.
2|Kolosseum;Colosseum;Rom|Ein Stadion mit halber Tribüne. Das letzte Spiel war vor 1500 Jahren.
2|Las Vegas|Mit einem vollen Portemonnaie gekommen, verheiratet und pleite gegangen.
2|Alcatraz|Einzelzimmer mit Meerblick, aber die Tür geht nur von außen auf.
2|Venedig|Die ganze Straße steht unter Wasser. Das Taxi war ein Boot.
3|Sagrada Família;Sagrada Familia;Barcelona|Seit 1882 Baustelle! Wann wird die Kirche endlich fertig?
3|Schloss Neuschwanstein;Neuschwanstein|Der Bauherr hat hier kaum gewohnt. Sieht aus wie bei Disney abgemalt.
3|Machu Picchu|2400 Meter hochgestiegen, und keiner ist zu Hause.
3|Pompeji|Die ganze Stadt voller Asche. Hier wurde seit dem Jahr 79 nicht geputzt.
3|Berliner Fernsehturm;Fernsehturm Berlin;Fernsehturm|Eine riesige Kugel auf einem Stab, und man bekommt nicht mal einen Sender rein.
3|Bermudadreieck;Bermuda-Dreieck|Hinfahrt okay. Eine Rückfahrt gab es nicht.
3|Transsilvanien;Siebenbürgen;Schloss Bran|Der Schlossherr wollte nur nachts reden und starrte auf meinen Hals.
4|Osterinsel|Hunderte Steinköpfe, und keiner sagt Hallo.
4|Area 51|Durfte nicht rein. Durfte nicht mal fragen, warum.
4|Hoover-Damm;Hoover Dam;Hoover-Staudamm|Riesige Betonwand in der Wüste bei Las Vegas, und dahinter nur ein Stausee.
4|Atlantis|Lage: unter Wasser. Adresse: unbekannt. Gibt es das Hotel überhaupt?
5|Tschernobyl;Prypjat|Der Freizeitpark hatte geschlossen, dafür strahlt hier alles.
5|Mont-Saint-Michel;Mont Saint-Michel|Kloster nur zeitweise trocken erreichbar. Zweimal am Tag kommt das Meer.
5|Petra|Die Handwerker haben die Häuser einfach in den Felsen gehauen.
`),
...api.neu({ cat: "Technik & Games", t: "Y", f: "kreativ-werbung", g: "kreativ-werbung", q: "Ehrliche Werbung: „$“ Welche Marke ist das?" }, `
1|IKEA|Komm für ein Regal, geh mit 100 Teelichtern und Hotdogs.
1|WhatsApp|Zwei blaue Haken, und du weißt: Sie ignoriert dich.
1|Netflix|Schaust du noch? Ja. Seit neun Stunden.
1|LEGO;Lego|Du merkst erst nachts barfuß, wie gut unsere Steine halten.
1|Apple|Neues Ladekabel, neuer Stecker, neue Kamera. Alter Preis plus 200 Euro.
1|TikTok|Nur fünf Minuten. Es ist jetzt drei Uhr nachts.
1|Deutsche Bahn;Bahn;DB|Wir danken für Ihr Verständnis. Sie haben ja keine Wahl.
1|McDonald’s;McDonalds;McDonald's;Mecces|Die Eismaschine ist leider kaputt.
2|Red Bull|Flügel wachsen nicht, aber schlafen kannst du auch nicht mehr.
2|Tupperware;Tupper|Der Deckel ist weg. Der Deckel ist immer weg.
2|Monopoly;Hasbro|Seit 1935 zerstören wir Familienabende.
2|Google|Wir wissen, was du letzten Sommer gesucht hast.
2|Amazon|Du brauchst es nicht. Morgen ist es trotzdem da.
2|LinkedIn|Hier ist jeder begeistert und demütig, eine neue Stelle anzukündigen.
2|Wikipedia|Die Hausaufgaben von Millionen. Bitte spende.
2|Nokia|Fällt runter. Der Boden ist kaputt.
2|Haribo|Die weißen und roten zuerst. Die grünen bleiben bis zuletzt.
2|Nutella;Ferrero|Haselnuss steht drauf. Zucker steht drin.
3|Duolingo|Lern heute Spanisch. Die Eule weiß, wo du wohnst.
3|Pringles|Unsere Dose ist genau eine Handbreite zu lang.
3|Adobe|Du wolltest nur ein PDF öffnen? Erst mal ein Update.
3|Starbucks|Wir schreiben deinen Namen falsch, dafür kostet der Kaffee sechs Euro.
3|Toblerone|Schokolade in Bergform, die dir den Gaumen verletzt.
3|Tinder|Nach links, nach links, nach links, nach links.
3|Thermomix;Vorwerk|Kostet wie ein Urlaub, kocht Suppe und redet mit dir.
3|Crocs|Hässlich, aber du kaufst sie trotzdem. Mit Löchern.
4|Rubik’s Cube;Rubiks Cube;Zauberwürfel;Rubik's Cube|Eine Seite schaffst du. Dann liegt er zehn Jahre im Regal.
4|Tesla|Das Auto kann fast alles allein. Sogar in den Nachrichten landen.
4|Lidl;Aldi;ALDI|Du wolltest Milch und hast jetzt eine Kettensäge aus dem Mittelgang.
5|Moleskine|Teures Notizbuch, in dem nur die erste Seite beschrieben ist.
5|WinRAR|Die Testphase läuft seit 20 Jahren ab.
`),
...api.neu({ cat: "Comics & Märchen", t: "Y", f: "kreativ-anzeige", g: "kreativ-figur", q: "Kleinanzeige: „$“ Wer hat das inseriert?" }, `
1|Aschenputtel;Cinderella;Aschenbrödel|Verkaufe einen einzelnen Schuh aus Glas, nur einmal getragen.
1|Rapunzel|Suche guten Friseur mit Hausbesuch, oberster Stock, keine Treppe.
1|Frau Holle|Biete Kissen und Betten, frisch ausgeschüttelt.
1|Baron Münchhausen;Münchhausen|Verkaufe Kanonenkugel, war mal mein Transportmittel. Ganz ehrlich!
1|Aladdin;Aladin|Alte Öllampe abzugeben, bitte nicht daran reiben.
1|Pinocchio|Suche Nasenspray. Nein, ich habe wirklich nicht gelogen! Oh.
2|Die Hexe aus Hänsel und Gretel;Hexe;Knusperhexe;Hexe aus Hänsel und Gretel|Haus im Wald zu vermieten, Wände essbar, Kinder willkommen.
2|Captain Hook;Käpt’n Hook;Hook;Kapitän Hook|Suche einzelnen Handschuh, zwei brauche ich nicht mehr. Angst vor tickenden Tieren.
2|Bruce Wayne;Batman|Vermiete Höhle unter der Villa. Achtung: Fledermäuse.
2|Obelix|Gebe Hinkelsteine ab, selbst gehauen. Tausche gegen Wildschwein.
2|SpongeBob;SpongeBob Schwammkopf;Spongebob|Ananas in ruhiger Lage am Meeresboden, Nachbar spielt Klarinette.
2|Dagobert Duck;Dagobert|Verkaufe gar nichts. Verschenke erst recht nichts. Nur schwimmen, in Münzen.
2|Wickie|Tausche Wikingerhelm gegen gute Ideen. Ach nein, die habe ich selbst.
2|Gollum;Smeagol;Sméagol|Goldring verloren! Mein Ein und Alles! Hoher Finderlohn in Fisch.
2|Harry Potter;Harry|Kleiner Schrank unter der Treppe frei geworden. Bin jetzt im Internat.
2|Dornröschen|Biete Spindel, kaum gebraucht. Danach 100 Jahre nicht mehr gebraucht.
3|Kapitän Ahab;Ahab|Suche weißen Wal. Preis egal. Ein Bein habe ich schon bezahlt.
3|Geppetto;Gepetto|Nehme sprechendes Holz an. Letztes Projekt ist leider weggelaufen.
3|Diogenes|Wohnung zu klein? Ich vermiete meine Tonne. Bitte aus der Sonne gehen.
3|Darth Vader;Vader;Anakin Skywalker|Kugelförmige Raumstation, zwei Mal explodiert. Suche außerdem Kontakt zu meinem Sohn.
3|Rumpelstilzchen|Spinne Stroh zu Gold. Bezahlung in Kindern. Name nur auf Anfrage.
3|Dr. Frankenstein;Frankenstein;Viktor Frankenstein;Victor Frankenstein|Suche gebrauchte Körperteile, Stromanschluss und Gewitter vorhanden.
4|Vincent van Gogh;Van Gogh;van Gogh|Biete Sonnenblumen in Öl. Zu Lebzeiten kaum was verkauft. Ohr nicht im Lieferumfang.
4|Dorian Gray|Verkaufe Porträt vom Dachboden. Es sieht leider jedes Jahr älter aus als ich.
5|Ikarus|Flügel aus Federn und Wachs, nur für bewölkte Tage geeignet.
`),
...api.neu({ cat: "Comics & Märchen", t: "Y", f: "kreativ-stelle", g: "kreativ-chef", q: "Stellenanzeige: „$“ Wer sucht hier Personal?" }, `
1|Weihnachtsmann;Der Weihnachtsmann;Santa Claus|Kleine fleißige Helfer für Spielzeugwerkstatt gesucht, Stress nur im Dezember.
1|Dracula;Graf Dracula|Suche Mitarbeiter für die Nachtschicht. Blutgruppe bitte angeben.
1|Willy Wonka;Wonka|Schokoladenfabrik sucht Nachfolger. Bitte goldenes Ticket mitbringen.
2|Mr. Krabs;Krabs;Mister Krabs|Burgerbrater für die Unterwasser-Filiale gesucht. Bezahlung: möglichst keine.
2|Mr. Burns;Montgomery Burns;Burns|Sicherheitsmann fürs Atomkraftwerk gesucht. Donuts erlaubt, Kompetenz unwichtig.
2|Robin Hood|Räuberbande im Wald sucht Verstärkung. Wir geben alles wieder ab, aber den Armen.
2|Noah|Schiff sucht Tierpfleger. Bitte von jeder Art zwei. Regenjacke wird gestellt.
2|Gru|Suche kleine gelbe Helfer für den Diebstahl des Mondes.
2|Kleopatra;Cleopatra|Suche jemanden für mein tägliches Bad. Lieferung von Eselsmilch inklusive.
2|Professor Dumbledore;Dumbledore;Albus Dumbledore|Lehrer für Verteidigung gegen die dunklen Künste gesucht. Schon wieder.
3|König Artus;Artus;König Arthur|Zwölf Ritter gesucht, Tisch ohne Ecken vorhanden.
3|Der Pate;Don Corleone;Vito Corleone;Corleone|Familienbetrieb macht dir ein Angebot, das du nicht ablehnen kannst.
3|Cheops|Bauhelfer für dreieckiges Großprojekt gesucht. Bauzeit: etwa zwanzig Jahre.
3|Danny Ocean|Suche zehn Spezialisten für einen Abend im Casino. Diskretion erwünscht.
4|Ernest Shackleton;Shackleton|Männer für gefährliche Reise in die Antarktis gesucht. Rückkehr zweifelhaft.
5|Dschingis Khan|Reiter für Expansion nach Westen gesucht. Eigenes Pferd nötig, kein Homeoffice.
`),
...api.neu({ cat: "Comics & Märchen", t: "Y", f: "kreativ-suche", g: "kreativ-figur", q: "Suchverlauf: „$“ Wer hat das gesucht?" }, `
1|Schneewittchen|Sieben Betten in einer Reihe kaufen. Ist Apfelschale giftig?
1|Olaf;Schneemann;Schneemann Olaf|Darf man als Schneemann in die Sonne? Nase aus Karotte essbar?
1|Rotkäppchen|Oma sieht komisch aus, was tun? Große Ohren, große Zähne, normal?
1|Hulk;Bruce Banner|Hose, die wirklich mitwächst. Grüne Haut normal?
1|Spider-Man;Spiderman;Peter Parker|Spinnenbiss im Labor gefährlich? Warum klebe ich an der Wand?
1|Winnie Puuh;Pu der Bär;Pu;Puuh|Wie viel Honig ist zu viel? Aus Kaninchenbau steckend befreien.
1|Garfield|Wie schafft man Montage ab? Lasagne Lieferung sofort.
1|Shrek|Ist ein Sumpf ein guter Ort zum Alleinsein? Sprechenden Esel loswerden.
2|Der gestiefelte Kater;Gestiefelter Kater;Gestiefelte Kater|Schuhe für Katzen, Größe klein, Leder.
2|Marty McFly;McFly|Eigene Eltern verkuppeln, schnell. Wo bekommt man 1955 Plutonium?
2|Pippi Langstrumpf;Pippi|Pferd auf der Veranda erlaubt? Affe Pflege.
2|Der kleine Prinz;Kleiner Prinz|Wer kann Schafe zeichnen? Rose allein auf Planet lassen?
2|King Kong|Hochhäuser New York mit gutem Griff. Flugzeuge nerven.
2|Walter White;Heisenberg|Chemielehrer Nebenjob. Wohnmobil gebraucht kaufen. Schwager ahnt etwas?
2|Tarzan|Lianen reißfest? Wie begrüßt man eine Jane?
2|Sherlock Holmes;Sherlock;Holmes|Pfeife, Geige, Untermieter Baker Street. Professor M. Adresse.
3|Robinson Crusoe;Robinson|Einsame Insel, welcher Wochentag? Freund für freitags.
3|Odysseus|Kürzester Weg nach Ithaka. Ohrstöpsel gegen Gesang. Zyklop wütend.
3|Medusa|Shampoo für Schlangenhaar. Warum werden alle Dates zu Stein?
3|Truman Burbank;Truman|Warum fällt ein Scheinwerfer vom Himmel? Sind meine Nachbarn Schauspieler?
4|Sisyphos;Sisyphus|Stein rollt immer wieder runter, was mache ich falsch?
4|Achilles|Fersenschoner aus Bronze kaufen, dringend.
5|Gregor Samsa;Samsa|Aufgewacht, sechs Beine, Panzer am Rücken. Arbeitsamt Krankmeldung?
5|Ödipus|Eigene Eltern finden, Orakel Erfahrungen, Rätsel der Sphinx Lösung.
`),
...api.neu({ cat: "Geschichte", t: "Y", f: "kreativ-stimme", g: "kreativ-stimme", q: "Sprachnachricht von früher: „$“ Wer spricht?" }, `
1|Christoph Kolumbus;Kolumbus;Columbus|Bin gut in Indien angekommen. Sieht aber irgendwie anders aus.
1|Isaac Newton;Newton|Aua! Mir ist gerade ein Apfel auf den Kopf gefallen. Moment, ich habe eine Idee.
1|Neil Armstrong;Armstrong|Ich mache jetzt einen kleinen Schritt. Bitte alle zuschauen!
1|Julius Cäsar;Cäsar;Caesar;Julius Caesar|Brutus, kommst du heute auch in den Senat? Wir sind doch Freunde.
1|Albert Einstein;Einstein|Friseurtermin? Zeit ist relativ, ich komme später. Oder früher.
2|Archimedes|Ich saß in der Badewanne und bin sofort losgerannt. Ja, ohne Hose!
2|Marie Antoinette|Warum sind die Leute draußen so wütend? Es gibt doch Kuchen!
2|Ludwig van Beethoven;Beethoven|Kannst du mir lieber schreiben? Ich höre so schlecht. Bin bei der Neunten.
2|Leonardo da Vinci;Da Vinci|Sie lächelt komisch, aber ich lasse das so. Danach zeichne ich einen Hubschrauber.
2|Michelangelo|Mein Nacken! Seit vier Jahren arbeite ich in der Sixtinischen Kapelle über Kopf.
2|Kleopatra;Cleopatra|Rollt mich bitte in einen Teppich ein, ich will Cäsar überraschen.
2|Galileo Galilei;Galilei;Galileo|Und sie bewegt sich doch! Aber sagt es nicht der Kirche.
2|Johannes Gutenberg;Gutenberg|Nie mehr abschreiben! Ich habe da was mit Buchstaben aus Blei gebaut.
2|Napoleon Bonaparte;Napoleon|Russland im Winter? Wird schon nicht so kalt sein.
2|Martin Luther;Luther|Hat jemand einen Hammer? Ich habe da 95 Punkte zur Kirche.
2|Alexander Graham Bell;Graham Bell;Bell|Ich habe das Ding erfunden, in das du gerade reinredest. Ruf mich an!
2|Hannibal|Kurze Frage: Vertragen Elefanten eigentlich Schnee?
3|Nero|Rom brennt, aber hört euch erst mal mein neues Lied an.
3|Heinrich VIII.;Heinrich der Achte;Heinrich VIII|Ich heirate wieder! Ja, die sechste. Die Kirche habe ich selbst gegründet.
3|Charles Darwin;Darwin|Fünf Jahre Schiffsreise, und ich habe vor allem Vogelschnäbel angeschaut.
3|Alexander Fleming;Fleming|Ich habe vergessen abzuwaschen und rette jetzt Millionen Leben.
3|Marie Curie;Curie|Zwei Nobelpreise, und mein Notizbuch leuchtet im Dunkeln.
3|Sokrates|Ich weiß, dass ich nichts weiß. Was ist da eigentlich im Becher?
4|Otto Lilienthal;Lilienthal|Ich springe noch mal vom Hügel. Diesmal hält der Flügel bestimmt.
4|Nikolaus Kopernikus;Kopernikus|Schlechte Nachricht: Nicht wir sind in der Mitte, sondern die Sonne.
4|Johannes Kepler;Kepler|Die Planeten fahren keine Kreise. Es sind Ellipsen, ich habe nachgerechnet.
5|Heinrich Schliemann;Schliemann|Alle sagen, Troja sei erfunden. Ich grabe jetzt einfach mal in der Türkei.
5|Alfred Nobel;Nobel|In der Zeitung steht mein Nachruf, richtig gemein! Ich stifte jetzt einen Preis.
`),
...api.neu({ cat: "Essen & Trinken", t: "Y", f: "kreativ-karte", g: "kreativ-essen", q: "Wörtlich übersetzte Speisekarte: „$“ Was wird serviert?" }, `
1|Hotdog;Hot Dog|Heißer Hund
1|Tiramisu;Tiramisù|Zieh mich hoch
1|Spaghetti|Kleine Schnürchen
2|Croissant|Zunehmender Mond aus Blätterteig
2|Panna cotta;Pannacotta|Gekochte Sahne
2|Farfalle|Schmetterlinge in Tomatensoße
2|Burrito|Kleiner Esel im Weizenfladen
2|Dim Sum;Dimsum|Das Herz berühren, in kleinen Körbchen
2|Vermicelli|Würmchen, sehr dünn
2|Crème brûlée;Creme brulee|Verbrannte Sahne
2|Calzone|Hosenbein, gefüllt mit Käse und Schinken
2|Döner Kebab;Döner;Kebab|Sich drehendes Grillfleisch
2|Chili con Carne;Chili|Scharfe Schote mit Fleisch
2|Profiteroles;Profiterole|Kleine Gewinne aus Brandteig, mit Schokolade
3|Linguine|Kleine Zungen mit Muscheln
3|Penne|Schreibfedern mit scharfer Soße
3|Orecchiette|Öhrchen mit Brokkoli
3|Saltimbocca|Spring in den Mund, Kalb mit Schinken und Salbei
3|Mille-feuille;Millefeuille|Tausend Blätter mit Creme
3|Ossobuco;Osso buco|Knochen mit Loch
3|Okonomiyaki|Was du magst, gebraten
4|Strozzapreti|Priesterwürger mit Pesto
4|Pain perdu;Arme Ritter;French Toast|Verlorenes Brot
4|Imam bayildi;Imam bayıldı|Der Imam fiel in Ohnmacht, gefüllte Aubergine
5|Ropa vieja|Alte Kleidung, geschmortes Rindfleisch aus Kuba
5|Vitello tonnato|Kalb mit Thunfisch gemacht
`),
...api.neu({ cat: "Promis & Streamer", t: "Y", f: "kreativ-chat", g: "kreativ-chat", q: "Gruppenchat: „$“ Wessen Gruppe ist das?" }, `
1|Die sieben Zwerge;Sieben Zwerge;7 Zwerge;Zwerge|Wer hat von meinem Tellerchen gegessen? – Wer lag in meinem Bettchen?
1|Beatles;Die Beatles;The Beatles|Foto auf dem Zebrastreifen um 11! – Nehmen wir danach das gelbe U-Boot?
1|Minions;Die Minions|Banana? – Banana! – BANANAAAA!
1|Die Simpsons;Simpsons;Familie Simpson|Bart, komm sofort nach Hause! – Nö! – Hat jemand Donuts?
1|Die drei kleinen Schweinchen;Drei kleine Schweinchen;Die drei Schweinchen;Drei Schweinchen|Stroh war ein Fehler. – Holz auch. – Kommt zu mir, ich habe Ziegel.
1|Bremer Stadtmusikanten;Die Bremer Stadtmusikanten;Stadtmusikanten|Wer steht heute unten? – Immer der Esel! – Kikeriki!
2|Avengers;Die Avengers|Alle versammeln! – Hulk kaputt gemacht. Wieder. – Wer zahlt New York?
2|Die Schlümpfe;Schlümpfe|Papa, wann sind wir da? – Noch lange nicht! – Der Zauberer kommt!
2|Die Glücksbärchis;Glücksbärchis;Glücksbärchen|Bäuche bereit? – Drei, zwei, eins, Regenbogen!
2|Ghostbusters;Die Ghostbusters|Hat jemand die Falle geleert? – Nicht die Strahlen kreuzen!
2|Die drei Musketiere;Drei Musketiere;Musketiere|Einer für alle? – Alle für einen! – Und warum sind wir zu viert?
2|Die Teletubbies;Teletubbies|Ah-oh! – Winke winke! – Der Staubsauger hat wieder Hunger.
2|Die Daltons;Daltons|Plan steht, wir graben uns heute raus. – Wann gibt’s was zu essen?
2|Ninja Turtles;Die Ninja Turtles;Teenage Mutant Ninja Turtles;Turtles|Pizza in die Kanalisation bitte. – Meister Splitter hat gesagt: erst Training!
3|TKKG|Tim übernimmt den Fall. – Gibt es dabei Schokolade?
3|Die drei Fragezeichen;Drei Fragezeichen|Treffen im Wohnwagen auf dem Schrottplatz. – Bob, hast du recherchiert?
3|Die Ritter der Tafelrunde;Ritter der Tafelrunde;Tafelrunde|Wer sitzt heute vorne? – Es gibt kein Vorne! – Hat jemand den Gral gesehen?
3|Die apokalyptischen Reiter;Apokalyptische Reiter;Apokalyptischen Reiter|Wir sind nur vier, aber wenn wir kommen, ist Schluss. – Pferde satteln!
4|Die Sirenen;Sirenen|Da kommt wieder ein Schiff! – Stimmen aufwärmen! – Einer ist am Mast festgebunden.
5|Die Musen;Musen;Neun Musen|Wer inspiriert heute den Dichter? – Wir sind neun, da findet sich eine.
`),
...api.neu({ cat: "Geografie", t: "Y", f: "kreativ-post", g: "kreativ-land", q: "Postkarte: „$“ In welchem Land bin ich?" }, `
1|Australien|Alles hier will mich töten, außer dem Koala. Weihnachten feiern wir am Strand.
1|Italien|Ich habe Ananas auf die Pizza bestellt. Der Kellner weint.
1|Niederlande;Holland|Fast vom Fahrrad überfahren. Schon zum dritten Mal. Schöne Windmühlen!
1|Japan|Der Zug kam 20 Sekunden zu spät, und man hat sich bei mir entschuldigt.
1|Ägypten|Mein Kamel heißt Mickey Mouse. Dahinter stehen große Dreiecke.
1|England;Großbritannien;Vereinigtes Königreich|Es regnet. Alle stehen ordentlich an. Ich weiß nicht, wofür.
1|Brasilien|Seit fünf Tagen Karneval in Rio. Ich habe seitdem nicht geschlafen.
2|Finnland|Mehr Saunen als Autos in der Straße! Danach springen alle in den See.
2|Schweiz|Ein Kaffee, ein Wasser, 14 Euro. Aber die Berge sind umsonst.
2|Island|Vulkane, Geysire und Mitternachtssonne. Und jeder Mann heißt hinten irgendwas mit -son.
2|Indien|Eine Kuh blockiert die Straße, und alle warten geduldig. Außer den Hupen.
2|Thailand|Mild, hat sie gesagt. Ich schwitze Chili. Der Mönch neben mir lächelt.
2|Mexiko|Hier feiern sie den Tag der Toten mit Musik, Blumen und Schädeln aus Zucker.
2|Schottland|Gestern ein Mann im Rock, heute ein Schafsmagen zum Abendessen.
2|Kanada|Ich habe einen angerempelt, und er hat sich entschuldigt. Danach gab es Ahornsirup.
2|Neuseeland|Mehr Schafe als Menschen, und überall Touristen mit Hobbit-Füßen.
2|Griechenland|Weiße Häuser, blaue Dächer, und nach dem Essen gab es Ouzo aufs Haus.
2|Spanien|Mittags ist alles zu, und Abendessen gibt es erst um 22 Uhr.
3|Kenia|Fünf große Tiere wollte ich sehen. Die Läufer waren schneller als alle.
3|Portugal|Kachelwände, gelbe Straßenbahnen und Puddingtörtchen. Ich bleibe hier.
3|Norwegen|Hinter jeder Kurve ein Fjord. Die Pizza kostete 30 Euro.
3|Vatikanstadt;Vatikan|In einer Stunde einmal um das ganze Land gelaufen. Gardisten in bunten Hosen.
3|Kuba|Oldtimer, Zigarren und Salsa. Internet gibt es im Park.
3|Argentinien|Steak zum Frühstück, Tango um Mitternacht, und Messi an jeder Wand.
3|Peru|Vom Lama angespuckt. Dafür alte Ruinen über den Wolken.
4|Monaco|Das ganze Land passt in meinen Stadtteil. Im Hafen parken Yachten.
4|Bhutan|Hier misst man das Glück der Leute. Und die Hauptstadt hat keine einzige Ampel.
4|Madagaskar|Affenbrotbäume und Lemuren, und alle Kinder fragen mich nach dem Film.
5|Mongolei|Übernachte in einer Jurte. Der Nachbar wohnt 40 Kilometer weiter und hat 200 Pferde.
5|Bolivien|Ich stehe auf einem Spiegel aus Salz, so groß, dass man das Ende nicht sieht.
`),
...api.neu({ cat: "Film & Musik", t: "Y", f: "kreativ-gegenteil", g: "kreativ-titel", q: "Titel im Gegenteil: „$“ Welcher Titel ist gemeint?" }, `
1|Der König der Löwen;König der Löwen|Der Bettler der Mäuse
1|Die Eiskönigin;Eiskönigin;Frozen|Der Feuerknecht
1|Findet Nemo|Verliert Jemand
1|Zurück in die Zukunft|Vorwärts in die Vergangenheit
1|Kevin – Allein zu Haus;Kevin allein zu Haus;Kevin allein zuhause;Kevin|Das Kind ist mit der ganzen Familie verreist
1|Stirb langsam|Lebe schnell
2|Die Schöne und das Biest|Der Hässliche und der Mensch
2|Ziemlich beste Freunde|Kaum schlimmste Feinde
2|Krieg der Sterne;Star Wars|Frieden der Sonnen
2|Fluch der Karibik|Segen der Ostsee
2|Der Herr der Ringe;Herr der Ringe|Die Dame der Ketten
2|Wer früher stirbt, ist länger tot;Wer früher stirbt ist länger tot|Wer später geboren wird, ist kürzer lebendig
2|Keinohrhasen|Allaugenigel
2|Gute Zeiten, schlechte Zeiten;GZSZ;Gute Zeiten schlechte Zeiten|Schlechte Orte, gute Orte
2|Schlag den Star;Schlag den Raab|Streichle das Publikum
2|Das Schweigen der Lämmer|Das Brüllen der Wölfe
2|Der weiße Hai;Weißer Hai|Der schwarze Goldfisch
2|Bauer sucht Frau|Städterin findet Mann
2|Wer wird Millionär?;Wer wird Millionär|Wer bleibt pleite?
3|Vom Winde verweht|Von der Flaute festgehalten
3|Der mit dem Wolf tanzt|Der vor dem Schaf sitzt
3|Im Westen nichts Neues|Im Osten lauter Altes
3|Der Schuh des Manitu|Der Hut des Teufels
3|Verbotene Liebe|Erlaubter Hass
3|Sturm der Liebe|Flaute des Hasses
3|Zwei glorreiche Halunken|Drei erbärmliche Ehrenmänner
4|Denn sie wissen nicht, was sie tun;Denn sie wissen nicht was sie tun|Obwohl er weiß, was er lässt
4|Lola rennt|Karl steht
4|Das Leben der Anderen|Der Tod von uns selbst
5|Der Himmel über Berlin|Die Hölle unter München
5|Der Untergang|Der Aufstieg
`),
...api.neu({ cat: "Essen & Trinken", t: "Y", f: "kreativ-zettel", g: "kreativ-gericht", q: "Einkaufszettel: $. Was gibt es heute?" }, `
1|Pfannkuchen;Pancakes;Crêpes;Eierkuchen;Palatschinken|Mehl, Milch, Eier, Apfelmus
1|Pizza;Pizza Margherita|Hefe, Mehl, Tomaten, Mozzarella
1|Pommes;Pommes frites|Kartoffeln, viel Öl, Salz, Ketchup
1|Hamburger;Burger;Cheeseburger|Runde Brötchen, Hackfleisch, Salat, Gurken, Ketchup
1|Tiramisu;Tiramisù|Mascarpone, Löffelbiskuits, Espresso, Kakao
2|Lasagne|Nudelplatten, Hackfleisch, Tomaten, Milch für die Soße, Käse
2|Guacamole|Avocados, Limette, Zwiebel, Koriander
2|Sushi;Maki|Klebriger Reis, Algenblätter, roher Lachs, Wasabi
2|Hummus|Kichererbsen, Sesampaste, Zitrone, Knoblauch
2|Tsatsiki;Zaziki;Tzatziki|Griechischer Joghurt, Gurke, Knoblauch
2|Wiener Schnitzel;Schnitzel|Kalbfleisch, Mehl, Ei, Semmelbrösel, Zitrone
2|Rouladen;Rinderrouladen;Roulade|Dünnes Rindfleisch, Senf, Speck, Gewürzgurken
2|Kaiserschmarrn;Kaiserschmarren|Eier, Mehl, Rosinen, Puderzucker, Zwetschgen
2|Käsespätzle;Kässpätzle|Eier, Mehl, Bergkäse, Röstzwiebeln
2|Spaghetti Carbonara;Carbonara|Spaghetti, Eier, Speck, Pecorino, bloß keine Sahne
2|Käsefondue;Fondue|Gruyère, Weißwein, Kirschwasser, Weißbrot, lange Gabeln
2|Kartoffelpuffer;Reibekuchen;Reiberdatschi|Kartoffeln zum Reiben, Zwiebel, Ei, Apfelmus
3|Shakshuka|Eier, Tomaten, Paprika, Kreuzkümmel, eine große Pfanne
3|Labskaus|Pökelfleisch, Kartoffeln, Rote Bete, Rollmops, Spiegelei
3|Pesto;Pesto Genovese;Pesto alla genovese|Basilikum, Pinienkerne, Parmesan, Olivenöl
3|Paella|Reis, Safran, Garnelen, Muscheln, eine riesige Pfanne
3|Gazpacho|Tomaten, Gurke, Paprika, Eiswürfel, kein Herd nötig
3|Moussaka;Musaka|Auberginen, Lammhack, Kartoffeln, Béchamelsoße
3|Falafel|Kichererbsen, Petersilie, Koriander, Öl zum Frittieren
3|Königsberger Klopse;Klopse|Hackfleisch, Sardellen, Kapern, helle Soße
4|Sauerbraten|Rindfleisch, Essig, Rosinen, vier Tage Geduld
4|Ceviche|Roher Fisch, sehr viele Limetten, Zwiebel, Chili
4|Borschtsch;Borscht|Rote Bete, Kohl, Rindfleisch, saure Sahne
5|Baba Ghanoush;Baba Ganoush;Baba Ghanousch|Auberginen zum Rösten, Sesampaste, Zitrone, Knoblauch
5|Clafoutis|Kirschen, Eier, Mehl, Milch, französische Backform
`),
...api.neu({ cat: "Natur & Tiere", t: "Y", f: "kreativ-nachbar", g: "kreativ-tier", q: "Beschwerde im Haus: „$“ Welches Tier ist das?" }, `
1|Specht;Buntspecht|Er hämmert den ganzen Tag gegen den Baum!
1|Faultier|Er braucht eine Woche für die Treppe und hängt nur rum.
1|Stinktier;Skunk|Einmal erschreckt, und das ganze Haus muss lüften.
1|Hahn;Gockel|Er schreit jeden Morgen um fünf, auch am Sonntag!
1|Maulwurf|Der ganze Garten ist voller Hügel, und sehen will er davon nichts.
1|Papagei|Er redet mir alles nach. Alles nach!
2|Biber|Seit sie hier wohnt, steht der Keller unter Wasser und die Möbel sind angenagt.
2|Elster|Seit der Neuen fehlt mein Schmuck. Angeblich ein Vorurteil.
2|Waschbär|Er durchwühlt nachts die Mülltonnen und trägt dabei auch noch eine Maske!
2|Kuckuck|Sie hat ihr Kind einfach bei uns abgegeben und ist weg.
2|Eule;Uhu;Kauz|Schläft den ganzen Tag und schaut nachts lautlos durchs Fenster.
2|Tausendfüßler;Tausendfüßer|Jeden Morgen dieses Schuheanziehen! Es hört nicht auf!
2|Chamäleon|Ich habe ihn seit Wochen nicht gesehen. Vielleicht steht er vor mir.
2|Pfau|Er steht im Treppenhaus und zeigt allen seine Federn. Angeber.
2|Koala|Schläft 20 Stunden und riecht nach Hustenbonbon.
2|Siebenschläfer|Im Herbst ins Bett, im Mai noch immer nicht aufgestanden. Auf unserem Dachboden!
2|Einsiedlerkrebs|Schon wieder umgezogen! Er nimmt jede leere Wohnung, die ihm passt.
2|Kamel;Dromedar|Er trägt seinen Vorrat auf dem Rücken und hat seit zwei Wochen nichts getrunken.
3|Termite;Termiten|Eine Million Mitbewohner, und sie essen das Haus von innen auf!
3|Glühwürmchen;Leuchtkäfer|Könnte sie bitte nachts das Licht am Hintern ausmachen?
3|Oktopus;Krake;Tintenfisch|Er öffnet jedes Schraubglas, hat drei Herzen und acht Ausreden.
3|Zikade;Zikaden|Den ganzen Sommer dieses laute Zirpen, und manche kommen nur alle 17 Jahre hoch!
3|Gottesanbeterin|Sie betet angeblich nur. Aber ihr Mann ist seit der Hochzeitsnacht weg.
3|Nacktmull|Kein Fell, schiefe Zähne, lebt im Tunnel und altert einfach nicht.
4|Seepferdchen|Bei denen ist immer er schwanger. Und sie schwimmen auch noch aufrecht!
4|Pistolenkrebs;Knallkrebs|Er schnippt einmal mit der Schere, und im Aquarium knallt es wie ein Schuss.
4|Laubenvogel|Er dekoriert seit Tagen nur mit blauen Sachen, um Damenbesuch zu bekommen.
5|Bärtierchen;Wasserbär|Eingefroren, gekocht, ins All geschickt. Der zieht einfach nie aus.
5|Leiervogel|Er macht Kettensägen und Kameras nach. Ich dachte, hier wird gebaut!
`),
];
