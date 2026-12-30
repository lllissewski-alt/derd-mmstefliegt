// „Wer kennt wen?“, nach Themen sortiert. Mit „|“ = Über euch: Frage und 4 Antworten (eine Person antwortet ehrlich, die anderen raten). Ohne „|“ = alle stimmen ab, auf wen es passt.
const T = {
  alltag: ["🏠 Alltag", `Paket kommt beim Nachbarn an. Wann wird es abgeholt?|Sofort|Am nächsten Tag|Nach einer Woche|Der Nachbar bringt es genervt vorbei
Es klingelt unerwartet an der Tür. Was jetzt?|Aufmachen|Durch den Spion schauen|Ganz leise sein|Bruder oder Mitbewohner schicken
Was liegt neben dem Bett?|Buch|Leere Gläser|Nur das Handy|Ein ganzer Kleiderschrank
Wie wird aufgeräumt?|Jeden Tag ein bisschen|Einmal im Monat alles|Alles in den Schrank stopfen|Wenn die Eltern kommen
Rolltreppe oder Treppe?|Immer Treppe|Rolltreppe stehen|Rolltreppe laufen|Aufzug
Wer würde am ehesten eine To-do-Liste schreiben und sie dann verlieren?
Wer würde am ehesten zurückwinken, obwohl jemand anderes gemeint war?
Wer würde am ehesten „Ich bin gleich da“ schreiben und noch unter der Dusche stehen?
Größte Angst?|Höhe|Spinnen|Dunkelheit|Vor Leuten reden
Morgens nach dem Wecker?|Sofort aufstehen|Fünfmal Snooze|Erst mal ans Handy|Wecker überhört
Was nervt am meisten?|Unpünktlichkeit|Lautes Kauen|Angeberei|Sprachnachrichten über 3 Minuten
Haustier der Wahl?|Hund|Katze|Etwas Exotisches|Bloß kein Tier
Streit mit Freunden. Was passiert?|Sofort ansprechen|Erst mal schweigen|Witz machen|So tun, als wäre nichts
Welche Jahreszeit?|Frühling|Sommer|Herbst|Winter
Handy weg für eine Woche?|Kein Problem|Zwei Tage gehen|Nach einer Stunde Panik|Auf keinen Fall
Akku bei 20 Prozent. Und jetzt?|Sofort laden|Stromsparmodus|Mir egal|Powerbank ist immer dabei
Wie wird Geld ausgegeben?|Sofort weg|Gut geplant|Fast nie|Nur für Essen
Wie viele Tabs sind im Browser offen?|Unter 5|5 bis 20|Über 20|Keine Ahnung, was ein Tab ist
Nachricht bekommen. Wann kommt die Antwort?|Sofort|In ein paar Stunden|Nach Tagen|Im Kopf geantwortet, nie abgeschickt
Wie wird Schluss mit Langeweile gemacht?|Handy|Rausgehen|Schlafen|Kühlschrank öffnen
Wie wird ein Geschenk gekauft?|Monate vorher|In der letzten Minute|Gutschein|Welches Geschenk?
Womit gibt man gern an?|Sport|Zocken|Kochen|Mit gar nichts
Größtes Laster?|Süßigkeiten|Handy|Aufschieben|Zu spät ins Bett
Regentag. Was jetzt?|Serienmarathon|Sport drinnen|Trotzdem raus|Schlafen
Welcher Chatstil?|Kurz und trocken|Romane|Nur Emojis und GIFs|Sprachnachrichten
Beste Zeit zum Aufstehen am Wochenende?|Vor 8 Uhr|8 bis 10 Uhr|10 bis 12 Uhr|Nachmittags
Wie reagiert man auf eine Spinne im Zimmer?|Rausbringen|Staubsauger|Schreien|Zimmer aufgeben
Witz geht schief. Was jetzt?|Noch mal erklären|Selbst laut lachen|Still werden|Gleich den nächsten
Erster Blick am Morgen?|Nachrichten von Freunden|Social Media|Wetter|In den Spiegel
Was tun bei schlechter Laune?|Musik|Essen|Alleine sein|Freunde treffen
Was wird am ehesten vergessen?|Geburtstage|Schlüssel|Namen|Was gerade gesagt wurde
Wie sieht der Schreibtisch aus?|Ordentlich|Kreatives Chaos|Man sieht ihn nicht mehr|Welcher Schreibtisch?
Wann wird das Bett gemacht?|Jeden Morgen|Wenn Besuch kommt|Fast nie|Das machen andere
Was ist auf dem Handy am meisten offen?|WhatsApp|TikTok oder Instagram|YouTube|Spiele
Wie viele ungelesene Nachrichten?|Keine einzige|Ein paar|Über 50|Über 500
Womit wird der Tag begonnen?|Kaffee|Dusche|Handy|Jammern
Wie wird eingekauft?|Mit Liste|Nach Gefühl|Hungrig und zu viel|Online
Welche Hausarbeit ist am schlimmsten?|Abwaschen|Staubsaugen|Wäsche|Bad putzen
Wie viele Stunden Schlaf unter der Woche?|Unter 5|5 bis 6|7 bis 8|Mehr als 8
Wo ist gerade der Schlüssel?|Immer am selben Platz|In irgendeiner Jacke|Keine Ahnung|Bei jemand anderem
Es klingelt unerwartet an der Tür. Was passiert?|Aufmachen|Leise sein und warten|Aus dem Fenster schauen|Jemand anderen schicken
Unbekannte Nummer ruft an. Und jetzt?|Rangehen|Wegdrücken|Klingeln lassen und Nummer suchen|Zurückrufen
Was ist das Letzte vor dem Einschlafen?|Handy|Buch|Fernseher|Zahnbürste
Wer würde am ehesten mit einem Tier reden, als wäre es ein Mensch?
Wer würde am ehesten ein Geheimnis ausplaudern?
Wer würde am ehesten beim Verstecken vergessen werden?
Wer würde am ehesten um drei Uhr nachts noch wach sein?
Wer würde am ehesten auf eine offensichtliche Lüge hereinfallen?
Wer würde am ehesten sein Handy ins Klo fallen lassen?
Wer würde am ehesten beim Lachen etwas aus der Nase prusten?
Wer würde am ehesten versehentlich eine Nachricht an die falsche Person schicken?
Wer würde am ehesten eine Woche ohne Internet durchhalten?
Wer würde am ehesten seinen eigenen Geburtstag vergessen?
Wer würde am ehesten fünf Katzen haben?
Wer würde am ehesten sich über einen Papierstau beschweren, statt ihn zu beheben?
Wer würde am ehesten einen Fremden umarmen, weil es die falsche Person war?
Wer würde am ehesten im Schlaf reden?
Wer würde am ehesten im Supermarkt mit einer Sache rein und mit dreißig wieder rausgehen?
Wer würde am ehesten einem Betrüger am Telefon seine Zeit stehlen?
Wer würde am ehesten als Letzte oder Letzter merken, dass alle über ihn reden?
Wer würde am ehesten die beste Ausrede fürs Zuspätkommen haben?
Wer würde am ehesten einen Streit zwischen zwei anderen schlichten?
Wer würde am ehesten einen Preis fürs Nichtstun gewinnen?
Wer würde am ehesten allen beim Umzug helfen?
Wer würde am ehesten sich über das Wetter aufregen?
Wer würde am ehesten ein Buch schreiben?
Wer würde am ehesten bei einer Mutprobe Ja sagen?
Wer würde am ehesten sich an jeden peinlichen Moment der anderen erinnern?
Wer würde am ehesten beim Aufbauen von Möbeln die Anleitung wegwerfen?
Wer würde am ehesten eine Überraschungsparty verraten?
Wer würde am ehesten seinen Schlüssel im Kühlschrank finden?
Wer würde am ehesten eine Nachricht erst nach drei Tagen beantworten?
Wer würde am ehesten zum falschen Termin auftauchen?
Wer hat das größte Chaos im Zimmer?
Wer hat die besten Ausreden?
Wer ist morgens am schlimmsten gelaunt?
Wer braucht am längsten, bis es losgehen kann?
Wer kann am besten zuhören?
Wer kann am schlechtesten lügen?
Wer lacht am lautesten?
Wer ist am ehrlichsten?
Wer hat die meisten Tabs offen?
Wer verliert am häufigsten seine Sachen?`],
  musik: ["🎵 Musik", `Wo wird am lautesten gesungen?|Unter der Dusche|Im Auto|Im Stadion|Nirgends, zum Glück
Wer darf auf der Party an die Musik?|Nur ich|Der mit dem besten Handyakku|Alle abwechselnd|Bloß nicht ich
Welches Instrument würde passen?|Schlagzeug|Klavier|E-Gitarre|Triangel
Wer würde am ehesten voller Überzeugung den falschen Text singen?
Wer würde am ehesten dasselbe Lied 50 Mal am Tag hören?
Wer würde am ehesten bei einer Castingshow bis ins Finale kommen?
Wie läuft Karaoke?|Volle Show|Nur in der Gruppe|Nur Publikum|Ich gehe nach Hause
Welche Musik läuft im Auto?|Rap|Pop|Rock|Schlager
Welche Musik läuft am meisten?|Deutschrap|Pop|Techno und House|Rock und Metal
Wie wird Musik gehört?|Kopfhörer, den ganzen Tag|Laut über die Box|Nur im Auto|Kaum
Welches Jahrzehnt hat die beste Musik?|80er|90er|2000er|Heute
Bestes Konzert?|Großes Stadion|Kleiner Club|Festival|Lieber zu Hause hören
Was passiert beim Lieblingslied?|Laut mitsingen|Tanzen|Dirigieren|Still genießen
Welches Instrument wäre es?|Gitarre|Klavier|Schlagzeug|Triangel
Wie lang ist die Lieblings-Playlist?|Unter 50 Lieder|50 bis 200|Über 200|Ich lasse den Zufall machen
Peinliches Lied auf der Playlist. Was ist es am ehesten?|Kinderlied|Schlager|Boyband|Mallorca-Hit
Welche Rolle in einer Band?|Gesang|Gitarre|Schlagzeug|Management
Musik beim Lernen oder Arbeiten?|Immer|Nur ohne Text|Nie|Nur beim Aufräumen
Ein Lied für immer. Welche Stimmung?|Gute Laune|Traurig|Aggressiv|Entspannt
Wer sucht im Auto die Musik aus?|Ich, keine Diskussion|Der Beifahrer|Radio|Hauptsache keine Werbung
Wer würde am ehesten beim Karaoke nicht mehr vom Mikrofon loskommen?
Wer hat den besten Musikgeschmack?
Wer hat den peinlichsten Musikgeschmack?
Wer hört die Musik am lautesten?
Wer kann am besten singen?
Wer singt am schiefsten, aber mit voller Überzeugung?
Wer kennt bei Liedern immer den ganzen Text?
Wer singt den falschen Text und merkt es nicht?
Wer hat die beste Playlist für eine Party?
Wer würde am ehesten heimlich Schlager hören?
Wer würde am ehesten ein eigenes Lied aufnehmen?
Wer würde am ehesten auf einem Konzert in der ersten Reihe stehen?
Wer würde am ehesten ein Lied eine Woche lang in Dauerschleife hören?
Wer hat das beste Rhythmusgefühl?`],
  style: ["👕 Style", `Wie lange dauert es im Bad?|5 Minuten|15 Minuten|Eine halbe Stunde|Alle anderen warten schon
Was wird im Winter angezogen?|Dicke Jacke|Drei Pullover|Trotzdem kurze Hose|Wird schon warm
Wer würde am ehesten fünf Jahre lang denselben Hoodie tragen?
Wer würde am ehesten drei Stunden shoppen und nur Socken kaufen?
Wie sieht das Zimmer gerade aus?|Blitzsauber|Geht so|Stuhl voller Klamotten|Katastrophe
Wie lange im Bad?|5 Minuten|15 Minuten|30 Minuten|Bis jemand klopft
Wie viele Paar Schuhe?|1 bis 3|4 bis 8|9 bis 15|Ich zähle nicht mehr
Welcher Style passt am besten?|Sportlich|Schick|Streetwear|Hauptsache bequem
Welche Schuhe werden am meisten getragen?|Sneaker|Stiefel|Schicke Schuhe|Hausschuhe
Welche Farbe dominiert im Kleiderschrank?|Schwarz|Weiß und Grau|Blau|Bunt
Wo wird Kleidung gekauft?|Online|Im Laden|Second Hand|Werde beschenkt
Wie lange dauert das Aussuchen vom Outfit?|10 Sekunden|5 Minuten|Halbe Stunde|Abends vorher geplant
Welches Accessoire darf nicht fehlen?|Uhr|Kette oder Ring|Cap|Keins
Jogginghose in der Öffentlichkeit?|Jeden Tag|Nur zum Einkaufen|Nur beim Sport|Niemals
Welche Frisur wäre am mutigsten?|Glatze|Grüne Haare|Vokuhila|Irokese
Parfüm?|Jeden Tag|Nur beim Ausgehen|Viel zu viel|Nie
Wofür würde man am meisten Geld ausgeben?|Schuhe|Jacke|Uhr|Lieber gar nichts
Alter Lieblingspulli mit Loch. Was jetzt?|Weiter tragen|Nur noch zu Hause|Flicken|Weg damit
Welche Kopfbedeckung?|Cap|Mütze|Hut|Kapuze
Wer würde am ehesten sich ein peinliches Tattoo stechen lassen?
Wer hat den besten Style?
Wer hat die besten Haare?
Wer hat die coolsten Schuhe?
Wer braucht am längsten im Bad?
Wer riecht immer am besten?
Wer könnte als Model arbeiten?
Wer trägt am liebsten jeden Tag dasselbe?
Wer hat das schönste Lächeln?
Wer gibt am meisten Geld für Klamotten aus?
Wer würde am ehesten mit zwei verschiedenen Socken rausgehen?
Wer würde am ehesten im Winter kurze Hosen tragen?
Wer würde am ehesten einen neuen Modetrend starten?
Wer würde am ehesten seine Haare knallbunt färben?`],
  essen: ["🍕 Essen", `Was wird um 2 Uhr nachts gegessen?|Döner|Kalte Pizza|Cornflakes|Nichts, da wird geschlafen
Was kann wirklich gut gekocht werden?|Nudeln|Ein ganzes Menü|Rührei|Der Lieferdienst
Wer würde am ehesten das Essen fotografieren, bis es kalt ist?
Wer würde am ehesten keine Pommes wollen und dann allen welche wegessen?
Was muss auf die Pizza?|Salami|Margherita reicht|Hawaii|So viel wie möglich
Welches Getränk zum Essen?|Wasser|Cola|Eistee|Bier oder Wein
Was wird im Restaurant bestellt?|Immer dasselbe|Etwas Neues|Das Billigste|Das, was die anderen nehmen
Beste Mahlzeit des Tages?|Frühstück|Mittagessen|Abendessen|Mitternachtssnack
Süß oder salzig?|Süß|Salzig|Beides zusammen|Lieber scharf
Wer kocht?|Ich, und zwar gut|Ich, aber nur Nudeln|Lieferdienst|Mama
Kino: Was gibt es dazu?|Popcorn süß|Popcorn salzig|Nachos|Selbst reingeschmuggelt
Was wäre am schwersten aufzugeben?|Kaffee|Süßes|Fleisch|Internet
Welcher Döner?|Mit allem|Ohne Zwiebeln|Mit extra scharf|Ich nehme Dürüm
Welcher Nachtisch?|Eis|Kuchen|Obst|Noch eine Hauptspeise
Wie wird Obst gegessen?|Jeden Tag|Ab und zu|Nur im Kuchen|Zählt Apfelsaft?
Welche Küche ist die beste?|Italienisch|Asiatisch|Türkisch|Deutsch
Burger oder was?|Burger|Döner|Pizza|Salat
Wie scharf darf es sein?|Gar nicht|Ein bisschen|Richtig scharf|Bis die Tränen kommen
Welche Chips?|Paprika|Salz|Sour Cream|Exotische Sorte
Welche Eissorte?|Schokolade|Vanille|Fruchtig|Etwas Verrücktes
Was fliegt vom Teller?|Zwiebeln|Pilze|Oliven|Nichts, alles wird gegessen
Frühstück?|Süß|Herzhaft|Nur Kaffee|Fällt aus
Ketchup oder Mayo?|Ketchup|Mayo|Beides|Weder noch
Letztes Stück Pizza. Was passiert?|Einfach nehmen|Fragen, ob es jemand will|Teilen|Heimlich nehmen
Was liegt immer im Kühlschrank?|Käse|Energydrinks|Reste von gestern|Nur Licht
Ananas auf Pizza?|Ja, unbedingt|Kann man essen|Nein|Das ist verboten
Wer würde am ehesten heimlich das letzte Stück Pizza essen?
Wer würde am ehesten im Restaurant das Falsche bestellen und nichts sagen?
Wer würde am ehesten eine Woche nur Nudeln essen?
Wer würde am ehesten sich beim Kochen fast vergiften?
Wer kann am besten kochen?
Wer würde am ehesten Wasser anbrennen lassen?
Wer isst am schnellsten?
Wer klaut anderen am häufigsten Pommes vom Teller?
Wer isst die verrücktesten Kombinationen?
Wer bestellt immer am meisten?
Wer würde am ehesten um Mitternacht noch kochen?
Wer hat immer Snacks dabei?
Wer würde am ehesten den ganzen Tag nur Süßes essen?
Wer verträgt am wenigsten Schärfe?`],
  party: ["🎉 Party & Freunde", `Wann wird nach Hause gegangen?|Als Erstes|Gegen Mitternacht|Wenn das Licht angeht|Wird vor Ort geschlafen
Wo trifft man die Person auf der Party?|Tanzfläche|Küche|Balkon|Beim Hund
Silvester am liebsten?|Große Party|Kleine Runde|Raclette und Bett|Irgendwo in der Sonne
Wer würde am ehesten von der Party verschwinden, ohne Tschüss zu sagen?
Wer würde am ehesten dieselbe Geschichte zum zehnten Mal erzählen?
Wer würde am ehesten für die ganze Gruppe alles planen?
Wer würde am ehesten sich in der Schlange vor dem Klo mit Fremden anfreunden?
Perfekter Samstagabend?|Feiern gehen|Zocken|Film auf der Couch|Früh schlafen
Was passiert auf der Tanzfläche?|Als Erste Person drauf|Erst nach zwei Getränken|Nur mitwippen|Niemals
Was ist das Schlimmste auf einer Party?|Schlechte Musik|Kein Essen|Zu viele Fremde|Dass sie endet
Silvester am liebsten …|Große Party|Kleine Runde|Allein auf der Couch|Um 22 Uhr im Bett
Wann geht es nach Hause?|Um Mitternacht|Wenn die Musik ausgeht|Wenn die Sonne aufgeht|Ich war gar nicht da
Welche Rolle auf einer Party?|Stimmungskanone|Tiefe Gespräche in der Küche|DJ|Passt auf alle auf
Wie groß ist der engste Freundeskreis?|1 bis 2|3 bis 5|6 bis 10|Alle sind Freunde
Bester Abend mit Freunden?|Spieleabend|Bar oder Club|Grillen|Zocken
Wie wird Geburtstag gefeiert?|Riesige Party|Mit den Engsten|Am liebsten gar nicht|Eine Woche lang
Treffen um 18 Uhr. Ankunft?|17:50 Uhr|18:00 Uhr|18:20 Uhr|Welches Treffen?
Was wird zur Party mitgebracht?|Snacks|Getränke|Gute Laune|Drei Freunde
Freund braucht um 3 Uhr nachts Hilfe. Was passiert?|Sofort losfahren|Am Telefon helfen|Handy war aus|Erst mal lachen
Gruppenchat mit 200 neuen Nachrichten?|Alles lesen|Nur überfliegen|Als gelesen markieren|Chat ist stumm
Was macht einen guten Freund aus?|Ehrlichkeit|Humor|Immer da sein|Bringt Essen mit
Wer würde am ehesten mit 80 noch feiern gehen?
Wer würde am ehesten auf einem Festival verloren gehen?
Wer organisiert immer alles?
Wer sagt immer in letzter Minute ab?
Wer tanzt am besten?
Wer tanzt am peinlichsten?
Wer ist der beste Gastgeber?
Wer erzählt die besten Geschichten?
Wer ist die Mama oder der Papa der Gruppe?
Wer bringt die Gruppe am meisten zum Lachen?
Wer würde am ehesten auf dem Tisch tanzen?
Wer würde am ehesten auf der eigenen Party einschlafen?
Wer würde am ehesten eine ganze Party alleine unterhalten?
Wem würdet ihr am ehesten ein Geheimnis anvertrauen?`],
  filme: ["🎬 Filme & Zocken", `Wie wird eine Serie geschaut?|Eine Folge am Tag|Alles in einer Nacht|Nebenbei am Handy|Nach der ersten Folge abgebrochen
Beim Horrorfilm?|Lachen|Augen zu|Jemanden festhalten|Gar nicht erst mitgucken
Welche Rolle im Heist-Film?|Das Gehirn|Der Fahrer|Der Hacker|Der, der alles vermasselt
Verloren im Spiel. Und jetzt?|Noch eine Runde|Controller fliegt|Der Lag war schuld|Glückwunsch sagen
Wer würde am ehesten bei jedem Film nach zehn Minuten einschlafen?
Wer würde am ehesten aus Versehen das Ende verraten?
Welcher Film am Abend?|Horror|Komödie|Action|Romantik
Welche Rolle in einem Raubüberfall-Film?|Das Gehirn|Fluchtfahrer|Hacker|Wird als Erste Person erwischt
Was passiert bei Gesellschaftsspielen?|Muss gewinnen|Spaß zählt|Schummelt|Fragt dreimal nach den Regeln
Welche Serie wird immer wieder geschaut?|Comedy|Krimi|Anime|Reality-TV
Womit wird am liebsten gezockt?|Konsole|PC|Handy|Gar nicht
Welche Spiele am liebsten?|Shooter|Fußball und Sport|Aufbau und Minecraft|Rollenspiele
Was passiert beim Verlieren?|Sofort Revanche|Controller fliegt|Lachen|Es lag am Lag
Horrorfilm um Mitternacht?|Sehr gerne|Nur mit anderen|Mit Kissen vor dem Gesicht|Auf keinen Fall
Film oder Buch?|Film|Buch|Beides|Ich warte auf die Zusammenfassung
Welche Filmfigur?|Der Held|Der Bösewicht|Der lustige Freund|Der, der zuerst stirbt
Wer wählt den Film aus?|Ich|Die anderen|Abstimmung|Suche dauert länger als der Film
Was wird bei YouTube oder Twitch geschaut?|Gaming|Comedy|Wissen|Musik
Wie viele Folgen am Stück?|Eine|2 bis 3|Eine ganze Staffel|Bis zum Morgen
Welches Universum?|Marvel|Star Wars|Harry Potter|Herr der Ringe
Wer würde am ehesten im Kino einschlafen?
Wer würde am ehesten im Dschungelcamp landen?
Wer würde am ehesten in einer Quizshow gewinnen?
Wer würde am ehesten beim Horrorfilm laut schreien?
Wer würde am ehesten bei einem Brettspiel ausrasten?
Wer würde am ehesten beim Zocken die Maus durchs Zimmer werfen?
Wer würde am ehesten eine Serie an einem Tag komplett schauen?
Wer redet bei jedem Film dazwischen?
Wer ist der beste Zocker?
Wer ist der schlechteste Verlierer?
Wer spoilert am häufigsten?
Wer weint am ehesten bei einem Film?
Wer kann die meisten Filmzitate?
Wer würde am ehesten Streamer werden?
Wer würde am ehesten eine ganze Nacht durchzocken?
Wer würde im Horrorfilm als Letzte oder Letzter überleben?
Wer würde am ehesten bei einem Spiel schummeln?`],
  liebe: ["💘 Liebe", `Wie wird geflirtet?|Direkt|Mit Witzen|Mit Blicken|Aus Versehen gar nicht
Wer schreibt nach dem Date zuerst?|Sofort ich|Ich warte einen Tag|Die andere Person|Keiner, aus Stolz
Größter Abtörner?|Unhöflich zum Kellner|Ständig am Handy|Zu viel Parfüm|Kein Humor
Wer würde am ehesten nicht merken, dass gerade geflirtet wird?
Wer würde am ehesten nach dem ersten Date schon die Hochzeit planen?
Was ist beim ersten Date wichtig?|Humor|Aussehen|Gutes Gespräch|Gutes Essen
Bestes erstes Date?|Essen gehen|Kino|Spaziergang|Etwas Verrücktes
Wer schreibt zuerst?|Ich|Die andere Person|Nach drei Tagen Warten|Keiner, deshalb klappt es nie
Was ist am wichtigsten?|Humor|Treue|Aussehen|Gleiche Interessen
Wie romantisch auf einer Skala?|Kerzen und Rosen|Ein bisschen|Kaum|Döner teilen zählt
Wie lange dauert es bis zum Verlieben?|Fünf Minuten|Ein paar Wochen|Monate|Passiert nicht
Liebeskummer. Was hilft?|Freunde|Essen|Musik|Sport
Welches Geschenk zum Jahrestag?|Selbst gemacht|Schmuck|Gemeinsamer Ausflug|Vergessen
Traumhochzeit?|Riesig|Klein mit den Engsten|Spontan in Las Vegas|Keine
Wer würde am ehesten als Erste oder Erster heiraten?
Wer würde am ehesten zu spät zur eigenen Hochzeit kommen?
Wer ist am romantischsten?
Wer flirtet am besten?
Wer flirtet am schlechtesten, ohne es zu merken?
Wer gibt die besten Beziehungstipps?
Wer hört am wenigsten auf Beziehungstipps?
Wer würde am ehesten in Las Vegas heiraten?
Wer würde am ehesten beim ersten Date sein Portemonnaie vergessen?
Wer würde am ehesten seinen Schwarm aus Versehen anrufen?
Wer würde am ehesten merken, dass jemand flirtet, aber erst eine Woche später?`],
  reisen: ["✈️ Reisen", `Wie wird der Koffer gepackt?|Mit Liste, Tage vorher|Am Abend davor|Eine Stunde vor Abfahrt|Ohne Unterhosen
Fensterplatz oder Gang?|Fenster|Gang|Egal, Hauptsache schlafen|Freiwillig in der Mitte
Wer würde am ehesten sich trotz Handy-Navi verlaufen?
Wer würde am ehesten schon am ersten Urlaubstag Sonnenbrand bekommen?
Lieblingsplatz im Urlaub?|Strand|Berge|Großstadt|Am liebsten zu Hause
Welche Achterbahn?|Die höchste|Eine kleine|Nur zuschauen|Ich halte die Taschen
Wo wäre das Traumhaus?|Am Meer|In der Großstadt|Im Wald|Auf dem Dorf
Verirrt in einer fremden Stadt. Und jetzt?|Karte am Handy|Leute fragen|Einfach weiterlaufen|Freunde anrufen
Im Flugzeug: welcher Platz?|Fenster|Gang|Egal|Ich fliege nicht
Wie fährt man in den Urlaub?|Alles durchgeplant|Grob geplant|Spontan los|Die anderen planen
Wohin zuerst im Freizeitpark?|Größte Achterbahn|Wasserbahn|Essensstand|Geisterbahn
Traumziel?|USA|Japan|Griechenland|Malediven
Wie wird übernachtet?|Hotel|Ferienwohnung|Zelt|Bei Freunden
Wie voll ist der Koffer?|Nur das Nötigste|Genau richtig|Geht kaum zu|Drei Koffer
Wann wird gepackt?|Eine Woche vorher|Am Abend davor|Eine Stunde vorher|Das machen andere
Bestes Verkehrsmittel?|Auto|Bahn|Flugzeug|Fahrrad
Wann am Flughafen?|Vier Stunden vorher|Zwei Stunden vorher|Genau pünktlich|Letzter Aufruf
Was passiert am Strand?|Schwimmen|Schlafen|Volleyball|Meckern über den Sand
Welche Reise wäre am besten?|Roadtrip|Kreuzfahrt|Städtereise|Wandern
Im Ausland: Wie wird geredet?|Landessprache versuchen|Englisch|Mit Händen und Füßen|Lauter auf Deutsch
Wer würde am ehesten sich im eigenen Viertel verlaufen?
Wer würde am ehesten im Ausland leben?
Wer würde am ehesten alles stehen lassen und um die Welt reisen?
Wer würde am ehesten mit dem Navi in einen See fahren?
Wer würde am ehesten seinen Flug verpassen?
Wer würde am ehesten ohne Plan verreisen?
Wer würde am ehesten für immer auswandern?
Wer würde am ehesten seinen Pass vergessen?
Wer würde am ehesten im falschen Zug sitzen?
Wer würde auf der Rückbank als Erste oder Erster einschlafen?
Wer macht im Urlaub die meisten Fotos?
Wer hat den schwersten Koffer?
Wer ist der beste Reisepartner?`],
  schule: ["📚 Schule & Arbeit", `Gruppenarbeit. Welche Rolle?|Macht alles allein|Redet nur|Macht das Design|Steht nur auf dem Titelblatt
Abgabe ist morgen. Was jetzt?|Schon seit Wochen fertig|Nachtschicht|Um Verlängerung bitten|Welche Abgabe?
Lieblingsfach?|Sport|Kunst oder Musik|Mathe oder Naturwissenschaften|Pause
Wer würde am ehesten ein richtig strenger Lehrer werden?
Wer würde am ehesten mit der besten Ausrede davonkommen?
Welcher Schultyp?|Streber|Klassenclown|Schlafend in der letzten Reihe|Immer zu spät
Wann beginnt das Lernen für eine Prüfung?|Wochen vorher|Ein paar Tage vorher|Am Abend davor|Welche Prüfung?
Lieblingsfach in der Schule?|Sport|Mathe|Sprachen|Pause
Was wäre der Traumberuf?|Streamer|Chef der eigenen Firma|Etwas mit Reisen|Beruf? Lieber Lotto
Wie war oder ist man in der Schule?|Fleißig|Mit wenig Aufwand gut|Gerade so geschafft|Meistens krank
Wo saß man in der Klasse?|Ganz vorne|In der Mitte|Ganz hinten|Vor der Tür
Wie laufen Gruppenarbeiten?|Ich mache alles|Alle helfen mit|Ich lese vor|Ich mache das Deckblatt
Womit Geld verdienen?|Kreativ|Handwerk|Büro|Internet
Bester Arbeitsplatz?|Büro|Zu Hause|Draußen|Am Strand
Was tun bei Stress?|Durchziehen|Pause machen|Aufschieben|Panik
Chef oder Team?|Chef|Teamleitung|Teamplayer|Hauptsache Feierabend
Wie sahen die Hausaufgaben aus?|Immer gemacht|Im Bus gemacht|Abgeschrieben|Welche Hausaufgaben?
Wer würde am ehesten Chef von allen hier werden?
Wer würde am ehesten den Führerschein beim ersten Mal schaffen?
Wer würde am ehesten eine eigene Firma gründen?
Wer würde am ehesten in einer Prüfung improvisieren und trotzdem bestehen?
Wer würde am ehesten eine Rede halten, ohne vorbereitet zu sein?
Wer war der größte Streber?
Wer ist am schlausten?
Wer weiß immer alles besser?
Wer schiebt am meisten auf?
Wer würde am ehesten Millionär werden?
Wer würde am ehesten Lehrer oder Lehrerin werden?
Wer würde am ehesten im Meeting einschlafen?
Wer würde am ehesten am ersten Tag zu spät zur Arbeit kommen?
Wer würde am ehesten bei einer Präsentation einen Lachanfall bekommen?`],
  sport: ["⚽ Sport", `Wer würde am ehesten nach einer Niederlage beleidigt sein?
Wer würde am ehesten sich schon beim Aufwärmen verletzen?
Traumauto?|Sportwagen|Geländewagen|Elektroauto|Hauptsache, es fährt
Wie oft wird Sport gemacht?|Fast jeden Tag|Ein- bis zweimal pro Woche|Nur mit schlechtem Gewissen|Treppe zählt auch
Welcher Sport macht am meisten Spaß?|Fußball|Fitness|Schwimmen|Sport schauen
Fitnessstudio?|Mehrmals pro Woche|Ab und zu|Zahle nur den Beitrag|Nie
Welche Position beim Fußball?|Sturm|Abwehr|Tor|Bank
Treppe oder Aufzug?|Treppe|Aufzug|Kommt auf das Stockwerk an|Rolltreppe
Welcher Verein?|Bayern|Dortmund|Ein anderer|Fußball ist mir egal
Wie weit geht Joggen?|Über 10 Kilometer|5 Kilometer|Bis zur Ecke|Nur zum Bus
Olympia: welche Disziplin?|Sprint|Turnen|Bogenschießen|Couchsitzen
Bei welcher Extremsportart dabei?|Fallschirmspringen|Klettern|Surfen|Keine davon
Wer würde am ehesten einen Marathon laufen?
Wer ist am sportlichsten?
Wer ist am unsportlichsten?
Wer ist am stärksten?
Wer hat den größten Ehrgeiz?
Wer würde ein Wettrennen gewinnen?
Wer hat die beste Ausrede, um nicht zum Sport zu gehen?
Wer würde am ehesten bei einem Fußballspiel den Schiedsrichter anschreien?
Wer würde am ehesten Fallschirm springen?
Wer würde am ehesten nach fünf Minuten Joggen aufgeben?`],
  wasw: ["🤪 Was wäre, wenn", `Zombies greifen an. Was wird gemacht?|Kämpfen|Verstecken|Supermarkt sichern|Als Erstes gebissen
Ein Tag als Tier. Welches?|Adler|Katze|Delfin|Faultier
Wer würde am ehesten bei einer Zeitreise aus Versehen die Welt verändern?
Wer würde am ehesten als Superheld den Umhang in der Tür einklemmen?
Welche Superkraft?|Fliegen|Unsichtbar sein|Gedanken lesen|Zeit anhalten
Eine Million gewonnen. Was zuerst?|Reisen|Sparen und anlegen|Auto kaufen|Mit Freunden feiern
Zombie-Angriff! Was ist der Plan?|Kämpfen|Verstecken|Weglaufen|Als Erste Person gebissen werden
Einsame Insel. Was kommt mit?|Messer|Beste Freunde|Musik|Kiste voller Snacks
Zeitreise: wohin?|In die Zukunft|Ins Mittelalter|Zu den Dinosauriern|Zehn Jahre zurück
Welches Tier wäre man?|Löwe|Faultier|Affe|Katze
Einen Tag unsichtbar. Was passiert?|Freunde erschrecken|Leute belauschen|Gratis ins Kino|Endlich Ruhe
Ein Dino als Haustier. Welcher?|T-Rex|Flugsaurier|Langhals|Kleiner Raptor
Drei Wünsche frei. Der erste?|Geld|Gesundheit|Fliegen können|Mehr Wünsche
Welche Rolle auf einem Piratenschiff?|Kapitän|Steuermann|Koch|Papagei
Letzter Mensch auf der Welt. Was zuerst?|Supermarkt plündern|Schnelles Auto fahren|Schlafen|Weinen
Was für ein Star wäre man gern?|Popstar|Fußballstar|Schauspieler|Erfinder
Roboter im Haus. Was macht er?|Putzen|Kochen|Hausaufgaben|Mir Gesellschaft leisten
Bankraub: Was verrät einen?|Lachanfall|Handy klingelt|Zu langsam gelaufen|Selbst davon erzählt
Eine Woche tauschen mit wem?|Promi|Haustier|Bundeskanzler|Bestem Freund
Im Mittelalter wäre man …|Ritter|König oder Königin|Hofnarr|Bauer
Welche Naturgewalt?|Sturm|Vulkan|Lawine|Nieselregen
Alien landet im Garten. Und jetzt?|Hallo sagen|Filmen|Wegrennen|Grill anmachen
Wer würde am ehesten eine Million gewinnen und sie in einem Jahr ausgeben?
Wer würde am ehesten einen Zombie-Angriff überleben?
Wer würde am ehesten berühmt werden?
Wer würde am ehesten Präsident oder Präsidentin werden?
Wer würde am ehesten zum Mond fliegen?
Wer würde am ehesten in einer Verfolgungsjagd stolpern?
Wer würde auf einer einsamen Insel am längsten überleben?
Wer würde auf einer einsamen Insel zuerst durchdrehen?
Wer wäre der beste Superheld?
Wer wäre der beste Bösewicht?
Wer wäre der schlechteste Geheimagent?
Wer würde am ehesten mit einem Alien Freundschaft schließen?
Wer würde am ehesten eine Sekte gründen, aber nur aus Versehen?
Wer würde am ehesten im Lotto gewinnen und den Schein verlieren?
Wer würde am ehesten aus dem Gefängnis ausbrechen?
Wer würde am ehesten aus Versehen die Welt retten?
Wer würde am ehesten einen Weltrekord in etwas Sinnlosem aufstellen?`],
};
const THEMEN = Object.entries(T).map(([k, [n]]) => [k, n]), UEBER = [], EHER = [];
for (const [k, [, l]] of Object.entries(T)) for (const z of l.split("\n")) { const [q, ...o] = z.split("|"); if (o.length) UEBER.push({ q, o, k }); else EHER.push({ q, k }); }
module.exports = { THEMEN, UEBER, EHER };
