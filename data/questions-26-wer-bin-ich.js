// Neuer Fragetyp: „Wer bin ich?“ – berühmte Menschen und Figuren stellen sich vor.
const W = "Wer bin ich? $";
module.exports = (api) => [
...api.neu({ cat: "Geschichte", t: "o", f: "wer-geschichte", g: "wer-herr", q: W }, `
1|Julius Caesar;Caesar;Cäsar|Mich erstachen römische Senatoren, der Monat Juli heißt nach mir.
1|Christoph Kolumbus;Kolumbus|Ich suchte 1492 den Weg nach Indien und irrte mich.
2|Otto von Bismarck;Bismarck|Ich war der erste Reichskanzler, ein Hering trägt meinen Namen.
2|Helmut Kohl;Kohl|Ich regierte 16 Jahre, liebte Saumagen und erlebte die Einheit.
2|Helmut Schmidt;Schmidt|Ich war Kanzler, Hamburger und rauchte sogar im Fernsehen.
2|Gerhard Schröder;Schröder|Ich war Kanzler, brachte die Agenda 2010 und trank gern Bier.
2|Erich Honecker;Honecker|Ich führte die DDR und trug gern Brille und Strohhut.
2|Walter Ulbricht;Ulbricht|Ich sagte 1961, niemand habe die Absicht, eine Mauer zu errichten.
2|Michail Gorbatschow;Gorbatschow|Ich brachte Glasnost und hatte ein Feuermal auf der Stirn.
1|Martin Luther King;Martin Luther King Jr.;King|Ich hatte 1963 vor vielen Menschen einen Traum.
1|Mahatma Gandhi;Gandhi|Ich wanderte 1930 zum Meer, um selbst Salz zu gewinnen.
2|Winston Churchill;Churchill|Ich rauchte Zigarren und versprach Blut, Mühsal, Tränen und Schweiß.
2|Fidel Castro;Castro|Ich führte Kuba, trug Bart und hielt stundenlange Reden.
2|Che Guevara;Guevara|Ich war Arzt und Revolutionär, mein Gesicht ist heute auf T-Shirts.
2|Alexander der Große;Alexander|Ich war Makedonier, ritt Bukephalos und starb schon mit 32.
2|Spartacus;Spartakus|Ich war Gladiator und führte einen Sklavenaufstand an.
2|Dschingis Khan;Dschinghis Khan|Ich einte die Mongolen, 1979 sang eine Band über mich.
2|Marco Polo|Ich reiste von Venedig nach China und diktierte im Gefängnis mein Buch.
2|Ferdinand Magellan;Magellan|Meine Flotte umsegelte als erste die Erde, ich starb unterwegs.
2|James Cook;Cook|Ich erforschte die Südsee und starb 1779 auf Hawaii.
2|Roald Amundsen;Amundsen|Ich war 1911 als Erster am Südpol.
1|Neil Armstrong;Armstrong|Ich machte 1969 einen kleinen Schritt.
2|Friedrich der Große;Der Alte Fritz;Alter Fritz;Friedrich II.|Ich spielte Flöte in Sanssouci und machte die Kartoffel beliebt.
3|Kaiser Wilhelm II.;Wilhelm II.;Wilhelm der Zweite|Ich war der letzte deutsche Kaiser und hackte im Exil gern Holz.
3|Friedrich Ebert;Ebert|Ich war Sattler und wurde 1919 erster Reichspräsident.
3|Claus Schenk Graf von Stauffenberg;Stauffenberg|Ich stellte am 20. Juli 1944 eine Aktentasche unter einen Tisch.
3|Georg Elser;Elser|Ich war Schreiner und baute 1939 eine Bombe in den Bürgerbräukeller.
3|Hans-Dietrich Genscher;Genscher|Ich war lange Außenminister, trug gelbe Pullunder und kam aus Halle.
3|Lech Wałęsa;Lech Walesa;Walesa|Ich war Elektriker auf einer Werft und wurde Präsident Polens.
3|Desmond Tutu;Tutu|Ich war Erzbischof in Kapstadt und kämpfte gegen die Apartheid.
3|Malcolm X|Ich ersetzte meinen Nachnamen durch einen einzigen Buchstaben.
3|Ronald Reagan;Reagan|Ich war Schauspieler, US-Präsident und wollte, dass man diese Mauer einreißt.
3|Atatürk;Mustafa Kemal Atatürk|Ich gründete 1923 die Türkische Republik.
3|Lenin|Ich kam 1917 im Zug nach Russland und liege in einem Mausoleum.
3|Hernán Cortés;Cortés;Cortes|Ich eroberte das Reich der Azteken.
3|Francis Drake;Sir Francis Drake;Drake|Ich war Pirat der Königin, in Offenburg stand mein Kartoffeldenkmal.
3|Blackbeard;Edward Teach|Ich war Pirat und steckte brennende Lunten in meinen Bart.
3|Klaus Störtebeker;Störtebeker|Ich war Pirat und soll in Hamburg ohne Kopf gelaufen sein.
3|Sokrates|Ich wusste, dass ich nichts weiß, und trank den Schierlingsbecher.
3|Diogenes|Ich wohnte in einem Fass und bat Alexander, mir aus der Sonne zu gehen.
3|Rasputin|Ich war ein Wanderprediger am Zarenhof, Boney M. sang über mich.
4|Attila|Ich war König der Hunnen und heiße in der Sage Etzel.
4|Hammurabi|Ich ließ in Babylon Gesetze in eine schwarze Säule meißeln.
4|Perikles|Ich ließ in Athen den Parthenon bauen.
4|Saladin|Ich eroberte 1187 Jerusalem zurück.
4|Friedrich Barbarossa;Barbarossa|Ich hatte einen roten Bart und schlafe der Sage nach im Kyffhäuser.
4|Götz von Berlichingen;Götz|Ich hatte eine eiserne Hand und bin für ein derbes Zitat bekannt.
4|Wallenstein;Albrecht von Wallenstein|Ich war Feldherr im Dreißigjährigen Krieg und wurde in Eger ermordet.
4|Maximilien de Robespierre;Robespierre|Ich schickte viele auf die Guillotine und endete 1794 selbst dort.
4|Horatio Nelson;Nelson;Admiral Nelson|Ich starb als Admiral bei Trafalgar und stehe in London auf einer Säule.
4|Simón Bolívar;Simon Bolivar;Bolívar|Ich befreite halb Südamerika, ein Land heißt nach mir.
4|Salvador Allende;Allende|Ich war Präsident von Chile bis zum Putsch von 1973.
4|Ho Chi Minh|Ich führte Vietnam, eine Großstadt und ein Pfad tragen meinen Namen.
4|Haile Selassie|Ich war Kaiser von Äthiopien und werde von den Rastafari verehrt.
4|Matthias Rust;Rust|Ich landete 1987 mit einer kleinen Cessna am Roten Platz.
4|Günter Schabowski;Schabowski|Ich las am 9. November 1989 einen Zettel vor: sofort, unverzüglich.
5|Echnaton|Ich war Pharao, betete nur die Sonnenscheibe an und war Nofretetes Mann.
5|Solon|Ich war Gesetzgeber in Athen und erließ den Bauern die Schulden.
5|Vercingetorix|Ich führte die Gallier und ergab mich Cäsar bei Alesia.
5|Arminius;Hermann der Cherusker;Hermann|Ich schlug Varus und stehe bei Detmold auf einem Sockel.
5|Oliver Cromwell;Cromwell|Ich war Lordprotektor, danach hatte England wieder einen König.
5|Klemens von Metternich;Metternich;Fürst Metternich|Ich leitete den Wiener Kongress, ein Sekt trägt meinen Namen.
5|Philipp Scheidemann;Scheidemann|Ich rief 1918 vom Reichstag die Republik aus.
5|Gustav Stresemann;Stresemann|Ich war Außenminister, bekam den Friedensnobelpreis und nannte einen Anzug mein.
5|Dag Hammarskjöld;Hammarskjöld|Ich war Schwede, UNO-Generalsekretär und starb 1961 beim Flugzeugabsturz.
5|Patrice Lumumba;Lumumba|Ich war erster Premierminister des Kongo, ein Kakao mit Rum heißt wie ich.
5|Robert Falcon Scott;Robert Scott;Scott|Ich kam 1912 als Zweiter am Südpol an und starb auf dem Rückweg.
5|Ernest Shackleton;Shackleton|Mein Schiff Endurance zerbrach im Eis, meine ganze Mannschaft überlebte.
`),
...api.neu({ cat: "Geschichte", t: "o", f: "wer-geschichte", g: "wer-frau", q: W }, `
1|Angela Merkel;Merkel|Ich bin Physikerin, war 16 Jahre Kanzlerin und mache gern eine Raute.
2|Jeanne d’Arc;Johanna von Orleans;Jeanne dArc|Ich hörte Stimmen, führte Frankreichs Heer und wurde verbrannt.
2|Marie-Antoinette;Marie Antoinette|Ich war Königin von Frankreich und soll vom Kuchenessen gesprochen haben.
2|Sisi;Sissi;Elisabeth von Österreich;Kaiserin Elisabeth|Ich war Kaiserin von Österreich, Romy Schneider spielte mich.
2|Queen Victoria;Königin Victoria;Victoria;Viktoria|Ich regierte England 63 Jahre, eine ganze Epoche heißt nach mir.
2|Lady Di;Prinzessin Diana;Diana;Diana Spencer|Ich war Prinzessin von Wales und starb 1997 in Paris.
2|Sophie Scholl;Scholl|Ich warf 1943 Flugblätter in der Münchner Universität hinunter.
2|Rosa Parks;Parks|Ich blieb 1955 im Bus einfach sitzen.
2|Mutter Teresa|Ich half den Ärmsten in Kalkutta und trug ein weißes Tuch mit blauem Rand.
2|Amelia Earhart;Earhart|Ich flog allein über den Atlantik und verschwand 1937 im Pazifik.
3|Florence Nightingale;Nightingale|Ich ging nachts mit der Lampe zu verwundeten Soldaten.
3|Rosa Luxemburg;Luxemburg|Ich war Revolutionärin, 1919 warf man mich in den Berliner Landwehrkanal.
3|Mata Hari|Ich war Tänzerin und wurde 1917 als Spionin erschossen.
3|Indira Gandhi|Ich war Premierministerin Indiens und die Tochter von Nehru.
3|Evita;Eva Perón;Eva Peron;Evita Perón|Ich war First Lady Argentiniens, Madonna spielte mich.
3|Nofretete|Meine bunte Büste steht in Berlin.
4|Boudicca;Boudica|Ich führte als Keltenkönigin einen Aufstand gegen die Römer in Britannien.
4|Hildegard von Bingen|Ich war Nonne, komponierte und schrieb über Heilkräuter und Dinkel.
4|Bertha von Suttner;Suttner|Ich schrieb „Die Waffen nieder!“ und bekam den Friedensnobelpreis.
4|Clara Zetkin;Zetkin|Ich setzte mich für den Internationalen Frauentag ein.
4|Golda Meir;Meir|Ich war die erste Ministerpräsidentin Israels.
5|Hatschepsut|Ich regierte Ägypten als Pharaonin und trug einen künstlichen Bart.
5|Olympe de Gouges|Ich schrieb 1791 die Rechte der Frau auf und starb unter der Guillotine.
5|Emmeline Pankhurst;Pankhurst|Ich führte die britischen Suffragetten an.
`),
...api.neu({ cat: "Wissenschaft", t: "o", f: "wer-wissen", g: "wer-forscher", q: W }, `
1|Albert Einstein;Einstein|Ich kam aus Ulm, hatte wilde Haare und streckte die Zunge heraus.
1|Isaac Newton;Newton|Ein Apfel brachte mich der Sage nach auf die Schwerkraft.
2|Galileo Galilei;Galilei;Galileo|Ich sah mit dem Fernrohr Jupitermonde und bekam Ärger mit der Kirche.
2|Charles Darwin;Darwin|Ich fuhr mit der Beagle und schaute mir Finken auf Galapagos an.
1|Leonardo da Vinci;Da Vinci;Leonardo|Ich malte ein Lächeln und zeichnete Flugmaschinen.
2|Thomas Edison;Thomas Alva Edison;Edison|Ich hatte über 1000 Patente und machte die Glühbirne alltagstauglich.
2|Wilhelm Conrad Röntgen;Röntgen|Ich machte 1895 ein Bild von der Hand meiner Frau, mit Knochen.
2|Johannes Gutenberg;Gutenberg|Ich druckte in Mainz die Bibel mit beweglichen Buchstaben.
2|Stephen Hawking;Hawking|Ich erforschte Schwarze Löcher und sprach mit Computerstimme.
2|Sigmund Freud;Freud|Bei mir in Wien legten sich die Leute auf die Couch.
2|Archimedes|Ich sprang aus der Badewanne und rief Heureka.
2|Pythagoras|Wegen mir müssen Schüler a Quadrat plus b Quadrat lernen.
2|Nikolaus Kopernikus;Kopernikus|Ich setzte die Sonne in die Mitte und die Erde an den Rand.
3|Louis Pasteur;Pasteur|Ich impfte gegen Tollwut, und die Milch hält wegen mir länger.
3|Adam Ries;Adam Riese|Ich schrieb Rechenbücher, nach mir sind zwei plus zwei vier.
3|Carl Friedrich Gauß;Gauß;Gauss|Ich addierte als Kind blitzschnell bis 100 und war auf dem Zehnmarkschein.
3|Johannes Kepler;Kepler|Ich erkannte, dass Planeten auf Ellipsen laufen.
3|Alexander von Humboldt;Humboldt|Ich erforschte Südamerika, ein Pinguin und eine Meeresströmung heißen nach mir.
3|Heinrich Schliemann;Schliemann|Ich grub mit Homer in der Hand Troja aus.
3|Howard Carter;Carter|Ich fand das Grab von Tutanchamun.
3|Jane Goodall;Goodall|Ich lebte jahrzehntelang mit Schimpansen in Tansania.
3|Ada Lovelace;Lovelace|Ich schrieb schon um 1843 ein Computerprogramm, mein Vater war Lord Byron.
3|Alan Turing;Turing|Ich knackte die Enigma, ein Test für künstliche Intelligenz heißt nach mir.
3|Konrad Zuse;Zuse|Ich baute 1941 in Berlin den ersten funktionierenden Computer.
3|Otto Lilienthal;Lilienthal|Ich segelte mit Flügeln vom Hügel und stürzte 1896 ab.
3|Ferdinand Graf von Zeppelin;Graf Zeppelin;Zeppelin|Ich ließ am Bodensee riesige Zigarren fliegen.
3|Samuel Morse;Morse|Ich machte aus kurz und lang ein Alphabet.
3|Christiaan Barnard;Barnard|Ich verpflanzte 1967 in Kapstadt das erste Herz.
4|Dmitri Mendelejew;Mendelejew|Ich ordnete die Elemente und ließ Lücken für unbekannte.
4|Ernest Rutherford;Rutherford|Ich beschoss eine Goldfolie und fand den Atomkern.
4|Niels Bohr;Bohr|Ich war Däne und ließ Elektronen auf festen Bahnen kreisen.
4|Erwin Schrödinger;Schrödinger|Meine Katze ist gleichzeitig tot und lebendig.
4|Michael Faraday;Faraday|Dank mir ist man im Auto vor dem Blitz geschützt, Stichwort Käfig.
4|Alessandro Volta;Volta|Ich baute um 1800 die erste Batterie.
4|Carl von Linné;Linné;Linne|Ich gab Tieren und Pflanzen zweiteilige lateinische Namen.
4|Rosalind Franklin;Franklin|Mein Röntgenbild half, den Bau der DNA zu verstehen.
4|Lise Meitner;Meitner|Ich erklärte die Kernspaltung, den Nobelpreis bekam Otto Hahn.
4|Emil von Behring;Behring|Ich entwickelte ein Mittel gegen Diphtherie und bekam den ersten Medizin-Nobelpreis.
4|Ignaz Semmelweis;Semmelweis|Ich bat Ärzte, sich vor Geburten die Hände zu waschen.
4|Hippokrates|Ärzte denken bei ihrem Eid an mich.
5|Eratosthenes|Ich berechnete den Erdumfang mit einem Stab und einem Brunnen.
5|Tycho Brahe;Brahe|Ich war Astronom und trug eine Nase aus Metall.
5|Edwin Hubble;Hubble|Ich zeigte, dass sich Galaxien entfernen, ein Teleskop heißt nach mir.
5|Alfred Wegener;Wegener|Ich behauptete 1912, dass die Kontinente wandern.
5|Antoine de Lavoisier;Antoine Lavoisier;Lavoisier|Ich erklärte die Verbrennung mit Sauerstoff und starb unter der Guillotine.
5|Fritz Haber;Haber|Ich gewann aus Luft Ammoniak für Dünger und entwickelte auch Giftgas.
5|Leonhard Euler;Euler|Ich war Schweizer Mathematiker, die Zahl 2,718 trägt meinen Namen.
5|James Clerk Maxwell;Maxwell|Ich fasste Elektrizität und Magnetismus in Gleichungen zusammen.
5|Paul Ehrlich;Ehrlich|Ich fand mit Salvarsan ein Mittel gegen Syphilis.
5|Christiane Nüsslein-Volhard;Nüsslein-Volhard|Ich bekam den Nobelpreis für Forschung an Fruchtfliegen.
5|Emmy Noether;Noether|Ich war Mathematikerin in Göttingen und verband Symmetrien mit Erhaltungssätzen.
5|Avicenna;Ibn Sina|Ich war persischer Arzt um 1000, in „Der Medicus“ lernt man bei mir.
`),
...api.neu({ cat: "Film & Musik", t: "o", f: "wer-kunst", g: "wer-kunst", q: W }, `
1|Michael Jackson;Jackson|Ich ging rückwärts wie auf dem Mond und trug einen Handschuh.
1|Elvis Presley;Elvis|Ich war der King, wohnte in Graceland und wackelte mit der Hüfte.
1|Wolfgang Amadeus Mozart;Mozart|Ich war ein Wunderkind aus Salzburg, eine Kugel heißt nach mir.
1|Ludwig van Beethoven;Beethoven|Ich kam aus Bonn und komponierte noch, als ich taub war.
2|Johann Sebastian Bach;Bach|Ich war Thomaskantor in Leipzig und hatte 20 Kinder.
1|Pablo Picasso;Picasso|Ich malte Guernica und Gesichter mit der Nase an der falschen Stelle.
2|Salvador Dalí;Salvador Dali;Dalí;Dali|Meine Uhren zerfließen, mein Schnurrbart steht nach oben.
2|Michelangelo|Ich bemalte vier Jahre lang die Decke der Sixtinischen Kapelle.
2|Andy Warhol;Warhol|Ich machte Suppendosen und Marilyn zur Kunst.
2|Frida Kahlo;Kahlo|Ich malte mich mit Blumen im Haar und zusammengewachsenen Augenbrauen.
1|John Lennon;Lennon|Ich stellte mir Frieden vor und lag mit Yoko im Bett.
1|Bob Marley;Marley|Ich machte Reggae auf Jamaika weltberühmt.
2|David Bowie;Bowie|Ich war Ziggy Stardust und lebte eine Zeit in Berlin.
2|Amy Winehouse;Winehouse|Ich trug eine Bienenkorb-Frisur und wollte nicht in die Entzugsklinik.
1|Taylor Swift;Swift|Meine Fans tauschen Armbänder, meine Tour hieß wie Epochen.
2|Rihanna|Ich komme aus Barbados und teile gern meinen Regenschirm.
2|Beyoncé;Beyonce|Ich war in Destiny’s Child und bin mit Jay-Z verheiratet.
2|Udo Lindenberg;Lindenberg|Ich trage Hut, wohne im Hotel und fuhr mit dem Sonderzug nach Pankow.
2|Udo Jürgens;Jürgens|Ich spielte im weißen Bademantel Zugaben und war noch niemals in New York.
2|Herbert Grönemeyer;Grönemeyer|Ich besang Bochum, wurde Mensch und spielte in „Das Boot“ mit.
1|Nena|Ich ließ 1983 Luftballons steigen, und zwar neunundneunzig.
2|Falco|Ich war Wiener und rockte 1985 als Amadeus die Hitparaden.
1|Charlie Chaplin;Chaplin|Ich war der Tramp mit Melone, Stock und kleinem Schnurrbart.
1|Marilyn Monroe;Monroe|Ich stand im weißen Kleid über einem U-Bahn-Schacht.
2|Alfred Hitchcock;Hitchcock|Ich drehte Psycho und lief in meinen Filmen kurz durchs Bild.
1|Walt Disney;Disney|Ich gab einer Maus meine Stimme und baute einen Freizeitpark.
2|Steven Spielberg;Spielberg|Ich drehte Filme über einen Hai, Dinosaurier und einen Außerirdischen.
1|Arnold Schwarzenegger;Schwarzenegger|Ich war Mister Universum, Roboter und Gouverneur.
2|Bud Spencer|Ich war Schwimmer, hieß Carlo Pedersoli und verteilte Backpfeifen.
2|Loriot;Vicco von Bülow|Ich zeichnete Knollennasen und fragte: Wo laufen sie denn?
2|Otto Waalkes;Otto|Ich bin Ostfriese, male Ottifanten und hüpfe auf die Bühne.
2|Heinz Erhardt;Erhardt|Ich dichtete von einer Made und trug eine dicke Hornbrille.
1|William Shakespeare;Shakespeare|Ich kam aus Stratford und fragte nach Sein oder Nichtsein.
1|Astrid Lindgren;Lindgren|Ich erfand ein starkes Mädchen mit roten Zöpfen und einen Michel.
1|J. K. Rowling;Joanne K. Rowling;Rowling;JK Rowling|Ich dachte mir im Zug einen Zauberschüler aus.
2|Agatha Christie;Christie|Ich schickte Hercule Poirot in den Orient-Express.
3|Claude Monet;Monet|Ich malte in Giverny immer wieder Seerosen.
3|Gustav Klimt;Klimt|Ich malte in Wien mit viel Gold einen Kuss.
3|Rembrandt|Ich malte die Nachtwache und sehr oft mich selbst.
3|Albrecht Dürer;Dürer|Ich lebte in Nürnberg und malte einen Feldhasen.
3|Caspar David Friedrich;Friedrich|Ich stellte einen Wanderer über das Nebelmeer.
3|Friedensreich Hundertwasser;Hundertwasser|Ich hasste gerade Linien und baute bunte Häuser in Wien.
3|Antoni Gaudí;Antoni Gaudi;Gaudí;Gaudi|An meiner Kirche in Barcelona baut man seit 1882.
3|Banksy|Ich sprühe Bilder, schreddere sie, und niemand kennt mein Gesicht.
3|Joseph Beuys;Beuys|Ich trug Hut und Anglerweste und arbeitete mit Fett und Filz.
3|Richard Wagner;Wagner|Ich ließ in Bayreuth ein Festspielhaus für meine Opern bauen.
3|Antonio Vivaldi;Vivaldi|Ich vertonte Frühling, Sommer, Herbst und Winter.
3|Georg Friedrich Händel;Händel|Mein Halleluja singt man noch heute, ich stamme aus Halle.
3|Peter Tschaikowski;Pjotr Tschaikowski;Tschaikowski|Ich ließ Schwäne und einen Nussknacker tanzen.
3|Johann Strauss;Johann Strauß;Strauss;Strauß|Ich war der Walzerkönig und schrieb über die schöne blaue Donau.
3|Jimi Hendrix;Hendrix|Ich zündete 1967 meine Gitarre an und spielte die US-Hymne in Woodstock.
3|Janis Joplin;Joplin|Ich wünschte mir von Gott einen Mercedes-Benz.
3|Jim Morrison;Morrison|Ich sang bei den Doors und liege in Paris begraben.
3|Prince|Ich trug Lila und ersetzte meinen Namen durch ein Symbol.
3|Johnny Cash;Cash|Ich war der Mann in Schwarz und spielte im Gefängnis Folsom.
3|Frank Sinatra;Sinatra|Ich hatte blaue Augen und machte alles auf meine Weise.
3|Édith Piaf;Edith Piaf;Piaf|Ich war der Spatz von Paris und bereute nichts.
3|Marlene Dietrich;Dietrich|Ich war von Kopf bis Fuß auf Liebe eingestellt.
3|Rio Reiser;Reiser|Ich stellte mir vor, König von Deutschland zu sein.
3|Audrey Hepburn;Hepburn|Ich frühstückte im kleinen Schwarzen vor Tiffany.
3|James Dean;Dean|Ich war der Rebell ohne Grund und starb 1955 im Porsche.
3|Bruce Lee;Lee|Ich war Kampfkünstler und trug einen gelben Anzug mit schwarzen Streifen.
3|Quentin Tarantino;Tarantino|Ich arbeitete in der Videothek und drehte dann Pulp Fiction.
3|George Lucas;Lucas|Ich erfand Darth Vader und Indiana Jones.
3|Klaus Kinski;Kinski|Ich brüllte bei Werner Herzog im Dschungel herum.
3|Bertolt Brecht;Brecht|Ich kam aus Augsburg und schrieb die Dreigroschenoper.
3|Karl May;May|Ich erfand Winnetou, bevor ich je in Amerika war.
3|Jules Verne;Verne|Ich schickte Kapitän Nemo 20.000 Meilen unter das Meer.
3|Ernest Hemingway;Hemingway|Ich liebte Stierkampf, Kuba und schrieb von einem alten Fischer.
3|Edgar Allan Poe;Poe|Bei mir krächzt ein Rabe „Nimmermehr“.
3|Arthur Conan Doyle;Conan Doyle;Doyle|Ich war Arzt und ließ in der Baker Street 221b ermitteln.
4|Auguste Rodin;Rodin|Ich formte einen Mann, der seit über 100 Jahren nachdenkt.
4|Wassily Kandinsky;Kandinsky|Ich kam aus Moskau, malte Kreise und lehrte am Bauhaus.
4|Paul Klee;Klee|Ich war Maler am Bauhaus und heiße wie eine Pflanze mit drei Blättern.
4|René Magritte;Magritte|Ich malte eine Pfeife und schrieb darunter, dass es keine ist.
4|Käthe Kollwitz;Kollwitz|Ich zeichnete Armut und trauerte in Stein um meinen Sohn Peter.
4|Walter Gropius;Gropius|Ich gründete 1919 in Weimar das Bauhaus.
4|Frédéric Chopin;Frederic Chopin;Chopin|Ich war Pole, lebte in Paris und schrieb fast nur für Klavier.
4|Giuseppe Verdi;Verdi|Ich komponierte Aida und den Gefangenenchor.
4|Clara Schumann;Schumann|Ich war Pianistin und zierte den alten Hundertmarkschein.
4|Joséphine Baker;Josephine Baker;Baker|Ich tanzte in Paris im Bananenrock und half dem Widerstand.
4|Thomas Mann;Mann|Ich kam aus Lübeck und schrieb die Buddenbrooks.
4|Hermann Hesse;Hesse|Ich schrieb Siddhartha und den Steppenwolf.
4|Heinrich Heine;Heine|Ich kam aus Düsseldorf und schrieb Deutschland, ein Wintermärchen.
4|Oscar Wilde;Wilde|Ich war Ire, Dandy und schrieb über Dorian Gray.
4|George Orwell;Orwell|Ich hieß Eric Blair und warnte vor dem Großen Bruder.
4|Rosamunde Pilcher;Pilcher|Meine Liebesromane spielen in Cornwall und sonntags im ZDF.
5|Hieronymus Bosch;Bosch|Ich malte um 1500 den Garten der Lüste voller seltsamer Wesen.
5|Sandro Botticelli;Botticelli|Ich ließ in Florenz die Venus aus einer Muschel steigen.
5|Gabriele Münter;Münter|Ich gehörte zum Blauen Reiter und lebte in Murnau.
5|Otto Dix;Dix|Ich malte schonungslos den Ersten Weltkrieg und stamme aus Gera.
5|Joseph Haydn;Haydn|Von mir stammt die Melodie der deutschen Nationalhymne.
5|Felix Mendelssohn Bartholdy;Mendelssohn Bartholdy;Mendelssohn|Zu meinem Marsch schreiten Brautpaare aus der Kirche.
5|Edvard Grieg;Grieg|Ich war Norweger und schrieb die Halle des Bergkönigs.
5|Leni Riefenstahl;Riefenstahl|Ich filmte die Olympischen Spiele 1936 und Propaganda für Hitler.
5|Fritz Lang;Lang|Ich drehte Metropolis und M.
5|Theodor Fontane;Fontane|Ich wanderte durch die Mark Brandenburg und schrieb von Herrn von Ribbeck.
5|Joachim Ringelnatz;Ringelnatz|Ich dichtete von Ameisen aus Hamburg, die nach Australien wollten.
5|Annette von Droste-Hülshoff;Droste-Hülshoff|Ich dichtete vom Knaben im Moor und war auf dem Zwanzigmarkschein.
5|Fjodor Dostojewski;Dostojewski|Ich war Russe, spielsüchtig und schrieb vom Idioten.
5|Gabriel García Márquez;Gabriel Garcia Marquez;García Márquez;Marquez|Ich war Kolumbianer und schrieb von hundert Jahren Einsamkeit.
`),
...api.neu({ cat: "Sport", t: "o", f: "wer-sport", g: "wer-sport", q: W }, `
1|Cristiano Ronaldo;Ronaldo|Ich komme von Madeira und rufe beim Jubeln „Siuuu“.
2|Gerd Müller;Müller|Ich war der Bomber der Nation und schoss das Siegtor im Finale 1974.
2|Pelé;Pele|Ich wurde dreimal Weltmeister mit Brasilien, das erste Mal mit 17.
2|Zinédine Zidane;Zinedine Zidane;Zidane|Mein letztes Länderspiel endete 2006 mit einem Kopfstoß.
1|Manuel Neuer;Neuer|Ich stehe im Tor, laufe aber gern bis zur Mittellinie.
2|Mario Götze;Götze|Ich wurde 2014 eingewechselt und machte es gegen Argentinien.
2|Thomas Müller;Müller|Ich bin Bayer, erfand den Raumdeuter und rede sehr viel.
2|Bastian Schweinsteiger;Schweinsteiger|Ich blutete 2014 im Finale und heiratete eine Tennisspielerin.
1|Jürgen Klopp;Klopp|Ich trainierte Mainz, Dortmund und Liverpool und trage gern Kappe.
2|Joachim Löw;Jogi Löw;Löw|Ich war Bundestrainer im blauen Pullover und trank Espresso.
1|Oliver Kahn;Kahn|Ich war der Titan und forderte Eier.
1|David Beckham;Beckham|Ich schoss krumme Freistöße und heiratete ein Spice Girl.
2|Steffi Graf;Stefanie Graf;Graf|Ich gewann 1988 alle vier Grand Slams und Olympia.
2|Angelique Kerber;Kerber|Ich wuchs in Kiel auf und gewann 2018 Wimbledon.
1|Dirk Nowitzki;Nowitzki|Ich bin Würzburger und blieb 21 Jahre in Dallas.
2|Michael Jordan;Jordan|Ich trug die 23, flog zum Korb und spielte mit Bugs Bunny.
1|Muhammad Ali;Ali;Cassius Clay|Ich schwebte wie ein Schmetterling und stach wie eine Biene.
2|Wladimir Klitschko;Klitschko|Ich war Boxweltmeister, mein großer Bruder ist Bürgermeister von Kiew.
2|Henry Maske;Maske|Ich war der Gentleman-Boxer aus Frankfurt an der Oder.
1|Usain Bolt;Bolt|Ich lief 9,58 Sekunden und zeigte danach den Blitz.
2|Franziska van Almsick;Van Almsick|Ich war mit 14 der Schwimmstar von Barcelona 1992.
2|Sebastian Vettel;Vettel|Ich wurde viermal Weltmeister mit Red Bull und komme aus Heppenheim.
2|Max Verstappen;Verstappen|Ich bin Niederländer, meine Fans tragen Orange und mein Vater fuhr auch Formel 1.
2|Rafael Nadal;Nadal|Ich gewann 14-mal in Paris auf Sand.
2|Tiger Woods;Woods|Ich trage sonntags beim Golf immer Rot.
2|Magdalena Neuner;Neuner|Ich lief und schoss mich zu Biathlon-Gold und strickte gern.
2|Katarina Witt;Witt|Ich gewann als Carmen Gold auf dem Eis.
1|Lukas Podolski;Podolski;Poldi|Ich bin Kölner mit hartem linken Fuß und verkaufe Döner.
2|Mesut Özil;Özil|Ich komme aus Gelsenkirchen und wurde 2014 als Spielmacher Weltmeister.
2|Miroslav Klose;Klose|Ich feierte meine 16 WM-Tore mit einem Salto.
2|Birgit Prinz;Prinz|Ich wurde mit den deutschen Fußballerinnen 2003 und 2007 Weltmeisterin.
3|Uwe Seeler;Seeler|Ich blieb immer beim HSV, den Hamburgern war ich „Uns Uwe“.
3|Otto Rehhagel;Rehhagel|Ich machte Griechenland 2004 zum Europameister.
3|Giovanni Trapattoni;Trapattoni|Ich hatte 1998 fertig, wie Flasche leer.
3|Rudi Völler;Völler|Ich werde „Tante Käthe“ genannt und schimpfte 2003 über Weizenbier.
3|Pep Guardiola;Guardiola|Ich war Trainer in Barcelona, München und Manchester und habe keine Haare.
3|Kylian Mbappé;Kylian Mbappe;Mbappé;Mbappe|Ich schoss 2022 im WM-Finale drei Tore und verlor trotzdem.
3|Robert Lewandowski;Lewandowski|Ich schoss 2015 in neun Minuten fünf Tore gegen Wolfsburg.
3|Erling Haaland;Haaland|Ich bin Norweger, meditiere beim Jubeln und spiele in Manchester.
3|Niki Lauda;Lauda|Ich fuhr nach einem Feuerunfall weiter und trug eine rote Kappe.
3|Lance Armstrong|Ich verlor sieben Tour-Siege wegen Dopings.
3|Heike Drechsler;Drechsler|Ich gewann zweimal Olympiagold im Weitsprung.
3|Robert Harting;Harting|Ich gewann 2012 mit dem Diskus und zerriss mein Trikot.
3|Malaika Mihambo;Mihambo|Ich springe weit und gewann in Tokio Gold.
3|Fabian Hambüchen;Hambüchen|Ich trug Brille am Reck und gewann 2016 Gold.
3|Rosi Mittermaier;Mittermaier|Ich war die Gold-Rosi von Innsbruck 1976.
3|Maria Höfl-Riesch;Höfl-Riesch;Maria Riesch|Ich gewann dreimal Ski-Gold und komme aus Garmisch.
3|Hermann Maier;Maier|Ich war der Herminator und gewann nach einem Horrorsturz Gold.
3|Claudia Pechstein;Pechstein|Ich lief auf Schlittschuhen bei acht Olympischen Winterspielen.
3|LeBron James;LeBron|Ich bin der NBA-Spieler mit den meisten Punkten.
3|Simone Biles;Biles|Ich turne Salti, die nach mir benannt sind.
3|Dennis Schröder;Schröder|Ich führte Deutschland 2023 zum Basketball-Weltmeistertitel.
4|Jesse Owens;Owens|Ich gewann 1936 in Berlin viermal Gold.
4|Armin Hary;Hary|Ich lief 1960 als Erster 100 Meter in 10,0 Sekunden.
4|Max Schmeling;Schmeling|Ich schlug 1936 Joe Louis und verkaufte später Coca-Cola.
4|Emil Zátopek;Emil Zatopek;Zatopek|Ich war die tschechische Lokomotive und gewann 1952 dreimal Gold.
4|Dick Fosbury;Fosbury|Ich sprang 1968 rückwärts über die Latte.
4|Bob Beamon;Beamon|Ich sprang 1968 in Mexiko 8,90 Meter weit.
4|Nadia Comăneci;Nadia Comaneci;Comaneci|Ich turnte 1976 die erste glatte Zehn.
4|Reinhold Messner;Messner|Ich stand auf allen 14 Achttausendern und suche den Yeti.
4|Eddy Merckx;Merckx|Ich war Belgier, fuhr Rad und hieß der Kannibale.
4|Helmut Rahn;Rahn|Ich schoss 1954 aus dem Hintergrund.
4|Fritz Walter;Walter|Ich war 1954 Kapitän, bei Regen spielte ich am besten.
4|Sepp Herberger;Herberger|Für mich dauerte das Spiel 90 Minuten, ich war 1954 Trainer.
4|Johan Cruyff;Cruyff|Ich trug die 14 und prägte Ajax und Barcelona.
5|Birgit Fischer|Ich gewann im Kanu achtmal Olympiagold.
5|Isabell Werth;Werth|Ich bin Deutschlands erfolgreichste Dressurreiterin.
5|Hans Günter Winkler;Winkler|Ich gewann 1956 mit der Stute Halla trotz Verletzung.
5|Björn Borg;Borg|Ich gewann fünfmal in Folge Wimbledon und kam aus Schweden.
5|Martina Navratilova;Navratilova|Ich gewann neunmal Wimbledon im Einzel.
5|Emanuel Lasker;Lasker|Ich war 27 Jahre lang Schachweltmeister, länger als jeder andere.
5|Marita Koch;Koch|Mein 400-Meter-Weltrekord von 1985 gilt immer noch.
`),
...api.neu({ cat: "Comics & Märchen", t: "o", f: "wer-figur", g: "wer-figur", q: W }, `
1|Pinocchio|Ich bin aus Holz, und meine Nase verrät mich.
1|Superman|Ich komme vom Planeten Krypton und arbeite als Reporter.
1|Batman|Ich wohne in Gotham, habe viel Geld und mag Fledermäuse.
1|Harry Potter|Ich habe eine Narbe auf der Stirn und einen Brief von einer Eule.
1|Pippi Langstrumpf;Pippi|Ich kann mein Pferd hochheben und wohne in der Villa Kunterbunt.
1|Obelix|Ich fiel als Kind in den Zaubertrank und trage Hinkelsteine.
1|Donald Duck;Donald|Ich trage einen Matrosenanzug, aber keine Hose, und habe immer Pech.
1|Garfield|Ich bin orange, liebe Lasagne und hasse Montage.
1|Dagobert Duck;Onkel Dagobert;Dagobert|Ich bade in meinem Geld und besitze einen Glückszehner.
2|Lucky Luke|Ich ziehe schneller als mein Schatten und reite Jolly Jumper.
1|Snoopy|Ich schlafe auf dem Dach meiner Hundehütte.
1|Winnie Puuh;Pu der Bär;Winnie Pooh;Winnie Puh;Pooh|Ich trage ein rotes Hemd und stecke im Honigtopf.
2|Das Sams;Sams|Ich habe Wunschpunkte und wohne bei Herrn Taschenbier.
2|Michel aus Lönneberga;Michel|Ich steckte mit dem Kopf in der Suppenschüssel und schnitze Männchen.
2|Karlsson vom Dach;Karlsson|Ich habe einen Propeller auf dem Rücken und bin in den besten Jahren.
2|Räuber Hotzenplotz;Hotzenplotz|Ich habe sieben Messer am Gürtel und klaue Kaffeemühlen.
1|Bob der Baumeister|Ich frage ständig, ob wir das schaffen.
1|Benjamin Blümchen;Benjamin|Ich lebe im Neustädter Zoo, liebe Zuckerstücke und rufe „Törööö“.
1|Bibi Blocksberg;Bibi|Ich fliege auf Kartoffelbrei und sage „Hex, hex“.
2|Captain Hook;Käpt’n Hook;Kapitän Hook;Hook|Ein Krokodil fraß meine Hand und tickt seitdem.
1|Darth Vader;Vader;Anakin Skywalker|Ich atme laut und habe überraschende Familiennachrichten.
1|Yoda|Klein und grün ich bin, seltsam sprechen ich tue.
2|Gandalf|Ich bin ein Zauberer mit grauem Mantel und lasse einen Balrog nicht vorbei.
1|James Bond;Bond|Ich habe die Nummer 007 und trinke geschüttelt, nicht gerührt.
2|Indiana Jones|Ich bin Archäologe mit Hut und Peitsche und hasse Schlangen.
1|Homer Simpson;Homer|Ich trinke Duff-Bier und sage „Nein!“ oder „D’oh“.
2|Bart Simpson;Bart|Ich fahre Skateboard und schreibe Strafsätze an die Tafel.
2|Sheldon Cooper;Sheldon|Ich habe einen festen Platz auf der Couch und klopfe dreimal.
2|Joker;Der Joker|Ich bin der Clown unter den Verbrechern von Gotham.
1|Hulk;Der unglaubliche Hulk|Wenn ich wütend werde, platzen meine Kleider, und ich werde grün.
1|Thor|Nur wer würdig ist, kann meinen Hammer heben.
2|Wolverine;Logan|Ich habe Krallen aus Metall und heile sehr schnell.
2|Catwoman|Ich bin eine Diebin im Katzenanzug und flirte mit Batman.
2|Die kleine Meerjungfrau;Arielle|Ich habe rote Haare, eine Flosse und einen Krebs als Aufpasser.
1|Simba|Mein Vater fiel in eine Schlucht, und ich singe „Hakuna Matata“.
2|Dornröschen|Ich stach mich an einer Spindel und schlief hundert Jahre.
2|Knecht Ruprecht|Ich komme von draußen, vom Walde her.
3|Baron Münchhausen;Münchhausen|Ich ritt auf einer Kanonenkugel und zog mich am eigenen Zopf aus dem Sumpf.
3|Till Eulenspiegel;Eulenspiegel|Ich nahm als Spaßmacher jeden Befehl wörtlich und wurde in Mölln begraben.
3|Der Kleine Muck;Kleiner Muck|Ich habe schnelle Pantoffeln und einen großen Turban.
3|Kater Karlo;Karlo|Ich bin der dicke Dauerfeind von Micky Maus.
3|Daniel Düsentrieb;Düsentrieb|Ich bin Erfinder in Entenhausen, mein Helferlein hat eine Glühbirne als Kopf.
3|Gustav Gans;Gustav|Ich bin Donalds Vetter und habe immer Glück.
3|Troubadix|Ich singe so schlecht, dass man mich beim Festmahl an den Baum bindet.
3|Miraculix|Ich schneide Misteln mit einer goldenen Sichel.
3|Kapitän Haddock;Haddock|Ich fluche gern: Hunderttausend heulende Höllenhunde!
3|Hercule Poirot;Poirot|Ich bin belgischer Detektiv und benutze meine kleinen grauen Zellen.
3|Miss Marple|Ich bin eine alte Dame aus St. Mary Mead und löse Morde beim Tee.
3|Winnetou|Ich bin Häuptling der Apachen und reite Iltschi.
3|Hannibal Lecter;Lecter|Ich bin Psychiater und esse Leber mit Favabohnen.
3|Norman Bates;Bates|Ich führe ein Motel und verstehe mich zu gut mit meiner Mutter.
3|Papa Schlumpf|Ich trage als Einziger im Dorf eine rote Mütze.
3|Poseidon|Ich herrsche mit dem Dreizack über das Meer.
3|Medusa|Wer mich ansieht, wird zu Stein.
3|Odysseus|Ich brauchte zehn Jahre für den Heimweg nach Ithaka.
3|Ikarus|Ich flog zu nah an die Sonne.
3|Siegfried|Ich badete in Drachenblut, ein Lindenblatt störte.
3|Zorro|Ich ritze ein Z und trage eine schwarze Maske.
4|Sisyphos;Sisyphus|Ich rolle ewig denselben Felsblock den Berg hinauf.
4|Prometheus|Ich brachte den Menschen das Feuer, ein Adler frisst meine Leber.
4|Pandora|Ich öffnete eine Büchse, und alles Übel kam heraus.
4|Ödipus|Ich löste das Rätsel der Sphinx und heiratete ahnungslos meine Mutter.
4|Hagen von Tronje;Hagen|Ich tötete Siegfried und versenkte den Schatz im Rhein.
4|Käpt’n Ahab;Kapitän Ahab;Ahab|Ich habe ein Bein aus Walknochen und jage einen weißen Wal.
4|Mephisto;Mephistopheles|Ich bin ein Teil von jener Kraft, die stets das Böse will.
4|Sancho Panza|Ich reite auf einem Esel neben einem Ritter von der traurigen Gestalt.
4|Jean Valjean;Valjean|Ich stahl ein Brot und wurde mein Leben lang von Javert verfolgt.
4|Severus Snape;Snape|Ich unterrichte Zaubertränke und liebte Lily.
4|Doctor Strange;Dr. Strange|Ich war Chirurg und zaubere heute mit rotem Umhang.
4|Thanos|Ich brauche nur einmal zu schnippen, und die Hälfte ist weg.
5|Kassandra|Ich sagte Trojas Untergang voraus, aber niemand glaubte mir.
5|Tantalos;Tantalus|Mir weichen in der Unterwelt ständig Wasser und Früchte aus.
5|Orpheus|Ich spielte Leier und drehte mich in der Unterwelt zu früh um.
5|Ariadne|Ich half Theseus mit einem Wollfaden.
5|Dr. Moriarty;Professor Moriarty;Moriarty|Ich stürzte mit Sherlock Holmes in den Reichenbachfall.
5|Gregor Samsa;Samsa|Ich wachte eines Morgens als Ungeziefer auf.
5|Dr. Jekyll;Jekyll|Ich trinke ein Mittel und werde nachts zu Mister Hyde.
5|Brünhild;Brunhild;Brünhilde|Ich bin die starke Königin von Isenstein im Nibelungenlied.
`),
...api.neu({ cat: "Promis & Streamer", t: "o", f: "wer-promi", g: "wer-promi", q: W }, `
1|Heidi Klum;Klum|Ich verteile Fotos an Mädchen und komme aus Bergisch Gladbach.
1|Dieter Bohlen;Bohlen|Ich war die blonde Hälfte von Modern Talking und urteile hart.
1|Günther Jauch;Jauch|Ich frage, ob das wirklich Ihre letzte Antwort ist.
1|Elon Musk;Musk|Ich schicke Raketen ins All und kaufte Twitter.
1|Stefan Raab;Raab|Ich war Metzger, erfand die Wok-WM und komme aus Köln.
2|Barbara Schöneberger;Schöneberger|Ich moderiere, singe und habe eine Zeitschrift mit meinem Vornamen.
2|Hape Kerkeling;Kerkeling|Ich war dann mal weg und verkleidete mich als Horst Schlämmer.
2|Anke Engelke;Engelke|Ich war Ladykracher und bin die deutsche Stimme von Marge Simpson.
2|Bastian Pastewka;Pastewka|Ich spielte in einer Serie einen Nörgler mit meinem eigenen Namen.
2|Joko Winterscheidt;Joko|Ich duelliere mich um die Welt und gehöre zu Klaas.
2|Klaas Heufer-Umlauf;Klaas|Ich komme aus Oldenburg, war Friseur und gehöre zu Joko.
2|Jan Böhmermann;Böhmermann|Ich moderiere das „ZDF Magazin Royale“ und lege mich mit Politikern an.
2|Mario Barth;Barth|Ich füllte das Olympiastadion mit Witzen über meine Freundin.
2|Judith Williams;Williams|Ich sitze in der „Höhle der Löwen“ und verkaufe Kosmetik.
2|Verona Pooth;Verona Feldbusch|Bei mir wurden Sie geholfen, und mein Spinat hatte einen Blubb.
2|Daniela Katzenberger;Katzenberger|Ich hatte hohe tätowierte Augenbrauen und komme aus Ludwigshafen.
2|Harald Glööckler;Glööckler|Bei mir ist alles pompös.
2|Karl Lagerfeld;Lagerfeld|Ich trug weißen Zopf und Sonnenbrille, meine Katze hieß Choupette.
2|Guido Maria Kretschmer;Kretschmer|Ich kommentiere, wie Frauen mit Budget shoppen gehen.
2|Tim Mälzer;Mälzer|Ich bin Hamburger Koch und lasse mich im Fernsehen herausfordern.
2|Jeff Bezos;Bezos|Ich verkaufte zuerst Bücher in der Garage, dann alles.
1|MrBeast;Mister Beast;Mr Beast;Mr. Beast|Ich verschenke auf YouTube Häuser und Millionen.
2|Gronkh|Ich machte in Deutschland Let’s Plays groß, vor allem mit Minecraft.
2|MontanaBlack;Montana Black;Monte|Ich bin Streamer aus Buxtehude mit Kappe.
2|Knossi|Ich bin Streamer mit Krone und rufe „Alge!“.
2|Rezo|Ich habe blaue Haare und machte 2019 ein Video über die CDU.
2|Bibi;BibisBeautyPalace;Bianca Heinicke|Mein Schminkkanal war ein Palast, mein Lied hieß „How it is“.
2|Papaplatte|Ich bin Streamer, heiße Kevin, und mein Name klingt nach einem Teller für den Vater.
2|Trymacs|Ich bin Hamburger Streamer, heiße Maximilian und stieg 2022 in den Boxring.
3|Hazel Brugger;Brugger|Ich bin Schweizerin, Komikerin und moderierte den ESC in Basel mit.
3|Dieter Hallervorden;Hallervorden|Ich war Didi und wollte mit „Palim, Palim“ eine Flasche Pommes kaufen.
3|Rudi Carrell;Carrell|Ich war Holländer und zeigte in meiner Show Dinge am laufenden Band.
3|Hans Rosenthal;Rosenthal|Ich sprang hoch und rief: Das war Spitze!
3|Ingo Zamperoni;Zamperoni|Ich moderiere die „Tagesthemen“ und wünsche Zuversicht.
3|Robert Geiss;Robert Geissen;Geissen;Geiss|Ich verkaufte die Marke Uncle Sam und lebe mit Carmen in Monaco.
3|Kim Kardashian;Kardashian|Ich habe viele Schwestern, deren Namen mit K anfangen.
3|Oprah Winfrey;Oprah|Ich verschenkte in meiner Talkshow Autos an das ganze Publikum.
3|Greta Thunberg;Greta|Ich setzte mich 2018 mit einem Schild vor das schwedische Parlament.
3|Papst Franziskus;Franziskus|Ich war Argentinier und der erste Papst mit diesem Namen.
3|Edward Snowden;Snowden|Ich verriet Geheimnisse der NSA und floh nach Moskau.
4|Ralph Siegel;Siegel|Ich schrieb „Ein bisschen Frieden“ und sehr viele andere ESC-Lieder.
4|Alice Schwarzer;Schwarzer|Ich gründete 1977 die Zeitschrift „Emma“.
4|Beate Uhse;Uhse|Ich war Pilotin und eröffnete in Flensburg den ersten Sexshop der Welt.
4|Coco Chanel;Chanel|Ich machte das kleine Schwarze und Duft Nummer 5 berühmt.
4|Levi Strauss;Levi Strauß|Ich kam aus Franken und verkaufte Goldgräbern robuste Hosen.
5|Margarete Steiff;Steiff|Ich saß im Rollstuhl und machte in Giengen Kuscheltiere.
5|Melitta Bentz;Bentz|Ich nahm 1908 ein Löschblatt aus dem Schulheft und erfand den Kaffeefilter.
5|Dr. Oetker;August Oetker;Oetker|Ich war Apotheker in Bielefeld und füllte Backpulver in Tütchen.
`),
];
