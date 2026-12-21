// ============================================================
//  FRAGEN FÜR „DER DÜMMSTE FLIEGT“  (mittleres bis etwas schwereres Niveau)
//  Neue Fragen: einfach eine Zeile in die passende Liste schreiben.
//  Format Wissensfrage:  Frage|Antwort|Alternative|Alternative
//  Format Schätzfrage:   Frage|Zahl|erlaubte Abweichung (0.1 = 10 %)
// ============================================================
const rnd = (a, b) => a + ((Math.random() * (b - a + 1)) | 0);
const pick = (a) => a[(Math.random() * a.length) | 0];
const shuf = (a) => [...a].sort(() => Math.random() - 0.5);

const RAW = {
  "Geografie": `
Wie heißt die Hauptstadt von Neuseeland?|Wellington
Wie heißt die Hauptstadt von Brasilien?|Brasilia|Brasília
Wie heißt die Hauptstadt der Türkei?|Ankara
Wie heißt die Hauptstadt von Island?|Reykjavik|Reykjavík
Wie heißt die Hauptstadt von Nigeria?|Abuja
Wie heißt die Hauptstadt von Vietnam?|Hanoi
Wie heißt die Hauptstadt von Kenia?|Nairobi
Wie heißt die Hauptstadt von Argentinien?|Buenos Aires
Wie heißt die Hauptstadt von Sachsen-Anhalt?|Magdeburg
Wie heißt die Hauptstadt von Rheinland-Pfalz?|Mainz
Wie heißt die Hauptstadt von Niedersachsen?|Hannover
In welchem Bundesland liegt die Stadt Dresden?|Sachsen
Welcher Fluss fließt durch Wien?|Donau
Welcher ist der längste Fluss Afrikas?|Nil
Welches ist das flächenmäßig kleinste Land der Welt?|Vatikanstadt|Vatikan
Welcher See ist der größte, der komplett in Deutschland liegt?|Müritz
In welchem Land liegt die Stadt Timbuktu?|Mali
Welche Meerenge trennt Europa und Afrika im Westen?|Straße von Gibraltar|Gibraltar
Wie heißt der höchste Berg Afrikas?|Kilimandscharo
Welche Wüste ist die größte Heißwüste der Erde?|Sahara
In welchem Land liegt Machu Picchu?|Peru
Welcher Fluss ist der längste Europas?|Wolga
Welches Land hat durch seine Überseegebiete die meisten Zeitzonen?|Frankreich
In welchem Jahr betraten Menschen zum ersten Mal den Mond?|1969
Welcher römische Kaiser ließ Rom im Jahr 64 n. Chr. angeblich brennen?|Nero
Wie heißt die Eule von Harry Potter?|Hedwig
Wer schrieb „Der Herr der Ringe“?|Tolkien|J. R. R. Tolkien
Aus welchem Land stammt die Paella?|Spanien
Aus welchem Land stammt der Kaffee ursprünglich?|Äthiopien
Welches Gewürz gilt als das teuerste der Welt?|Safran
Wie heißt die Währung der Schweiz?|Franken|Schweizer Franken
Wie heißt die Währung Großbritanniens?|Pfund|Pfund Sterling
Wie heißt die Währung Polens?|Zloty
Wie nennt man ein Wort, das vorwärts und rückwärts gleich gelesen wird?|Palindrom
Wie heißt die Hauptstadt der Mongolei?|Ulaanbaatar|Ulan Bator
Wie heißt die Hauptstadt von Kasachstan?|Astana|Nur-Sultan
In welchem Land liegt die Stadt Marrakesch?|Marokko
Welcher US-Bundesstaat hat die meisten Einwohner?|Kalifornien
Welche Insel ist die größte der Erde, die kein Kontinent ist?|Grönland
Wie heißt die Hauptstadt von Peru?|Lima
Wie heißt die Hauptstadt von Pakistan?|Islamabad
Wie heißt die Hauptstadt von Kolumbien?|Bogotá|Bogota
Welches Meer liegt zwischen Italien und Kroatien?|Adria|Adriatisches Meer
Wie heißt der höchste Berg Südamerikas?|Aconcagua
Welcher Fluss hat das größte Einzugsgebiet der Erde?|Amazonas
Wie heißt die Hauptstadt von Tschechien?|Prag
Wie heißt die Hauptstadt von Rumänien?|Bukarest
Wie heißt die Hauptstadt von Ungarn?|Budapest
In welchem Land liegt der Berg Uluru?|Australien
Wie heißt die Hauptstadt von Thüringen?|Erfurt
Wie heißt die Hauptstadt von Mecklenburg-Vorpommern?|Schwerin
Wie heißt die Hauptstadt des Saarlandes?|Saarbrücken
Wie heißt die größte Insel Deutschlands?|Rügen
Welches Land Afrikas ist flächenmäßig das größte?|Algerien
Wie heißt die Währung Schwedens?|Krone|Schwedische Krone
Wie heißt die Währung der Türkei?|Lira|Türkische Lira
`,
  "Wissenschaft": `
Wie viele Chromosomen hat der Mensch normalerweise?|46|sechsundvierzig
Welches ist das häufigste Element im Universum?|Wasserstoff
Welches Gas macht den größten Teil der Erdatmosphäre aus?|Stickstoff
Wie nennt man den direkten Übergang von gasförmig zu fest?|Resublimation|Desublimation
Welches Organ produziert Insulin?|Bauchspeicheldrüse|Pankreas
Wie heißt der kleinste Knochen im menschlichen Körper?|Steigbügel
Wie lautet das chemische Symbol für Natrium?|Na
Wie lautet das chemische Symbol für Eisen?|Fe
Wie lautet das chemische Symbol für Silber?|Ag
Wie viele Planeten hat unser Sonnensystem?|8|acht
Wie heißt der größte Mond des Saturn?|Titan
Wie heißt der nächste Stern nach der Sonne?|Proxima Centauri
Wer entwickelte die Relativitätstheorie?|Einstein|Albert Einstein
Wer entdeckte das Penicillin?|Fleming|Alexander Fleming
Wie heißt die Einheit der elektrischen Spannung?|Volt
Wie heißt die Einheit der Kraft?|Newton
Wie heißt die Einheit der Frequenz?|Hertz
Wie viele Herzkammern hat das menschliche Herz?|4|vier
Welches Vitamin bildet der Körper mithilfe von Sonnenlicht?|Vitamin D|D
Wie heißt die normale Zellteilung, bei der zwei identische Tochterzellen entstehen?|Mitose
Welches Element hat die Ordnungszahl 6?|Kohlenstoff
Welches ist das härteste natürliche Material?|Diamant
Wie nennt man Tiere, die Pflanzen und Fleisch fressen?|Allesfresser|Omnivoren
Wie nennt man ein Blutgefäß, das Blut vom Herzen wegführt?|Arterie|Schlagader
Wie nennt man die Lehre von den Pilzen?|Mykologie
Wie viele Milchzähne hat ein Kind normalerweise?|20|zwanzig
Wie viele Herzen hat ein Oktopus?|3|drei
Welches Landtier hat die längste Tragzeit?|Elefant
Welches ist das größte Tier der Welt?|Blauwal
Wie nennt man ein junges Känguru?|Joey
Welche Frucht ist die Hauptzutat von Guacamole?|Avocado
Wer gründete Microsoft zusammen mit Paul Allen?|Bill Gates|Gates
Wer war neben Steve Jobs und Steve Wozniak dritter Apple-Gründer?|Ronald Wayne|Wayne
Wofür steht die Abkürzung WWW?|World Wide Web
Welche Programmiersprache ist nach einer britischen Komikergruppe benannt?|Python
Wofür steht die Abkürzung USB?|Universal Serial Bus
Welches Organ filtert das Blut und bildet den Urin?|Niere|Nieren
Welches ist das größte Organ des Menschen?|Haut
Aus welchen beiden Elementen besteht Wasser?|Wasserstoff und Sauerstoff|Sauerstoff und Wasserstoff
Wie nennt man den grünen Farbstoff der Pflanzen?|Chlorophyll
Welchen pH-Wert hat neutrales Wasser?|7|sieben
Wie viele Beine hat ein Insekt?|6|sechs
Welcher ist der zweitgrößte Planet unseres Sonnensystems?|Saturn
Wie heißt der Vorgang, bei dem Pflanzen Licht in Zucker umwandeln?|Fotosynthese|Photosynthese
Welche Blutkörperchen transportieren Sauerstoff?|Rote Blutkörperchen|Erythrozyten
Welches Metall ist das leichteste?|Lithium
Wie nennt man die kleinste Einheit eines chemischen Elements?|Atom
Wie heißt die Wissenschaft von den Sternen?|Astronomie
Wie heißt die Einheit der Energie?|Joule
Wer entwickelte das heliozentrische Weltbild?|Kopernikus|Nikolaus Kopernikus
Welches Element hat das Symbol Hg?|Quecksilber
In welchem Organ sitzen die Lungenbläschen (Alveolen)?|Lunge
Wie nennt man die äußerste feste Schicht der Erde?|Erdkruste|Kruste
`,
  "Geschichte": `
In welchem Jahr begann der Erste Weltkrieg?|1914
In welchem Jahr endete der Zweite Weltkrieg in Europa?|1945
Wer war der erste Bundeskanzler der Bundesrepublik Deutschland?|Adenauer|Konrad Adenauer
In welchem Jahr wurde die Bundesrepublik Deutschland gegründet?|1949
Wer war der erste Mensch im Weltall?|Juri Gagarin|Gagarin
Welcher Feldherr krönte sich 1804 selbst zum Kaiser der Franzosen?|Napoleon|Napoleon Bonaparte
Wie hieß die Schlacht von 1815, in der Napoleon endgültig besiegt wurde?|Waterloo
In welchem Jahr begann die Französische Revolution?|1789
Wer malte die Decke der Sixtinischen Kapelle?|Michelangelo
Welches Land führte 1893 als erstes das nationale Frauenwahlrecht ein?|Neuseeland
In welchem Jahr wurde der Euro als Bargeld eingeführt?|2002
Wer erfand den Buchdruck mit beweglichen Lettern in Europa?|Gutenberg|Johannes Gutenberg
In welchem Jahr sank die Titanic?|1912
Wie hieß der Wikinger, der als erster Europäer Nordamerika erreicht haben soll?|Leif Eriksson|Leif Erikson
Welcher Philosoph sagte „Ich denke, also bin ich“?|Descartes|René Descartes
Wer war der erste Präsident der USA?|George Washington|Washington
Wer war von 1998 bis 2005 Bundeskanzler?|Schröder|Gerhard Schröder
Welches Volk erbaute Machu Picchu?|Inka|Inkas
Welcher Pharao ist für sein goldenes Grab bekannt?|Tutanchamun|Tutenchamun
In welchem Jahr wurde die Berliner Mauer gebaut?|1961
Wer war der letzte deutsche Kaiser?|Wilhelm II.|Wilhelm II|Kaiser Wilhelm II.
Wer gründete im 13. Jahrhundert das Mongolenreich?|Dschingis Khan|Genghis Khan
Welche Stadt wurde 79 n. Chr. durch den Vesuv zerstört?|Pompeji|Pompei
In welchem Jahr veröffentlichte Luther seine 95 Thesen?|1517
Wie nennt man den Krieg von 1618 bis 1648?|Dreißigjähriger Krieg|30-jähriger Krieg
Wer war die erste Frau im Weltall?|Walentina Tereschkowa|Tereschkowa
Wer war britischer Premierminister im Zweiten Weltkrieg?|Churchill|Winston Churchill
In welcher Stadt wurde 1914 der österreichische Thronfolger erschossen?|Sarajevo
`,
  "Film & Musik": `
Wer komponierte die Oper „Die Zauberflöte“?|Mozart
Wer schrieb „Die Verwandlung“?|Kafka|Franz Kafka
Welcher Maler schnitt sich der Legende nach ein Stück seines Ohrs ab?|Van Gogh|Vincent van Gogh
Wer malte „Die Sternennacht“?|Van Gogh|Vincent van Gogh
Wer führte bei „Pulp Fiction“ Regie?|Tarantino|Quentin Tarantino
Wer führte bei „Titanic“ von 1997 Regie?|James Cameron|Cameron
Welche Band sang „Bohemian Rhapsody“?|Queen
Wie heißt der Sänger der Band U2?|Bono
In welcher Stadt spielt „Romeo und Julia“ hauptsächlich?|Verona
Wie heißt die Hauptfigur der Zelda-Spiele, die nicht Zelda heißt?|Link
Welches Studio entwickelte Minecraft ursprünglich?|Mojang
Wer spielte Jack Dawson in „Titanic“?|Leonardo DiCaprio|DiCaprio
Welcher Film gewann 2020 als erster nicht-englischsprachiger Film den Oscar als bester Film?|Parasite
Wer sang „Thriller“?|Michael Jackson
Wie heißt der Hauptdarsteller in „Fluch der Karibik“ (Figurenname)?|Jack Sparrow
Wer wird als „Queen of Pop“ bezeichnet?|Madonna
Welcher berühmte Komponist wurde im Laufe seines Lebens taub?|Beethoven|Ludwig van Beethoven
Wie heißt das Pink-Floyd-Album mit dem Prisma auf dem Cover?|The Dark Side of the Moon|Dark Side of the Moon
Wer komponierte die Musik zu „Star Wars“?|John Williams|Williams
Aus welcher Stadt stammen die Beatles?|Liverpool
Welche Band veröffentlichte „Smells Like Teen Spirit“?|Nirvana
Wer führte bei „Inception“ Regie?|Christopher Nolan|Nolan
Welcher Schauspieler spielt im Marvel-Universum Iron Man?|Robert Downey Jr.|Downey
Wie heißt der Sänger von Coldplay?|Chris Martin
Welches Studio produzierte „Findet Nemo“?|Pixar
`,
  "Sport": `
Alle wie viele Jahre findet die Fußball-Weltmeisterschaft der Männer statt?|4|vier
In welchem Land fand die Fußball-WM 2014 statt?|Brasilien
Welches Land gewann die Fußball-WM 2010?|Spanien
Welches Land hat die meisten Fußball-WM-Titel?|Brasilien
Wie viele Punkte bringt ein Touchdown im American Football?|6|sechs
Auf welchem Belag wird in Wimbledon gespielt?|Rasen
Wie viele Löcher hat ein normaler Golfplatz?|18|achtzehn
Wie viele Spieler hat ein Handballteam gleichzeitig auf dem Feld?|7|sieben
In welcher Stadt fanden die Olympischen Sommerspiele 2012 statt?|London
In welcher Stadt fanden die Olympischen Sommerspiele 2016 statt?|Rio de Janeiro|Rio
In welchem Jahr wurde Deutschland zuletzt Fußball-Weltmeister der Männer?|2014
Wie weit ist der Elfmeterpunkt vom Tor entfernt (in Metern)?|11|elf
Wie viele Sätze muss man bei den Grand-Slam-Turnieren der Männer gewinnen?|3|drei
Aus welchem Land stammt Judo?|Japan
Welche Farbe hat das Trikot des Gesamtführenden bei der Tour de France?|Gelb
Wie viele Felder hat ein Schachbrett?|64|vierundsechzig
Welche Schachfigur zieht nur diagonal?|Läufer
Welche Sportart wird mit einem Puck gespielt?|Eishockey
Wie viele Minuten dauert ein reguläres Fußballspiel?|90|neunzig
`,
  "Sprache & Logik": `
Wie lautet die Mehrzahl von „Kaktus“?|Kakteen
Wie nennt man ein Wort mit gegensätzlicher Bedeutung?|Antonym|Gegenteil
Wie nennt man ein Gedicht aus 14 Zeilen, wie es Shakespeare schrieb?|Sonett
Wie lautet die nächste Zahl: 2, 4, 8, 16, …?|32
Wie lautet die nächste Zahl: 1, 1, 2, 3, 5, 8, …?|13
Wie lautet die nächste Zahl: 3, 6, 12, 24, …?|48
Wie viele Kanten hat ein Würfel?|12|zwölf
Wie viele Ecken hat ein Würfel?|8|acht
Welche ist die kleinste Primzahl?|2|zwei
Wie viele Minuten sind dreieinhalb Stunden?|210
Wie nennt man eine Figur mit acht Ecken?|Achteck|Oktagon
Wie viel ist die Quadratwurzel aus 144?|12|zwölf
Wie viele Grad beträgt die Winkelsumme eines Dreiecks?|180
Welches Wort passt nicht: Apfel, Birne, Karotte, Banane?|Karotte
Wie viele Vokale hat das deutsche Alphabet (a, e, i, o, u)?|5|fünf
`
};

