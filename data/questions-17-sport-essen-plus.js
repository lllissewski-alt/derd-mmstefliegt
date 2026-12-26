// Paket 17: mehr Sport sowie Essen & Trinken. Zeile: Kategorie|Frage|Richtig|Falsch1|Falsch2|Falsch3|Stufe
const RAW = `
Sport|Wie viele Spieler hat eine Fußballmannschaft gleichzeitig auf dem Feld?|11|9|10|12|1
Sport|Wie lange dauert ein reguläres Fußballspiel ohne Nachspielzeit?|90 Minuten|60 Minuten|80 Minuten|100 Minuten|1
Sport|Welches Land gewann die Fußball-WM 2014?|Deutschland|Brasilien|Argentinien|Spanien|1
Sport|Welches Land gewann die Fußball-WM 2010?|Spanien|Niederlande|Deutschland|Italien|2
Sport|Welches Land gewann die Fußball-WM 2018?|Frankreich|Kroatien|Belgien|Brasilien|1
Sport|Welches Land gewann die Fußball-WM 2022 in Katar?|Argentinien|Frankreich|Kroatien|Marokko|1
Sport|Wer ist Rekordtorschütze der Fußball-Weltmeisterschaften?|Kylian Mbappé|Lionel Messi|Miroslav Klose|Ronaldo|3
Sport|Bei welchem Verein spielte Lionel Messi lange Zeit?|FC Barcelona|Real Madrid|Bayern München|Juventus Turin|1
Sport|Mit welcher Rückennummer ist Cristiano Ronaldo am bekanntesten?|7|10|9|11|2
Sport|Welcher deutsche Verein trägt den Beinamen Die Roten?|FC Bayern München|Borussia Dortmund|FC Schalke 04|Hertha BSC|1
Sport|Welche Farben hat Borussia Dortmund?|Schwarz-Gelb|Rot-Weiß|Blau-Weiß|Grün-Weiß|1
Sport|Wie heißt das Stadion von Borussia Dortmund?|Signal Iduna Park|Allianz Arena|Olympiastadion|Veltins-Arena|2
Sport|Wie heißt das Stadion des FC Bayern München?|Allianz Arena|Westfalenstadion|Volksparkstadion|Mercedes-Benz Arena|1
Sport|In welcher Stadt spielt der FC Schalke 04?|Gelsenkirchen|Dortmund|Bochum|Essen|2
Sport|Wie heißt der Wettbewerb der besten Vereinsmannschaften Europas im Fußball?|Champions League|Europa League|Nations League|Copa América|1
Sport|Wie viele Punkte gibt es in der Fußball-Bundesliga für einen Sieg?|3|2|1|4|1
Sport|Wie nennt man drei Tore eines Spielers in einem Spiel?|Hattrick|Doppelpack|Volleyschuss|Eigentor|1
Sport|Welche Karte zeigt der Schiedsrichter bei einem Platzverweis?|Rote Karte|Gelbe Karte|Grüne Karte|Blaue Karte|1
Sport|Wie groß ist die Entfernung beim Elfmeter ungefähr?|11 Meter|9 Meter|16 Meter|7 Meter|2
Sport|Wie viele Spieler stehen beim Basketball pro Team auf dem Feld?|5|6|7|4|1
Sport|Wie hoch hängt ein Basketballkorb?|3,05 Meter|2,50 Meter|2,85 Meter|3,50 Meter|2
Sport|Wie nennt man einen Wurf von hinter der Dreierlinie, der drei Punkte gibt?|Dreier|Dunk|Layup|Freiwurf|1
Sport|In welcher Liga spielen Lakers und Celtics?|NBA|NFL|NHL|MLB|1
Sport|Welcher Basketballer trug bei den Chicago Bulls die Nummer 23?|Michael Jordan|LeBron James|Kobe Bryant|Shaquille O'Neal|1
Sport|Wie viele Spieler hat eine Handballmannschaft auf dem Feld?|7|6|8|11|2
Sport|Wie viele Spieler hat eine Volleyballmannschaft auf dem Feld?|6|5|7|8|1
Sport|Wie viele Sätze muss man bei Männer-Grand-Slam-Turnieren im Tennis gewinnen?|3|2|4|5|2
Sport|Wie heißt das Tennisturnier in London?|Wimbledon|Roland Garros|US Open|Australian Open|1
Sport|Auf welchem Belag wird in Paris Tennis gespielt?|Sand|Rasen|Hartplatz|Teppich|2
Sport|Welcher Schweizer gewann 20 Grand-Slam-Titel?|Roger Federer|Stan Wawrinka|Marc Rosset|Heinz Günthardt|2
Sport|Welcher Deutsche gewann 1985 mit 17 Jahren Wimbledon?|Boris Becker|Michael Stich|Tommy Haas|Alexander Zverev|1
Sport|Welche deutsche Tennisspielerin gewann 22 Grand-Slam-Titel?|Steffi Graf|Angelique Kerber|Sabine Lisicki|Andrea Petkovic|2
Sport|Wie nennt man beim Tennis einen Spielstand von 40 zu 40?|Einstand|Satzball|Break|Tiebreak|2
Sport|Wie viele Löcher hat ein normaler Golfplatz?|18|9|12|24|1
Sport|Wie heißt die Kampfsportart aus Japan, bei der man Gürtel trägt und sich wirft?|Judo|Boxen|Ringen|Taekwondo|1
Sport|Aus welchem Land stammt Taekwondo?|Südkorea|Japan|China|Thailand|2
Sport|Wie heißt die bekannte Radrundfahrt in Frankreich?|Tour de France|Giro d'Italia|Vuelta|Tour de Suisse|1
Sport|Welche Farbe trägt der Gesamtführende der Tour de France?|Gelb|Rot|Grün|Rosa|1
Sport|In welcher Disziplin läuft man 42,195 Kilometer?|Marathon|Halbmarathon|Triathlon|Biathlon|1
Sport|Aus welchen drei Sportarten besteht ein Triathlon?|Schwimmen, Radfahren, Laufen|Laufen, Springen, Werfen|Rudern, Radfahren, Laufen|Schwimmen, Reiten, Fechten|2
Sport|Wer lief als erster Mensch die 100 Meter in unter 9,6 Sekunden?|Usain Bolt|Carl Lewis|Justin Gatlin|Asafa Powell|3
Sport|Aus welchem Land stammt Usain Bolt?|Jamaika|USA|Kenia|Kuba|1
Sport|Wie oft finden die Olympischen Spiele (Sommer) statt?|Alle 4 Jahre|Jedes Jahr|Alle 2 Jahre|Alle 5 Jahre|1
Sport|Wie viele Ringe hat das Olympia-Symbol?|5|4|6|7|1
Sport|In welcher Stadt fanden die Olympischen Sommerspiele 2024 statt?|Paris|Tokio|Los Angeles|Rio de Janeiro|1
Sport|In welcher Stadt fanden die Olympischen Sommerspiele 2016 statt?|Rio de Janeiro|London|Peking|Athen|2
Sport|In welchem Land fanden die ersten modernen Olympischen Spiele 1896 statt?|Griechenland|Frankreich|England|Deutschland|2
Sport|Welcher Schwimmer gewann insgesamt 23 olympische Goldmedaillen?|Michael Phelps|Mark Spitz|Ian Thorpe|Ryan Lochte|2
Sport|Wie nennt man den Sprung vom Brett oder Turm ins Wasser?|Turmspringen|Synchronschwimmen|Wasserball|Kraulen|1
Sport|Welche Schwimmart ist die schnellste?|Kraulen|Brust|Rücken|Schmetterling|1
Sport|Welche Sportart spielt man mit Schläger und Federball?|Badminton|Tennis|Squash|Tischtennis|1
Sport|Welche Sportart wird in der NFL gespielt?|American Football|Rugby|Baseball|Eishockey|1
Sport|Wie nennt man das Finale der NFL?|Super Bowl|World Series|Stanley Cup|Grey Cup|1
Sport|Wie viele Punkte bringt ein Touchdown (ohne Zusatzpunkt)?|6|3|7|5|2
Sport|Welcher Pokal wird in der Eishockey-Liga NHL vergeben?|Stanley Cup|Super Bowl|Davis Cup|Ryder Cup|2
Sport|Wie viele Spieler hat ein Eishockeyteam auf dem Eis (inklusive Torhüter)?|6|5|7|8|2
Sport|Welcher Boxer wurde als „The Greatest“ bekannt?|Muhammad Ali|Mike Tyson|Joe Frazier|George Foreman|1
Sport|Welche Rennserie fährt mit Einsitzern und Boxenstopps und heißt Formel...?|Formel 1|Formel 5|Formel 3000|Formel X|1
Sport|Welcher Deutsche wurde siebenmal Formel-1-Weltmeister?|Michael Schumacher|Sebastian Vettel|Nico Rosberg|Heinz-Harald Frentzen|1
Sport|Welcher Brite wurde siebenmal Formel-1-Weltmeister (wie Schumacher)?|Lewis Hamilton|Jenson Button|Nigel Mansell|Damon Hill|2
Sport|Wie heißt der Rennstall mit roten Autos aus Italien?|Ferrari|Mercedes|McLaren|Red Bull|1
Sport|Wie heißt die bekannte 24-Stunden-Rennstrecke in Deutschland?|Nürburgring|Hockenheimring|Sachsenring|Lausitzring|2
Sport|Welcher Sport verbindet Skilanglauf und Schießen?|Biathlon|Triathlon|Nordische Kombination|Skicross|1
Sport|Wie nennt man Skispringen und Langlauf zusammen?|Nordische Kombination|Biathlon|Slalom|Super-G|2
Sport|In welcher Sportart gibt es den Begriff Slalom?|Ski alpin|Biathlon|Eisschnelllauf|Curling|1
Sport|Welche Sportart nutzt Besen und Steine auf dem Eis?|Curling|Eishockey|Bobfahren|Rodeln|1
Sport|Wie viele Personen sitzen in einem Viererbob?|4|2|3|5|1
Sport|Aus welchem Land stammt Sumo?|Japan|China|Korea|Mongolei|1
Sport|Wie nennt man Reiten über Hindernisse?|Springreiten|Dressurreiten|Voltigieren|Polo|1
Sport|Wie viele Weltmeistertitel hat die deutsche Männer-Nationalmannschaft im Fußball?|4|3|5|2|2
Sport|Welche Farbe hat das Trikot der deutschen Fußball-Nationalmannschaft zuhause?|Weiß|Rot|Grün|Schwarz|1
Sport|In welchem Jahr fand die Fußball-WM in Deutschland statt, das Sommermärchen?|2006|2002|2010|1998|2
Sport|Welcher Spieler schoss im WM-Finale 2014 das Siegtor für Deutschland?|Mario Götze|Thomas Müller|Miroslav Klose|Mesut Özil|2
Sport|Wer war Torwart der deutschen Nationalmannschaft bei der WM 2014?|Manuel Neuer|Oliver Kahn|Jens Lehmann|Marc-André ter Stegen|2
Sport|Wie heißt der Fußball-Weltverband?|FIFA|UEFA|DFB|IOC|2
Sport|Wie heißt der europäische Fußballverband?|UEFA|FIFA|DFB|CONMEBOL|2
Essen & Trinken|Aus welchem Land stammt die Pizza?|Italien|Frankreich|Griechenland|Spanien|1
Essen & Trinken|Aus welcher Stadt stammt die Pizza Margherita?|Neapel|Rom|Mailand|Venedig|3
Essen & Trinken|Welche Zutaten hat eine Pizza Margherita?|Tomate, Mozzarella, Basilikum|Salami, Käse, Pilze|Schinken, Ananas|Thunfisch, Zwiebeln|2
Essen & Trinken|Aus welchem Land stammt Sushi?|Japan|China|Thailand|Korea|1
Essen & Trinken|Wie nennt man den grünen scharfen Meerrettich beim Sushi?|Wasabi|Senf|Ingwer|Sriracha|1
Essen & Trinken|Aus welchem Land stammt der Döner Kebab in seiner heutigen Brotform?|Deutschland (Berlin)|Türkei|Griechenland|Libanon|3
Essen & Trinken|Wie heißt das Nationalgericht Spaniens mit Reis, Safran und Meeresfrüchten?|Paella|Tapas|Gazpacho|Tortilla|2
Essen & Trinken|Wie heißt die kalte spanische Gemüsesuppe?|Gazpacho|Paella|Minestrone|Borschtsch|3
Essen & Trinken|Was ist die Hauptzutat von Guacamole?|Avocado|Tomate|Bohnen|Gurke|1
Essen & Trinken|Aus welchem Land stammt Guacamole?|Mexiko|Spanien|Peru|Brasilien|2
Essen & Trinken|Aus welchem Land stammt Currywurst?|Deutschland|England|Indien|Österreich|1
Essen & Trinken|Aus welcher Stadt stammt die Currywurst?|Berlin|Hamburg|München|Köln|2
Essen & Trinken|Wie heißt das österreichische Schnitzel?|Wiener Schnitzel|Jägerschnitzel|Rahmschnitzel|Zigeunerschnitzel|1
Essen & Trinken|Aus welchem Fleisch wird ein echtes Wiener Schnitzel gemacht?|Kalb|Schwein|Huhn|Pute|3
Essen & Trinken|Aus welchem Land stammt Ratatouille?|Frankreich|Italien|Spanien|Portugal|2
Essen & Trinken|Wie heißt das französische Gebäck in Halbmondform?|Croissant|Baguette|Brioche|Eclair|1
Essen & Trinken|Wie heißt das lange französische Brot?|Baguette|Ciabatta|Fladenbrot|Toast|1
Essen & Trinken|Wie heißt das italienische Eis?|Gelato|Sorbet|Granita|Semifreddo|1
Essen & Trinken|Wie heißt das italienische Dessert mit Mascarpone und Kaffee?|Tiramisu|Panna Cotta|Cannoli|Zabaglione|1
Essen & Trinken|Wie heißt die Pasta in Röhrenform?|Penne|Spaghetti|Farfalle|Tagliatelle|2
Essen & Trinken|Wie heißt die Pasta in Schmetterlingsform?|Farfalle|Penne|Fusilli|Rigatoni|2
Essen & Trinken|Wie heißt die italienische Sauce mit Hackfleisch und Tomaten?|Bolognese|Carbonara|Arrabbiata|Pesto|1
Essen & Trinken|Welche Hauptzutaten hat Pesto Genovese?|Basilikum, Pinienkerne, Parmesan|Tomaten, Oliven, Käse|Spinat, Walnüsse, Joghurt|Petersilie, Mandeln, Butter|2
Essen & Trinken|Was ist die Hauptzutat von Hummus?|Kichererbsen|Linsen|Bohnen|Erbsen|1
Essen & Trinken|Woraus wird Tofu gemacht?|Sojabohnen|Reis|Weizen|Mais|1
Essen & Trinken|Aus welchem Land stammt Kimchi?|Korea|Japan|China|Vietnam|2
Essen & Trinken|Woraus besteht Kimchi hauptsächlich?|Fermentiertes Gemüse|Reisnudeln|Fisch|Tofu|3
Essen & Trinken|Wie heißt die indische Brotsorte aus dem Tandoor?|Naan|Tortilla|Pita|Ciabatta|2
Essen & Trinken|Welches Gewürz macht Curry gelb?|Kurkuma|Paprika|Safran|Zimt|2
Essen & Trinken|Welches ist das teuerste Gewürz der Welt?|Safran|Vanille|Zimt|Pfeffer|2
Essen & Trinken|Aus welcher Pflanze gewinnt man Vanille?|Orchidee|Zuckerrohr|Kakao|Mais|3
Essen & Trinken|Aus welcher Bohne wird Schokolade hergestellt?|Kakaobohne|Kaffeebohne|Sojabohne|Vanillebohne|1
Essen & Trinken|Aus welchem Land stammt die belgische Waffel hauptsächlich?|Belgien|Niederlande|Deutschland|Frankreich|1
Essen & Trinken|In welchem Land wird traditionell Feta hergestellt?|Griechenland|Türkei|Italien|Bulgarien|1
Essen & Trinken|Aus welcher Milch wird traditionell Feta gemacht?|Schaf- und Ziegenmilch|Kuhmilch|Büffelmilch|Stutenmilch|3
Essen & Trinken|Aus welcher Milch wird Mozzarella traditionell gemacht?|Büffelmilch|Schafmilch|Ziegenmilch|Pferdemilch|3
Essen & Trinken|Welcher Käse hat Löcher?|Emmentaler|Gouda|Camembert|Parmesan|1
Essen & Trinken|Aus welchem Land stammt Gouda?|Niederlande|Belgien|Dänemark|Deutschland|2
Essen & Trinken|Aus welchem Land stammt Camembert?|Frankreich|Schweiz|Italien|Belgien|2
Essen & Trinken|Welcher Käse wird auf Pasta gerieben und ist hart?|Parmesan|Brie|Feta|Mozzarella|1
Essen & Trinken|Was ist Ketchup hauptsächlich?|Tomatensauce|Senf|Mayonnaise|Chilisauce|1
Essen & Trinken|Woraus besteht Mayonnaise hauptsächlich?|Öl und Eigelb|Milch und Zucker|Sahne und Essig|Joghurt|2
Essen & Trinken|Wie heißt die Wurst im Brötchen aus den USA?|Hotdog|Corndog|Frankfurter|Bockwurst|1
Essen & Trinken|Wie heißt das Schweizer Gericht aus geschmolzenem Käse?|Fondue|Raclette|Rösti|Birchermüsli|1
Essen & Trinken|Wie heißt das Schweizer Gericht aus geriebenen Kartoffeln?|Rösti|Fondue|Spätzle|Maultaschen|2
Essen & Trinken|Wie heißen die schwäbischen gefüllten Nudeltaschen?|Maultaschen|Käsespätzle|Knödel|Pierogi|2
Essen & Trinken|Aus welchem Land stammt Gulasch ursprünglich?|Ungarn|Österreich|Polen|Tschechien|2
Essen & Trinken|Wie heißt die polnische Teigtasche?|Pierogi|Maultaschen|Ravioli|Gyoza|3
Essen & Trinken|Wie heißen japanische gefüllte Teigtaschen?|Gyoza|Pierogi|Ravioli|Wan Tan|3
Essen & Trinken|Wie heißt die japanische Nudelsuppe?|Ramen|Pho|Laksa|Pad Thai|2
Essen & Trinken|Wie heißt die vietnamesische Nudelsuppe?|Pho|Ramen|Udon|Laksa|3
Essen & Trinken|Wie heißt das thailändische Nudelgericht mit Erdnüssen?|Pad Thai|Chow Mein|Ramen|Pho|3
Essen & Trinken|Wie heißt das Nationalgetränk Japans aus Reis?|Sake|Soju|Baijiu|Raki|3
Essen & Trinken|Welches Getränk wird aus Hopfen und Malz gebraut?|Bier|Wein|Whisky|Saft|1
Essen & Trinken|Aus welchen Früchten wird Wein gemacht?|Trauben|Äpfel|Beeren|Pflaumen|1
Essen & Trinken|Aus welchem Land stammt Whisky ursprünglich (berühmt für Scotch)?|Schottland|England|Kanada|USA|2
Essen & Trinken|Aus welchen Pflanzenblättern wird Tee gewonnen?|Teestrauch|Kaffeebaum|Minze|Lavendel|2
Essen & Trinken|Aus welchem Land stammt Matcha?|Japan|China|Indien|Thailand|2
Essen & Trinken|Wie nennt man Kaffee mit viel aufgeschäumter Milch in Italien?|Cappuccino|Espresso|Ristretto|Americano|1
Essen & Trinken|Wie heißt ein sehr kleiner starker Kaffee?|Espresso|Latte|Mokka|Filterkaffee|1
Essen & Trinken|Woraus wird Marzipan hauptsächlich hergestellt?|Mandeln und Zucker|Haselnüsse|Kokos|Erdnüsse|2
Essen & Trinken|Wie heißt die Süßspeise aus Eiern, Milch und Zucker mit Karamell?|Crème caramel|Pudding|Mousse|Panna Cotta|3
Essen & Trinken|Wie heißt das gefrorene Dessert auf einem Stiel?|Eis am Stiel|Sorbet|Parfait|Granita|1
Essen & Trinken|Wie heißt das beliebte Hefegebäck mit Loch in der Mitte aus den USA?|Donut|Bagel|Muffin|Brezel|1
Essen & Trinken|Wie heißt das typische bayerische Salzgebäck?|Brezel|Bagel|Grissini|Zopf|1
Essen & Trinken|Welches Obst ist die Hauptzutat von Apfelstrudel?|Äpfel|Birnen|Kirschen|Pflaumen|1
Essen & Trinken|Welche Zutat macht Brot locker?|Hefe|Salz|Zucker|Öl|1
Essen & Trinken|Welches Gemüse lässt beim Schneiden die Augen tränen?|Zwiebel|Gurke|Karotte|Paprika|1
Essen & Trinken|Welches Land ist der größte Produzent von Kaffee?|Brasilien|Kolumbien|Vietnam|Äthiopien|2
Essen & Trinken|Aus welchem Land stammt die Kartoffel ursprünglich?|Peru|Irland|Deutschland|Spanien|2
Essen & Trinken|Aus welchem Kontinent stammt die Tomate ursprünglich?|Südamerika|Asien|Europa|Afrika|2
`;
module.exports = () => RAW.trim().split("\n").map((l) => {
  const p = l.split("|"); if (p.length < 7) return null;
  const [cat, q, a, d1, d2, d3, lv] = p;
  return { cat, q, a: [a], d: [d1, d2, d3], lvl: +lv || 2, type: "text" };
}).filter(Boolean);
