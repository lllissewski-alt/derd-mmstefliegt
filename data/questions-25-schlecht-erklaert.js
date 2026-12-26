// Neuer Fragetyp: Filme, Serien, Spiele, Bücher und Märchen – absichtlich schlecht erklärt.
module.exports = (api) => [
...api.neu({ cat: "Film & Musik", t: "i", f: "film-schlecht", g: "film-schlecht", q: "Schlecht erklärter Film: $" }, `
1|Titanic|Eine Holztür hätte Platz für zwei gehabt.
1|Findet Nemo|Ein Vater sucht mit einer vergesslichen Bekannten seinen Sohn.
1|Kevin – Allein zu Haus;Kevin allein zu Haus;Kevin allein zuhause;Kevin|Eltern vergessen ihr Kind, zwei Handwerker leiden.
1|Der König der Löwen;König der Löwen|Ein Onkel übernimmt die Firma, das Kind zieht zu Wildschwein und Erdmännchen.
1|Die Eiskönigin;Eiskönigin;Frozen|Zwei Schwestern streiten, danach ist im ganzen Land Winter.
1|Jurassic Park|Ein reicher Opa eröffnet einen Zoo, die Tiere sind dagegen.
1|Shrek;Shrek – Der tollkühne Held|Grüner Mann will nur seine Ruhe und bekommt einen Esel.
1|Toy Story|Ein Cowboy ist neidisch auf den neuen Mitbewohner im Kinderzimmer.
1|Der weiße Hai|Ein Bürgermeister will den Strand trotz Fischproblem nicht sperren.
1|E.T. – Der Außerirdische;E.T.;ET|Kleiner Gast mit leuchtendem Finger möchte dringend telefonieren.
1|Ratatouille|Eine Ratte zieht einem Koch an den Haaren und wird gefeiert.
1|Oben|Ein Rentner fliegt mit Luftballons in den Urlaub.
1|Harry Potter und der Stein der Weisen;Harry Potter|Waisenkind wohnt unter der Treppe und bekommt Post von Eulen.
1|Der Grinch;Grinch|Grüner Nachbar klaut Geschenke, weil ihm der Lärm zu viel ist.
1|Ice Age|Mammut, Faultier und Säbelzahntiger bringen ein Baby nach Hause.
2|Forrest Gump|Mann auf der Bank erzählt Fremden sein Leben und isst Pralinen.
2|Matrix|Ein Büroangestellter schluckt die rote Pille und lernt Kung-Fu per Kabel.
2|Avatar;Avatar – Aufbruch nach Pandora|Ein Soldat bekommt einen blauen Körper und wechselt die Seite.
2|Zurück in die Zukunft|Ein Teenager muss verhindern, dass sich seine Mutter in ihn verliebt.
2|Terminator|Muskelmann reist nackt durch die Zeit und sucht eine Kellnerin.
2|Rocky|Ein Boxer verprügelt Rinderhälften und rennt eine Treppe hoch.
2|Gladiator|Ein General verliert seinen Job und kämpft als Sklave in Rom.
2|Braveheart|Schotten mit blauer Farbe im Gesicht wollen keinen englischen König.
2|Der Pate;Pate|Ein Familienbetrieb macht Angebote, die man nicht ablehnen kann.
2|Fluch der Karibik;Pirates of the Caribbean|Ein torkelnder Kapitän will sein Schiff von Skeletten zurück.
2|Der Herr der Ringe;Herr der Ringe|Zwei Freunde wandern drei Filme lang, um Schmuck wegzuwerfen.
2|Der Hobbit;Hobbit|Dreizehn Zwerge überreden einen Stubenhocker zum Einbruch beim Drachen.
2|Pretty Woman|Reicher Geschäftsmann bucht für eine Woche und kauft ihr Kleider.
2|Dirty Dancing|Eine Urlauberin trägt eine Wassermelone und lernt eine Hebefigur.
2|Ghost – Nachricht von Sam;Ghost|Nach seinem Tod hilft ein Mann beim Töpfern.
2|Psycho|Eine Frau sollte in diesem Motel lieber nicht duschen.
2|Shining|Ein Hausmeister bekommt im leeren Berghotel schlechte Laune.
2|Es|Ein Clown wohnt in der Kanalisation und verschenkt Ballons.
2|Der Exorzist;Exorzist|Zwei Priester besuchen ein Mädchen, dessen Kopf sich sehr weit dreht.
2|Alien|Ein Weltraumfrachter antwortet auf einen Notruf und hat ein Brustproblem.
2|Ghostbusters;Ghostbusters – Die Geisterjäger|Vier Männer mit Staubsaugern bekämpfen einen Marshmallow-Riesen.
2|Men in Black|Anzugträger blitzdingsen Zeugen und kontrollieren Außerirdische.
2|Independence Day|Außerirdische greifen am Nationalfeiertag an und bekommen einen Computervirus.
2|Armageddon|Ölbohrer werden ins All geschickt, um einen Asteroiden zu sprengen.
2|Cast Away – Verschollen;Cast Away|Ein Paketbote strandet und befreundet sich mit einem Volleyball.
2|Life of Pi;Life of Pi – Schiffbruch mit Tiger;Schiffbruch mit Tiger|Ein Junge teilt sein Rettungsboot mit einer Raubkatze.
2|Inception|Diebe schlafen in Träumen ein, um in Träumen etwas zu verstecken.
2|Interstellar|Ein Bauer fliegt durch ein Wurmloch und verpasst die Jugend seiner Tochter.
2|Der Marsianer;Der Marsianer – Rettet Mark Watney;The Martian|Ein Astronaut wird vergessen und züchtet Kartoffeln.
2|Gravity|Eine Frau verliert im All ihr Raumschiff und möchte heim.
2|Wall·E;Wall-E;WALL·E – Der Letzte räumt die Erde auf;Walle|Ein einsamer Müllroboter verliebt sich in eine moderne Kollegin.
2|Die Monster AG;Monster AG|Ein Energieversorger erschreckt nachts Kinder im Schrank.
1|Cars|Ein eingebildeter Rennwagen muss in einem Dorf die Straße reparieren.
2|Die Unglaublichen;Die Unglaublichen – The Incredibles|Eine Familie versteckt ihre Superkräfte im Vorort.
2|Alles steht Kopf|Fünf Gefühle bedienen ein Mädchen vom Schaltpult aus.
2|Coco;Coco – Lebendiger als das Leben|Ein Junge mit Gitarre landet im Reich der Toten.
2|Vaiana;Moana|Häuptlingstochter segelt mit einem Halbgott und einem Huhn.
2|Rapunzel – Neu verföhnt;Rapunzel|Ein Dieb trifft im Turm auf Bratpfanne und sehr viel Haar.
1|Arielle, die Meerjungfrau;Arielle|Ein Mädchen tauscht ihre Stimme gegen Beine.
1|Aladdin|Ein Straßendieb findet eine Lampe und gibt sich als Prinz aus.
1|Pinocchio|Ein Holzkind lügt und bekommt sofort die Quittung im Gesicht.
1|Bambi|Ein junges Reh verliert die Mutter, und alle Kinder weinen.
2|Dumbo|Ein Zirkuselefant wird für seine Ohren ausgelacht und fliegt.
1|Das Dschungelbuch;Dschungelbuch|Ein Junge wird von Wölfen, einem Bären und einem Panther erzogen.
1|101 Dalmatiner|Eine Frau mit zweifarbigem Haar will einen gepunkteten Mantel.
2|Susi und Strolch|Zwei Hunde teilen sich beim Italiener eine Nudel.
2|Aristocats|Eine Katzenfamilie soll erben, der Butler ist dagegen.
1|Schneewittchen und die sieben Zwerge;Schneewittchen|Junge Frau zieht zu sieben Bergarbeitern und isst falsches Obst.
2|Mulan|Eine Tochter verkleidet sich als Mann und rettet China mit einem Minidrachen.
1|Tarzan|Ein von Affen erzogener Mann schwingt an Lianen und lernt Jane kennen.
2|Zoomania|Eine Häsin wird Polizistin und arbeitet mit einem Fuchs.
1|Madagascar|Vier New Yorker Zootiere stranden bei einem tanzenden Lemurenkönig.
1|Kung Fu Panda|Ein dicker Nudelverkäufer wird aus Versehen Kampfsport-Legende.
2|Drachenzähmen leicht gemacht|Ein Wikingerjunge freundet sich mit dem Feind an und bastelt eine Flosse.
2|Ich – Einfach unverbesserlich;Ich einfach unverbesserlich;Despicable Me|Ein Bösewicht will den Mond klauen und adoptiert drei Mädchen.
2|Chihiros Reise ins Zauberland;Chihiros Reise|Eltern werden zu Schweinen, die Tochter arbeitet im Badehaus der Geister.
2|Der Teufel trägt Prada|Eine Assistentin holt Kaffee für die schlimmste Chefin der Modewelt.
2|Mean Girls;Girls Club;Mean Girls – Girls Club;Girls Club – Vorsicht bissig!|Neue Schülerin lernt: Mittwochs tragen wir Pink.
2|Barbie|Eine Puppe bekommt platte Füße und muss in die echte Welt.
2|Oppenheimer|Ein Physiker baut etwas sehr Lautes und bekommt ein schlechtes Gewissen.
2|Joker|Ein erfolgloser Partyclown tanzt eine Treppe hinunter und dreht durch.
2|The Dark Knight|Fledermausmann streitet mit geschminktem Mann, der gern Bleistifte verschwinden lässt.
1|Spider-Man|Ein Schüler wird gebissen und klettert danach Wände hoch.
2|Iron Man|Ein Waffenhändler baut in einer Höhle einen Anzug aus Schrott.
2|Deadpool|Ein vernarbter Söldner im roten Anzug redet ständig mit den Zuschauern.
2|Black Panther|Ein König im Katzenanzug versteckt das reichste Land Afrikas.
2|Guardians of the Galaxy|Ein Waschbär, ein Baum und ein Mann mit Walkman retten das All.
2|Pulp Fiction|Zwei Auftragsmörder reden über Burger, einer tanzt mit der Frau vom Chef.
2|Kill Bill;Kill Bill Vol. 1|Eine Braut wacht aus dem Koma auf und schreibt eine Namensliste.
2|Fight Club|Über diesen Verein darf man auf keinen Fall sprechen.
2|Das Schweigen der Lämmer;Schweigen der Lämmer|Eine FBI-Schülerin fragt einen Menschenfresser um Rat.
2|Sieben;Se7en|Zwei Polizisten sollten das Paket am Ende besser nicht öffnen.
2|The Sixth Sense;Sixth Sense|Ein Kinderpsychologe merkt sehr spät, warum ihm niemand antwortet.
2|Saw|Zwei Männer wachen angekettet im Bad auf und finden eine Säge.
2|Scream;Scream – Schrei!|Jemand mit weißer Maske ruft an und fragt nach Horrorfilmen.
2|Hangover|Drei Männer suchen nach einer Partynacht in Las Vegas den Bräutigam.
2|Fast & Furious;The Fast and the Furious;Fast and Furious|Autodiebe reden sehr oft über Familie und tanken Lachgas.
2|Top Gun|Kampfpiloten spielen Volleyball am Strand und tragen Sonnenbrillen.
2|Mission: Impossible;Mission Impossible|Ein Agent hängt an einem Seil von der Decke und schwitzt.
2|Stirb langsam;Die Hard|Ein Polizist läuft an Weihnachten barfuß durch ein Hochhaus voller Glas.
2|James Bond 007 – Goldfinger;Goldfinger;James Bond – Goldfinger|Ein Agent findet eine Frau, die komplett lackiert wurde.
2|Der Schuh des Manitu;Schuh des Manitu|Zwei Blutsbrüder bestellen im bayerischen Dialekt einen Klappstuhl.
2|(T)Raumschiff Surprise;(T)Raumschiff Surprise – Periode 1;Traumschiff Surprise|Drei sehr elegante Raumfahrer retten die Erde und wollen Miss Waikiki werden.
2|Fack ju Göhte;Fack ju Göthe|Ein Ex-Häftling wird Lehrer, weil seine Beute unter der Turnhalle liegt.
2|Good Bye, Lenin!;Good Bye Lenin;Goodbye Lenin|Ein Sohn spielt seiner kranken Mutter vor, es gebe die DDR noch.
2|Das Leben der Anderen;Leben der Anderen|Ein Stasi-Mann hört auf dem Dachboden mit und wird weich.
2|Das Boot|Männer schwitzen fast drei Stunden in einer Röhre unter Wasser.
2|Lola rennt|Eine Frau mit roten Haaren braucht dreimal 20 Minuten für 100.000 Mark.
2|Keinohrhasen|Ein Klatschreporter leistet Sozialstunden im Kindergarten und bastelt ein Tier.
2|Die Welle|Ein Lehrer startet ein Schulprojekt, das völlig aus dem Ruder läuft.
2|Der Untergang;Untergang|Die letzten Tage im Berliner Bunker, später tausendfach falsch untertitelt.
3|Systemsprenger|Ein wütendes neunjähriges Mädchen fliegt aus jeder Wohngruppe.
3|Honig im Kopf|Ein vergesslicher Opa reist mit seiner Enkelin nach Venedig.
3|Willkommen bei den Hartmanns|Eine Münchner Familie nimmt einen Flüchtling auf, das Chaos ist aber ihr eigenes.
3|Almanya – Willkommen in Deutschland;Almanya|Der einmillionunderste Gastarbeiter fährt mit der ganzen Familie in die Türkei.
3|Ziemlich beste Freunde|Ein reicher Mann im Rollstuhl stellt den unhöflichsten Bewerber ein.
3|Die fabelhafte Welt der Amélie;Amélie;Amelie|Pariser Kellnerin schickt einen Gartenzwerg auf Weltreise.
3|Willkommen bei den Sch’tis;Willkommen bei den Schtis|Ein Postchef wird zur Strafe in den Norden versetzt und versteht kein Wort.
3|Das Leben ist schön|Ein Vater erklärt seinem Sohn das Lager als Spiel mit Punkten.
3|Schindlers Liste|Ein Fabrikant schreibt Namen auf und rettet damit Leben.
3|Der Soldat James Ryan;James Ryan|Acht Männer suchen einen, dessen Brüder alle gefallen sind.
3|Der Pianist|Ein Musiker versteckt sich in den Ruinen von Warschau.
3|Der mit dem Wolf tanzt|Ein einsamer Leutnant bekommt von den Sioux einen tierischen Namen.
3|Der Club der toten Dichter;Club der toten Dichter|Ein Lehrer lässt Schüler Buchseiten herausreißen und auf Tische steigen.
3|Rain Man|Ein Autohändler entdeckt seinen Bruder, der sehr gut Karten zählt.
3|Einer flog über das Kuckucksnest;Kuckucksnest|Ein Straftäter spielt verrückt und ärgert eine strenge Oberschwester.
3|A Beautiful Mind;A Beautiful Mind – Genie und Wahnsinn|Ein Mathematiker hat einen Mitbewohner, den sonst keiner sieht.
3|Die Verurteilten|Ein Bankier gräbt hinter einem Poster zwanzig Jahre lang ein Loch.
3|The Green Mile;Green Mile|Ein riesiger Häftling kann Krankheiten heilen und fürchtet die Dunkelheit.
3|Catch Me If You Can|Ein Jugendlicher ist Pilot, Arzt und Anwalt, alles ohne Ausbildung.
3|The Wolf of Wall Street;Wolf of Wall Street|Ein Börsenmakler wirft mit Geld und Hummern um sich.
3|Der große Gatsby;Great Gatsby|Ein Millionär gibt jede Woche Partys, nur damit die Nachbarin vorbeikommt.
3|La La Land|Eine Schauspielerin und ein Jazzpianist tanzen im Stau und trennen sich doch.
3|Moulin Rouge;Moulin Rouge!|Ein armer Dichter singt Popsongs für eine kranke Pariser Tänzerin.
3|Mamma Mia!;Mamma Mia|Eine Braut lädt drei mögliche Väter ein, und alle singen schwedische Hits.
3|Grease|Ein braves Mädchen zieht eine Lederhose an, dann fliegt das Auto weg.
3|Sister Act|Eine Nachtclubsängerin versteckt sich im Kloster und rettet den Chor.
3|Mrs. Doubtfire;Mrs. Doubtfire – Das stachelige Kindermädchen|Ein geschiedener Vater verkleidet sich als Nanny.
3|Jumanji|Zwei Kinder würfeln, und plötzlich stehen Nashörner im Wohnzimmer.
3|Nachts im Museum|Ein Wachmann merkt, dass die Ausstellung abends Bewegung braucht.
3|Die Truman Show;Truman Show|Ein Mann entdeckt, dass sein ganzes Leben im Fernsehen läuft.
3|Und täglich grüßt das Murmeltier;Täglich grüßt das Murmeltier|Ein Wettermann erlebt denselben Februartag immer wieder.
3|Das Parfum;Das Parfum – Die Geschichte eines Mörders|Ein Mann ohne Eigengeruch sammelt den Duft junger Frauen.
3|Charlie und die Schokoladenfabrik|Ein armer Junge findet Gold im Papier, die anderen Kinder haben Pech.
3|Edward mit den Scherenhänden|Ein blasser junger Mann ist sehr gut im Heckenschneiden.
3|Beetlejuice|Ein totes Ehepaar engagiert einen ekligen Geist gegen die neuen Mieter.
3|Nightmare Before Christmas|Ein Skelett hat genug von Halloween und klaut ein anderes Fest.
3|Gremlins;Gremlins – Kleine Monster|Bitte dieses Haustier nach Mitternacht nicht füttern.
3|Die Goonies;Goonies|Kinder finden auf dem Dachboden eine Piratenkarte und treffen Sloth.
3|Stand by Me;Stand by Me – Das Geheimnis eines Sommers|Vier Jungen laufen an Bahngleisen entlang, um eine Leiche zu sehen.
3|Blade Runner|Ein Polizist jagt im Dauerregen Roboter, die Menschen sein wollen.
3|Mad Max;Mad Max: Fury Road|In der Wüste kämpfen alle um Benzin, einer spielt dabei Feuergitarre.
3|RoboCop|Ein erschossener Polizist kommt mit sehr viel Blech zurück zum Dienst.
3|Das fünfte Element|Ein Taxifahrer bekommt eine orangehaarige Frau durchs Dach geliefert.
3|Star Wars;Krieg der Sterne|Ein Bauernjunge bekommt zwei Roboter und erfährt später Unangenehmes über Papa.
3|Planet der Affen|Ein Astronaut landet bei sprechenden Tieren und findet eine Statue am Strand.
3|King Kong|Ein großer Affe verliebt sich und klettert auf ein Hochhaus.
3|Godzilla|Eine riesige Echse kommt aus dem Meer und zertritt Tokio.
3|Die Vögel|In einem Küstenort greifen plötzlich Möwen und Krähen an.
3|Das Fenster zum Hof;Fenster zum Hof|Ein Fotograf mit Gipsbein beobachtet die Nachbarn.
3|Casablanca|Ein Barbesitzer in Marokko verzichtet am Flughafen auf seine große Liebe.
3|Vom Winde verweht|Eine Südstaatlerin näht sich aus Vorhängen ein Kleid.
3|Manche mögen’s heiß|Zwei Musiker fliehen verkleidet in eine Damenkapelle.
3|Frühstück bei Tiffany|Eine Frau im schwarzen Kleid isst ihr Gebäck vor einem Schaufenster.
3|Der Zauberer von Oz;Zauberer von Oz|Ein Wirbelsturm bringt ein Mädchen zu Blechmann, Löwe und Vogelscheuche.
3|Mary Poppins|Ein Kindermädchen kommt mit dem Regenschirm angeflogen.
3|The Big Lebowski;Big Lebowski|Jemand ruiniert einem Bademantelträger den Teppich, der Rest ist Bowling.
4|Lost in Translation|Ein alternder Schauspieler dreht Whisky-Werbung in Tokio und kann nicht schlafen.
4|Black Swan|Eine Balletttänzerin nimmt ihre Doppelrolle etwas zu ernst.
4|Whiplash|Ein Schlagzeuger übt bis aufs Blut, sein Lehrer wirft mit Stühlen.
4|Parasite|Eine arme Familie wird Personal bei Reichen, im Keller wohnt schon jemand.
4|Oldboy|Ein Mann wird 15 Jahre eingesperrt und kämpft sich mit einem Hammer frei.
4|Memento|Ein Mann ohne Kurzzeitgedächtnis tätowiert sich Hinweise.
4|Donnie Darko|Ein Schüler bekommt Weltuntergangstermine von einem gruseligen Hasen.
4|Trainspotting|Schottische Freunde wählen lieber Drogen als einen großen Fernseher.
4|Requiem for a Dream|Mutter schluckt Diätpillen fürs Fernsehen, der Sohn hat andere Probleme.
4|American History X|Ein Neonazi kommt geläutert aus dem Gefängnis und will seinen Bruder retten.
4|American Beauty|Ein Vorstadtvater träumt von Rosenblättern und kündigt seinen Job.
4|No Country for Old Men|Ein Killer mit Topffrisur entscheidet per Münzwurf.
4|There Will Be Blood|Ein Ölsucher erklärt am Ende etwas mit Milchshakes.
4|Django Unchained|Ein deutscher Zahnarzt kauft einen Sklaven frei und jagt Verbrecher mit ihm.
4|Inglourious Basterds;Inglorious Basterds|Ein SS-Mann bestellt Milch, später brennt ein Kino.
4|Reservoir Dogs;Reservoir Dogs – Wilde Hunde|Gangster mit Farbnamen streiten nach einem Überfall ums Trinkgeld.
4|Birdman|Ein früherer Superheld-Darsteller will am Broadway ernst genommen werden.
4|The Revenant;The Revenant – Der Rückkehrer|Ein Trapper verliert gegen einen Bären und kriecht durch den Schnee.
4|Shutter Island|Ein Ermittler sucht auf einer Insel-Klinik eine Patientin und findet sich selbst.
4|The Prestige;Prestige – Die Meister der Magie|Zwei Zauberkünstler ruinieren sich gegenseitig wegen eines Tricks.
4|The Social Network;Social Network|Ein Student wird verlassen, programmiert aus Frust und wird verklagt.
4|The Imitation Game;Imitation Game|Ein Mathematiker baut eine Maschine gegen die Enigma.
4|Die Entdeckung der Unendlichkeit|Ein Physikstudent verliert seine Muskeln, aber nicht seine Theorien.
4|The King’s Speech;The Kings Speech|Ein stotternder Monarch bekommt Hilfe von einem Australier.
4|Slumdog Millionär;Slumdog Millionaire|Ein Junge aus Mumbai weiß in der Quizshow einfach alles.
4|Grand Budapest Hotel;The Grand Budapest Hotel|Ein Concierge erbt ein Gemälde und bildet einen Lobby Boy aus.
4|Little Miss Sunshine|Eine Familie schiebt einen gelben Bus zu einem Kinder-Schönheitswettbewerb.
4|Juno|Eine schlagfertige Schülerin wird schwanger und sucht Eltern per Anzeige.
4|Her|Ein einsamer Mann verliebt sich in sein Betriebssystem.
4|Ex Machina|Ein Programmierer soll testen, ob eine Roboterfrau denken kann.
4|Arrival|Eine Sprachforscherin übersetzt Tintenkreise von Außerirdischen.
4|District 9|Außerirdische leben in Südafrika im Slum und mögen Katzenfutter.
4|Minority Report|Eine Polizeieinheit verhaftet Mörder, bevor sie etwas getan haben.
4|Gattaca|In einer Welt perfekter Gene leiht sich einer das Blut eines anderen.
4|A Quiet Place|Eine Familie darf keinen Mucks machen, sonst kommen Monster.
4|Get Out|Ein Fotograf besucht die Eltern der Freundin, der Tee ist verdächtig.
4|Midsommar|Ein Paar in der Krise fährt zu einem sehr hellen Fest in Schweden.
4|Blair Witch Project|Drei Studenten verlaufen sich mit wackeliger Kamera im Wald.
4|Paranormal Activity|Ein Paar filmt nachts sein Schlafzimmer und hätte es lieber gelassen.
4|Rosemaries Baby|Eine Schwangere traut den netten alten Nachbarn nicht.
4|Freitag der 13.;Freitag der dreizehnte|Im Ferienlager am Crystal Lake sollte man nicht Betreuer werden.
4|Nightmare – Mörderische Träume;Nightmare on Elm Street;A Nightmare on Elm Street|Wer einschläft, trifft einen Mann mit Messerhandschuh.
5|Metropolis|In einem Stummfilm von 1927 lebt die Oberschicht oben, und ein Roboter sieht aus wie Maria.
5|Nosferatu;Nosferatu – Eine Symphonie des Grauens|Ein Makler verkauft 1922 ein Haus an einen Grafen mit langen Fingernägeln.
5|M – Eine Stadt sucht einen Mörder;M|Berliner Verbrecher jagen selbst einen Kindermörder, der gern pfeift.
5|Citizen Kane|Reporter rätseln, was ein Zeitungsmilliardär mit seinem letzten Wort meinte.
5|Vertigo;Vertigo – Aus dem Reich der Toten|Ein Ex-Polizist mit Höhenangst beschattet eine Frau mit Haarknoten.
5|Uhrwerk Orange;A Clockwork Orange|Ein Jugendlicher liebt Beethoven und Gewalt, bis man seine Augen offen hält.
5|2001: Odyssee im Weltraum;Odyssee im Weltraum;2001|Affen finden einen schwarzen Block, später will ein Computer nicht aufmachen.
5|Taxi Driver|Ein schlafloser Vietnam-Veteran redet mit seinem Spiegel.
5|Apocalypse Now|Ein Offizier fährt einen Fluss hinauf, um einen verrückten Oberst zu finden.
5|Full Metal Jacket|Erst brüllt ein Ausbilder, dann geht es nach Vietnam.
5|Der Name der Rose;Name der Rose|Ein Mönch ermittelt, weil in der Klosterbibliothek ein Buch tödlich ist.
5|Die zwölf Geschworenen;Die 12 Geschworenen|Ein Mann überzeugt in einem heißen Zimmer elf andere.
5|Spiel mir das Lied vom Tod|Ein Mann mit Mundharmonika wartet am Bahnhof auf Rache.
5|Zwei glorreiche Halunken|Drei Revolverhelden suchen Gold auf einem Friedhof im Bürgerkrieg.
5|Wer die Nachtigall stört|Ein Anwalt in Alabama verteidigt einen Unschuldigen, seine Tochter erzählt.
5|Das siebente Siegel;Das siebte Siegel|Ein Ritter spielt Schach mit dem Tod.
5|Toni Erdmann|Ein Vater besucht seine Karrieretochter mit falschen Zähnen in Bukarest.
5|Das weiße Band|In einem norddeutschen Dorf geschehen vor 1914 seltsame Unfälle.
5|Oh Boy|Ein Berliner Studienabbrecher bekommt einen Tag lang keinen Kaffee.
5|Die Reifeprüfung|Ein Hochschulabsolvent beginnt etwas mit der Freundin seiner Eltern, Mrs. Robinson.
5|Thelma & Louise;Thelma und Louise|Zwei Freundinnen fahren in den Urlaub und am Ende über eine Klippe.
4|Harry und Sally|Zwei Freunde klären im Restaurant, ob Frauen etwas vortäuschen können.
`),
...api.neu({ cat: "Film & Musik", t: "i", f: "serie-schlecht", g: "serie-schlecht", q: "Schlecht erklärte Serie: $" }, `
1|Die Simpsons;Simpsons|Gelbe Familie, der Vater arbeitet im Atomkraftwerk und liebt Donuts.
1|SpongeBob Schwammkopf;SpongeBob|Ein Putzgerät brät Burger unter Wasser.
1|Biene Maja;Die Biene Maja|Ein Insekt mit blonden Locken und ihr fauler Freund Willi.
1|Paw Patrol|Ein Junge schickt sechs Hunde statt der Feuerwehr.
1|Tom und Jerry|Eine Katze verletzt sich jahrzehntelang wegen einer Maus.
1|Pokémon|Ein Zehnjähriger verlässt die Schule, um Tiere in Bälle zu sperren.
1|Sesamstraße;Die Sesamstraße|Wohngegend mit Mülltonnenbewohner und blauem Keksfan.
2|Breaking Bad|Ein krebskranker Chemielehrer findet einen gut bezahlten Nebenjob.
2|Game of Thrones|Mehrere Familien streiten sich brutal um einen unbequemen Stuhl.
2|Stranger Things|Kinder mit Fahrrädern suchen ihren Freund in einer dunklen Kopie der Stadt.
2|Friends|Sechs New Yorker haben nie Arbeit, aber immer Zeit für Kaffee.
2|How I Met Your Mother|Ein Vater braucht neun Staffeln, um seinen Kindern eine einfache Frage zu beantworten.
2|The Big Bang Theory;Big Bang Theory|Zwei Physiker bekommen eine Nachbarin, einer klopft immer dreimal.
2|Two and a Half Men|Ein Werbemusiker am Strand wird seinen Bruder nicht mehr los.
2|Haus des Geldes;La Casa de Papel;Money Heist|Leute mit Dalí-Masken drucken sich in Madrid ihre Beute selbst.
2|Squid Game|Verschuldete spielen „Rotes Licht, grünes Licht“, eine Puppe schaut zu.
2|Dark|In Winden verschwinden Kinder, und jeder ist mit jedem verwandt.
2|The Walking Dead;Walking Dead|Ein Sheriff wacht im Krankenhaus auf, draußen haben alle Hunger auf ihn.
2|Dr. House;House|Ein unfreundlicher Arzt mit Stock tippt nie auf Lupus.
2|Grey’s Anatomy;Greys Anatomy|Chirurgen in Seattle küssen sich im Fahrstuhl zwischen Katastrophen.
2|Sherlock|Ein sehr kluger Londoner mit Lockenkopf nervt seinen Mitbewohner, einen Militärarzt.
2|Vikings|Ein Bauer namens Ragnar rudert nach England und raubt ein Kloster aus.
2|Peaky Blinders|Eine Bande in Birmingham versteckt Rasierklingen in ihren Mützen.
2|Prison Break|Ein Ingenieur lässt sich den Gebäudeplan tätowieren und geht freiwillig in Haft.
2|Wednesday|Ein Mädchen mit Zöpfen lächelt nie und hat eine Hand als Freund.
2|Bridgerton|Eine geheimnisvolle Klatschtante beschreibt den Londoner Hochzeitsmarkt.
2|The Mandalorian;Mandalorian|Ein Kopfgeldjäger mit Helm nimmt ein kleines grünes Kind mit.
2|Die Discounter|Mitarbeiter eines Hamburger Supermarkts tun alles außer arbeiten.
2|Stromberg|Der schlimmste Chef der Versicherung Capitol wird dabei gefilmt.
2|Alarm für Cobra 11;Cobra 11|Auf dieser Autobahn explodiert wirklich jede Woche ein Lastwagen.
2|Tatort|Sonntags um Viertel nach acht liegt jemand tot herum, jedes Mal in einer anderen Stadt.
2|Das A-Team;A-Team|Vier gesuchte Ex-Soldaten schweißen in Scheunen Panzer aus Schrott.
2|Knight Rider|Ein Mann mit Locken und Lederjacke diskutiert mit seinem Auto.
2|MacGyver|Dieser Mann braucht für jede Rettung nur Kaugummi und Taschenmesser.
2|Baywatch|Rettungsschwimmer rennen sehr langsam über den Strand.
2|Akte X;X-Files|Zwei FBI-Leute streiten, ob es Außerirdische gibt.
2|Raumschiff Enterprise;Star Trek|Eine Crew reist durchs All, und der mit dem roten Pullover überlebt selten.
2|ALF|Ein haariger Besucher von Melmac wohnt in der Garage und mag Katzen zu gern.
1|Pippi Langstrumpf|Ein starkes Mädchen wohnt ohne Eltern mit Affe und Pferd.
2|Wickie und die starken Männer;Wickie|Ein ängstlicher Junge reibt sich die Nase und rettet erwachsene Räuber.
1|Heidi|Ein Waisenkind lebt beim Opa auf der Alm und bekommt in Frankfurt Heimweh.
2|Familie Feuerstein;Die Flintstones|Steinzeitmenschen fahren Autos mit den Füßen.
1|Scooby-Doo|Vier junge Leute und eine Dogge ziehen Gespenstern die Maske vom Kopf.
2|South Park|Vier Kinder in Colorado, eines davon stirbt ständig.
2|Family Guy|Ein dicker Vater, ein sprechender Hund und ein böses Baby.
2|Futurama|Ein Pizzabote friert sich ein und arbeitet tausend Jahre später wieder als Bote.
3|Rick and Morty|Ein betrunkener Großvater schleppt seinen Enkel durch grüne Portale.
3|Black Mirror|Jede Folge zeigt, warum man das Handy lieber weglegen sollte.
3|Lost|Nach einem Flugzeugabsturz finden Leute auf der Insel eine Luke und einen Eisbären.
3|Dexter|Ein Blutspuren-Experte in Miami hat ein mörderisches Hobby nach Feierabend.
3|Better Call Saul|Ein kleiner Anwalt arbeitet im Hinterzimmer eines Nagelstudios.
3|Die Sopranos;The Sopranos;Sopranos|Ein Mafiaboss aus New Jersey geht zur Therapie.
3|Mad Men|Werbeleute in den 60ern rauchen und trinken schon vormittags.
3|Chernobyl|Fünf Folgen lang will niemand zugeben, dass der Reaktor kaputt ist.
3|The Crown;Crown|Eine Familie mit Palast hat Probleme, die Hauptperson bekommt alle zwei Staffeln ein neues Gesicht.
3|Narcos|Ein kolumbianischer Geschäftsmann hat so viel Geld, dass er es vergräbt.
3|House of Cards|Ein Politiker spricht in die Kamera und isst Rippchen vor seinem nächsten Verrat.
3|Orange Is the New Black|Eine New Yorkerin muss wegen eines alten Drogenkoffers ins Frauengefängnis.
3|The Last of Us|Ein trauernder Schmuggler bringt ein immunes Mädchen durchs Land voller Pilzmenschen.
3|Babylon Berlin|Ein Kommissar aus Köln ermittelt in der Hauptstadt der wilden Zwanziger.
3|4 Blocks;Vier Blocks|Ein Clanchef aus Neukölln will aussteigen, die Familie lässt ihn nicht.
4|Severance|Büroangestellte wissen nach Feierabend nicht, was sie arbeiten.
4|Succession|Vier reiche Geschwister warten darauf, dass ihr Vater die Firma abgibt.
4|Fargo|Bei jeder Staffel Schnee, Mord und der falsche Hinweis, alles sei wahr.
4|Twin Peaks|Ein FBI-Mann liebt Kirschkuchen und fragt, wer Laura Palmer getötet hat.
4|The Wire;Wire|Polizei und Dealer in Baltimore benutzen Münztelefone und Abhörgeräte.
4|Ted Lasso|Ein American-Football-Trainer übernimmt einen englischen Fußballverein und backt Kekse.
5|Fleabag|Eine Londonerin mit Meerschweinchen-Café verliebt sich in einen Priester.
5|Boardwalk Empire|Ein Politiker in Atlantic City verdient an der Prohibition.
5|Weissensee|Eine Stasi-Familie und eine Sängerin sind im Ost-Berlin der 80er verbunden.
5|Der Tatortreiniger;Tatortreiniger|Ein Hamburger im weißen Overall putzt und philosophiert, wenn die Polizei weg ist.
`),
...api.neu({ cat: "Technik & Games", t: "j", f: "spiel-schlecht", g: "spiel-schlecht", q: "Schlecht erklärtes Spiel: $" }, `
1|Super Mario Bros.;Super Mario;Mario|Ein Handwerker springt auf Schildkröten und sucht eine Prinzessin.
1|Minecraft|Man schlägt mit der Faust gegen Bäume, bis Holz herausfällt.
1|Pac-Man;Pacman|Ein gelber Kreis isst Punkte und wird von Geistern gestalkt.
1|Tetris|Klötze fallen herunter, und was man fertig baut, verschwindet.
1|Fortnite|Hundert Leute springen aus einem fliegenden Bus, einer darf tanzen.
1|Monopoly|Familienstreit mit Straßen, Hotels und Gefängnis.
1|Mensch ärgere Dich nicht|Der Name ist ein guter Rat, den niemand befolgt.
1|Angry Birds|Beleidigte Tiere werden mit der Schleuder auf Schweine geschossen.
1|Die Sims;Sims;The Sims|Man baut ein Haus und klaut die Leiter vom Pool.
1|Schach|Zwei Leute schweigen stundenlang, am Ende fällt ein König um.
1|Among Us|Raumfahrer machen kleine Reparaturen und beschuldigen den Falschen.
2|Grand Theft Auto V;GTA V;GTA 5;GTA|Drei Männer stehlen in Los Santos fremde Fahrzeuge.
1|Mario Kart|Freundschaften enden wegen einer blauen Schildkröte.
2|Pokémon Go|2016 rannten plötzlich alle mit dem Handy durch den Park.
2|Tamagotchi|Ein Ei mit drei Knöpfen verhungert in der Schultasche.
2|Donkey Kong|Ein Affe wirft Fässer auf einen Mann, der Leitern hochklettert.
2|Pong|Zwei weiße Striche und ein Punkt, das war 1972 aufregend.
2|Snake|Auf alten Nokia-Handys frisst eine Linie und wird immer länger.
2|Flappy Bird|Ein dicker Vogel stößt ständig an grüne Rohre.
2|Candy Crush;Candy Crush Saga|Tanten auf der ganzen Welt sortieren Bonbons.
2|Moorhuhn|Büroleute schossen um 2000 auf Federvieh in Schottland.
2|Clash of Clans|Dorfbewohner bauen Mauern und warten Stunden auf ein Upgrade.
2|Clash Royale|Zwei Spieler werfen Schweinereiter und Skelette auf Türme.
2|Subway Surfers|Ein Graffiti-Sprayer rennt vor Polizist und Hund über Züge davon.
2|Temple Run|Jemand klaut ein Götzenbild und muss ewig vor Affen davonlaufen.
2|Fall Guys|Bunte Bohnen stolpern durch eine Hüpfburg-Show.
2|Rocket League|Autos spielen mit einem viel zu großen Ball.
1|FIFA;EA Sports FC;EA FC|Jedes Jahr das gleiche Spiel mit neuen Trikots.
2|Counter-Strike;Counter Strike;CS;CS:GO|Eine Gruppe legt eine Bombe, die andere kauft Zangen.
2|League of Legends;LoL|Zehn Spieler laufen drei Wege entlang und sind sauer auf den Jungler.
2|World of Warcraft;WoW|Zwei Völkerbünde bekämpfen sich in Azeroth, und zwischendurch wird geangelt.
2|Animal Crossing|Ein Waschbär verkauft dir einen Kredit für dein Inselhaus.
2|The Legend of Zelda;Zelda;Legend of Zelda|Der Held in Grün heißt nicht wie der Titel, aber alle denken es.
2|Tomb Raider|Eine Archäologin mit zwei Pistolen macht Gräber kaputt.
2|Assassin’s Creed;Assassins Creed|Ein Mann mit Kapuze springt von Kirchtürmen in Heuhaufen.
2|Uncharted|Ein Schatzsucher namens Nathan hängt ständig an brechenden Vorsprüngen.
2|Need for Speed|Man tunt Autos und flüchtet vor der Polizei.
2|Landwirtschafts-Simulator;Farming Simulator;Landwirtschaftssimulator|Millionen Menschen mähen freiwillig virtuelles Getreide.
2|Goat Simulator|Ein Hornträger mit langer Zunge zerstört eine Kleinstadt.
2|Siedler von Catan;Die Siedler von Catan;Catan|Alle wollen Schafe loswerden und streiten über den Räuber.
2|Scrabble|Man legt Buchstaben und behauptet, das Wort gebe es wirklich.
1|Uno|Kartenspiel, bei dem man kurz vor Schluss eine italienische Zahl ruft.
2|Risiko|Man erobert mit Würfeln Kamtschatka, es dauert sechs Stunden.
2|Cluedo|Jemand wurde mit dem Kerzenleuchter in der Bibliothek ermordet.
1|Jenga|Alle ziehen Holz aus einem Turm, bis einer ihn umwirft.
2|Twister|Man verknotet sich auf bunten Punkten.
2|Tabu;Taboo|Man erklärt Wörter, und jemand quietscht bei den falschen.
2|Activity|Ein Brettspiel, bei dem man malt, redet oder peinlich herumhampelt.
1|Schiffe versenken|Zwei Leute rufen Koordinaten und sagen „Wasser“.
1|Memory|Kinder schlagen Erwachsene beim Umdrehen von Pärchen.
2|Kniffel;Yahtzee|Fünf Würfel, drei Versuche und ein Block voller Striche.
2|Halma|Kegelförmige Figuren hüpfen auf einem Stern zur anderen Seite.
1|Mikado|Wer beim Aufheben der Stäbchen wackelt, ist raus.
1|Topfschlagen|Ein Kind mit verbundenen Augen kriecht mit dem Kochlöffel herum.
1|Reise nach Jerusalem|Die Musik geht aus, und ein Stuhl fehlt.
2|Flaschendrehen|Eine leere Getränkeverpackung entscheidet, wer die peinliche Aufgabe bekommt.
3|Portal|Eine Computerstimme verspricht einem Testmenschen Kuchen.
3|Half-Life;Half Life|Ein Physiker mit Brille und Brechstange hat einen miesen Arbeitstag.
3|The Witcher 3;The Witcher;Witcher|Ein weißhaariger Monsterjäger sucht seine Ziehtochter und spielt lieber Karten.
3|The Elder Scrolls V: Skyrim;Skyrim|Eine Wache bekam einen Pfeil ins Knie, und am Himmel sind Drachen.
3|Red Dead Redemption 2;Red Dead Redemption|Eine Cowboybande hat immer einen Plan und braucht nur noch etwas Geld.
3|God of War|Ein wütender Spartaner hat Streit mit der Verwandtschaft vom Olymp.
3|Dark Souls|Das Spiel sagt dir alle fünf Minuten, dass du gestorben bist.
3|Elden Ring|Ein riesiger goldener Baum, ein Geisterpferd und sehr viele Tode.
3|Resident Evil|Eine Spezialeinheit sucht in einer Villa voller Untoter nach Farbbändern.
3|Silent Hill|Ein Mann sucht im Nebel nach seiner Tochter.
3|BioShock|Eine Stadt unter Wasser wird von Männern in Taucheranzügen bewacht.
3|Fallout|Man verlässt den Bunker, zahlt mit Kronkorken und hört alte Musik.
3|Cyberpunk 2077;Cyberpunk|In Night City hat man plötzlich Keanu Reeves im Kopf.
3|Death Stranding|Ein Paketbote läuft mit einem Baby im Glas über Berge.
3|Stardew Valley|Man kündigt im Büro, erbt einen Hof und gießt Pastinaken.
3|Undertale|In diesem Pixelspiel darf man Monster auch einfach streicheln.
3|Sonic the Hedgehog;Sonic|Ein blauer Igel hat es eilig und sammelt Ringe.
3|Lemmings|Kleine Wesen mit grünen Haaren laufen brav in den Abgrund.
3|Street Fighter II;Street Fighter|Zwei Kämpfer rufen „Hadouken“, zwischendurch zerlegt man ein Auto.
3|Space Invaders|Pixel-Außerirdische rücken 1978 reihenweise von oben näher.
3|Doom|Ein Soldat erschießt auf dem Mars Dämonen aus der Hölle.
3|Overwatch|Ein Gorilla, eine Engelärztin und ein Cowboy schieben einen Wagen.
4|Myst|Man klickt sich 1993 allein über eine Insel und versteht zuerst nichts.
4|The Secret of Monkey Island;Monkey Island|Guybrush will Pirat werden und kämpft mit Beleidigungen.
4|Day of the Tentacle|Ein lila Fangarm will die Welt erobern, drei Freunde stecken in drei Zeiten.
4|Heavy Rain|Ein Vater ruft im Einkaufszentrum sehr oft nach Jason.
4|Hollow Knight|Ein stummer Käfer mit Nagel steigt in ein Insektenreich hinab.
4|Baldur’s Gate 3;Baldurs Gate 3;Baldur’s Gate|Ein Haufen Fremder teilt sich das Problem mit Würmern im Gehirn.
5|Disco Elysium|Ein verkaterter Polizist diskutiert mit seiner eigenen Krawatte.
5|Papers, Please;Papers Please|Man kontrolliert Pässe an der Grenze des Landes Arstotzka.
5|Shenmue|Ein junger Japaner sucht 1986 Matrosen und fährt danach Gabelstapler.
5|Grim Fandango|Ein Skelett verkauft im Totenreich Reisepakete.
5|Go|Schwarze und weiße Steine umzingeln sich auf 19 mal 19 Linien.
`),
...api.neu({ cat: "Comics & Märchen", t: "j", f: "buch-schlecht", g: "buch-schlecht", q: "Schlecht erklärte Geschichte: $" }, `
1|Rotkäppchen|Ein Kind erkennt seine eigene Großmutter nicht.
1|Hänsel und Gretel|Zwei Geschwister essen ein Haus an und werden Köche.
1|Die drei kleinen Schweinchen;Drei kleine Schweinchen|Nur einer der Brüder hat ordentlich gebaut, der Wolf pustet umsonst.
1|Aschenputtel;Cinderella|Eine Schuhgröße entscheidet über die Hochzeit.
1|Der Froschkönig;Froschkönig|Ein nasser Mitbewohner besteht auf seinen Platz am Tisch.
1|Die Bremer Stadtmusikanten;Bremer Stadtmusikanten|Vier Senioren gründen eine Band und besetzen ein Räuberhaus.
1|Der Wolf und die sieben Geißlein;Die sieben Geißlein|Jemand isst Kreide, um eine Stimme nachzumachen.
1|Dornröschen|Weil bei der Party ein Teller fehlt, schlafen alle hundert Jahre.
1|Rumpelstilzchen|Ein kleiner Mann verrät sein Passwort beim Singen am Feuer.
1|Frau Holle|Eine Aushilfe schüttelt Betten und bekommt Gold über den Kopf.
1|Der gestiefelte Kater;Gestiefelter Kater|Ein Haustier mit Schuhen macht seinen Besitzer zum Grafen.
2|Das tapfere Schneiderlein;Tapferes Schneiderlein|Sieben tote Fliegen reichen für eine Karriere als Held.
2|Hans im Glück|Ein Mann tauscht sich von Gold zu nichts herunter und freut sich.
2|Sterntaler;Die Sterntaler|Ein Mädchen verschenkt alle Kleider und wird vom Himmel bezahlt.
2|Tischlein deck dich;Tischchen deck dich|Drei Brüder bekommen Möbel mit Catering, einen Esel und einen Knüppel.
1|Der Rattenfänger von Hameln;Rattenfänger von Hameln|Eine Stadt bezahlt den Kammerjäger nicht und verliert ihre Kinder.
2|Des Kaisers neue Kleider;Kaisers neue Kleider|Nur ein Kind sagt, dass der Herrscher nackt ist.
2|Die Prinzessin auf der Erbse;Prinzessin auf der Erbse|Eine Bewerberin beschwert sich über das Gemüse unter zwanzig Matratzen.
2|Das hässliche Entlein;Hässliches Entlein|Ein gemobbter Vogel entdeckt, dass er zu einer schöneren Art gehört.
2|Das Mädchen mit den Schwefelhölzern;Mädchen mit den Schwefelhölzern|Ein armes Kind zündet an Silvester seine Ware an.
2|Die Schneekönigin;Schneekönigin|Ein Junge bekommt einen Splitter ins Auge und zieht zu einer kalten Frau.
1|Peter Pan|Ein Junge weigert sich zu altern und ärgert einen Mann mit Haken.
2|Alice im Wunderland|Ein Mädchen folgt einem Kaninchen und trinkt aus unbekannten Flaschen.
1|Robin Hood|Umverteilung von oben nach unten mit Pfeil und Bogen.
2|Robinson Crusoe|Ein Schiffbrüchiger nennt seinen Mitbewohner nach einem Wochentag.
2|Die Schatzinsel;Schatzinsel|Schiffsjunge Jim traut einem einbeinigen Koch.
2|Moby-Dick;Moby Dick|Ein Kapitän nimmt einem weißen Tier sein Bein sehr übel.
2|In 80 Tagen um die Welt;In achtzig Tagen um die Welt|Ein Engländer wettet und verrechnet sich zum Glück um einen Tag.
2|Gullivers Reisen|Ein Arzt wird am Strand von sehr kleinen Leuten gefesselt.
1|Dracula|Ein Graf aus Transsilvanien kauft in England ein Haus und meidet Knoblauch.
2|Frankenstein|Ein Student bastelt sich einen Menschen und bereut es sofort.
1|Romeo und Julia|Zwei Teenager kennen sich nur ein paar Tage und sterben füreinander.
2|Der kleine Prinz;Kleiner Prinz|Ein blonder Junge verlässt seine Rose und will ein Schaf gezeichnet haben.
2|Momo|Ein Mädchen hört gut zu und besiegt graue Zigarrenraucher.
2|Die unendliche Geschichte;Unendliche Geschichte|Ein Junge klaut ein Buch, liest auf dem Schuldachboden und reitet einen Glücksdrachen.
2|Emil und die Detektive|Einem Jungen werden im Zug 140 Mark aus der Jacke geklaut.
2|Das doppelte Lottchen;Doppeltes Lottchen|Zwei Mädchen im Ferienheim tauschen ihre Eltern.
2|Räuber Hotzenplotz;Der Räuber Hotzenplotz|Jemand stiehlt Großmutters Kaffeemühle.
2|Die kleine Hexe;Kleine Hexe|Eine 127-Jährige ist zu jung für die Walpurgisnacht.
2|Jim Knopf und Lukas der Lokomotivführer;Jim Knopf|Ein Findelkind kommt per Post auf eine Insel mit zwei Bergen.
1|Max und Moritz|Zwei Jungen spielen sieben Streiche und enden als Hühnerfutter.
2|Der Struwwelpeter;Struwwelpeter|Ein altes Kinderbuch, in dem Daumen und Suppe böse Folgen haben.
2|Ronja Räubertochter|Zwei Banden teilen sich eine Burg, ihre Kinder werden heimlich Freunde.
2|Die Tribute von Panem;Tribute von Panem;Hunger Games|Ein Mädchen meldet sich freiwillig für die tödlichste Fernsehshow.
2|Twilight;Bis(s) zum Morgengrauen;Biss zum Morgengrauen|Eine Schülerin verliebt sich in jemanden, der in der Sonne glitzert.
2|Percy Jackson|Ein Schüler erfährt, dass sein Vater Poseidon ist.
3|Der alte Mann und das Meer;Alter Mann und das Meer|Ein Fischer fängt endlich etwas Großes, Haie essen es auf.
3|Die Verwandlung;Verwandlung|Ein Vertreter wacht als Ungeziefer auf und sorgt sich um den Zug.
3|1984|Ein Mann schreibt Tagebuch, obwohl der Große Bruder zusieht.
3|Farm der Tiere;Animal Farm|Schweine übernehmen den Hof, und manche sind gleicher als andere.
3|Schöne neue Welt|Menschen kommen aus der Flasche und nehmen Soma gegen schlechte Laune.
3|Herr der Fliegen;Der Herr der Fliegen|Schuljungen stranden ohne Erwachsene, eine Brille macht Feuer.
3|Faust|Ein unzufriedener Gelehrter unterschreibt bei einem Herrn mit Pudel.
3|Wilhelm Tell|Ein Vater schießt auf Befehl Obst vom Kopf seines Sohnes.
3|Die Leiden des jungen Werthers;Die Leiden des jungen Werther;Werther|Ein junger Mann in blauem Frack liebt die verlobte Lotte.
3|Hamlet|Ein dänischer Prinz bekommt vom Geist seines Vaters einen Auftrag.
3|Macbeth|Drei Hexen versprechen einem Schotten die Krone, seine Frau hilft nach.
3|Don Quijote;Don Quichotte|Ein Mann liest zu viele Ritterbücher und greift Windmühlen an.
3|Der Graf von Monte Christo;Graf von Monte Christo|Ein Seemann flieht aus dem Inselkerker und rächt sich mit einem Schatz.
3|Die drei Musketiere;Drei Musketiere|Eigentlich sind sie zu viert, der Neue heißt d’Artagnan.
3|Der Glöckner von Notre-Dame;Glöckner von Notre-Dame|Ein buckliger Mann wohnt im Pariser Kirchturm und liebt Esmeralda.
3|Das Phantom der Oper;Phantom der Oper|Ein Mann mit Maske wohnt unter dem Theater und fördert eine Sängerin.
3|Eine Weihnachtsgeschichte;Weihnachtsgeschichte;A Christmas Carol|Drei Geister kümmern sich nachts um einen geizigen Chef.
3|Oliver Twist|Ein Waisenjunge bittet im Armenhaus um mehr Suppe.
3|Die Abenteuer des Tom Sawyer;Tom Sawyer|Ein Junge lässt andere dafür bezahlen, dass sie seinen Zaun streichen.
4|Tintenherz|Wenn ein Buchbinder vorliest, stehen plötzlich Bösewichte im Zimmer.
4|Krabat|Ein Betteljunge lernt in einer Mühle bei Hoyerswerda schwarze Magie.
4|Die Physiker|Drei Männer in der Irrenanstalt behaupten, Newton, Einstein und Möbius zu sein.
4|Der Besuch der alten Dame;Besuch der alten Dame|Eine Milliardärin bietet Güllen viel Geld für einen Mord.
4|Die Blechtrommel;Blechtrommel|Oskar hört mit drei Jahren auf zu wachsen und zersingt Glas.
4|Der Prozess;Prozess|Josef K. wird verhaftet, und keiner sagt ihm, warum.
4|Nathan der Weise|Ein reicher Kaufmann beantwortet eine Religionsfrage mit drei Ringen.
4|Homo faber|Ein Techniker verliebt sich auf dem Schiff ausgerechnet in seine Tochter.
4|Anna Karenina|Eine verheiratete Russin verliebt sich in einen Offizier, ein Zug ist wichtig.
4|Fahrenheit 451|Hier legt die Feuerwehr die Brände, und zwar in Bücherregalen.
4|Per Anhalter durch die Galaxis|Die Erde wird für eine Umgehungsstraße gesprengt, ein Handtuch hilft.
5|Woyzeck|Ein armer Soldat isst nur Erbsen und ersticht seine Marie.
5|Effi Briest|Eine junge Ehefrau in Kessin fürchtet einen Chinesen auf dem Dachboden.
5|Der Schimmelreiter;Schimmelreiter|Ein Deichgraf in Nordfriesland reitet ein unheimliches Pferd.
5|Die Buddenbrooks;Buddenbrooks|Vier Generationen Lübecker Kaufleute werden immer schwächer.
5|Der Steppenwolf;Steppenwolf|Harry Haller ist halb Mensch, halb Raubtier und lernt Foxtrott.
5|Der Zauberberg;Zauberberg|Hans Castorp besucht für drei Wochen ein Sanatorium und bleibt sieben Jahre.
5|Schachnovelle;Die Schachnovelle|Dr. B. lernt in Einzelhaft aus einem gestohlenen Buch 150 Partien.
5|Kabale und Liebe|Ein Adeliger und eine Musikertochter scheitern an vergifteter Limonade.
5|Michael Kohlhaas|Ein Pferdehändler beginnt wegen zweier Rappen einen Rachefeldzug.
5|Der Fremde|Meursault weint nicht bei der Beerdigung seiner Mutter und erschießt jemanden am Strand.
5|Schuld und Sühne;Verbrechen und Strafe|Ein armer Student in St. Petersburg erschlägt eine Pfandleiherin.
5|Der Fänger im Roggen;Fänger im Roggen|Holden fliegt von der Schule und fragt sich, wohin im Winter die Enten gehen.
5|Das Bildnis des Dorian Gray;Dorian Gray|Ein schöner junger Mann bleibt faltenfrei, sein Gemälde nicht.
5|Ulysses|Ein Anzeigenverkäufer läuft auf 1000 Seiten einen Tag durch Dublin.
`),
];