const EST_RAW = {
  "Geografie": `
Wie hoch ist der Eiffelturm in Metern?|330|.15
Wie viele Millionen Einwohner hat Berlin (gerundet)?|3.8|.15
Wie lang ist der Rhein in Kilometern?|1230|.15
Wie hoch ist die Zugspitze in Metern?|2962|.1
Wie viele Länder sind in der EU?|27|.1
Wie tief ist der Marianengraben in Metern?|10900|.15
Wie lang ist der Äquator in Kilometern?|40075|.1
Wie hoch ist der Mount Everest in Metern?|8849|.1
Wie hoch ist die Freiheitsstatue samt Sockel in Metern?|93|.15
Wie viele Milliarden Menschen leben auf der Erde?|8.1|.1
Wie viele Millionen Einwohner hat Deutschland?|84|.08
Wie lang ist die Donau in Kilometern?|2850|.1
Wie hoch ist der Burj Khalifa in Metern?|828|.1
Wie viele Staaten sind Mitglied der Vereinten Nationen?|193|.08
Wie viele Kilometer beträgt die Luftlinie von Berlin nach München?|504|.1
`,
  "Wissenschaft": `
Wie viele Knochen hat ein erwachsener Mensch?|206|.15
Wie viele Minuten braucht das Sonnenlicht bis zur Erde?|8.3|.25
Wie alt ist die Erde in Milliarden Jahren?|4.5|.2
Wie viele Zähne hat ein Erwachsener?|32|.15
Wie schnell ist Schall in Luft in Metern pro Sekunde?|343|.1
Wie weit ist der Mond im Schnitt von der Erde entfernt (in Tausend Kilometern)?|384|.1
Wie schnell ist ein Gepard maximal in Kilometern pro Stunde?|110|.15
Wie heiß ist die Oberfläche der Sonne in Grad Celsius?|5500|.15
Wie viele Liter Blut hat ein Erwachsener ungefähr?|5|.25
Wie schwer kann ein Blauwal maximal werden (in Tonnen)?|150|.3
`,
  "Geschichte": `
In welchem Jahr wurde die Magna Carta unterzeichnet?|1215|.01
In welchem Jahr wurde das Brandenburger Tor fertiggestellt?|1791|.005
In welchem Jahr kam das erste iPhone auf den Markt?|2007|.002
Wie viele Jahre dauerte der Hundertjährige Krieg tatsächlich?|116|.1
`,
  "Film & Musik": `
Wie viele Tasten hat ein Klavier?|88|.1
Wie alt wurde Wolfgang Amadeus Mozart?|35|.1
Wie viele Oscars gewann „Titanic“?|11|.1
Wie lang ist „Der Herr der Ringe: Die Rückkehr des Königs“ in der Kinofassung in Minuten?|201|.1
`,
  "Sport": `
Wie lang ist ein Fußballfeld in Metern, üblich bei Profispielen?|105|.1
Wie lang ist ein Marathon in Metern?|42195|.02
Wie hoch hängt der Korb beim Basketball in Metern?|3.05|.05
Wie viele Zentimeter beträgt der Durchmesser eines Basketballkorbs?|45|.1
`,
  "Sprache & Logik": `
Wie viele Sprachen werden auf der Welt ungefähr gesprochen?|7000|.15
`
};

