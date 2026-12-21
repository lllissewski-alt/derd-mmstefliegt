// Essen & Trinken
// Gericht|Land|Stufe
const GERICHTE = `
Lasagne|Italien|1
Pizza Margherita|Italien|1
Risotto|Italien|2
Tiramisu|Italien|1
Paella|Spanien|1
Gazpacho|Spanien|2
Tortilla Española (Kartoffelomelett)|Spanien|3
Sushi|Japan|1
Ramen|Japan|2
Miso-Suppe|Japan|3
Ratatouille|Frankreich|2
Coq au Vin|Frankreich|3
Quiche Lorraine|Frankreich|3
Crêpes|Frankreich|1
Moussaka|Griechenland|2
Gyros|Griechenland|1
Tzatziki|Griechenland|1
Döner Kebab (Fleisch am Spieß)|Türkei|1
Baklava|Türkei|2
Tacos|Mexiko|1
Guacamole|Mexiko|1
Burritos|Mexiko|2
Butter Chicken|Indien|2
Naan-Brot|Indien|2
Wiener Schnitzel|Österreich|1
Kaiserschmarrn|Österreich|2
Sachertorte|Österreich|2
Käsefondue|Schweiz|1
Raclette|Schweiz|2
Rösti|Schweiz|2
Gulasch|Ungarn|1
Pierogi|Polen|2
Borschtsch|Ukraine|2
Pelmeni|Russland|3
Bacalhau|Portugal|3
Pastel de nata|Portugal|2
Kimchi|Südkorea|1
Bibimbap|Südkorea|3
Peking-Ente|China|1
Dim Sum|China|2
Pad Thai|Thailand|2
Tom Yum|Thailand|3
Pho|Vietnam|2
Hamburger|USA|1
Apple Pie|USA|2
Fish and Chips|Großbritannien|1
Haggis|Schottland|2
Irish Stew|Irland|3
Tajine|Marokko|2
Couscous|Marokko|2
Falafel|Israel|2
Hummus|Libanon|2
Köttbullar|Schweden|2
Stroopwafel|Niederlande|2
Pommes frites|Belgien|2
Asado|Argentinien|2
Feijoada|Brasilien|3
Ceviche|Peru|2
Injera|Äthiopien|3
Moules-frites|Belgien|3
Smørrebrød|Dänemark|3
Currywurst|Deutschland|1
Sauerkraut mit Eisbein|Deutschland|3
Maultaschen|Deutschland|2
Labskaus|Deutschland|3
Spätzle|Deutschland|2
Königsberger Klopse|Deutschland|3
Pavlova|Neuseeland|3
Chatschapuri|Georgien|3
Knödel mit Rahmsauce (Svíčková)|Tschechien|3
`;
// Käse|Land|Stufe
const KAESE = `
Gouda|Niederlande|1
Edamer|Niederlande|2
Emmentaler|Schweiz|1
Gruyère|Schweiz|2
Appenzeller|Schweiz|3
Parmesan|Italien|1
Mozzarella|Italien|1
Gorgonzola|Italien|2
Pecorino|Italien|3
Camembert|Frankreich|1
Brie|Frankreich|1
Roquefort|Frankreich|2
Feta|Griechenland|1
Halloumi|Zypern|2
Manchego|Spanien|2
Cheddar|Großbritannien|1
Stilton|Großbritannien|3
Limburger|Belgien|3
Raclette-Käse|Schweiz|3
Danablu|Dänemark|3
`;
const DRINKS = `
Aus welchem Getreide wird klassischer Whisky vor allem gebrannt?|Gerste|Malz|2
Aus welcher Pflanze wird Tequila hergestellt?|Agave|2
Aus welcher Pflanze wird Rum hergestellt?|Zuckerrohr|2
Aus welchem Rohstoff wird Sake hergestellt?|Reis|2
Welche Beere gibt dem Gin seinen charakteristischen Geschmack?|Wacholder|Wacholderbeere|2
Aus welchen Früchten wird Cognac gebrannt?|Weintrauben|Trauben|3
Welches Land ist die Heimat des Whiskys (neben Irland)?|Schottland|1
Wo wird der echte Champagner hergestellt?|Champagne|Frankreich|1
Wie heißt das italienische Schaumweingetränk, das für Aperol Spritz verwendet wird?|Prosecco|1
Welches Getränk ist Hauptzutat im Mojito?|Rum|1
Welche Kräuter werden im Mojito verwendet?|Minze|Pfefferminze|1
Welches Land ist die Heimat des Cocktails Caipirinha?|Brasilien|2
Welche Spirituose steckt in der Caipirinha?|Cachaça|Cachaca|3
Welcher Cocktail besteht aus Rum, Kokosmilch und Ananassaft?|Piña Colada|1
Welcher Cocktail besteht aus Tequila, Limettensaft und Triple Sec mit Salzrand?|Margarita|2
Welcher Cocktail besteht aus Wodka, Ginger Beer und Limette im Kupferbecher?|Moscow Mule|2
Welcher Cocktail besteht aus Gin, Campari und rotem Wermut?|Negroni|3
Welcher Cocktail besteht aus Aperol, Prosecco und Soda?|Aperol Spritz|1
Welche Biersorte kommt aus Köln?|Kölsch|1
Welche Biersorte ist das Düsseldorfer Spezialbier?|Altbier|Alt|2
Aus welchem Land stammt das Pils ursprünglich (Pilsen)?|Tschechien|2
Aus welchem Land stammt das dunkle Bier Guinness?|Irland|1
Welche Zutaten braucht man laut Reinheitsgebot für Bier (Wasser, Hopfen, Malz und …)?|Hefe|2
In welchem Jahr wurde das bayerische Reinheitsgebot erlassen?|1516|3
Wie nennt man eine Mischung aus Bier und Limonade?|Radler|Alsterwasser|1
Welche Weißweintraube ist besonders für Deutschland bekannt?|Riesling|2
Aus welchem Land kommt der Portwein?|Portugal|2
Aus welchem Land kommt der Sherry?|Spanien|3
Aus welchem Land kommt der Wein Chianti?|Italien|2
Aus welchem Land stammt der Wein Rioja?|Spanien|2
Aus welchem Land stammt der Wein Retsina?|Griechenland|3
Wie heißt der bekannte Kräuterlikör mit dem Hirschkopf-Etikett?|Jägermeister|1
Wie nennt man heißen, gewürzten Wein im Winter?|Glühwein|1
Aus welchem Land stammt der Matcha-Tee?|Japan|2
Aus welchem Land stammt der Tee Darjeeling?|Indien|2
Welches Aroma gibt dem Earl Grey seinen Geschmack?|Bergamotte|3
Aus welchem Land stammt Espresso?|Italien|1
Wie nennt man Kaffee mit viel aufgeschäumter Milch auf Espresso?|Cappuccino|1
Welches Getränk wurde 1886 in Atlanta erfunden?|Coca-Cola|Cola|2
In welchem Land wurde Fanta 1940 erfunden?|Deutschland|3
In welchem Land wurde Red Bull gegründet?|Österreich|2
Wie heißt das koffeinhaltige Erfrischungsgetränk aus Deutschland mit Matepflanze?|Club-Mate|Club Mate|2
Wie heißt die Mischung aus Apfelsaft und Mineralwasser?|Apfelschorle|1
Welches Getränk entsteht aus gegorenen Trauben?|Wein|1
Wie nennt man ein Milchgetränk aus Joghurt, Indien?|Lassi|3
Aus welcher Frucht wird Cidre in Frankreich hergestellt?|Apfel|2
Aus welchem Land stammt das Getränk Ouzo?|Griechenland|2
Aus welchem Land stammt der Anisschnaps Raki?|Türkei|3
Aus welchem Land stammt der Wodka ursprünglich (zwei Länder streiten sich: Russland und …)?|Polen|3
`;
const LINES = `
Welche Nudelsorte heißt auf Deutsch „Schmetterlinge“?|Farfalle|2
Welche Nudelsorte ist röhrenförmig und schräg geschnitten?|Penne|2
Welche Nudelsorte ist spiralförmig gedreht?|Fusilli|2
Welche Pasta wird mit Fleischsauce und Béchamel geschichtet?|Lasagne|1
Wie heißen die gefüllten Nudelquadrate aus Italien?|Ravioli|1
Wie heißen die Kartoffelklößchen der italienischen Küche?|Gnocchi|2
Welche italienische Sauce besteht aus Basilikum, Pinienkernen, Parmesan und Olivenöl?|Pesto|1
Wie heißt die italienische Spezialität aus rohem, dünn geschnittenem Rinderfilet?|Carpaccio|3
Wie heißt das italienische Fladenbrot mit Olivenöl und Kräutern?|Focaccia|3
Wie heißt der italienische Hartkäse, der meist gerieben wird?|Parmesan|1
Wie heißt der Käse auf einer Pizza Margherita?|Mozzarella|1
Nach wem ist die Pizza Margherita benannt?|Königin Margherita|Margherita von Savoyen|3
In welcher Stadt wurde die Pizza erfunden?|Neapel|2
Wo wurde die Currywurst erfunden?|Berlin|1
In welcher Stadt wurde der Döner im deutschen Raum populär gemacht?|Berlin|2
In welchem Land wurden Pommes frites angeblich erfunden (Streit mit Frankreich)?|Belgien|2
In welcher Stadt wird die Weißwurst traditionell gegessen?|München|1
Wie heißt die Brotsorte, die aus Roggen besteht und dunkel ist (Westfalen)?|Pumpernickel|2
Wie heißt die Salzgebäck-Spezialität mit Knoten aus Bayern?|Brezel|Breze|1
Wie heißt das französische Hörnchen?|Croissant|1
Wie heißt das lange, knusprige französische Weißbrot?|Baguette|1
Woher stammt das Croissant ursprünglich (Vorläufer Kipferl)?|Österreich|Wien|3
Welcher Salat wurde in Tijuana in Mexiko erfunden?|Caesar Salad|Cäsarsalat|3
Wie heißt der Salat mit Tomaten, Gurken, Feta und Oliven?|Griechischer Salat|Bauernsalat|1
Wie heißt der Salat mit Äpfeln, Walnüssen und Sellerie aus New York?|Waldorfsalat|3
Wie heißt die Lübecker Spezialität aus Mandeln und Zucker?|Marzipan|1
In welcher Stadt werden die berühmten Lebkuchen hergestellt?|Nürnberg|1
In welcher Stadt kommt der berühmte Christstollen her?|Dresden|1
Wie heißt der gummiartige Bonbonbär von Haribo?|Goldbär|Gummibärchen|1
In welcher Stadt wurde Haribo gegründet?|Bonn|2
In welchem Land wird Toblerone hergestellt?|Schweiz|1
Welches Gebirge ist auf der Toblerone-Verpackung abgebildet?|Matterhorn|3
Aus welchem Land stammt Nutella?|Italien|1
Welche Form haben die Ritter-Sport-Tafeln?|Quadrat|quadratisch|1
Welche Zutat fehlt in weißer Schokolade im Vergleich zu brauner (Kakaomasse)?|Kakaomasse|2
Aus welcher Bohne wird Schokolade gemacht?|Kakaobohne|Kakao|1
In welchem Land wurde der Kakao zuerst von den Maya und Azteken genutzt?|Mexiko|3
Aus welchem Land stammt die Sachertorte?|Österreich|1
Aus welchem Land stammt das Dessert Crème brûlée?|Frankreich|2
Aus welchem Land stammt das Dessert Churros?|Spanien|2
Wie heißt der französische Mandel-Baiser-Gebäck mit Füllung?|Macaron|Macarons|2
Wie heißt der dünne Teig, aus dem Apfelstrudel gemacht wird?|Strudelteig|3
Wie heißt der Kuchen mit Kirschen, Sahne und Kirschwasser aus dem Süden Deutschlands?|Schwarzwälder Kirschtorte|1
Wie nennt man ein gebackenes, in Fett ausgebackenes Hefegebäck mit Marmeladenfüllung in Berlin?|Pfannkuchen|Berliner|2
Welches Gewürz ist das teuerste der Welt?|Safran|1
Aus welcher Pflanze wird Vanille gewonnen?|Orchidee|3
Aus welchem Teil des Baumes wird Zimt gewonnen?|Rinde|3
Welche Gewürzpflanze ist als „Königin der Gewürze“ oder „König der Gewürze“ bekannt?|Pfeffer|3
Welcher Stoff macht Chili scharf?|Capsaicin|2
Welche Pflanze ist als „japanischer Meerrettich“ bekannt?|Wasabi|2
Welches Gewürz macht Curry gelb?|Kurkuma|2
Welche Kräuter gehören klassisch auf eine Pizza?|Oregano|2
Welches Kraut ist Hauptbestandteil von Pesto?|Basilikum|1
Welches Gemüse ist botanisch eine Beere und wird oft für Guacamole verwendet?|Avocado|3
Welches Obst ist botanisch eine Beere, obwohl es nicht so aussieht?|Banane|3
Welches Obst ist botanisch keine Beere, obwohl es so heißt?|Erdbeere|3
Welches Gemüse bringt einen beim Schneiden zum Weinen?|Zwiebel|1
Welches Obst gilt als „Königin der Früchte“ und hat Stacheln, Südostasien (Stinkfrucht)?|Durian|3
Welche Frucht ist gelb, krumm und wächst an Stauden?|Banane|1
Wie nennt man Spargel, der im Dunkeln wächst und weiß bleibt?|Weißer Spargel|Bleichspargel|3
Wie nennt man das Garen von Lebensmitteln in kochender Flüssigkeit knapp unter dem Siedepunkt?|Pochieren|3
Wie nennt man das kurze Eintauchen in kochendes Wasser, danach in Eiswasser?|Blanchieren|3
Wie nennt man das Garen in wenig Flüssigkeit und im eigenen Saft?|Dünsten|2
Wie nennt man das Übergießen von Speisen mit brennendem Alkohol?|Flambieren|2
Wie sagt man zu Nudeln, wenn sie noch Biss haben?|al dente|2
Wie nennt man eine Mischung aus Mehl und Fett zum Binden von Soßen?|Mehlschwitze|Roux|2
Wie nennt man das Garen in einem luftdichten Beutel im Wasserbad bei niedriger Temperatur?|Sous-vide|3
Wie nennt man die fünfte Geschmacksrichtung neben süß, sauer, salzig und bitter?|Umami|2
Wie nennt man das Einlegen von Fleisch in eine würzige Flüssigkeit?|Marinieren|2
Wie nennt man das Wenden von Lebensmitteln in Ei, Mehl und Semmelbröseln?|Panieren|2
Wie nennt man das Vorbereiten und Bereitlegen aller Zutaten vor dem Kochen (französisch)?|Mise en place|3
Wie viele Milliliter hat ein Esslöffel ungefähr?|15|3
Wie viele Milliliter hat ein Teelöffel ungefähr?|5|3
Wie viele Gramm Mehl sind etwa in einer Tasse (ca. 250 ml)?|130|3
Welches ist das Hauptgetreide für Brot in Deutschland neben Weizen?|Roggen|2
Welche Zutat lässt Brotteig aufgehen?|Hefe|1
Woraus wird Tofu hergestellt?|Sojabohnen|Soja|2
Woraus wird Joghurt hergestellt?|Milch|1
Woraus wird Butter hergestellt?|Sahne|Rahm|Milch|1
Woraus wird Sauerkraut hergestellt?|Weißkohl|Kohl|2
Woraus wird Ketchup hauptsächlich hergestellt?|Tomaten|1
Woraus wird Sushi-Reis typischerweise geformt und mit Fisch belegt?|Reis|1
Woraus besteht Marzipan hauptsächlich?|Mandeln|Mandel|2
Woraus besteht Hummus?|Kichererbsen|2
Woraus wird Falafel gemacht?|Kichererbsen|3
Woraus wird Guacamole hergestellt?|Avocado|1
Woraus wird Tahin (Sesampaste) gemacht?|Sesam|3
Woraus wird Mayonnaise hergestellt (Eigelb, Öl und …)?|Essig|Zitronensaft|3
Welche Marke nennt ihr Produkt „Big Mac“?|McDonald’s|McDonalds|1
Welche Burgerkette ist für den „Whopper“ bekannt?|Burger King|1
Welche Kette steht für „Colonel Sanders“ und Hähnchen?|KFC|Kentucky Fried Chicken|2
Welche Kaffeekette stammt aus Seattle?|Starbucks|1
In welcher Stadt hat Dr. Oetker seinen Sitz?|Bielefeld|3
Welche Marke steht für „Schogetten“ oder die lila Kuh?|Milka|1
Aus welchem Land stammt Nestlé?|Schweiz|2
Wie nennt man ein Frühstück mit Getreideflocken, Milch und Früchten?|Müsli|1
Wie nennt man eine Mahlzeit, die zwischen Frühstück und Mittagessen gegessen wird?|Brunch|2
Wie nennt man den süßen Brotaufstrich aus Haselnüssen und Kakao?|Nuss-Nougat-Creme|Nutella|1
`;
module.exports = (api) => {
  const out = [];
  const L = (t) => t.trim().split("\n").map((l) => l.split("|"));
  const G = L(GERICHTE);
  for (const [g, land, lv] of G) {
    out.push(api.T("Essen & Trinken", `Aus welchem Land stammt das Gericht „${g.replace(/ \(.*\)/, "")}“?`, land, { lvl: +lv, g: "land-essen", f: "gericht-land" }));
    out.push(api.T("Essen & Trinken", `Welches Gericht gilt als typisch für ${{ USA: "die USA", Niederlande: "die Niederlande", Schweiz: "die Schweiz", Türkei: "die Türkei", Ukraine: "die Ukraine" }[land] || land}?`, g.replace(/ \(.*\)/, ""), { lvl: Math.min(3, +lv + 1), g: "gericht", f: "land-gericht", d: G.filter((x) => x[1] !== land).map((x) => x[0].replace(/ \(.*\)/, "")) }));
  }
  api.extra("land-essen", ["Italien", "Spanien", "Frankreich", "Griechenland", "Türkei", "Mexiko", "Indien", "Japan", "China", "Thailand", "Korea", "Deutschland", "Österreich", "Schweiz", "Ungarn", "Polen", "Portugal", "USA", "Großbritannien", "Marokko"]);
  for (const [k, land, lv] of L(KAESE)) out.push(api.T("Essen & Trinken", `Aus welchem Land stammt der Käse ${k}?`, land, { lvl: +lv, g: "land-kaese", f: "kaese-land" }));
  api.extra("land-kaese", ["Niederlande", "Schweiz", "Italien", "Frankreich", "Griechenland", "Spanien", "Großbritannien", "Deutschland", "Österreich", "Dänemark", "Belgien", "Zypern"]);
  for (const l of L(DRINKS).concat(L(LINES))) {
    if (l.length < 3) continue;
    const lv = +l[l.length - 1], q = l[0], a = l.slice(1, -1);
    if (/\?.*\?/.test(q)) continue;
    const isNum = /^\d+$/.test(a[0]);
    out.push(api.T("Essen & Trinken", q, a, { lvl: lv, f: /Cocktail/.test(q) ? "cocktail" : /Wein|Bier|Whisky|Gin|Rum|Tequila|Sake|Cognac|Champagne|Sherry|Portwein|Prosecco|Wodka|Ouzo|Raki|Jäger|Glühwein/.test(q) ? "getraenk" : /Gewürz|Safran|Vanille|Zimt|Pfeffer|Chili|Wasabi|Kurkuma|Basilikum|Oregano/.test(q) ? "gewuerz" : /Wie nennt man|Wie sagt man/.test(q) ? "kochbegriff" : /^Woraus/.test(q) ? "zutat" : /Schokolade|Kakao|Haribo|Toblerone|Nutella|Ritter|Marzipan|Lebkuchen|Stollen|Torte|Dessert/.test(q) ? "suesses" : "essen-sonst", ...(isNum ? { type: "num", tol: 0 } : {}) }));
  }
  api.extra("gericht", ["Lasagne", "Paella", "Sushi", "Ratatouille", "Moussaka", "Döner", "Tacos", "Gulasch", "Pierogi", "Borschtsch", "Fish and Chips", "Hamburger", "Falafel", "Köttbullar", "Wiener Schnitzel", "Käsefondue"]);
  const est = `
Kalorien in 100 Gramm Vollmilchschokolade (gerundet)|540|.1
Kalorien in 100 Gramm Banane (gerundet)|90|.2
Kalorien in 100 Gramm Gurke (gerundet)|15|.5
Kalorien in 100 Gramm Butter (gerundet)|740|.1
Kalorien in einer Dose Cola (330 ml, gerundet)|140|.15
Gramm Zucker in einer Dose Cola (330 ml, ungefähr)|35|.15
Wasseranteil einer Gurke in Prozent|95|.05
Wasseranteil einer Wassermelone in Prozent|92|.05
Wasseranteil eines Hühnereis in Prozent (ungefähr)|75|.1
Zahl der Wochen, die ein Hühnerei bis zum Schlupf der Küken bebrütet wird (ca.)|3|.1
Siedepunkt von Milch in Grad Celsius|100|.05
Garzeit eines hart gekochten Eis in Minuten (ca.)|10|.2
Alkoholgehalt von Wein in Prozent (typisch)|12|.15
Alkoholgehalt von Bier in Prozent (typisch)|5|.15
Alkoholgehalt von Wodka in Prozent (typisch)|40|.05
Anzahl der Zuckerwürfel (je 3 g) in 330 ml Cola (ungefähr)|12|.2
Preis (in Euro) für ein Kilo Safran (Größenordnung, gerundet auf Tausend)|10000|.6
`;
  out.push(...api.estLines("Essen & Trinken", est).filter((x) => !/Zahl der Wochen|Preis \(in Euro\)/.test(x.q)));
  return out;
};
