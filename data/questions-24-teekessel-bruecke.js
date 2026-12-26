// Neue Fragetypen: Teekesselchen (ein Wort, zwei Bedeutungen) und Wortbrücken (Haus-TÜR-Schloss).
// Zeile: Stufe|Richtig;auch richtig|Text
module.exports = (api) => [
...api.neu({ cat: "Sprache & Logik", t: "g", f: "teekessel", g: "teekessel", q: "Ein Wort, zwei Bedeutungen: $?" }, `
1|Bank|Sitzplatz im Park und Haus für Geld
1|Blatt|Teil vom Baum und Stück Papier
1|Maus|Kleines Nagetier und Computerzubehör
1|Schloss|Wohnsitz eines Königs und Verriegelung an der Tür
1|Birne|Süßes Obst und Leuchtmittel
1|Ball|Rundes Spielgerät und festlicher Tanzabend
1|Ring|Schmuck am Finger und Platz für Boxer
1|Hahn|Männliches Huhn und Teil vom Waschbecken
1|Strauß|Großer Laufvogel und Blumen in der Vase
1|Decke|Oberes Ende vom Zimmer und etwas zum Zudecken
1|Schlange|Kriechtier und wartende Menschen an der Kasse
1|Flügel|Großes Klavier und Körperteil vom Adler
1|Drache;Drachen|Feuerspeiendes Fabelwesen und Fluggerät an der Schnur
1|Tor|Treffer beim Fußball und große Einfahrt
1|Note|Zeichen für einen Ton und Bewertung in der Schule
1|Nagel|Metallstift für die Wand und Teil vom Finger
1|Krone|Kopfschmuck eines Königs und Zahnersatz
1|Pony|Kleines Pferd und Haare über der Stirn
1|Käfer|Insekt mit sechs Beinen und altes Kultauto
1|Hamburger|Belegtes Brötchen und Mensch aus Norddeutschland
1|Berliner|Gebäck mit Marmelade und Mensch aus der Hauptstadt
1|Brücke|Weg über den Fluss und Zahnersatz
1|Pilz|Waldgewächs mit Hut und Infektion am Fuß
1|Kohle|Schwarzes Brennmaterial und Umgangssprache für Geld
1|Welle|Bewegung im Meer und Form im Haar
1|Läufer|Schachfigur und Sportler beim Marathon
1|Turm|Schachfigur und hohes Bauwerk
1|Bauer|Schachfigur und Mensch mit Traktor
1|Dame|Schachfigur und höfliches Wort für eine Frau
2|Springer|Schachfigur und Sportler auf der Skischanze
1|Bock|Männliche Ziege und Turngerät
2|Barren|Turngerät und Goldstück im Tresor
1|Feder|Teil vom Vogel und Metallspirale in der Matratze
1|Pass|Ausweis für Reisen und Zuspiel beim Fußball
1|Karte|Speisenliste im Restaurant und Hilfe beim Wandern
1|Kette|Schmuck am Hals und Teil vom Fahrrad
2|Messe|Katholischer Gottesdienst und große Ausstellung
1|Schwamm|Meeresbewohner und Helfer beim Abwasch
2|Schuppen|Haut vom Fisch und kleines Holzgebäude im Garten
1|Kamm|Ding zum Frisieren und Kopfschmuck vom Hahn
1|Wurzel|Unterster Teil der Pflanze und Rechenzeichen
1|Fliege|Lästiges Insekt und Schleife am Hemdkragen
2|Raupe|Junger Schmetterling und Baustellenfahrzeug mit Ketten
2|Jaguar|Raubkatze und englische Automarke
2|Puma|Raubkatze und Sportmarke
1|Golf|Sport mit Schlägern und deutsches Automodell
1|Erde|Unser Planet und Inhalt vom Blumentopf
2|Stern|Leuchtpunkt am Nachthimmel und deutsche Zeitschrift
1|Spiegel|Glas im Badezimmer und deutsches Nachrichtenmagazin
1|Tafel|Schreibfläche im Klassenzimmer und Portion Schokolade
2|Riegel|Verschluss an der Tür und süßer Snack
2|Gericht|Essen auf dem Teller und Arbeitsplatz von Richtern
1|Zug|Fahrzeug auf Schienen und Aktion beim Schach
2|Bahn|Verkehrsmittel auf Schienen und Streifen im Schwimmbecken
2|Sohle|Unterseite vom Schuh und tiefste Stelle vom Tal
2|Absatz|Hinterer Teil vom Schuh und Abschnitt in einem Text
2|Zunge|Organ im Mund und Lasche im Schuh
1|Star|Singvogel und berühmter Mensch
2|Spion|Geheimagent und Guckloch in der Wohnungstür
2|Schalter|Knopf für das Licht und Platz für den Kundenkontakt in der Bank
2|Batterie|Stromspeicher und Reihe von Geschützen
1|Mutter|Frau mit Kind und Gegenstück zur Schraube
1|Schirm|Schutz gegen Regen und Bildfläche vom Fernseher
2|Ampel|Lichtzeichen an der Kreuzung und hängender Blumentopf
1|Scheibe|Glas im Fenster und Stück vom Brot
2|Linse|Kleine Hülsenfrucht und Glas in der Kamera
2|Kiefer|Nadelbaum und Knochen mit Zähnen
1|Kater|Männliche Katze und Folge von zu viel Alkohol
2|Bulle|Männliches Rind und unhöfliches Wort für Polizist
2|Leiter|Gerät zum Hochsteigen und Chef einer Abteilung
2|Mark|Alte deutsche Währung und Inneres vom Knochen
2|Pfund|Gewicht von 500 Gramm und britische Währung
2|Ton|Etwas zum Hören und Material zum Töpfern
2|Satz|Wörter mit Punkt am Ende und Abschnitt beim Tennis
2|Stamm|Dicker Teil vom Baum und Gruppe von Ureinwohnern
2|Stock|Gehhilfe aus Holz und Etage im Haus
2|Strom|Energie aus der Steckdose und sehr breiter Fluss
2|Tau|Wassertropfen am Morgen und dickes Seil
2|Taube|Vogel des Friedens und Frau ohne Gehör
2|Mühle|Gebäude zum Mahlen und Brettspiel
2|Anhänger|Schmuck an der Halskette und Wagen hinter dem Auto
2|Anlage|Musikgerät im Wohnzimmer und Datei an der E-Mail
2|Boxer|Kampfsportler und Hunderasse
2|Fingerhut|Schutz beim Nähen und giftige Blume
2|Löwenzahn|Gelbe Wiesenblume und Kindersendung mit Peter Lustig
2|Hexenschuss|Magischer Angriff und plötzlicher Rückenschmerz
2|Mandel|Nuss im Weihnachtsgebäck und Organ im Hals
2|Akt|Bild eines nackten Menschen und Teil vom Theaterstück
2|Rolle|Turnübung auf der Matte und Aufgabe eines Schauspielers
2|Matte|Unterlage beim Turnen und lange Haare
2|Kiwi|Grüne Frucht und Vogel aus Neuseeland
2|Rock|Kleidungsstück und Musikrichtung
2|Schale|Hülle der Banane und flaches Gefäß
2|Tasten;Taste|Teile vom Klavier und Teile der Tastatur
2|Absteiger|Verlierer der Bundesliga-Saison und Mensch auf dem Weg vom Berg
2|Bremse|Blutsaugendes Insekt und Pedal im Auto
2|Fuchs|Rotes Raubtier und braunes Pferd
2|Schimmel|Weißes Pferd und Belag auf altem Brot
2|Fächer|Handgerät für frische Luft und Unterrichtsthemen in der Schule
2|Hering|Speisefisch und Befestigung am Zelt
2|Horn|Blasinstrument und Waffe vom Nashorn
2|Kreuzung|Treffpunkt zweier Straßen und Mischung zweier Tierarten
1|Krebs|Tier mit Scheren und Sternzeichen im Juli
2|Lager|Raum für Waren und Zeltplatz von Pfadfindern
2|Pflaster|Schutz für eine Wunde und Straße aus Steinen
2|Presse|Alle Zeitungen zusammen und Gerät für Knoblauch
2|Rasen|Grüne Fläche im Garten und viel zu schnell fahren
2|Reif|Gefrorener Belag im Winter und bereit zum Ernten
1|Schild|Schutz eines Ritters und Verkehrszeichen
2|Steuer|Abgabe an den Staat und Lenkrad vom Schiff
2|Tank|Behälter für Benzin und englisches Wort für Panzer
2|Toast|Geröstetes Brot und Trinkspruch
2|Ausschlag|Rote Flecken auf der Haut und Bewegung vom Zeiger
2|Wanze|Insekt im Bett und verstecktes Abhörgerät
2|Wirtschaft|Kneipe im Dorf und Handel eines ganzen Landes
2|Atlas|Buch voller Landkarten und Titan mit dem Himmel auf den Schultern
2|Auflauf|Gericht aus dem Ofen und viele Menschen auf einem Haufen
2|Stollen|Weihnachtsgebäck und Gang im Bergwerk
1|Zelle|Raum im Gefängnis und kleinster Baustein des Körpers
1|Netz|Falle der Spinne und Handyempfang
2|Mast|Stange auf dem Segelschiff und Fütterung von Schweinen
2|Kapelle|Kleine Kirche und Musikgruppe mit Blasinstrumenten
2|Demo|Protestzug auf der Straße und kostenlose Testversion
2|Virus|Krankheitserreger und Computerschädling
2|Ader|Blutgefäß und Goldvorkommen im Berg
3|Tenor|Hohe Männerstimme und Kernaussage eines Textes
3|Kolben|Teil vom Motor und Fruchtstand vom Mais
3|Scholle|Plattfisch und Stück gefrorenes Wasser
3|Mine|Bergwerk und Inneres vom Kugelschreiber
3|Iris|Farbiger Teil vom Auge und Blume
3|Bau|Höhle vom Fuchs und Umgangssprache für Gefängnis
3|Umschlag|Hülle für einen Brief und nasses Tuch bei Fieber
3|Schlüssel|Zeichen am Anfang der Notenzeile und Öffner für die Tür
3|Kies|Kleine Steine und Umgangssprache für Geld
3|Moos|Weiche Pflanze am Waldboden und Umgangssprache für Geld
3|Kreide|Schreibgerät in der Schule und Erdzeitalter der Dinosaurier
3|Laster|Großes Fahrzeug und schlechte Angewohnheit
3|Pflege|Hilfe für alte Menschen und Creme für die Haut
3|Vorsatz|Guter Plan zu Neujahr und Absicht bei einer Straftat
3|Akte|Mappe im Büro und mehrere Abschnitte vom Theaterstück
3|Quelle|Ursprung vom Fluss und altes deutsches Versandhaus
3|Otto|Männlicher Vorname und Versandhaus aus Hamburg
3|Bienenstich|Kuchen mit Mandeln und schmerzhafte Insektenattacke
3|Kalter Hund|Kekskuchen mit Schokolade und frierendes Haustier
3|Lama|Kamel aus Südamerika und buddhistischer Lehrer
3|Mönch|Mann im Kloster und Berg neben dem Eiger
3|Morgen|Zeit nach dem Aufstehen und altes Flächenmaß
1|Fuß|Körperteil und altes Längenmaß
3|Elle|Knochen im Unterarm und altes Längenmaß
3|Speiche|Knochen im Unterarm und Teil vom Fahrradrad
3|Amboss|Werkzeug vom Schmied und Knöchelchen im Ohr
3|Hammer|Werkzeug und Gehörknöchelchen
3|Schnecke|Tier mit Haus und Teil vom Innenohr
3|Trommelfell|Bespannung vom Schlagzeug und Teil vom Ohr
3|Adamsapfel|Frucht aus dem Paradies und Knubbel am Männerhals
3|Hühnerauge|Sehorgan im Stall und schmerzhafte Stelle am Fuß
3|Gerstenkorn|Teil vom Getreide und Entzündung am Augenlid
3|Schwarzarbeit|Tätigkeit im Dunkeln und Job ohne Steuern
3|Blüte|Schönster Teil der Blume und gefälschter Geldschein
3|Zwicker|Mensch mit frechen Fingern und Brille ohne Bügel
3|Melone|Süße Sommerfrucht und runder Männerhut
3|Zylinder|Hoher Hut und Teil vom Motor
3|Kassette|Altes Band für Musik und Kästchen für Geld
3|Lösung|Antwort auf ein Rätsel und Flüssigkeit mit etwas darin
3|Bruch|Rechnung mit Zähler und Nenner und kaputter Knochen
3|Produkt|Ergebnis beim Malnehmen und Ware im Geschäft
3|Potenz|Rechnung mit Hochzahl und Kraft des Mannes
3|Winkel|Messbare Ecke in der Mathematik und Werkzeug vom Schreiner
3|Konto|Platz fürs Geld bei der Bank und Zugang im Internet
3|Maulwurf|Tier unter der Wiese und Spitzel im Geheimdienst
3|Ente|Schwimmvogel und falsche Zeitungsmeldung
3|Drossel|Singvogel und Bremse für den Motor
3|Büchse|Waffe des Jägers und Dose aus Blech
3|Hut|Kopfbedeckung und oberer Teil vom Pilz
3|Arm|Körperteil und ohne Geld
3|Kapital|Geld für eine Firma und Hauptwerk von Karl Marx
3|Lauf|Rennen im Stadion und Rohr der Pistole
3|Abzug|Hebel an der Pistole und Foto auf Papier
3|Auslöser|Knopf an der Kamera und Grund für ein Ereignis
4|Alt|Tiefe Frauenstimme und nicht mehr jung
4|Bass|Tiefe Männerstimme und großes Streichinstrument
4|Fuge|Musikstück von Bach und Spalt zwischen Fliesen
4|Triangel|Dreieckiges Musikinstrument und Riss in der Hose
4|Mangel|Fehlen von etwas und Gerät zum Glätten der Wäsche
4|Kippe|Abraumplatz für Müll und Umgangssprache für Zigarette
4|Kurzschluss|Panne in der Leitung und unüberlegte Reaktion
4|Stab|Gerät des Dirigenten und Ding beim Staffellauf
4|Niete|Los ohne Gewinn und Metallstift an der Jeans
4|Börse|Handelsplatz für Aktien und Geldbeutel
4|Fall|Dativ in der Grammatik und Arbeit für Sherlock Holmes
4|Artikel|Begleiter vom Hauptwort und Text in der Zeitung
4|Kolumne|Spalte im Druck und regelmäßiger Text eines Autors
4|Verband|Binde um die Wunde und Zusammenschluss von Vereinen
4|Verkehr|Autos auf der Straße und intime Begegnung
4|Schwarzfahrer|Mensch ohne Ticket und Autofahrer in Trauerkleidung
4|Rezept|Zettel vom Arzt und Anleitung zum Kochen
4|Ballen|Teil vom Fuß und gepresstes Heu
4|Hacke|Hinterer Fußteil und Gartenwerkzeug
4|Sprosse|Tritt der Leiter und keimendes Gemüse im Salat
4|Lichtung|Freie Stelle im Wald und Gedicht von Ernst Jandl
4|Krähenfüße|Falten am Auge und Spuren eines schwarzen Vogels
4|Sturm|Starker Wind und Angriff einer Fußballmannschaft
4|Föhn|Warmer Wind in den Alpen und Gerät für nasse Haare
4|Front|Kampflinie im Krieg und Grenze von Luftmassen beim Wetter
4|Hoch|Schönwettergebiet und Gegenteil von tief
4|Taube Nuss|Kern ohne Inhalt und Schimpfwort für einen Versager
4|Orden|Auszeichnung an der Brust und Gemeinschaft von Nonnen
4|Futter|Nahrung für Tiere und Innenstoff der Jacke
4|Zoll|Kontrolle an der Grenze und Maß für Bildschirme
4|Muschel|Schalentier im Meer und Teil vom alten Telefonhörer
4|Koralle|Bewohner vom Riff und roter Schmuckstein
4|Perle|Schatz der Auster und Kosewort für die Freundin im Ruhrpott
4|Rubin|Roter Edelstein und Vorname vom Regisseur Rick
4|Platte|Schallträger aus Vinyl und Hochhaus der DDR
4|Libero|Freier Abwehrspieler und Annahmespezialist beim Volleyball
4|Eckball;Ecke|Standardsituation beim Fußball und Treffpunkt zweier Wände
4|Abseits|Regelverstoß beim Fußball und einsamer Ort
4|Schwalbe|Zugvogel und vorgetäuschtes Foul
4|Trabant|Kleinwagen der DDR und Begleiter eines Planeten
4|Wartburg|Auto aus Eisenach und Luthers Versteck
4|Isolation|Schutz gegen Kälte und Einsamkeit
4|Kreislauf|Weg des Blutes und immer gleiche Wiederholung
5|Kanzel|Predigtplatz in der Kirche und Pilotenkabine
5|Schiff|Fahrzeug auf dem Meer und Innenraum einer Kirche
5|Chor|Altarraum einer Kirche und Gruppe von Sängern
5|Heide|Landschaft bei Lüneburg und Mensch ohne christlichen Glauben
5|Pi|Kreiszahl und Schiffbrüchiger mit einem Tiger
5|Lot|Gewicht zum Ausrichten von Mauern und biblischer Mann mit Salzfrau
5|Krater|Loch auf dem Mond und Öffnung vom Vulkan
5|Horst|Männlicher Vorname und Nest vom Adler
5|Kauz|Eulenvogel und seltsamer Mensch
5|Laube|Gartenhäuschen und kleiner Süßwasserfisch
5|Pott|Umgangssprache für Ruhrgebiet und Pokal
5|Marder|Kabelbeißer im Motorraum und deutscher Schützenpanzer
5|Leopard|Gefleckte Raubkatze und deutscher Kampfpanzer
5|Admiral|Höchster Offizier der Marine und Schmetterling
5|Zitronenfalter|Gelber Frühlingsbote und jemand, der angeblich Früchte knickt
5|Pfauenauge|Schmetterling und Muster auf einem Prachtvogel
5|Kaiserschnitt|Geburt per Operation und Frisur eines Herrschers
5|Bischofsmütze|Kopfschmuck eines Geistlichen und Kaktusart
5|Eselsohr|Geknickte Buchseite und Körperteil vom Grautier
5|Eselsbrücke|Merkhilfe und Bauwerk für Grautiere
5|Fettnäpfchen|Ort für peinliche Tritte und Schmierbehälter im Bauernhaus
5|Oberlicht|Fenster über der Tür und Beleuchtung beim Film
5|Parkett|Teurer Holzboden und vordere Plätze im Theater
5|Rang|Dienstgrad beim Militär und Balkonplatz im Theater
5|Loge|Bester Platz im Theater und Treffpunkt der Freimaurer
5|Gondel|Boot in Venedig und Kabine der Seilbahn
5|Korb|Ziel beim Basketball und Abfuhr beim Flirten
5|Rappen|Schwarze Pferde und Schweizer Kleingeld
5|Kuna|Frühere Währung Kroatiens und dort das Wort für Marder
5|Real|Währung Brasiliens und Königsklub aus Madrid
5|Rand|Währung Südafrikas und äußerste Kante
5|Won|Währung in Korea und englisch für gewann
5|Python|Würgeschlange und Programmiersprache
5|Java|Insel in Indonesien und Programmiersprache
5|Cookie|Amerikanischer Keks und kleine Datei im Browser
5|Quarz|Uhrwerk-Taktgeber und häufiges Mineral
5|Merkur|Kleinster Planet und römischer Götterbote
5|Saturn|Planet mit Ringen und Elektronikkette
5|Orion|Sternbild mit Gürtel und Jäger der griechischen Sage
5|Kasseler;Kassler|Gepökeltes Schweinefleisch und Mensch aus Nordhessen
5|Thüringer|Bekannte Rostbratwurst und Mensch aus Erfurt
5|Amerikaner|Rundes Gebäck mit Zuckerguss und Mensch aus Texas
5|Pariser|Mensch von der Seine und altes Wort für Kondom
5|Römer|Weinglas mit dickem Stiel und Untertan Cäsars
5|Florentiner|Mandelgebäck und Mensch aus der Toskana
5|Lyoner|Fleischwurst und Mensch aus Südfrankreich
5|Emmentaler|Käse mit Löchern und Mensch aus einem Schweizer Tal
5|Wiener|Lange Brühwurst und Mensch von der Donau
`),
...api.neu({ cat: "Sprache & Logik", t: "m", f: "bruecke", g: "bruecke", q: "Welches Wort passt zwischen $?" }, `
1|Tür|Haus+Schloss
1|Schuh|Hand+Größe
1|Baum|Tannen+Haus
1|Ball|Fuß+Spiel
1|Regen|Dauer+Schirm
1|Schnee|Neu+Mann
1|Zahn|Milch+Arzt
1|Wasser|Mineral+Fall
1|Sonne;Sonnen|Abend+Schein
1|Brot|Schwarz+Korb
1|Kuchen|Apfel+Gabel
1|Buch|Koch+Laden
1|Schrank|Kühl+Wand
1|Garten|Kinder+Zwerg
1|Finger|Zeige+Nagel
1|Stern;Sterne;Sternen|Abend+Himmel
1|Kopf|Brumm+Hörer
1|Auto|Renn+Bahn
1|Ei;Eier|Oster+Becher
1|Bett|Hoch+Decke
1|Tisch|Schreib+Tennis
1|Uhr|Armband+Zeit
1|Zimmer|Wohn+Pflanze
1|Glas|Wein+Scheibe
1|Stein|Edel+Bruch
1|Spiel|Brett+Platz
1|Flug|Rund+Hafen
1|Nacht|Mitter+Hemd
1|Eis|Speise+Bär
1|Butter|Kräuter+Brot
1|Meer|Mittel+Schweinchen
1|Hund|Schäfer+Futter
1|Hand|Vor+Tuch
1|Fahrer|Bei+Sitz
1|Rad|Fahr+Weg
1|Feuer|Lager+Wehr
1|Ohr|Esels+Ring
1|Apfel|Aug+Mus
1|Zeit|Frei+Reise
2|Brücke;Brücken|Zug+Tag
1|Stuhl|Roll+Bein
1|Schule;Schul|Grund+Hof
1|Tasche;Taschen|Hosen+Lampe
2|Land|Aus+Karte
2|Fisch|Gold+Stäbchen
1|Wein|Rot+Glas
1|Käse|Streich+Kuchen
2|Salz|Meer+Wasser
1|Nuss|Hasel+Knacker
2|Zucker|Puder+Watte
2|Karten|Spiel+Haus
1|Bank|Sand+Räuber
2|Wort|Pass+Schatz
1|Geld|Taschen+Beutel
2|Kasse;Kassen|Kranken+Zettel
2|Straße;Straßen|Haupt+Bahn
2|Segel|Groß+Boot
2|Wind|Rücken+Mühle
2|Mühle;Mühlen|Kaffee+Rad
2|Kohle;Kohlen|Holz+Grill
2|Rose;Rosen|Heck+Kohl
1|Milch|Butter+Zahn
1|Vogel|Paradies+Scheuche
2|Katze;Katzen|Haus+Klo
1|Pferd;Pferde|Nil+Rennen
1|Bär;Bären|Wasch+Hunger
2|Affe;Affen|Lack+Theater
2|Löwe;Löwen|See+Zahn
2|Frosch|Knall+König
2|Biene;Bienen|Honig+Stich
1|Spinne;Spinnen|Kreuz+Netz
2|Schlange;Schlangen|Klapper+Leder
2|Hahn;Hahnen|Wasser+Fuß
1|Fliege;Fliegen|Eintags+Pilz
1|Nase;Nasen|Schnaps+Loch
2|Auge;Augen|Hühner+Blick
1|Herz|Lebkuchen+Klopfen
2|Blut|Voll+Druck
1|Fuß|Platt+Pilz
2|Arm|Unter+Band
1|Kette;Ketten|Hals+Säge
2|Gürtel|Sicherheits+Tier
1|Knopf|Hosen+Loch
1|Nadel|Steck+Baum
2|Bad;Bade|Schwimm+Wanne
2|Keller|Wein+Assel
2|König;Königs|Schützen+Kobra
2|Ritter|Raub+Rüstung
2|Schwert|Laser+Fisch
1|Schild|Verkehrs+Kröte
2|Eisen|Bügel+Bahn
2|Kabel|Lade+Salat
2|Ton|Ober+Leiter
2|Trommel|Wasch+Fell
2|Pfeife;Pfeifen|Triller+Reiniger
1|Tor|Eigen+Wart
2|Punkt|Treff+Richter
1|Haus|Kranken+Tier
2|Feld|Mais+Weg
2|Gabel|Heu+Stapler
1|Zug|An+Vogel
3|Gang|Ein+Schaltung
3|Fall|Wasser+Schirm
3|Griff|Tür+Brett
3|Mond|Voll+Landung
3|Wolke;Wolken|Gewitter+Kratzer
3|Donner|Theater+Wetter
3|Blitz|Kugel+Ableiter
3|Flut|Spring+Licht
3|Geist;Geister|Quäl+Fahrer
3|Hexe;Hexen|Kräuter+Schuss
3|Füller|Lücken+Patrone
3|Leine;Leinen|Hunde+Tuch
3|Schleife;Schleifen|Warte+Band
3|Gummi|Kau+Ente
3|Tonne;Tonnen|Regen+Gewölbe
3|Fass|Bier+Brause
3|Schaum|Bade+Wein
3|Rakete;Raketen|Silvester+Start
3|Anker|Rettungs+Platz
3|Ruder|Seiten+Boot
3|Matrose;Matrosen|Leicht+Anzug
3|Perle;Perlen|Glas+Taucher
3|Quiz|Pub+Show
3|Zoll|Einfuhr+Stock
3|Maß|Augen+Band
3|Haut|Gänse+Farbe
3|Pille;Pillen|Schlaf+Dreher
3|Gift|Ratten+Schlange
3|Rücken|Hand+Schmerzen
3|Gelenk|Hand+Bus
3|Schlüssel|Noten+Loch
3|Schraube;Schrauben|Schiffs+Zieher
3|Spur|Überhol+Rille
4|Wechsel|Reifen+Geld
4|Schatten|Lid+Boxen
4|Angst|Platz+Hase
4|Mut|Über+Probe
4|Glück;Glücks|Un+Pilz
4|Liebe;Liebes|Tier+Kummer
4|Vater|Stief+Unser
4|Mutter|Groß+Mal
4|Sprache;Sprach|Fremd+Kurs
4|Ruf|Bereitschafts+Mord
4|Flöte;Flöten|Quer+Kessel
4|Kessel|Heiz+Flicker
4|Pauke;Pauken|Kessel+Schlag
4|Laus|Blatt+Bub
4|Floh|Wasser+Markt
4|Fuchs|Polar+Schwanz
4|Eule;Eulen|Schleier+Spiegel
4|Rabe;Raben|Kolk+Mutter
4|Wal|Pott+Fang
4|Haifisch;Hai|Katzen+Flosse
4|Schnecke;Schnecken|Weinberg+Tempo
4|Speck|Bauch+Gürtel
4|Lorbeer|Kirsch+Blatt
4|Erbse;Erbsen|Kicher+Zähler
4|Bohne;Bohnen|Kaffee+Stange
4|Stange;Stangen|Eisen+Spargel
4|Waffel|Eis+Eisen
4|Korken|Champagner+Zieher
4|Rausch|Voll+Gift
4|Gewicht|Gleich+Heber
4|Wert|Mehr+Papier
4|Grenze;Grenz|Schmerz+Übergang
4|Mine;Minen|Tret+Feld
4|Fracht|Luft+Brief
4|Pfand|Flaschen+Haus
4|Börse;Börsen|Geld+Crash
4|Säule;Säulen|Litfaß+Halle
4|Kuppel|Reichstags+Show
4|Kelch|Blüten+Blatt
4|Huhn;Hühner|Reb+Auge
4|Schiefer|Öl+Tafel
4|Marmor|Carrara+Kuchen
4|Quarz|Rosen+Uhr
4|Zeug|Flug+Haus
4|Amt;Amts|Finanz+Schimmel
4|Eid|Mein+Genosse
4|Bund;Bundes|Schlüssel+Tag
4|Mal|Denk+Stift
4|Stift|Blei+Zahn
4|Kamm|Hahnen+Molch
4|Locke;Locken|Haar+Wickler
4|Schau|Nabel+Fenster
4|Winkel|Spitz+Messer
4|Kreis|Teufels+Säge
4|Bote;Boten|Eil+Stoff
4|Reigen|Ringel+Tanz
4|Rand|Teller+Gruppe
4|Stille|Funk+Post
4|Zeuge;Zeugen|Trau+Aussage
4|Wunder|Wirtschafts+Kerze
4|Gebet;Gebets|Tisch+Mühle
`.replace(/\|([^|+\n]+)\+([^|\n]+)/g, "|„$1“ und „$2“")),
];