// Flaggen: [Ländercode, Name, Alternative]  (Bilder von flagcdn.com)
const FLAGS = [
  ["fr", "Frankreich"],
  ["it", "Italien"],
  ["es", "Spanien"],
  ["pt", "Portugal"],
  ["nl", "Niederlande"],
  ["be", "Belgien"],
  ["ch", "Schweiz"],
  ["at", "Österreich"],
  ["pl", "Polen"],
  ["cz", "Tschechien", "Tschechische Republik"],
  ["se", "Schweden"],
  ["no", "Norwegen"],
  ["fi", "Finnland"],
  ["dk", "Dänemark"],
  ["ie", "Irland"],
  ["gr", "Griechenland"],
  ["tr", "Türkei"],
  ["ua", "Ukraine"],
  ["hu", "Ungarn"],
  ["ro", "Rumänien"],
  ["jp", "Japan"],
  ["kr", "Südkorea"],
  ["cn", "China"],
  ["in", "Indien"],
  ["br", "Brasilien"],
  ["ar", "Argentinien"],
  ["mx", "Mexiko"],
  ["ca", "Kanada"],
  ["au", "Australien"],
  ["nz", "Neuseeland"],
  ["za", "Südafrika"],
  ["eg", "Ägypten"],
  ["ma", "Marokko"],
  ["ng", "Nigeria"],
  ["ke", "Kenia"],
  ["cl", "Chile"],
  ["co", "Kolumbien"],
  ["pe", "Peru"],
  ["il", "Israel"],
  ["th", "Thailand"],
  ["vn", "Vietnam"],
  ["id", "Indonesien"],
  ["sa", "Saudi-Arabien"],
  ["is", "Island"],
  ["hr", "Kroatien"],
  ["rs", "Serbien"],
  ["bg", "Bulgarien"]
];

// Tiere: [Emoji, Name, Alternative]
const ANIMALS = [
  ["🦘", "Känguru"], ["🦥", "Faultier"], ["🦔", "Igel"], ["🦏", "Nashorn"], ["🦛", "Nilpferd", "Flusspferd"], ["🦩", "Flamingo"],
  ["🦦", "Otter"], ["🦫", "Biber"], ["🦙", "Lama"], ["🦬", "Bison", "Wisent"], ["🦭", "Robbe", "Seehund"], ["🦨", "Stinktier"],
  ["🦡", "Dachs"], ["🦤", "Dodo"], ["🦣", "Mammut"], ["🦧", "Orang-Utan", "Orang Utan"], ["🐃", "Wasserbüffel"],
  ["🦑", "Tintenfisch", "Kalmar"], ["🪼", "Qualle"], ["🐡", "Kugelfisch", "Igelfisch"], ["🦕", "Langhalssaurier", "Sauropode", "Brachiosaurus"],
  ["🐊", "Krokodil"], ["🐏", "Widder", "Schaf"], ["🪲", "Käfer"], ["🦗", "Grille"], ["🪱", "Wurm", "Regenwurm"], ["🐫", "Kamel", "Trampeltier"],
  ["🐪", "Dromedar"], ["🦂", "Skorpion"], ["🦞", "Hummer"], ["🦐", "Garnele", "Shrimp"], ["🐿️", "Streifenhörnchen", "Eichhörnchen"],
  ["🦃", "Truthahn", "Pute"], ["🪿", "Gans"], ["🦚", "Pfau"], ["🐗", "Wildschwein"], ["🦎", "Eidechse"], ["🐙", "Oktopus", "Krake"]
];


