// Paket 15: mehr Geschichte. Zeile: Kategorie|Frage|Richtig|Falsch1|Falsch2|Falsch3|Stufe
const RAW = `
Geschichte|Welches Volk baute die Pyramiden von Gizeh?|Die Ägypter|Die Römer|Die Griechen|Die Perser|1
Geschichte|Wie hieß der berühmte Pharao mit der goldenen Totenmaske, dessen Grab 1922 entdeckt wurde?|Tutanchamun|Ramses II.|Cheops|Echnaton|1
Geschichte|Welche Stadt wurde im Jahr 79 n. Chr. von einem Vulkanausbruch verschüttet?|Pompeji|Rom|Athen|Karthago|1
Geschichte|Welcher Vulkan zerstörte Pompeji?|Vesuv|Ätna|Stromboli|Olymp|2
Geschichte|Wie hieß der erste römische Kaiser?|Augustus|Nero|Caesar|Trajan|2
Geschichte|Welcher römische Feldherr wurde 44 v. Chr. ermordet?|Julius Caesar|Augustus|Mark Anton|Pompeius|1
Geschichte|Wie hieß die Hauptstadt des Römischen Reiches?|Rom|Athen|Karthago|Konstantinopel|1
Geschichte|In welcher Stadt fanden die ersten Olympischen Spiele der Antike statt?|Olympia|Athen|Sparta|Delphi|2
Geschichte|Welches antike Volk erfand die Demokratie?|Die Griechen|Die Römer|Die Ägypter|Die Babylonier|1
Geschichte|Wer eroberte im 4. Jahrhundert v. Chr. ein riesiges Reich bis nach Indien?|Alexander der Große|Julius Caesar|Hannibal|Dareios|2
Geschichte|Welcher karthagische Feldherr überquerte mit Elefanten die Alpen?|Hannibal|Hasdrubal|Spartakus|Leonidas|2
Geschichte|Wie hieß der Anführer des Sklavenaufstands gegen Rom?|Spartakus|Hannibal|Brutus|Vercingetorix|2
Geschichte|Welches Bauwerk sollte Britannien im Norden vor Angriffen schützen?|Hadrianswall|Chinesische Mauer|Limes|Atlantikwall|2
Geschichte|Wie heißt die römische Grenzbefestigung in Deutschland?|Limes|Hadrianswall|Westwall|Mauer|1
Geschichte|Wer besiegte im Jahr 9 n. Chr. drei römische Legionen im Teutoburger Wald?|Arminius|Marbod|Attila|Vercingetorix|2
Geschichte|Welches Volk unter Attila bedrohte im 5. Jahrhundert Europa?|Die Hunnen|Die Wikinger|Die Mongolen|Die Goten|2
Geschichte|Wer wurde im Jahr 800 in Rom zum Kaiser gekrönt?|Karl der Große|Otto der Große|Barbarossa|Napoleon|1
Geschichte|Welcher Herrscher wurde 962 zum Kaiser des Heiligen Römischen Reiches gekrönt?|Otto der Große|Karl der Große|Heinrich VIII.|Friedrich II.|3
Geschichte|Wie nennt man den Büßergang Heinrichs IV. im Jahr 1077?|Gang nach Canossa|Gang nach Worms|Gang nach Rom|Gang nach Aachen|3
Geschichte|Welcher Kaiser trug den Beinamen Barbarossa?|Friedrich I.|Friedrich II.|Heinrich IV.|Otto I.|2
Geschichte|Was waren die Kreuzzüge?|Kriege um das Heilige Land|Kriege gegen die Mongolen|Kriege um Spanien|Handelskriege|1
Geschichte|Welche Stadt war das Ziel der Kreuzzüge?|Jerusalem|Rom|Mekka|Kairo|1
Geschichte|Wie hieß der Zusammenschluss deutscher Handelsstädte im Mittelalter?|Hanse|Zunft|Gilde|Liga|1
Geschichte|Wie hieß die große Seuche, die im 14. Jahrhundert Europa heimsuchte?|Die Pest|Die Cholera|Die Pocken|Die Grippe|1
Geschichte|Welches Volk fuhr mit Drachenbooten bis nach Nordamerika?|Die Wikinger|Die Normannen|Die Angeln|Die Goten|1
Geschichte|Wer entdeckte um das Jahr 1000 als erster Europäer Nordamerika?|Leif Eriksson|Christoph Kolumbus|Amerigo Vespucci|Magellan|2
Geschichte|Wessen Expedition umsegelte 1519 bis 1522 erstmals die Erde?|Magellans|Kolumbus'|Cooks|Vasco da Gamas|2
Geschichte|Wer fand 1498 den Seeweg nach Indien?|Vasco da Gama|Magellan|Kolumbus|Heinrich der Seefahrer|2
Geschichte|Welches Reich eroberte Hernán Cortés?|Das Aztekenreich|Das Inkareich|Das Mayareich|Das Osmanische Reich|2
Geschichte|Wer eroberte das Inkareich?|Francisco Pizarro|Hernán Cortés|Kolumbus|Magellan|3
Geschichte|Wie hieß die Hauptstadt der Azteken?|Tenochtitlán|Machu Picchu|Cusco|Chichén Itzá|3
Geschichte|Welcher Erfinder machte den Buchdruck mit beweglichen Lettern in Europa bekannt?|Johannes Gutenberg|Martin Luther|Albrecht Dürer|Leonardo da Vinci|1
Geschichte|In welcher Stadt wirkte Johannes Gutenberg?|Mainz|Köln|Nürnberg|Wittenberg|2
Geschichte|An welcher Kirche soll Luther seine Thesen angeschlagen haben?|Schlosskirche Wittenberg|Dom zu Köln|Petersdom|Thomaskirche|2
Geschichte|Wo übersetzte Martin Luther das Neue Testament ins Deutsche?|Auf der Wartburg|In Wittenberg|In Worms|In Rom|2
Geschichte|Wie nennt man die Epoche der Wiedergeburt von Kunst und Wissenschaft im 14. bis 16. Jahrhundert?|Renaissance|Barock|Romantik|Aufklärung|1
Geschichte|In welchem Land begann die Renaissance?|Italien|Frankreich|Deutschland|Spanien|2
Geschichte|Wer malte die Mona Lisa?|Leonardo da Vinci|Michelangelo|Raffael|Rembrandt|1
Geschichte|Welche Familie beherrschte im 15. Jahrhundert Florenz und förderte die Kunst?|Die Medici|Die Borgia|Die Habsburger|Die Fugger|3
Geschichte|Wie hieß die Kaufmannsfamilie aus Augsburg, die Kaiser und Päpste finanzierte?|Die Fugger|Die Medici|Die Welser|Die Rothschild|3
Geschichte|Welche Dynastie regierte über Jahrhunderte Österreich?|Die Habsburger|Die Hohenzollern|Die Wittelsbacher|Die Romanows|2
Geschichte|Welche Dynastie stellte die Könige von Preußen?|Die Hohenzollern|Die Habsburger|Die Welfen|Die Wettiner|2
Geschichte|Welche Adelsfamilie regierte Bayern bis 1918?|Die Wittelsbacher|Die Hohenzollern|Die Habsburger|Die Welfen|3
Geschichte|Welcher französische König wurde der „Sonnenkönig“ genannt?|Ludwig XIV.|Ludwig XVI.|Napoleon|Karl V.|1
Geschichte|Welches Schloss ließ Ludwig XIV. bauen?|Versailles|Fontainebleau|Chambord|Chantilly|1
Geschichte|Welcher König ließ Schloss Neuschwanstein bauen?|Ludwig II. von Bayern|Ludwig XIV.|Friedrich der Große|Ludwig I.|1
Geschichte|Wer war Preußens König, der „der Große“ genannt wurde?|Friedrich II.|Friedrich Wilhelm I.|Wilhelm I.|Friedrich III.|1
Geschichte|Welche Zarin machte Russland im 18. Jahrhundert zur Großmacht und wurde „die Große“ genannt?|Katharina II.|Elisabeth I.|Maria Theresia|Viktoria|2
Geschichte|Wer war die berühmte Kaiserin von Österreich im 18. Jahrhundert?|Maria Theresia|Sisi|Katharina|Marie Antoinette|2
Geschichte|Wie hieß die Kaiserin Elisabeth von Österreich-Ungarn im Volksmund?|Sisi|Mimi|Bibi|Lisl|1
Geschichte|Welche englische Königin regierte von 1558 bis 1603?|Elisabeth I.|Viktoria|Maria Stuart|Anna|2
Geschichte|Welcher englische König hatte sechs Ehefrauen?|Heinrich VIII.|Karl II.|Georg III.|Richard III.|1
Geschichte|Welche englische Königin gab einer ganzen Epoche ihren Namen (Viktorianisches Zeitalter)?|Viktoria|Elisabeth I.|Anne|Maria|2
Geschichte|Welche Flotte wurde 1588 vor England vernichtet?|Die spanische Armada|Die französische Flotte|Die holländische Flotte|Die Hanseflotte|2
Geschichte|In welchem Krieg kämpften zwischen 1618 und 1648 viele europäische Mächte vor allem in Deutschland?|Dreißigjähriger Krieg|Siebenjähriger Krieg|Hundertjähriger Krieg|Napoleonische Kriege|2
Geschichte|Wie lange dauerte der Hundertjährige Krieg zwischen England und Frankreich ungefähr?|116 Jahre|100 Jahre genau|30 Jahre|50 Jahre|3
Geschichte|Welche Französin führte im Hundertjährigen Krieg ein Heer an und wurde verbrannt?|Jeanne d'Arc|Marie Antoinette|Katharina von Medici|Eleonore von Aquitanien|2
Geschichte|Welches Gefängnis wurde am 14. Juli 1789 gestürmt?|Die Bastille|Der Louvre|Alcatraz|Der Tower|1
Geschichte|Welche Frau wurde 1793 in der Französischen Revolution hingerichtet?|Marie Antoinette|Jeanne d'Arc|Katharina von Medici|Joséphine|2
Geschichte|Welches Fallbeil wurde in der Französischen Revolution berüchtigt?|Die Guillotine|Der Galgen|Das Schwert|Der Strang|1
Geschichte|Wie hießen die drei Schlagworte der Französischen Revolution?|Freiheit, Gleichheit, Brüderlichkeit|Einigkeit und Recht und Freiheit|Gott, Kaiser, Vaterland|Brot, Frieden, Land|2
Geschichte|Wohin wurde Napoleon nach seiner endgültigen Niederlage verbannt?|St. Helena|Elba|Korsika|Sizilien|2
Geschichte|Auf welcher Insel war Napoleon zuerst verbannt, bevor er zurückkehrte?|Elba|St. Helena|Korsika|Malta|3
Geschichte|Auf welcher Insel wurde Napoleon geboren?|Korsika|Elba|Sardinien|Sizilien|2
Geschichte|Welcher Admiral besiegte 1805 die französisch-spanische Flotte bei Trafalgar?|Nelson|Drake|Cook|Jellicoe|3
Geschichte|Welcher Ingenieur baute 1769 die erste brauchbare Dampfmaschine entscheidend aus?|James Watt|Thomas Edison|George Stephenson|Carl Benz|2
Geschichte|Wann begann die Industrielle Revolution?|Im 18. Jahrhundert in England|Im 16. Jahrhundert in Deutschland|Im 20. Jahrhundert in den USA|Im 12. Jahrhundert in Italien|2
Geschichte|Wie hieß die erste Dampflokomotive, die 1835 in Deutschland fuhr?|Adler|Rocket|Pfeil|Blitz|3
Geschichte|Wer entwickelte das erste Automobil mit Verbrennungsmotor 1886?|Carl Benz|Gottlieb Daimler|Henry Ford|Rudolf Diesel|2
Geschichte|Welcher Unternehmer führte die Fließbandproduktion für Autos ein?|Henry Ford|Carl Benz|Ferdinand Porsche|Walter Chrysler|2
Geschichte|Welche Brüder gelten als Erfinder des Flugzeugs?|Die Gebrüder Wright|Die Gebrüder Lilienthal|Die Gebrüder Montgolfier|Die Gebrüder Grimm|1
Geschichte|Wer unternahm als Erster Gleitflüge mit selbst gebauten Flugapparaten in Deutschland?|Otto Lilienthal|Ferdinand von Zeppelin|August Euler|Hans Grade|2
Geschichte|Welches Luftschiff verunglückte 1937 in Lakehurst?|Hindenburg|Graf Zeppelin|Italia|Norge|2
Geschichte|Welches Schiff sank 1912 auf seiner Jungfernfahrt nach dem Zusammenstoß mit einem Eisberg?|Titanic|Lusitania|Bismarck|Gorch Fock|1
Geschichte|Welches Attentat löste 1914 den Ersten Weltkrieg aus?|Das Attentat von Sarajevo|Das Attentat von Berlin|Das Attentat von Wien|Das Attentat von Paris|2
Geschichte|Wer wurde 1914 in Sarajevo erschossen?|Franz Ferdinand|Kaiser Wilhelm II.|Zar Nikolaus|Franz Joseph|2
Geschichte|Welches Land trat 1917 an der Seite der Alliierten in den Ersten Weltkrieg ein?|USA|Spanien|Schweden|Brasilien|2
Geschichte|In welchem Wald wurde 1918 der Waffenstillstand unterzeichnet?|Compiègne|Ardennen|Schwarzwald|Fontainebleau|3
Geschichte|Wie hieß der Friedensvertrag nach dem Ersten Weltkrieg für Deutschland?|Vertrag von Versailles|Vertrag von Verdun|Vertrag von Rapallo|Münchner Abkommen|2
Geschichte|Wie hieß der erste deutsche Reichspräsident der Weimarer Republik?|Friedrich Ebert|Paul von Hindenburg|Gustav Stresemann|Philipp Scheidemann|3
Geschichte|Welches Gebiet besetzten Frankreich und Belgien 1923?|Das Ruhrgebiet|Die Pfalz|Schlesien|Ostpreußen|3
Geschichte|In welcher Stadt wurde 1919 die Weimarer Verfassung beschlossen?|Weimar|Berlin|Frankfurt|München|2
Geschichte|Welcher russische Revolutionsführer gründete die Sowjetunion?|Lenin|Stalin|Trotzki|Breschnew|1
Geschichte|Welcher Diktator regierte die Sowjetunion von den 1920ern bis 1953?|Stalin|Lenin|Chruschtschow|Gorbatschow|1
Geschichte|Wie nannte man die Zeit der politischen Spannung zwischen Ost und West nach 1945?|Kalter Krieg|Heißer Krieg|Weltkrieg|Systemkrieg|1
Geschichte|Wie heißt die westliche Militärallianz, die 1949 gegründet wurde?|NATO|Warschauer Pakt|UNO|EU|2
Geschichte|Wie hieß das Militärbündnis des Ostblocks?|Warschauer Pakt|NATO|Comecon|Wehrmacht|2
Geschichte|Wie nannte man die Versorgung West-Berlins aus der Luft 1948/49?|Berliner Luftbrücke|Operation Overlord|Marshallplan|Operation Neptun|2
Geschichte|Wie nannte man die US-Hilfe für den Wiederaufbau Europas nach dem Zweiten Weltkrieg?|Marshallplan|Morgenthau-Plan|Dawes-Plan|Young-Plan|2
Geschichte|In welcher Stadt trafen sich 1945 Stalin, Truman und Churchill zur Konferenz über Deutschland?|Potsdam|Jalta|Genf|Versailles|2
Geschichte|In welcher Stadt wurden nach dem Zweiten Weltkrieg die Hauptkriegsverbrecher verurteilt?|Nürnberg|Berlin|Den Haag|Genf|2
Geschichte|Welcher Wirtschaftsminister gilt als Vater des deutschen Wirtschaftswunders?|Ludwig Erhard|Konrad Adenauer|Karl Schiller|Helmut Schmidt|2
Geschichte|Wer war der erste Bundeskanzler der Bundesrepublik Deutschland?|Konrad Adenauer|Ludwig Erhard|Willy Brandt|Helmut Kohl|1
Geschichte|Welcher Bundeskanzler ging 1970 in Warschau auf die Knie?|Willy Brandt|Helmut Schmidt|Konrad Adenauer|Helmut Kohl|2
Geschichte|Welcher Bundeskanzler regierte 16 Jahre von 1982 bis 1998?|Helmut Kohl|Gerhard Schröder|Helmut Schmidt|Willy Brandt|1
Geschichte|Wer war von 2005 bis 2021 Bundeskanzlerin?|Angela Merkel|Annalena Baerbock|Ursula von der Leyen|Julia Klöckner|1
Geschichte|Wer löste im Oktober 1989 Erich Honecker als SED-Chef ab?|Egon Krenz|Hans Modrow|Walter Ulbricht|Wilhelm Pieck|3
Geschichte|Wer war der Staatschef der DDR von 1971 bis 1989?|Erich Honecker|Walter Ulbricht|Egon Krenz|Wilhelm Pieck|2
Geschichte|Wie hieß der Geheimdienst der DDR?|Stasi|KGB|Gestapo|BND|1
Geschichte|Wie nennt man den Grenzübergang zwischen Ost- und Westberlin am bekanntesten?|Checkpoint Charlie|Brandenburger Tor|Potsdamer Platz|Glienicker Brücke|2
Geschichte|Wer sagte 1963 in Berlin „Ich bin ein Berliner“?|John F. Kennedy|Ronald Reagan|Richard Nixon|Lyndon B. Johnson|2
Geschichte|Wer forderte 1987 in Berlin „Mr. Gorbachev, tear down this wall!“?|Ronald Reagan|John F. Kennedy|George Bush|Jimmy Carter|3
Geschichte|Welcher sowjetische Staatschef leitete Glasnost und Perestroika ein?|Michail Gorbatschow|Leonid Breschnew|Boris Jelzin|Nikita Chruschtschow|2
Geschichte|Welcher Staat löste sich 1991 auf?|Die Sowjetunion|Die DDR|Die Tschechoslowakei|Kuba|2
Geschichte|Welcher Bürgerrechtler hielt 1963 die Rede „I have a dream“?|Martin Luther King|Malcolm X|Nelson Mandela|Barack Obama|1
Geschichte|Welche Frau weigerte sich 1955 in Montgomery, ihren Sitzplatz im Bus zu räumen?|Rosa Parks|Harriet Tubman|Angela Davis|Coretta King|2
Geschichte|Welcher US-Präsident schaffte die Sklaverei ab und wurde 1865 ermordet?|Abraham Lincoln|George Washington|Thomas Jefferson|Ulysses Grant|1
Geschichte|Welcher Krieg tobte 1861 bis 1865 in den USA?|Der Sezessionskrieg|Der Unabhängigkeitskrieg|Der Koreakrieg|Der Mexikanische Krieg|2
Geschichte|Wer war der erste Präsident der USA?|George Washington|Thomas Jefferson|Abraham Lincoln|John Adams|1
Geschichte|Welcher US-Präsident trat 1974 nach der Watergate-Affäre zurück?|Richard Nixon|Gerald Ford|Jimmy Carter|Lyndon B. Johnson|2
Geschichte|Wer war der erste schwarze Präsident der USA?|Barack Obama|Martin Luther King|Colin Powell|Jesse Jackson|1
Geschichte|Wer war der erste Mensch auf dem Mond?|Neil Armstrong|Buzz Aldrin|Juri Gagarin|Michael Collins|1
Geschichte|Wer war der erste Mensch im Weltall?|Juri Gagarin|Neil Armstrong|Alexei Leonow|John Glenn|1
Geschichte|Wie hieß der erste künstliche Satellit der Welt?|Sputnik 1|Explorer 1|Vostok 1|Apollo 1|2
Geschichte|Welche Insel im Mittelmeer war das Zentrum der minoischen Kultur?|Kreta|Zypern|Sizilien|Rhodos|3
Geschichte|Wie hieß das Fabelwesen im Labyrinth des Königs Minos?|Minotaurus|Zyklop|Hydra|Zerberus|2
Geschichte|Welche Stadt belagerten die Griechen im Trojanischen Krieg laut Homer?|Troja|Sparta|Mykene|Theben|1
Geschichte|Welches berühmte Kriegslist-Geschenk brachte laut Sage Troja zu Fall?|Das Trojanische Pferd|Der goldene Apfel|Das Goldene Vlies|Die Büchse der Pandora|1
Geschichte|Welcher Philosoph war der Lehrer von Alexander dem Großen?|Aristoteles|Sokrates|Platon|Pythagoras|2
Geschichte|Welcher Philosoph musste im Jahr 399 v. Chr. den Schierlingsbecher trinken?|Sokrates|Platon|Aristoteles|Diogenes|2
Geschichte|Wie hießen die berühmten Gesetzgeber des antiken Athen?|Solon|Perikles|Leonidas|Themistokles|3
Geschichte|Welcher spartanische König fiel 480 v. Chr. mit seinen 300 Kriegern bei den Thermopylen?|Leonidas|Themistokles|Kimon|Perikles|2
Geschichte|Wie hieß das Heer, das 490 v. Chr. bei Marathon von den Griechen besiegt wurde?|Das persische Heer|Das ägyptische Heer|Das römische Heer|Das karthagische Heer|2
Geschichte|Welcher Lauf erinnert an den Boten, der den Sieg bei Marathon verkündet haben soll?|Der Marathon|Der Sprint|Der Hürdenlauf|Der Staffellauf|1
Geschichte|Wie hieß der Kaiser, der das Christentum 313 im Römischen Reich erlaubte?|Konstantin|Nero|Diokletian|Theodosius|3
Geschichte|Welcher römische Kaiser soll Rom angezündet haben?|Nero|Caligula|Domitian|Commodus|2
Geschichte|Wie nannte man die Kämpfer, die im Kolosseum gegeneinander antraten?|Gladiatoren|Legionäre|Zenturionen|Senatoren|1
Geschichte|In welchem Jahr nach der Sage wurde Rom gegründet?|753 v. Chr.|476 n. Chr.|44 v. Chr.|1000 v. Chr.|2
Geschichte|Welches Ereignis markiert das Ende des Weströmischen Reiches?|Absetzung des letzten Kaisers 476|Tod Caesars 44 v. Chr.|Schlacht von Actium|Gründung Konstantinopels|3
Geschichte|Wie heißt Konstantinopel heute?|Istanbul|Ankara|Athen|Izmir|1
Geschichte|Welches Reich eroberte 1453 Konstantinopel?|Das Osmanische Reich|Das Persische Reich|Das Mongolenreich|Das Arabische Reich|2
Geschichte|Wie hieß der Mongolenherrscher, der im 13. Jahrhundert ein Weltreich gründete?|Dschingis Khan|Attila|Kublai Khan|Timur|1
Geschichte|Welche Mauer wurde zum Schutz vor Nomaden in China gebaut?|Die Chinesische Mauer|Der Hadrianswall|Die Berliner Mauer|Der Limes|1
Geschichte|Welcher italienische Händler bereiste im 13. Jahrhundert China?|Marco Polo|Christoph Kolumbus|Amerigo Vespucci|Giovanni Caboto|2
Geschichte|Wie hieß der erste Kaiser Chinas, der die Terrakotta-Armee beisetzen ließ?|Qin Shihuangdi|Kublai Khan|Mao Zedong|Konfuzius|3
Geschichte|Wer führte China ab 1949 als Vorsitzender der Kommunistischen Partei?|Mao Zedong|Deng Xiaoping|Sun Yat-sen|Xi Jinping|2
Geschichte|Welcher Pazifikstaat wurde 1945 mit zwei Atombomben angegriffen?|Japan|China|Korea|Vietnam|1
Geschichte|Welche beiden japanischen Städte wurden im August 1945 durch Atombomben zerstört?|Hiroshima und Nagasaki|Tokio und Osaka|Kyoto und Nagoya|Kobe und Sapporo|1
Geschichte|Welcher Anführer führte Indien gewaltlos in die Unabhängigkeit?|Mahatma Gandhi|Jawaharlal Nehru|Subhas Bose|Indira Gandhi|1
Geschichte|In welchem Jahr wurde Indien unabhängig?|1947|1918|1957|1939|2
Geschichte|Wie hieß das System der Rassentrennung in Südafrika?|Apartheid|Segregation|Kolonialismus|Abolition|1
Geschichte|Wer wurde nach 27 Jahren Haft Präsident von Südafrika?|Nelson Mandela|Desmond Tutu|Thabo Mbeki|Steve Biko|1
Geschichte|Welches Ereignis begann 1914 und kostete Millionen das Leben, bevor 1918 Frieden kam?|Der Erste Weltkrieg|Der Krimkrieg|Der Burenkrieg|Der Vietnamkrieg|1
Geschichte|Wie hieß der deutsche Kaiser, der 1918 abdankte?|Wilhelm II.|Wilhelm I.|Friedrich III.|Franz Joseph|2
Geschichte|Wie hieß der erste deutsche Kaiser?|Wilhelm I.|Wilhelm II.|Friedrich III.|Bismarck|2
Geschichte|Welcher „Eiserne Kanzler“ war der Gründer des Kaiserreichs 1871?|Otto von Bismarck|Konrad Adenauer|Helmuth von Moltke|Paul von Hindenburg|1
Geschichte|In welchem Schloss wurde 1871 das Deutsche Kaiserreich ausgerufen?|Versailles|Schönbrunn|Sanssouci|Neuschwanstein|3
Geschichte|Welches Gebäude in Berlin brannte im Februar 1933?|Der Reichstag|Das Schloss Charlottenburg|Das Brandenburger Tor|Das Rote Rathaus|2
Geschichte|Wie hießen die Geschwister, die 1943 mit der „Weißen Rose“ Widerstand leisteten?|Hans und Sophie Scholl|Dietrich und Klaus Bonhoeffer|Claus und Berthold Stauffenberg|Wilhelm und Alexander Humboldt|2
Geschichte|Welcher Oberst verübte am 20. Juli 1944 ein Attentat auf Hitler?|Claus Schenk Graf von Stauffenberg|Erwin Rommel|Wilhelm Canaris|Friedrich Paulus|2
Geschichte|Welche Stadt war im Zweiten Weltkrieg Schauplatz einer verlustreichen Schlacht 1942/43 an der Wolga?|Stalingrad|Moskau|Leningrad|Kiew|2
Geschichte|An welchem Tag landeten 1944 alliierte Truppen in der Normandie?|Der D-Day|Der V-Day|Der X-Day|Der B-Day|1
Geschichte|Welche Stadt wurde im Februar 1945 durch Luftangriffe schwer zerstört?|Dresden|Nürnberg|Hannover|Bremen|2
Geschichte|Wie nannte man die Truppentransporter der Alliierten Luftbrücke umgangssprachlich?|Rosinenbomber|Zeppeline|Donnerbalken|Jumbos|2
Geschichte|Welches Ereignis am 17. Juni 1953 gedenkt man in Deutschland?|Der Volksaufstand in der DDR|Der Mauerbau|Die Währungsreform|Das Wunder von Bern|2
Geschichte|Wann wurde in Westdeutschland die D-Mark eingeführt?|1948|1945|1952|1961|3
Geschichte|Wann wurde der Euro als Bargeld eingeführt?|2002|1999|1995|2008|1
Geschichte|In welchem Jahr wurde die EWG durch die Römischen Verträge gegründet?|1957|1949|1973|1990|3
Geschichte|In welcher Stadt wurde 1992 der Vertrag zur Gründung der Europäischen Union unterzeichnet?|Maastricht|Rom|Brüssel|Lissabon|3
Geschichte|In welchem Jahr trat das Vereinigte Königreich aus der EU aus (Brexit)?|2020|2016|2018|2022|2
Geschichte|Wie hieß der erste Kanzler der Bundesrepublik nach der Wiedervereinigung?|Helmut Kohl|Gerhard Schröder|Helmut Schmidt|Willy Brandt|1
Geschichte|Welches Datum ist in Deutschland der Tag der Deutschen Einheit?|3. Oktober|9. November|8. Mai|1. Mai|1
Geschichte|Welches Datum ist der Jahrestag des Mauerfalls?|9. November|3. Oktober|13. August|17. Juni|1
Geschichte|Welches Datum markiert den Beginn des Mauerbaus 1961?|13. August|9. November|3. Oktober|8. Mai|2
`;
module.exports = () => RAW.trim().split("\n").map((l) => {
  const p = l.split("|"); if (p.length < 7) return null;
  const [cat, q, a, d1, d2, d3, lv] = p;
  return { cat, q, a: [a], d: [d1, d2, d3], lvl: +lv || 2, type: "text" };
}).filter(Boolean);
