// Neue Fragetypen: „Welches Jahr war das?“ (zwei Ereignisse), „Was bin ich?“ (Dinge, Tiere, Pflanzen, Essen) und Zahlen-Mix.
module.exports = (api) => [
...api.neu({ cat: "Geschichte", t: "y", f: "jahr-gesucht", q: "Welches Jahr war das? $" }, `
1|1989|Die Mauer fällt, und in Peking rollen Panzer auf den Platz.|1985;1991;1987
1|1969|Mondlandung und Woodstock.|1965;1972;1959
1|2001|Anschläge in New York am 11. September.|1999;2003;2005
1|2020|Corona-Lockdown, und Toilettenpapier ist ausverkauft.|2018;2022;2016
2|2014|Deutschland schlägt Brasilien 7:1, Conchita Wurst gewinnt den ESC.|2012;2016;2018
2|2010|Lena gewinnt den ESC, und Vuvuzelas nerven bei der WM.|2008;2012;2006
2|2002|Der Euro kommt ins Portemonnaie, und an der Elbe ist Jahrhundertflut.|1999;2004;2006
2|1997|Prinzessin Diana stirbt, „Titanic“ kommt in die US-Kinos.|1995;2000;1993
2|1986|Tschernobyl explodiert, und Maradona trifft mit der Hand.|1982;1990;1984
2|1974|Deutschland wird im eigenen Land Weltmeister, Kanzler Brandt tritt zurück.|1970;1978;1972
2|1972|Olympia in München und das Attentat auf israelische Sportler.|1968;1976;1980
2|1963|Kennedy wird erschossen, die Bundesliga startet.|1960;1966;1968
2|1954|Das Wunder von Bern.|1950;1958;1949
2|1939|Deutschland überfällt Polen.|1936;1941;1933
2|1914|Attentat in Sarajevo und Beginn des Ersten Weltkriegs.|1910;1918;1912
2|1918|Der Kaiser dankt ab, der Erste Weltkrieg endet.|1914;1921;1916
2|1912|Die Titanic sinkt.|1905;1918;1922
2|1789|Sturm auf die Bastille.|1776;1812;1848
2|2016|Großbritannien stimmt für den Brexit, Island jubelt bei der EM mit „Huh“.|2014;2018;2020
2|2011|Fukushima, und Prinz William heiratet Kate.|2009;2013;2015
2|2005|Joseph Ratzinger wird Papst, Angela Merkel wird Kanzlerin.|2003;2007;2001
2|2022|Russland überfällt die Ukraine, die Queen stirbt.|2020;2021;2023
2|2021|Olaf Scholz wird Kanzler, Flut im Ahrtal.|2019;2020;2023
2|2024|Heim-EM in Deutschland und Olympia in Paris.|2022;2023;2025
3|1999|Totale Sonnenfinsternis über Süddeutschland.|1996;2001;2003
3|2009|Michael Jackson stirbt, Obama zieht ins Weiße Haus.|2007;2011;2005
3|1994|Mandela wird Präsident, Kurt Cobain stirbt.|1991;1996;1998
3|1977|Elvis stirbt, „Star Wars“ startet, Deutscher Herbst.|1973;1980;1975
3|1980|John Lennon wird erschossen, das Oktoberfest-Attentat erschüttert München.|1977;1983;1985
3|1968|Studentenproteste, und Martin Luther King wird ermordet.|1965;1971;1974
3|1923|Hyperinflation: Ein Brot kostet Milliarden.|1918;1929;1933
3|1929|Börsenkrach an der Wall Street.|1923;1935;1919
3|1517|Luther veröffentlicht seine 95 Thesen.|1492;1555;1618
3|1815|Napoleon verliert bei Waterloo.|1789;1805;1830
4|1848|Märzrevolution und Paulskirche.|1830;1871;1815
4|1957|Sputnik fliegt, und die Römischen Verträge werden unterschrieben.|1952;1961;1964
4|1776|Unabhängigkeitserklärung der USA.|1789;1756;1812
4|1066|Schlacht bei Hastings.|988;1190;1215
4|1956|Ungarischer Volksaufstand und Suezkrise.|1951;1960;1948
5|1215|Der englische König unterschreibt die Magna Carta.|1066;1291;1348
5|1666|Großer Brand von London.|1588;1702;1755
5|1291|Sagenhafter Rütlischwur in der Schweiz.|1066;1386;1499
5|1806|Ende des Heiligen Römischen Reichs.|1789;1815;1848
`),
...api.neu({ cat: "Natur & Tiere", t: "A", f: "was-tier", g: "was-tier", q: "Welches Tier bin ich? $" }, `
1|Igel|Ich rolle mich zur stacheligen Kugel und schlafe im Laubhaufen.
1|Chamäleon|Ich wechsle die Farbe und schaue mit jedem Auge woanders hin.
1|Pinguin|Ich trage Frack, watschle und fliege nur unter Wasser.
1|Biene;Honigbiene|Ich tanze meinen Kolleginnen vor, wo die Blüten stehen.
1|Faultier|Ich hänge kopfüber im Baum und habe es nie eilig.
1|Spinne;Kreuzspinne|Ich habe acht Beine und warte im selbst gebauten Netz.
1|Maulwurf|Ich bin fast blind und mache Gärtner mit Hügeln wütend.
2|Specht;Buntspecht|Ich klopfe mit dem Kopf gegen Bäume und bekomme keine Kopfschmerzen.
2|Biber|Ich fälle Bäume mit den Zähnen und baue Dämme.
2|Waschbär|Ich trage eine Maske, plündere Mülltonnen und kam aus Amerika nach Kassel.
2|Flamingo|Ich stehe auf einem Bein und bin vom Futter rosa.
2|Seepferdchen|Bei uns bekommt der Vater die Babys.
2|Qualle|Ich bestehe fast nur aus Wasser und kann im Meer brennen.
1|Fledermaus|Ich fliege nachts, schlafe kopfüber und sehe mit den Ohren.
1|Schildkröte|Ich trage mein Haus herum und werde oft über 100.
2|Nilpferd;Flusspferd|Ich sehe gemütlich aus und bin in Afrika sehr gefährlich.
2|Stinktier;Skunk|Ich drehe mich um, hebe den Schwanz, und alle rennen weg.
2|Kolibri|Ich schwebe vor Blüten und wiege nur wenige Gramm.
1|Eichhörnchen|Ich vergrabe Nüsse und vergesse, wo.
2|Vogelspinne|Ich bin haarig, habe acht Beine und werde auch als Haustier gehalten.
2|Laubfrosch;Frosch|Ich bin grün, klettere und sage angeblich das Wetter voraus.
2|Zecke|Ich warte im hohen Gras und übertrage Borreliose.
2|Holzwurm|Ich nage kleine Löcher in Omas Schrank.
2|Hausstaubmilbe;Milbe|Ich lebe unsichtbar in deiner Matratze.
1|Pfau|Ich schlage ein Rad mit vielen Augen.
3|Elster|Ich bin schwarz-weiß und gelte zu Unrecht als Schmuckdiebin.
3|Piranha|Ich bin klein, habe scharfe Zähne und lebe im Amazonas.
3|Zitteraal|Ich lebe in Südamerika und verteile Stromschläge.
3|Kugelfisch|Ich blase mich auf und bin in Japan eine riskante Delikatesse.
3|Clownfisch|Ich bin orange-weiß und wohne in einer Seeanemone.
3|Erdmännchen|Ich stehe aufrecht Wache in der Kalahari.
3|Skorpion|Ich trage Scheren vorn und Gift hinten.
3|Gottesanbeterin|Ich halte die Vorderbeine wie zum Gebet und fresse manchmal den Partner.
3|Ameise;Blattschneiderameise|Ich trage ein Vielfaches meines Gewichts und lebe im Staat.
3|Regenwurm|Ich lockere den Boden und habe weder Augen noch Beine.
3|Uhu|Ich bin die größte Eule Europas.
4|Okapi|Ich sehe hinten wie ein Zebra aus, bin aber mit der Giraffe verwandt.
4|Tapir|Ich habe einen kurzen Rüssel und sehe aus wie Schwein und Ameisenbär zusammen.
4|Gürteltier|Ich trage in Amerika einen Panzer und kann mich teils zur Kugel rollen.
4|Narwal|Ich trage einen langen gedrehten Zahn und lebe in der Arktis.
4|Nacktmull|Ich bin fast haarlos, lebe unter der Erde und spüre kaum Schmerz.
4|Axolotl|Ich bleibe mein Leben lang Larve und lasse Beine nachwachsen.
4|Vielfraß|Ich bin ein nordischer Marder und heiße, als würde ich zu viel essen.
5|Fossa|Ich bin das größte Raubtier Madagaskars.
5|Quastenflosser|Ich galt als ausgestorben, bis mich 1938 ein Fischer aus dem Meer zog.
5|Bärtierchen|Ich bin winzig, überlebe Hitze, Frost und sogar das Weltall.
5|Schuppentier;Pangolin|Ich trage Hornschuppen und bin das meistgeschmuggelte Säugetier.
5|Leierschwanz|Ich bin ein australischer Vogel und ahme sogar Kettensägen nach.
5|Eissturmvogel|Ich brüte auf Helgoland und spucke Feinden stinkendes Öl entgegen.
`),
...api.neu({ cat: "Sprache & Logik", t: "d", f: "was-ding", g: "was-ding", q: "Welcher Gegenstand bin ich? $" }, `
1|Regenschirm|Man spannt mich auf, wenn es nass wird, und vergisst mich in der Bahn.
1|Wecker|Alle hassen mich morgens und schlagen mir auf den Kopf.
1|Zahnbürste|Ich komme morgens und abends in deinen Mund.
1|Fernbedienung|Ich liege immer in der Sofaritze, wenn man mich braucht.
1|Kühlschrank|In mir brennt Licht, sobald man mich öffnet, und mir ist kalt.
1|Schlüssel;Haustürschlüssel|Ohne mich stehst du vor deiner eigenen Tür.
1|Spiegel|Ich zeige dir jeden Tag dein Gesicht.
1|Kopfkissen;Kissen|Ich liege nachts unter deinem Kopf.
1|Staubsauger|Ich fresse Krümel, bin laut, und Katzen hassen mich.
1|Bügeleisen|Ich bin heiß und mache Hemden glatt.
2|Korkenzieher|Ich drehe mich in Flaschenhälse hinein.
2|Büroklammer|Ich bin aus gebogenem Draht und halte Papier zusammen.
2|Reißverschluss|Meine Zähne greifen ineinander und klemmen gern an der Jacke.
1|Einkaufswagen|Du steckst mir einen Euro hinein und schiebst mich durch den Laden.
2|Briefkasten|Ich bin gelb und werde täglich geleert.
2|Rolltreppe|Rechts stehen, links gehen: So benutzt man mich.
1|Fahrstuhl;Aufzug;Lift|In mir schweigen alle und schauen auf die Zahlen.
2|Blitzer|Ich mache Fotos von Autofahrern, die keiner haben will.
2|Parkuhr;Parkscheinautomat|Ich will Kleingeld, sonst bekommst du einen Zettel an die Scheibe.
2|Gießkanne|Ich habe einen langen Hals mit Brause und stehe auf dem Friedhof.
2|Wäscheklammer|Ich kneife nasse Socken an die Leine.
2|Sanduhr|Bei mir rinnt die Zeit wirklich durch.
2|Lupe|Ich mache Kleines groß und gehöre zu jedem Detektiv.
1|Kompass|Meine Nadel zeigt immer nach Norden.
2|Schneebesen|Ich schlage Sahne, fege aber keine Straße.
2|Nudelholz|Ich rolle Teig aus und werde im Witz von wütenden Ehefrauen geschwungen.
2|Taschenrechner|Ich rechne, und Schüler tippen in mich Wörter ein, die man kopfüber liest.
1|Radiergummi|Ich lösche Fehler und werde dabei immer kleiner.
2|Tacker|Ich verbinde Blätter mit einem Klick und kleinen Metallklammern.
2|Pinnwand|In mir stecken Nadeln, Zettel und Postkarten.
2|Thermoskanne|Ich halte Tee auf dem Wanderweg heiß.
2|Wärmflasche|Man füllt mich mit heißem Wasser und nimmt mich mit ins Bett.
1|Feuerlöscher|Ich hänge rot an der Wand und hoffe, dass man mich nie braucht.
2|Warndreieck|Ich liege im Kofferraum und stehe bei einer Panne auf der Straße.
2|Lichterkette|Ich leuchte im Dezember und bin jedes Jahr verknotet.
1|Kaugummi|Man zerbeißt mich lange und klebt mich leider unter Tische.
3|Metronom|Ich ticke hin und her, damit Musiker im Takt bleiben.
3|Stimmgabel|Ich habe zwei Zinken und gebe den Ton A vor.
3|Stethoskop|Ich hänge um den Hals von Ärzten und höre dein Herz.
3|Wasserwaage|In mir schwimmt eine Luftblase und zeigt, ob etwas gerade ist.
3|Periskop;Sehrohr|Ich schaue aus dem Wasser, während das Boot unten bleibt.
3|Defibrillator|Ich hänge in U-Bahnhöfen und bringe Herzen mit Strom in den Takt.
3|Bumerang|Man wirft mich weg, und ich komme zurück.
3|Zauberwürfel;Rubik’s Cube|Ich habe sechs Farben und mache Ungeduldige verrückt.
3|Kaleidoskop|Man dreht mich vor dem Auge und sieht bunte Muster.
3|Diabolo|Ich bin eine Doppelkegel-Spule und tanze auf einer Schnur.
4|Flugschreiber;Blackbox;Black Box|Ich bin orange, obwohl mein Name schwarz verspricht, und fliege mit.
4|Theremin|Ich bin ein Instrument, das man spielt, ohne es zu berühren.
4|Litfaßsäule|Ich bin rund, stehe am Gehweg und trage Plakate.
4|Paternoster|Ich bin ein Aufzug ohne Türen, der nie anhält.
5|Astrolabium|Mit mir maßen Seefahrer früher den Stand der Sterne.
5|Sextant|Mit mir misst man auf See den Winkel zwischen Sonne und Horizont.
5|Rosetta-Stein;Stein von Rosetta;Rosettastein|Ich trage drei Schriften und half, Hieroglyphen zu entziffern.
5|Rechenschieber|Ich half Ingenieuren beim Multiplizieren, bevor es Taschenrechner gab.
`),
...api.neu({ cat: "Essen & Trinken", t: "T", f: "was-essen", g: "was-essen", q: "Welches Essen ist gemeint? $" }, `
1|Pizza|Runder Fladen mit Tomate und Käse, kommt im Karton nach Hause.
1|Döner;Döner Kebab|Fleisch vom Spieß im Fladenbrot, mit alles und scharf.
1|Pommes;Pommes frites|Frittierte Stäbchen, rot-weiß bestellt.
1|Spiegelei|Es brutzelt in der Pfanne und hat ein gelbes Auge.
1|Currywurst|Imbiss-Klassiker in Scheiben mit roter Soße, in Berlin erfunden.
2|Kaiserschmarrn;Kaiserschmarren|Zerrissener Pfannkuchen aus Österreich mit Zwetschgenröster.
1|Tiramisu|Löffelbiskuit, Mascarpone, Espresso und Kakao.
1|Lasagne|Teigplatten, Hackfleisch und Béchamel in Schichten.
1|Käsefondue;Fondue|Schweizer tunken Brotstücke an langen Gabeln.
1|Raclette|Zu Silvester brutzeln alle ihr eigenes Pfännchen.
2|Guacamole|Grüner Dip aus zerdrückter Avocado.
2|Labskaus|Rosa Seemannsbrei mit Rote Bete, Spiegelei und Rollmops.
2|Königsberger Klopse|Fleischbällchen in weißer Soße mit Kapern.
2|Maultaschen|Schwäbische Teigtaschen, die Fleisch vor dem lieben Gott versteckten.
2|Käsespätzle;Kässpätzle|Schwäbische Nudeln mit viel Käse und Röstzwiebeln.
2|Himmel und Erde;Himmel und Ääd|Rheinisches Gericht aus Äpfeln, Kartoffeln und Blutwurst.
2|Weißwurst|Münchner Spezialität, die das Zwölfuhrläuten nicht hören soll.
2|Falafel|Frittierte Bällchen aus Kichererbsen.
1|Zaziki;Tzatziki|Joghurt, Gurke und so viel Knoblauch, dass man danach allein ist.
2|Rote Grütze|Norddeutscher Nachtisch aus Beeren mit Vanillesoße.
2|Schwarzwälder Kirschtorte|Sahne, Schokolade, Kirschen und Kirschwasser.
2|Bienenstich|Hefekuchen mit Mandeldecke und Cremefüllung.
1|Popcorn|Körner, die im Topf explodieren und ins Kino gehören.
1|Zuckerwatte|Rosa Wolke am Stiel vom Jahrmarkt.
2|Waldorfsalat|Sellerie, Äpfel, Walnüsse, benannt nach einem Hotel.
2|Caesar Salad;Cäsarsalat;Caesar-Salat|Römersalat mit Croutons, Parmesan und Sardellendressing.
2|Risotto|Italienischer Reis, den man lange rühren muss.
1|Gulasch|Ungarischer Eintopf mit Rindfleisch und Paprika.
2|Zürcher Geschnetzeltes|Kalbfleisch in Rahmsoße mit Rösti.
3|Ratatouille|Französisches Schmorgemüse aus Aubergine, Zucchini und Paprika.
3|Paella|Safranreis aus der großen flachen Pfanne, Heimat Valencia.
3|Moussaka|Griechischer Auflauf aus Auberginen und Hackfleisch.
3|Borschtsch;Borscht|Rote-Bete-Suppe aus Osteuropa mit saurer Sahne.
3|Kimchi|Scharf vergorener Chinakohl aus Korea.
3|Bibimbap|Koreanische Reisschüssel mit Gemüse und Ei zum Umrühren.
3|Ceviche|Roher Fisch, in Limettensaft gegart, aus Peru.
3|Saltimbocca|Kalbsschnitzel mit Schinken und Salbei, das „in den Mund springt“.
3|Fish and Chips|Britischer Imbiss, früher in Zeitungspapier.
3|Haggis|Schottische Spezialität aus Innereien im Schafsmagen.
3|Poutine|Kanadische Pommes mit Käsebruch und Bratensoße.
3|Quiche Lorraine;Quiche|Lothringer Speckkuchen auf Mürbeteig.
3|Flammkuchen|Dünner Elsässer Fladen mit Schmand, Speck und Zwiebeln.
4|Vitello tonnato|Kaltes Kalbfleisch mit Thunfischsoße.
4|Beef Tatar;Tatar;Tartar;Steak tartare|Rohes Rinderhack mit Eigelb, Zwiebeln und Kapern.
4|Bouillabaisse|Fischsuppe aus Marseille.
4|Coq au Vin|Huhn, in Rotwein geschmort.
4|Panna cotta|Gekochte Sahne aus Italien, gestürzt mit Beerensoße.
5|Injera|Weiches Sauerteig-Fladenbrot aus Äthiopien, zugleich Teller und Besteck.
5|Surströmming|Schwedischer Hering, den man wegen des Geruchs draußen öffnet.
5|Hákarl;Hakarl|Vergorener Hai aus Island.
5|Feijoada|Brasilianischer Eintopf aus schwarzen Bohnen und Schweinefleisch.
`),
...api.neu({ cat: "Sprache & Logik", t: "d", f: "zahlen-mix", q: "Zahlen-Mix: $" }, `
1|10|Beine einer Spinne plus Beine eines Vogels?|12;8;14
1|23|Bundesländer in Deutschland plus Wochentage?|19;21;25
2|22|Fußballer auf dem Platz, beide Mannschaften ohne Auswechslung?|20;24;11
2|15|Musketiere aus dem Buchtitel mal olympische Ringe?|8;12;20
1|24|Türchen am Adventskalender?|21;25;31
1|52|Karten im Pokerspiel ohne Joker?|48;32;54
2|21|Punkte auf allen Seiten eines Würfels zusammen?|18;20;24
3|1001|Nächte von Scheherazade?|365;999;1000
3|17|Silben in einem klassischen Haiku?|12;14;21
4|300|Höchste Punktzahl beim Bowling?|200;250;500
4|147|Höchstes normales Break beim Snooker?|100;155;180
5|1024|Zwei hoch zehn?|512;1000;2048
2|11|Zwerge bei Schneewittchen plus Bremer Stadtmusikanten?|9;12;13
2|40|Räuber von Ali Baba?|20;30;50
2|9|Beine von einem dreibeinigen Hocker und einem Käfer zusammen?|7;11;12
2|25|Bundesländer in Deutschland plus Bundesländer in Österreich?|23;26;28
`),
];