// ---------- ZUSÄTZLICHE FRAGEN (gleiches Format wie oben) ----------
const MORE = {
  "Natur & Tiere": `
Wie nennt man ein junges Pferd?|Fohlen
Wie nennt man ein junges Schwein?|Ferkel
Wie nennt man ein junges Schaf?|Lamm
Wie nennt man ein junges Reh?|Kitz
Wie nennt man ein junges Huhn?|Küken
Wie nennt man ein junges Wildschwein?|Frischling
Welches Tier kann seinen Kopf fast um 270 Grad drehen?|Eule
Welches Säugetier legt Eier?|Schnabeltier|Ameisenigel
Wie nennt man Tiere, die nur Pflanzen fressen?|Pflanzenfresser|Herbivoren
Wie nennt man Tiere, die nur Fleisch fressen?|Fleischfresser|Karnivoren
Welcher flugunfähige Vogel lebt in Australien?|Emu
Welches Insekt produziert Honig?|Biene|Honigbiene
Wie heißt der größte Vogel der Welt?|Strauß
Welches Tier baut Dämme?|Biber
Welche Katze ist die größte der Welt?|Tiger
Wie viele Arme hat ein Oktopus?|8|acht
Wovon ernähren sich Pandas hauptsächlich?|Bambus
Welches Tier ist das höchste der Welt?|Giraffe
Was wird aus einer Raupe?|Schmetterling
Welche Blume dreht sich nach der Sonne?|Sonnenblume
Welcher Baum trägt Eicheln?|Eiche
Wie heißt der höchste Baum der Welt?|Küstenmammutbaum|Mammutbaum|Redwood
Wie nennt man eine Gruppe von Wölfen?|Rudel
Wie nennt man eine Gruppe von Fischen?|Schwarm
Wie heißt ein männliches Pferd?|Hengst
Wie heißt ein weibliches Pferd?|Stute
Welches Tier ist in Fabeln als „Meister Lampe“ bekannt?|Hase
Welches Tier ist in Fabeln als „Meister Petz“ bekannt?|Bär|Braunbär
Welches Landraubtier ist das größte?|Eisbär
Welches ist das größte Reptil der Welt?|Salzwasserkrokodil|Leistenkrokodil
Welches Tier hat einen Rüssel und große Stoßzähne?|Elefant`,
  "Essen & Trinken": `
Aus welchem Land stammt Kimchi?|Südkorea|Korea
Welcher Käse wird klassisch auf einer Pizza Margherita verwendet?|Mozzarella
Welcher Käse ist für seine großen Löcher bekannt?|Emmentaler
Aus welchem Getreide wird Bier hauptsächlich gebraut?|Gerste
Aus welcher Pflanze wird Tequila hergestellt?|Agave
Welches Gewürz färbt Curry gelb?|Kurkuma
In welcher Stadt soll die Currywurst erfunden worden sein?|Berlin
Wie heißt der japanische Reiswein?|Sake
Woraus wird Tofu hergestellt?|Sojabohnen|Soja
Wie heißt das italienische Dessert mit Mascarpone und Kaffee?|Tiramisu
Wie heißt die kalte spanische Tomatensuppe?|Gazpacho
Welche Nuss steckt in Nutella?|Haselnuss|Haselnüsse
Wie heißt das französische Hörnchen-Gebäck?|Croissant
Welche Frucht ist botanisch eine Beere: Banane oder Erdbeere?|Banane
Welche Zutat ist die Basis von Hummus?|Kichererbsen
Aus welchem Land stammt der Käse Gouda?|Niederlande|Holland
Wie heißt das Getränk aus fermentiertem Tee?|Kombucha
Welches Land ist der größte Kaffeeproduzent der Welt?|Brasilien
Welche Schokolade enthält keine Milch?|Zartbitter|Zartbitterschokolade|Dunkle Schokolade
Aus welchem Land stammt die Pizza?|Italien
Aus welcher Pflanze wird Zucker in Europa hauptsächlich gewonnen?|Zuckerrübe
Aus welcher Frucht wird Wein hergestellt?|Trauben|Weintrauben
Welches Gemüse bringt beim Schneiden zum Weinen?|Zwiebel
Wie heißt das türkische Gericht aus Fleisch vom Drehspieß?|Döner|Döner Kebab`,
  "Technik & Games": `
Wie heißt die Prinzessin, die Mario retten muss?|Peach|Prinzessin Peach
Welches Pokémon trägt die Nummer 25 im Pokédex?|Pikachu
Wie heißt das russische Block-Puzzle-Spiel von 1984?|Tetris
Welche Firma stellt die PlayStation her?|Sony
Welche Firma stellt die Xbox her?|Microsoft
Welche Firma stellt die Switch her?|Nintendo
Wie heißt der Hauptgegner von Mario?|Bowser
Welches Unternehmen gründeten Larry Page und Sergey Brin?|Google
Wer gründete Facebook?|Mark Zuckerberg|Zuckerberg
Wer gründete Amazon?|Jeff Bezos|Bezos
Wofür steht die Abkürzung CPU?|Central Processing Unit|Prozessor
Wofür steht PDF?|Portable Document Format
Wie viele Bit hat ein Byte?|8|acht
Wie heißt das Betriebssystem von Google für Smartphones?|Android
Welche Farbe hat der Geist Blinky bei Pac-Man?|Rot
Wie heißt das Battle-Royale-Spiel von Epic Games?|Fortnite
Wofür steht die Abkürzung KI?|Künstliche Intelligenz
Wie heißt die Suchmaschine von Microsoft?|Bing
Wer erfand das World Wide Web?|Tim Berners-Lee|Berners-Lee
Wofür steht die Abkürzung PC?|Personal Computer
Wie heißt der blaue Igel von Sega?|Sonic
Wie heißt der Klempner mit der roten Mütze von Nintendo?|Mario|Super Mario`,
  "Comics & Märchen": `
Wie heißt der kleine Gallier, der mit Obelix gegen die Römer kämpft?|Asterix
Wie heißt der Hund von Asterix und Obelix?|Idefix
Was braut der Druide Miraculix?|Zaubertrank
Was trägt Obelix gerne auf dem Rücken?|Hinkelstein|Menhir
Wie heißt der Cowboy, der schneller zieht als sein Schatten?|Lucky Luke
Wie heißt das Pferd von Lucky Luke?|Jolly Jumper
Wie heißt die Verbrecherbande, die Lucky Luke jagt?|Daltons|Die Daltons
Wie heißt der dümmste Hund des Wilden Westens bei Lucky Luke?|Rantanplan
Wie heißt das Pferd von Yakari?|Kleiner Donner
Wie heißt der kleine Sioux-Junge, der mit Tieren sprechen kann?|Yakari
Wie heißt der Junge, der im Dschungel bei Wölfen aufwächst?|Mogli|Mowgli
Wie heißt der Bär im „Dschungelbuch“?|Balu
Wie heißt der schwarze Panther im „Dschungelbuch“?|Baghira|Bagheera
Wie heißt der Tiger im „Dschungelbuch“?|Shir Khan|Shere Khan
Wie heißt die Schlange im „Dschungelbuch“?|Kaa
Wie heißt der Kobold, der bei Meister Eder lebt?|Pumuckl
Wie heißt die kleine Biene aus der Kinderserie?|Maja|Biene Maja
Wie heißt der kleine Wikinger mit den klugen Ideen?|Wickie
Wie heißt der Hund von Charlie Brown?|Snoopy
Wie heißt die gelbe Familie aus Springfield?|Simpsons|Die Simpsons
Wie heißt der Schwamm, der in einer Ananas unter dem Meer wohnt?|SpongeBob|SpongeBob Schwammkopf
Wie heißt der rosa Seestern bei SpongeBob?|Patrick
Wie heißt die Maus von Walt Disney?|Micky Maus|Micky
Wie heißt der Enterich von Disney?|Donald Duck|Donald
Welches Märchen handelt von einem Mädchen mit rotem Umhang?|Rotkäppchen
Wie viele Zwerge leben bei Schneewittchen?|7|sieben
Welche Märchenfigur verlor einen gläsernen Schuh?|Aschenputtel|Cinderella
Wie heißen die Geschwister, die im Wald ein Knusperhäuschen finden?|Hänsel und Gretel
In was verwandelt sich der Prinz, wenn man ihn nicht küsst?|Frosch
Wer sammelte Märchen wie „Hänsel und Gretel“?|Brüder Grimm|Grimm
Wie heißt der Hund von Micky Maus?|Pluto
Wie heißt der junge Löwe in „Der König der Löwen“?|Simba
Wie heißt die Roboterkatze mit der Zaubertasche aus Japan?|Doraemon
Wie heißt der Held von „One Piece“ mit dem Strohhut?|Ruffy|Luffy
Wie heißen die beiden Schwestern in „Die Eiskönigin“?|Elsa und Anna|Anna und Elsa`,
  "Sprache & Logik": `
Ergänze das Sprichwort: Wer anderen eine Grube gräbt, …|fällt selbst hinein|fällt selbst rein
Ergänze das Sprichwort: Der Apfel fällt nicht weit vom …|Stamm
Ergänze das Sprichwort: Morgenstund hat Gold im …|Mund
Ergänze das Sprichwort: Ohne Fleiß kein …|Preis
Ergänze das Sprichwort: Wer rastet, der …|rostet
Ergänze das Sprichwort: Übung macht den …|Meister
Ergänze das Sprichwort: Lügen haben kurze …|Beine
Ergänze das Sprichwort: Der frühe Vogel fängt den …|Wurm
Ergänze das Sprichwort: Wo gehobelt wird, da fallen …|Späne
Ergänze das Sprichwort: Eine Schwalbe macht noch keinen …|Sommer
Ergänze das Sprichwort: Reden ist Silber, Schweigen ist …|Gold
Ergänze das Sprichwort: Man soll den Tag nicht vor dem … loben|Abend
Ergänze das Sprichwort: Dem geschenkten Gaul schaut man nicht ins …|Maul
Ergänze das Sprichwort: Liebe geht durch den …|Magen
Ergänze das Sprichwort: Ein blindes Huhn findet auch mal ein …|Korn
Ergänze das Sprichwort: Wer die Wahl hat, hat die …|Qual
Ergänze das Sprichwort: Kleinvieh macht auch …|Mist
Ergänze das Sprichwort: In der Kürze liegt die …|Würze
Wie lautet die Mehrzahl von „Praktikum“?|Praktika
Wie lautet die Mehrzahl von „Virus“?|Viren
Wie lautet die Mehrzahl von „Museum“?|Museen
Welche Wortart ist „schnell“?|Adjektiv|Eigenschaftswort
Wie viele Fälle gibt es im Deutschen?|4|vier
Wie heißt der Fall, der mit „wem?“ erfragt wird?|Dativ|3. Fall
Wie heißt der Fall, der mit „wessen?“ erfragt wird?|Genitiv|2. Fall
Wie viele Stück sind ein Dutzend?|12|zwölf
Wie viel ist ein Gros?|144
Welche Zahl steht für das römische L?|50|fünfzig
Welche Zahl ist MCM in römischen Ziffern?|1900
Wie viel ist 2 hoch 10?|1024
Wie viele Primzahlen gibt es zwischen 1 und 10?|4|vier
Rätsel: Was hat Zähne, kann aber nicht beißen?|Kamm
Rätsel: Was wird nasser, je mehr es trocknet?|Handtuch
Rätsel: Was kann man brechen, ohne es zu berühren?|Versprechen|Ein Versprechen
Rätsel: Was hat einen Hals, aber keinen Kopf?|Flasche
Rätsel: Was hat Hände, aber kann nicht klatschen?|Uhr
Rätsel: Je mehr du davon nimmst, desto mehr lässt du zurück. Was ist es?|Schritte|Fußspuren|Spuren
Rätsel: Was hat Tasten, aber kein Schloss?|Klavier|Tastatur
Rätsel: Was gehört dir, wird aber meist von anderen benutzt?|Name|Dein Name`,
  "Geografie": `
Wie heißt die Hauptstadt von Chile?|Santiago|Santiago de Chile
Wie heißt die Hauptstadt von Marokko?|Rabat
Wie heißt die Hauptstadt von Ghana?|Accra
Wie heißt die Hauptstadt von Äthiopien?|Addis Abeba
Wie heißt die Hauptstadt des Iran?|Teheran
Wie heißt die Hauptstadt des Irak?|Bagdad
Wie heißt die Hauptstadt von Slowenien?|Ljubljana
Wie heißt die Hauptstadt der Slowakei?|Bratislava
Wie heißt die Hauptstadt von Litauen?|Vilnius
Wie heißt die Hauptstadt von Lettland?|Riga
Wie heißt die Hauptstadt von Estland?|Tallinn
Welcher Fluss fließt durch Hamburg?|Elbe
Welcher Fluss fließt durch Berlin?|Spree
Welcher Fluss fließt durch Prag?|Moldau
Welcher Fluss fließt durch Köln?|Rhein
Auf welchem Kontinent liegt die Mongolei?|Asien
Welches ist das flächenmäßig größte Bundesland Deutschlands?|Bayern
Welches ist das flächenmäßig kleinste Bundesland Deutschlands?|Bremen
Welches Land hat die längste Küste der Welt?|Kanada
In welchem Land liegt der Kilimandscharo?|Tansania
Welcher See liegt zwischen Kenia, Uganda und Tansania?|Victoriasee
Wie heißt die Wüste im Süden Afrikas?|Kalahari
Wie heißt der längste Fluss Asiens?|Jangtse|Yangtze`,
  "Wissenschaft": `
Wie lautet das chemische Symbol für Kupfer?|Cu
Wie lautet das chemische Symbol für Blei?|Pb
Wie lautet das chemische Symbol für Kalium?|K
Welches Edelgas hat das Symbol Ne?|Neon
Wie heißt der längste Knochen des Menschen?|Oberschenkelknochen|Femur
Welches Organ ist die zentrale Entgiftungsdrüse des Körpers?|Leber
Wie heißt die Schicht der Atmosphäre, die vor UV-Strahlung schützt?|Ozonschicht
Welcher Planet ist für seine auffälligen Ringe bekannt?|Saturn
Welcher Planet wird der Rote Planet genannt?|Mars
Welcher Planet ist der heißeste im Sonnensystem?|Venus
Wie heißt die Wissenschaft vom Wetter?|Meteorologie
Wie nennt man den Übergang von flüssig zu gasförmig?|Verdampfen|Verdunsten
Wie heißt die Einheit der Temperatur im internationalen System?|Kelvin
Wer formulierte das Gravitationsgesetz?|Newton|Isaac Newton
Wer entdeckte die Röntgenstrahlen?|Röntgen|Wilhelm Conrad Röntgen
Wer erfand das Dynamit?|Nobel|Alfred Nobel
Wie nennt man Wissenschaftler, die Gesteine erforschen?|Geologe|Geologen`,
  "Geschichte": `
Wer war der erste Kaiser des Römischen Reiches?|Augustus
Wie hieß das Schiff, mit dem Charles Darwin reiste?|Beagle|HMS Beagle
In welchem Jahr wurde Deutschland wiedervereinigt?|1990
Wer war Königin von Großbritannien von 1952 bis 2022?|Elisabeth II.|Elizabeth II|Queen Elizabeth II.
In welchem Jahr fand die Oktoberrevolution in Russland statt?|1917
Welcher Gelehrte wurde für das heliozentrische Weltbild von der Kirche verfolgt?|Galileo Galilei|Galilei
Welches antike Weltwunder in Ägypten ist noch erhalten?|Pyramiden|Cheops-Pyramide|Große Pyramide
In welchem Jahr fanden die ersten modernen Olympischen Spiele statt?|1896
Welche Seuche wütete im 14. Jahrhundert in Europa?|Pest|Schwarzer Tod
Wer rief 1949 die Volksrepublik China aus?|Mao Zedong|Mao`,
  "Film & Musik": `
Wer spielte den Joker in „The Dark Knight“?|Heath Ledger|Ledger
Wer sang „Rolling in the Deep“?|Adele
Welche Band besteht unter anderem aus Mick Jagger und Keith Richards?|Rolling Stones|The Rolling Stones
Welche Band sang „Dancing Queen“?|ABBA
Welcher Sänger wird „King of Rock ’n’ Roll“ genannt?|Elvis Presley|Elvis
Wie viele Saiten hat eine Violine?|4|vier
Wer komponierte „Die vier Jahreszeiten“?|Vivaldi|Antonio Vivaldi
Wer spielt Captain Jack Sparrow?|Johnny Depp|Depp
Wer führte bei „Jurassic Park“ Regie?|Steven Spielberg|Spielberg
Wie heißt die Hauptfigur in „Matrix“?|Neo
Wie heißt der graue Zauberer in „Der Herr der Ringe“?|Gandalf`,
  "Sport": `
Wie viele Spieler hat ein Eishockeyteam gleichzeitig auf dem Eis, mit Torwart?|6|sechs
Wer ist deutscher Fußball-Rekordmeister?|FC Bayern München|Bayern München|Bayern
In welcher Sportart gibt es den „Slam Dunk“?|Basketball
Welches Land richtete die Olympischen Spiele 2008 aus?|China
Wie viele Punkte bringt ein Dreier im Basketball?|3|drei
Welche Karte zeigt der Schiedsrichter bei einem Platzverweis?|Rote Karte|Rot
Wie heißt das berühmteste Radrennen in Frankreich?|Tour de France
In welchem Land wurde der moderne Fußball erfunden?|England
Wie viele Spieler hat ein Rugby-Union-Team auf dem Feld?|15|fünfzehn
Wie nennt man null Punkte beim Tennis?|Love`
};

// Wahr oder falsch:  Aussage|w  oder  Aussage|f
const WF = {
  "Natur & Tiere": `
Ein Oktopus hat drei Herzen.|w
Fledermäuse sind Vögel.|f
Delfine sind Fische.|f
Ein Strauß kann fliegen.|f
Pinguine leben am Nordpol.|f
Spinnen sind Insekten.|f
Wale atmen durch Kiemen.|f
Schnecken haben Zähne.|w
Haie sind Säugetiere.|f
Ein Schmetterling kann mit den Füßen schmecken.|w
Goldfische haben ein Gedächtnis von nur drei Sekunden.|f`,
  "Wissenschaft": `
Die Sonne ist ein Planet.|f
Licht ist schneller als Schall.|w
Das Blut in unseren Venen ist blau.|f
Wasser kocht auf einem hohen Berg bei niedrigerer Temperatur.|w
Diamant besteht aus Kohlenstoff.|w
Ein Blitz ist heißer als die Oberfläche der Sonne.|w
Der Mond hat eine dichte Atmosphäre wie die Erde.|f`,
  "Geografie": `
Die Hauptstadt der Schweiz ist Zürich.|f
Istanbul ist die Hauptstadt der Türkei.|f
Der Nil mündet ins Rote Meer.|f
Russland erstreckt sich über mehr als zehn Zeitzonen.|w
Der Vatikan ist ein eigener Staat.|w
Australien ist gleichzeitig ein Land und ein Kontinent.|w`,
  "Geschichte": `
Die Pyramiden von Gizeh wurden von den Römern gebaut.|f
Die Titanic sank auf ihrer Jungfernfahrt.|w
Die Berliner Mauer stand 28 Jahre lang.|w
Kolumbus betrat 1492 das nordamerikanische Festland.|f`,
  "Essen & Trinken": `
Honig kann nach Jahrtausenden noch genießbar sein.|w
Tomaten sind botanisch gesehen Früchte.|w
Erdnüsse sind botanisch gesehen Nüsse.|f`,
  "Technik & Games": `
Das erste iPhone hatte eine Frontkamera.|f
Die Programmiersprache Python ist nach der Schlange benannt.|f
Ein Byte besteht aus 8 Bit.|w`,
  "Sport": `
Ein Fußballtor ist 7,32 Meter breit.|w
Beim Tennis steht „Love“ für null Punkte.|w`,
  "Film & Musik": `
„Der Pate“ wurde von Quentin Tarantino gedreht.|f
Beethoven komponierte „Die vier Jahreszeiten“.|f
Die Mona Lisa hängt im Louvre.|w`
};

// Emoji-Rätsel: [Emojis, Kategorie, Frage, Antworten...]
const EMOJI = [
  ["🦁👑", "Film & Musik", "Welcher Film wird hier durch Emojis dargestellt?", "Der König der Löwen", "König der Löwen"],
  ["👸❄️⛄", "Film & Musik", "Welcher Film wird hier durch Emojis dargestellt?", "Die Eiskönigin", "Frozen"],
  ["🐠🔍", "Film & Musik", "Welcher Film wird hier durch Emojis dargestellt?", "Findet Nemo", "Nemo"],
  ["🚢🧊💔", "Film & Musik", "Welcher Film wird hier durch Emojis dargestellt?", "Titanic"],
  ["🕷️🧑", "Film & Musik", "Welche Filmfigur wird hier durch Emojis dargestellt?", "Spider-Man", "Spiderman"],
  ["🦇🌃", "Film & Musik", "Welche Filmfigur wird hier durch Emojis dargestellt?", "Batman"],
  ["🧙💍🌋", "Film & Musik", "Welcher Film wird hier durch Emojis dargestellt?", "Der Herr der Ringe", "Herr der Ringe"],
  ["🦈🌊😱", "Film & Musik", "Welcher Film wird hier durch Emojis dargestellt?", "Der weiße Hai", "Weißer Hai", "Jaws"],
  ["🐀👨‍🍳🍝", "Film & Musik", "Welcher Film wird hier durch Emojis dargestellt?", "Ratatouille"],
  ["🎈🏠👴", "Film & Musik", "Welcher Film wird hier durch Emojis dargestellt?", "Oben", "Up"],
  ["🤠🧸🚀", "Film & Musik", "Welcher Film wird hier durch Emojis dargestellt?", "Toy Story"],
  ["🐼🥋", "Film & Musik", "Welcher Film wird hier durch Emojis dargestellt?", "Kung Fu Panda"],
  ["👸🍎😴", "Comics & Märchen", "Welches Märchen wird hier durch Emojis dargestellt?", "Schneewittchen"],
  ["🐺👵🔴", "Comics & Märchen", "Welches Märchen wird hier durch Emojis dargestellt?", "Rotkäppchen"],
  ["👸🐸", "Comics & Märchen", "Welches Märchen wird hier durch Emojis dargestellt?", "Der Froschkönig", "Froschkönig"],
  ["🧞🪔🐒", "Film & Musik", "Welcher Film wird hier durch Emojis dargestellt?", "Aladdin"],
  ["🦖🌴🚙", "Film & Musik", "Welcher Film wird hier durch Emojis dargestellt?", "Jurassic Park", "Jurassic World"],
  ["👽🚲🌙", "Film & Musik", "Welcher Film wird hier durch Emojis dargestellt?", "E.T.", "ET"],
  ["🧙⚡🦉", "Film & Musik", "Welche Filmreihe wird hier durch Emojis dargestellt?", "Harry Potter"],
  ["🚀⭐⚔️", "Film & Musik", "Welche Filmreihe wird hier durch Emojis dargestellt?", "Star Wars"],
  ["🏴‍☠️🦜🌊", "Film & Musik", "Welche Filmreihe wird hier durch Emojis dargestellt?", "Fluch der Karibik", "Piraten der Karibik"],
  ["🌧️☀️🌈", "Sprache & Logik", "Welches Wort wird hier durch Emojis dargestellt?", "Regenbogen"],
  ["⚽🏆🌍", "Sport", "Welches Ereignis wird hier durch Emojis dargestellt?", "Fußball-WM", "Weltmeisterschaft", "WM"],
  ["🎅🎄🎁", "Sprache & Logik", "Welches Fest wird hier durch Emojis dargestellt?", "Weihnachten"],
  ["🐰🥚🌷", "Sprache & Logik", "Welches Fest wird hier durch Emojis dargestellt?", "Ostern"],
  ["🎃👻🍬", "Sprache & Logik", "Welches Fest wird hier durch Emojis dargestellt?", "Halloween"],
  ["🧑‍🚀🌕🇺🇸", "Geschichte", "Welches Ereignis wird hier durch Emojis dargestellt?", "Mondlandung", "Apollo 11"],
  ["☕🥐🗼", "Geografie", "Welche Stadt wird hier durch Emojis dargestellt?", "Paris"],
  ["🍕🍝🏛️", "Geografie", "Welches Land wird hier durch Emojis dargestellt?", "Italien"]
];

// ---------- ETWAS SCHWERERE FRAGEN (werden häufiger gestellt) ----------
const HARD2 = {
  "Geografie": `
Welcher Staat hat die Hauptstadt Ouagadougou?|Burkina Faso
Wie heißt die Hauptstadt von Bhutan?|Thimphu
Wie heißt die Hauptstadt von Usbekistan?|Taschkent
Wie heißt die Hauptstadt von Madagaskar?|Antananarivo
Wie heißt die Hauptstadt von Kamerun?|Jaunde|Yaoundé
Wie heißt die offizielle Hauptstadt von Tansania?|Dodoma
Wie heißt die Hauptstadt von Aserbaidschan?|Baku
Wie heißt die Hauptstadt von Georgien?|Tiflis
Wie heißt die Hauptstadt von Armenien?|Eriwan
Welches Land besitzt die meisten Inseln der Welt?|Schweden
Welcher Fluss bildet einen Teil der Grenze zwischen Deutschland und Polen?|Oder
Welcher See ist der tiefste der Welt?|Baikalsee|Baikal
Wie heißt die Meerenge zwischen Asien und Nordamerika?|Beringstraße
Welches Gebirge trennt Frankreich und Spanien?|Pyrenäen
Wie heißt die größte Stadt der Schweiz?|Zürich
Welche Stadt liegt auf zwei Kontinenten?|Istanbul
Wie heißt die zweitgrößte Stadt Deutschlands?|Hamburg
Wie viele Länder grenzen direkt an Deutschland?|9|neun
Welcher Zwergstaat liegt komplett in Italien und ist nicht der Vatikan?|San Marino
Welcher Fluss mündet bei Duisburg in den Rhein?|Ruhr
Welcher Inselstaat liegt vor der Südspitze Indiens?|Sri Lanka
In welchem Land liegt die Felsenstadt Petra?|Jordanien
In welchem Land liegt die Tempelanlage Angkor Wat?|Kambodscha
Welcher Fluss fließt durch Lissabon?|Tejo|Tajo`,
  "Wissenschaft": `
Wie heißt das negativ geladene Teilchen im Atom?|Elektron
Welches Zellorganell gilt als Kraftwerk der Zelle?|Mitochondrium|Mitochondrien
Welches Hormon senkt den Blutzucker?|Insulin
Welches Gas ist an der Rostbildung beteiligt?|Sauerstoff
Wie viele Elemente kennt das Periodensystem?|118
Welches Element hat die Ordnungszahl 79?|Gold
Welches Element hat die Ordnungszahl 26?|Eisen
Welches ist das häufigste Metall in der Erdkruste?|Aluminium
Wie heißt die Galaxie, in der unser Sonnensystem liegt?|Milchstraße
Wie heißt die nächste große Nachbargalaxie der Milchstraße?|Andromeda|Andromedagalaxie
Wie heißt der größte Mond des Jupiter?|Ganymed
Welcher Planet rotiert praktisch „auf der Seite“?|Uranus
Wer entdeckte die Vererbungsregeln an Erbsenpflanzen?|Gregor Mendel|Mendel
Wer entwickelte die Evolutionstheorie durch natürliche Auslese?|Charles Darwin|Darwin
Wer entdeckte zusammen mit ihrem Mann das Radium?|Marie Curie|Curie
Welches Element hat das Symbol W?|Wolfram
Welches Element hat das Symbol Sn?|Zinn
Wie nennt man das Verhältnis von Umfang zu Durchmesser eines Kreises?|Pi|Kreiszahl
Wie heißt der sonnennächste Punkt der Erdbahn?|Perihel
Welches Organell macht in Pflanzenzellen die Fotosynthese?|Chloroplast|Chloroplasten
Wie nennt man den Abbau von Zucker ohne Sauerstoff?|Gärung|Fermentation
Welche Kraft hält die Planeten auf ihren Bahnen um die Sonne?|Gravitation|Schwerkraft`,
  "Geschichte": `
Wie hieß die römische Göttin der Liebe?|Venus
Wer war der erste Bundespräsident der Bundesrepublik Deutschland?|Theodor Heuss|Heuss
Wie hieß der Vertrag, der 1919 den Ersten Weltkrieg beendete?|Versailler Vertrag|Vertrag von Versailles
In welchem Jahr wurde das Deutsche Kaiserreich gegründet?|1871
Wer wurde 1871 erster Reichskanzler?|Bismarck|Otto von Bismarck
Welches Reich eroberte Hernán Cortés?|Aztekenreich|Azteken
Wer eroberte das Inkareich?|Francisco Pizarro|Pizarro
Wer umsegelte 1488 als erster Europäer das Kap der Guten Hoffnung?|Bartolomeu Dias|Dias
Wer war der erste Mensch auf dem Mond?|Neil Armstrong|Armstrong
Wie hieß der erste künstliche Erdsatellit?|Sputnik|Sputnik 1
In welchem Jahr eroberten die Osmanen Konstantinopel?|1453
Wie hieß die Schlacht von 1066 in England?|Schlacht bei Hastings|Hastings
Wer wurde im Jahr 800 zum Kaiser gekrönt?|Karl der Große
Wie hieß die letzte ägyptische Pharaonin aus dem Haus der Ptolemäer?|Kleopatra|Cleopatra
Welche japanische Stadt wurde 1945 zuerst von einer Atombombe getroffen?|Hiroshima
Wer war der letzte Zar von Russland?|Nikolaus II.|Nikolaus II|Zar Nikolaus II.
Welcher König ließ im 17. Jahrhundert Schloss Versailles ausbauen?|Ludwig XIV.|Ludwig XIV|Sonnenkönig
Welche Stadt war die Hauptstadt des Byzantinischen Reiches?|Konstantinopel
Wer veröffentlichte 1517 die 95 Thesen?|Martin Luther|Luther`,
  "Film & Musik": `
Wer führte bei „Der Pate“ Regie?|Francis Ford Coppola|Coppola
Wer komponierte den „Bolero“?|Maurice Ravel|Ravel
Wer komponierte das Ballett „Der Nussknacker“?|Tschaikowsky|Pjotr Iljitsch Tschaikowsky
Wer komponierte „Die Moldau“?|Smetana|Bedřich Smetana
In welcher Oper von Bizet kommt die Habanera vor?|Carmen
Wer sang „Space Oddity“?|David Bowie|Bowie
Welche Band hatte den Hit „Wonderwall“?|Oasis
Welche Band spielte „Stairway to Heaven“?|Led Zeppelin
Wer führte bei „Schindlers Liste“ Regie?|Steven Spielberg|Spielberg
Wer spielte die Titelrolle in „Forrest Gump“?|Tom Hanks|Hanks
Wer führte bei „Das Boot“ Regie?|Wolfgang Petersen|Petersen
Wer führte bei „Pans Labyrinth“ Regie?|Guillermo del Toro|del Toro
Welche Band spielte „Smoke on the Water“?|Deep Purple
Wie heißt das Musical mit den singenden Katzen?|Cats
Wer komponierte „Das Phantom der Oper“?|Andrew Lloyd Webber|Lloyd Webber
Wer schrieb „Der kleine Prinz“?|Antoine de Saint-Exupéry|Saint-Exupéry
Wer schrieb „Die Blechtrommel“?|Günter Grass|Grass
Wer malte „Das Mädchen mit dem Perlenohrring“?|Vermeer|Jan Vermeer
Wer malte „Der Schrei“?|Edvard Munch|Munch
Wer malte die zerfließenden Uhren in „Die Beständigkeit der Erinnerung“?|Salvador Dalí|Dalí|Dali`,
  "Sport": `
Wer hält den Weltrekord über 100 Meter der Männer mit 9,58 Sekunden?|Usain Bolt|Bolt
Wie viele Grand-Slam-Turniere gibt es pro Jahr?|4|vier
Welcher Fußballverein trägt den Beinamen „Die Alte Dame“?|Juventus Turin|Juventus
Wie oft wurde Deutschland Fußball-Weltmeister der Männer?|4|vier
Wie heißt die Hochsprungtechnik, bei der man rückwärts über die Latte springt?|Fosbury-Flop|Fosbury Flop
Wie heißt das Heimstadion von Real Madrid?|Santiago Bernabéu|Bernabéu
In welcher Stadt fanden die Olympischen Sommerspiele 2024 statt?|Paris
Wie viele Spieler stehen beim Volleyball pro Team auf dem Feld?|6|sechs
Wie heißt der Nationen-Wettbewerb im Männer-Tennis?|Davis Cup`,
  "Technik & Games": `
Wie heißt die 2014 vorgestellte Programmiersprache von Apple?|Swift
Wer erfand den Dieselmotor?|Rudolf Diesel|Diesel
Wer meldete 1886 das Patent für das Automobil mit Verbrennungsmotor an?|Carl Benz|Benz
Wofür steht HTML?|HyperText Markup Language
Wofür steht RAM?|Random Access Memory|Arbeitsspeicher
Wie heißt die Heldin der „Tomb Raider“-Spiele?|Lara Croft
Wie heißt die Hauptfigur der „The Witcher“-Reihe?|Geralt|Geralt von Riva
Wie heißt die Ingame-Währung in Fortnite?|V-Bucks
Wer gilt als Erfinder des Telefons?|Alexander Graham Bell|Bell`,
  "Essen & Trinken": `
Aus welchem Land stammt das Gericht Pad Thai?|Thailand
Aus welchem Land stammt die Sachertorte?|Österreich
Aus welchem Land stammt Feta?|Griechenland
Wie heißt das cremig gekochte italienische Reisgericht?|Risotto
Aus welcher Pflanze wird Vanille gewonnen?|Orchidee|Vanilleorchidee
Woraus wird Marzipan hauptsächlich gemacht?|Mandeln|Mandel`,
  "Natur & Tiere": `
Wie heißt das größte Nagetier der Welt, das im Amazonasgebiet lebt?|Capybara|Wasserschwein
Wie heißt das Beuteltier aus Tasmanien mit dem lauten Kreischen?|Tasmanischer Teufel|Beutelteufel
Wie heißt das Giraffen-Verwandte mit den gestreiften Beinen aus dem Kongo?|Okapi
Wie heißt der südamerikanische Ameisenfresser mit dem langen Maul?|Großer Ameisenbär|Ameisenbär
Welches Meeressäugetier gilt als Vorbild der Meerjungfrauen-Legende?|Seekuh|Manati|Dugong
Welcher Wal hat einen langen spiralförmigen Stoßzahn und wird „Einhorn des Meeres“ genannt?|Narwal
Wie heißt der größte Hirsch der Welt?|Elch
Wie heißt der flugunfähige Nationalvogel Neuseelands?|Kiwi
Wie heißt die größte Echse der Welt?|Komodowaran|Komodo-Waran
Welches Meerestier gehört zu den Kopffüßern und hat zehn Arme?|Tintenfisch|Kalmar|Sepia
Wie heißt das Tier aus den Anden mit besonders feiner Wolle, verwandt mit dem Lama?|Alpaka|Vikunja
Welcher bunte Vogel Südamerikas hat einen riesigen Schnabel?|Tukan
Wie heißt der kleine Wüstenfuchs mit den riesigen Ohren?|Fennek|Wüstenfuchs
Welches Tier mit Panzer kann sich zu einer Kugel einrollen und lebt in Südamerika?|Gürteltier
Welches australische Beuteltier produziert würfelförmigen Kot?|Wombat
Welches australische Tier schläft bis zu 20 Stunden am Tag und frisst Eukalyptus?|Koala
Welcher bunte Frosch Südamerikas gilt als eines der giftigsten Tiere?|Pfeilgiftfrosch|Giftfrosch
Welche Schlange ist die schwerste der Welt?|Anakonda|Grüne Anakonda
Wie heißt der nachtaktive, flugunfähige Papagei aus Neuseeland?|Kakapo`
};

const ANI2 = `
Welches Tier hat drei Herzen und blaues Blut?|Oktopus|Krake
Welches Beuteltier ist das Wappentier Australiens und kann nicht rückwärts hüpfen?|Känguru
Welches Tier hat Fingerabdrücke, die denen des Menschen sehr ähneln?|Koala
Welches Säugetier hat einen Schnabel, Schwimmhäute und legt Eier?|Schnabeltier
Welches Reptil kann seine Farbe wechseln und seine Augen unabhängig voneinander bewegen?|Chamäleon
Welcher Fisch im Amazonas kann Stromstöße von mehreren hundert Volt abgeben?|Zitteraal
Welches Tier hat unter dem weißen Fell schwarze Haut?|Eisbär
Welches Tier gehört zu den Raubtieren, frisst aber fast nur Bambus?|Panda|Großer Panda
Welcher Fisch ist durch einen Animationsfilm über einen verlorenen Sohn berühmt geworden?|Clownfisch
Welches Meerestier hat fünf Arme und keinen Kopf?|Seestern
Welches Tier verständigt sich durch einen „Schwänzeltanz“?|Biene|Honigbiene
Welches Landtier hat die längste Tragzeit?|Elefant
Welches Tier ist als einziges Säugetier fähig, aktiv zu fliegen?|Fledermaus
Welches Tier schläft Winterschlaf und rollt sich bei Gefahr zu einer Stachelkugel zusammen?|Igel
Welches Meeressäugetier orientiert sich mit Echoortung und atmet durch ein Blasloch?|Delfin|Wal
Welcher Vogel kann so schnell tauchen, dass er als schnellstes Tier im Sturzflug gilt?|Wanderfalke|Falke
Welches Tier lebt in der Antarktis, kann nicht fliegen und brütet seine Eier auf den Füßen aus?|Kaiserpinguin|Pinguin
Welches Tier lebt in Kolonien, baut Hügel und hat eine Königin?|Termite|Ameise
`;

const fnv = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
const BASE = [];
// Schwierigkeit: 1 = leicht, 2 = mittel, 3 = schwer.  In den Listen kann man sie mit "|@3" am Zeilenende festlegen.
const pushLines = (cat, txt, lvl) => {
  for (const l of txt.trim().split("\n")) {
    const [q, ...a] = l.split("|");
    if (!q || !a.length) continue;
    let lv = lvl, fixed = false;
    if (/^@[123]$/.test(a[a.length - 1].trim())) { lv = +a.pop().trim()[1]; fixed = true; }
    BASE.push({ cat, q: q.trim(), a: a.map((x) => x.trim()), type: "text", lvl: lv, fixed });
  }
};
for (const [cat, txt] of Object.entries(RAW)) pushLines(cat, txt, 2);
for (const [cat, txt] of Object.entries(MORE)) pushLines(cat, txt, 1);
for (const [cat, txt] of Object.entries(HARD2)) pushLines(cat, txt, 3);
pushLines("Natur & Tiere", ANI2, 2);
for (const [cat, txt] of Object.entries(EST_RAW)) {
  for (const l of txt.trim().split("\n")) {
    const [q, a, t] = l.split("|");
    BASE.push({ cat, q: "Schätze: " + q.trim(), a: [a.trim()], type: "est", tol: +t, lvl: +t <= 0.05 ? 3 : +t >= 0.2 ? 1 : 2 });
  }
}
for (const [cat, txt] of Object.entries(WF)) {
  for (const l of txt.trim().split("\n")) {
    const [s, v] = l.split("|");
    BASE.push({ cat, q: "Wahr oder falsch: " + s.trim(), a: v.trim() === "w" ? ["Wahr", "Richtig", "Stimmt", "Ja"] : ["Falsch", "Nein", "Stimmt nicht", "Unwahr"], type: "text", lvl: 1 });
  }
}
const EASY_EMOJI = new Set(["Weihnachten", "Ostern", "Halloween", "Regenbogen", "Biene", "Titanic", "Batman", "Spider-Man", "Italien", "Paris", "Der König der Löwen", "Findet Nemo", "Toy Story", "Harry Potter", "Star Wars", "Schneewittchen", "Rotkäppchen", "Mondlandung"]);
for (const [img, cat, q, ...a] of EMOJI) BASE.push({ cat, q, img, a, type: "text", lvl: EASY_EMOJI.has(a[0]) ? 1 : 2 });
const FLAG_EASY = new Set(["fr", "it", "es", "jp", "cn", "br", "ca", "au", "gr", "nl", "ch", "at", "se", "tr", "mx", "in", "pt"]);
const FLAG_HARD = new Set(["rs", "bg", "ro", "id", "ng", "co", "ke", "sa", "is", "hr"]);
for (const [code, ...a] of FLAGS) {
  BASE.push({ cat: "Geografie", q: "Zu welchem Land gehört diese Flagge?", img: `https://flagcdn.com/w320/${code}.png`, a, type: "text", lvl: FLAG_EASY.has(code) ? 1 : FLAG_HARD.has(code) ? 3 : 2 });
}
for (let i = BASE.length - 1; i >= 0; i--) if (/Regie/.test(BASE[i].q)) BASE.splice(i, 1);
// Automatische Feinjustierung der Schwierigkeit
const EASY_CAP = new Set(["Madrid", "Rom", "Ottawa", "Lissabon", "Bern", "Canberra", "Berlin", "Paris", "London", "Wien", "Moskau", "Tokio", "Peking", "Athen", "Kairo", "Prag", "Budapest", "Stockholm", "Oslo", "Helsinki", "Warschau", "Brüssel", "Amsterdam", "Washington"]);
for (const x of BASE) {
  x.h = fnv(x.q + (x.img || ""));
  if (x.fixed) continue;
  if (/Regie/.test(x.q)) x.lvl = /Titanic/.test(x.q) ? 2 : 3;
  else if (/komponierte|malte/.test(x.q)) x.lvl = Math.max(x.lvl, 2);
  if (/^Wie heißt die (offizielle )?Hauptstadt/.test(x.q)) x.lvl = EASY_CAP.has(x.a[0]) ? 1 : Math.max(x.lvl, 2);
}

function buildStaticPool(cat) {
  const list = BASE.filter((x) => !cat || cat === "Mix" || x.cat === cat);
  return shuf(list.length ? list : BASE);
}

const WORDS = ["Schmetterling", "Kartoffel", "Fahrrad", "Regenbogen", "Bibliothek", "Krokodil", "Computer", "Schokolade", "Wasserfall", "Fußball", "Känguru", "Sonnenschein", "Elefant", "Kühlschrank", "Abenteuer", "Gitarre", "Zauberer", "Pinguin", "Feuerwehr", "Marmelade", "Rhythmus", "Chrysantheme", "Entschuldigung", "Quarantäne", "Schlittschuh", "Eichhörnchen", "Verantwortung", "Sehenswürdigkeit"];

// Rechen- und Buchstabieraufgaben (unendlich viele)
function gen0() {
  {
    const a = rnd(12, 29), b = rnd(6, 19), c = rnd(3, 12), p = pick([5, 15, 35, 45, 60, 75]), n = rnd(2, 9) * 40;
    const x = rnd(300, 950), y = rnd(300, 950), z = rnd(50, 299);
    const t = pick([
      [`${a} × ${b}`, a * b],
      [`${x} + ${y} − ${z}`, x + y - z],
      [`${p}% von ${n}`, (n * p) / 100],
      [`(${a} + ${b}) × ${c}`, (a + b) * c],
      [`${a}² (also ${a} mal ${a})`, a * a],
      [`${a * b * c} ÷ ${c}`, a * b]
    ]);
    return { cat: "Sprache & Logik", q: "Rechne: " + t[0], a: [String(t[1])], type: "num", tol: 0 };
  }
}

function anagram() {
  const w = pick(WORDS.filter((x) => x.length <= 9));
  let s = w;
  for (let i = 0; i < 20 && s === w; i++) s = shuf(w.split("")).join("");
  return { cat: "Sprache & Logik", q: `Welches Wort steckt dahinter? ${s.toUpperCase()}`, a: [w], type: "exact" };
}

function seq() {
  const t = rnd(0, 3);
  let s, next;
  if (t === 0) { const a = rnd(2, 20), d = rnd(3, 9); s = [0, 1, 2, 3, 4].map((i) => a + d * i); next = a + d * 5; }
  else if (t === 1) { const a = rnd(1, 4), r = pick([2, 3]); s = [0, 1, 2, 3, 4].map((i) => a * r ** i); next = a * r ** 5; }
  else if (t === 2) { const a = rnd(1, 5); s = [1, 2, 3, 4, 5].map((i) => (i + a) ** 2); next = (6 + a) ** 2; }
  else { let v = rnd(1, 10); const inc = rnd(1, 3); s = []; for (let i = 0; i < 5; i++) { s.push(v); v += inc + i; } next = v; }
  return { cat: "Sprache & Logik", q: `Wie lautet die nächste Zahl? ${s.join(", ")}, …`, a: [String(next)], type: "num", tol: 0 };
}

function gen() {
  return Math.random() < 0.2 ? seq() : gen0();
}

const kindOf = (x) => x.q.startsWith("Wahr oder falsch") ? "wf" : x.type === "est" ? "est" : x.img ? (/^(Welches Tier|Zu welchem Land)/.test(x.q) ? "img" : "emoji") : "text";
const KW = { text: 0.5, est: 0.12, wf: 0.03, img: 0.14, emoji: 0.07 };
const wPick = (list, w) => { const t = list.reduce((s, x) => s + w(x), 0); let r = Math.random() * t; for (const x of list) { r -= w(x); if (r <= 0) return x; } return list[list.length - 1]; };

// Zufällige Frage: erst Thema, dann Fragetyp, dann Frage. Gewichtung nach Schwierigkeit.
// "avoid" = Fragen, die Mitspieler in den letzten 10 Spielen schon hatten (Hash -> wie viele Spiele her).
const LWT = { leicht: { 1: 5, 2: 1, 3: 0.1 }, mittel: { 1: 0.25, 2: 4, 3: 0.55 }, schwer: { 1: 0.1, 2: 1, 3: 5 } };
const LW = (x, d) => (LWT[d] || LWT.mittel)[x.lvl || 2];
function pickQuestion(cat, seen, diff, avoid) {
  const cats = [...new Set(BASE.map((x) => x.cat))];
  const free = (x) => !(seen && seen.has(x.q + (x.img || "")));
  const fresh = (x) => free(x) && !(avoid && avoid.has(x.h));
  const order = !cat || cat === "Mix" ? shuf(cats) : [cat];
  let c = order[0], list = [], aged = false;
  for (const cc of order) { const l = BASE.filter((x) => x.cat === cc && fresh(x)); if (l.length) { c = cc; list = l; break; } }
  if (!list.length) for (const cc of order) { const l = BASE.filter((x) => x.cat === cc && free(x)); if (l.length) { c = cc; list = l; aged = true; break; } }
  const by = {};
  for (const x of list) (by[kindOf(x)] = by[kindOf(x)] || []).push(x);
  const kinds = Object.keys(by).map((k) => [k, (KW[k] || 0.1) * (by[k].reduce((s, x) => s + LW(x, diff), 0) / by[k].length)]);
  if (c === "Sprache & Logik") kinds.push(["gen", 0.15 * LW({ lvl: 2 }, diff)]); else if (Math.random() < 0.04) return gen();
  if (!kinds.length) return gen();
  const k = wPick(kinds, (x) => x[1])[0];
  return k === "gen" ? gen() : wPick(by[k], (x) => LW(x, diff) * (aged ? (avoid.get(x.h) || 10) : 1));
}

function pickEst(cat, seen, avoid) {
  const all = BASE.filter((x) => x.type === "est");
  const ok = (x) => !(seen && seen.has(x.q)), fr = (x) => ok(x) && !(avoid && avoid.has(x.h));
  const inCat = all.filter((x) => (!cat || cat === "Mix" || x.cat === cat) && fr(x));
  const any = all.filter(fr), any2 = all.filter(ok);
  return pick(inCat.length ? inCat : any.length ? any : any2.length ? any2 : all);
}

// Falsche, aber sinnvolle Antwortmöglichkeiten für den Tipp-Joker (gleiche Fragenart, gleiches Thema, ähnliche Antwortform)
const lc = (s) => String(s).toLowerCase().trim();
const stem = (q, n) => q.split(" ").slice(0, n).join(" ");
const grp = (x) => /Sachsen|Rheinland|Niedersachsen|Thüringen|Mecklenburg|Saarland|Bundesland|Bayern/.test(x.q);
function distractors(Q, n) {
  const a0 = lc(Q.a[0]), len = Q.a[0].length, words = Q.a[0].split(" ").length, isNum = /^\d+$/.test(Q.a[0]);
  const scored = [];
  for (const x of BASE) {
    if (x.type !== "text" || x.q.startsWith("Wahr oder falsch") || lc(x.a[0]) === a0 || !!x.img !== !!Q.img) continue;
    const st = stem(x.q, 4) === stem(Q.q, 4) ? 6 : stem(x.q, 3) === stem(Q.q, 3) ? 4 : stem(x.q, 2) === stem(Q.q, 2) ? 2 : 0;
    if (st < 2 || grp(x) !== grp(Q)) continue;
    let s = st + (x.cat === Q.cat ? 1.5 : 0) + Math.random() * 1.2;
    const r = x.a[0].length / len;
    if (r > 0.6 && r < 1.7) s += 1;
    if (x.a[0].split(" ").length === words) s += 0.7;
    if (/^\d+$/.test(x.a[0]) === isNum) s += 1;
    scored.push([s, x.a[0]]);
  }
  scored.sort((p, q) => q[0] - p[0]);
  const out = [], used = new Set([a0]);
  for (const [, t] of scored) { if (used.has(lc(t))) continue; used.add(lc(t)); out.push(t); if (out.length >= n) break; }
  return out;
}

module.exports = { BASE, buildStaticPool, gen, pickQuestion, pickEst, distractors };
