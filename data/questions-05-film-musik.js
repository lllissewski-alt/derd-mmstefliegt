// Film & Musik. Tabellen und Textzeilen.
// Film|Jahr|Stufe
const FILME = `
Schneewittchen und die sieben Zwerge|1937|3
Bambi|1942|3
Cinderella|1950|3
Das Dschungelbuch (Zeichentrick)|1967|3
Arielle, die Meerjungfrau|1989|2
Die Schöne und das Biest (Zeichentrick)|1991|2
Aladdin (Zeichentrick)|1992|2
Der König der Löwen (Zeichentrick)|1994|1
Pocahontas|1995|3
Toy Story|1995|1
Mulan|1998|2
Findet Nemo|2003|1
Die Unglaublichen|2004|2
Cars|2006|2
Ratatouille|2007|2
WALL·E|2008|2
Oben (Up)|2009|2
Rapunzel – Neu verföhnt|2010|2
Die Eiskönigin – Völlig unverfroren|2013|1
Alles steht Kopf|2015|2
Zoomania|2016|2
Vaiana|2016|2
Coco – Lebendiger als das Leben|2017|2
Encanto|2021|3
Shrek – Der tollkühne Held|2001|1
Ice Age|2002|2
Madagascar|2005|2
Kung Fu Panda|2008|2
Ich – Einfach unverbesserlich|2010|2
Titanic|1997|1
Avatar – Aufbruch nach Pandora|2009|1
Jurassic Park|1993|1
Star Wars: Eine neue Hoffnung|1977|1
Der Herr der Ringe: Die Gefährten|2001|2
Harry Potter und der Stein der Weisen|2001|1
Matrix|1999|1
Forrest Gump|1994|2
Pulp Fiction|1994|3
Der Pate|1972|3
Zurück in die Zukunft|1985|2
E.T. – Der Außerirdische|1982|2
Jäger des verlorenen Schatzes (Indiana Jones)|1981|3
Gladiator|2000|2
Inception|2010|2
Interstellar|2014|2
The Dark Knight|2008|2
The Avengers|2012|2
Black Panther|2018|2
Joker (mit Joaquin Phoenix)|2019|2
Oppenheimer|2023|2
Barbie (mit Margot Robbie)|2023|1
Top Gun: Maverick|2022|2
Fluch der Karibik|2003|1
Casablanca|1942|3
Vom Winde verweht|1939|3
Das Boot|1981|3
Good Bye, Lenin!|2003|2
Das Leben der Anderen|2006|3
Lola rennt|1998|3
Fack ju Göhte|2013|1
Der Schuh des Manitu|2001|2
Die Feuerzangenbowle|1944|3
Der Zauberer von Oz|1939|3
Psycho|1960|3
Der weiße Hai|1975|2
Terminator 2: Tag der Abrechnung|1991|3
Rocky|1976|3
Ghostbusters|1984|2
Kevin – Allein zu Haus|1990|1
Dirty Dancing|1987|2
Pretty Woman|1990|2
Mrs. Doubtfire|1993|2
Die Verurteilten|1994|3
Fight Club|1999|3
Das Schweigen der Lämmer|1991|3
Schindlers Liste|1993|3
Braveheart|1995|3
Der Soldat James Ryan|1998|3
Die Reise ins Labyrinth|1986|3
Spider-Man (mit Tobey Maguire)|2002|2
Frozen II – Die Eiskönigin 2|2019|3
Dune (mit Timothée Chalamet)|2021|3
Der Hobbit: Eine unerwartete Reise|2012|3
Mamma Mia!|2008|3
Hangover|2009|3
Die Tribute von Panem – The Hunger Games|2012|2
Twilight – Biss zum Morgengrauen|2008|2
`;
// Darsteller|Rolle (in Film/Serie)|Stufe
const ROLLEN = `
Leonardo DiCaprio|Jack Dawson in „Titanic“|1
Kate Winslet|Rose in „Titanic“|2
Johnny Depp|Captain Jack Sparrow in „Fluch der Karibik“|1
Daniel Radcliffe|Harry Potter|1
Emma Watson|Hermine Granger|1
Rupert Grint|Ron Weasley|2
Ian McKellen|Gandalf in „Der Herr der Ringe“|2
Elijah Wood|Frodo Beutlin|2
Viggo Mortensen|Aragorn|3
Robert Downey Jr.|Tony Stark / Iron Man|1
Chris Hemsworth|Thor|1
Chris Evans|Captain America|2
Scarlett Johansson|Black Widow|2
Mark Ruffalo|Hulk (Bruce Banner) in den Avengers-Filmen|3
Tobey Maguire|Spider-Man in den Filmen ab 2002|2
Heath Ledger|den Joker in „The Dark Knight“|2
Joaquin Phoenix|den Joker im Film von 2019|2
Robert Pattinson|Batman im Film von 2022|3
Jennifer Lawrence|Katniss Everdeen|2
Keanu Reeves|Neo in „Matrix“|1
Tom Hanks|Forrest Gump|1
Mark Hamill|Luke Skywalker|2
Harrison Ford|Han Solo|1
Carrie Fisher|Prinzessin Leia|2
Sam Neill|Dr. Alan Grant in „Jurassic Park“|3
Arnold Schwarzenegger|den Terminator|1
Sylvester Stallone|Rocky Balboa|1
Robin Williams|Mrs. Doubtfire|2
Michael J. Fox|Marty McFly|2
Christopher Lloyd|Doc Brown|3
Gal Gadot|Wonder Woman|2
Margot Robbie|Barbie im Film von 2023|1
Cillian Murphy|J. Robert Oppenheimer|2
Timothée Chalamet|Paul Atreides in „Dune“|3
Angelina Jolie|Maleficent|2
Gene Wilder|Willy Wonka im Film von 1971|3
Judy Garland|Dorothy im „Zauberer von Oz“|3
Anthony Hopkins|Hannibal Lecter|3
Daniel Craig|James Bond (2006 bis 2021)|1
Sean Connery|den ersten Kinofilm-James-Bond|2
Pierce Brosnan|James Bond (1995 bis 2002)|3
Roger Moore|James Bond (1973 bis 1985)|3
Elyas M’Barek|Zeki Müller in „Fack ju Göhte“|2
Til Schweiger|den Nick Tschiller im Hamburger „Tatort“|3
Bully Herbig|Abahachi in „Der Schuh des Manitu“|2
Christoph Waltz|SS-Oberst Landa in „Inglourious Basterds“|3
Tom Holland|Spider-Man im MCU|1
Zendaya|MJ in den MCU-Spider-Man-Filmen und Chani in „Dune“|3
Millie Bobby Brown|Elfie (Eleven) in „Stranger Things“|2
Pedro Pascal|den Titelhelden in „The Mandalorian“|3
Henry Cavill|Geralt von Riva in „The Witcher“ (ab 2019)|3
Bryan Cranston|Walter White in „Breaking Bad“|3
Emilia Clarke|Daenerys Targaryen in „Game of Thrones“|2
Kit Harington|Jon Schnee in „Game of Thrones“|3
`;
// Song|Interpret|Stufe
const SONGS = `
Bohemian Rhapsody|Queen|1
We Will Rock You|Queen|1
Another One Bites the Dust|Queen|2
Thriller|Michael Jackson|1
Billie Jean|Michael Jackson|1
Beat It|Michael Jackson|2
Like a Prayer|Madonna|2
Imagine|John Lennon|1
Hey Jude|The Beatles|1
Yesterday|The Beatles|1
Let It Be|The Beatles|2
(I Can’t Get No) Satisfaction|The Rolling Stones|2
Smells Like Teen Spirit|Nirvana|1
Stairway to Heaven|Led Zeppelin|2
Hotel California|Eagles|2
Sweet Child o’ Mine|Guns N’ Roses|2
Back in Black|AC/DC|2
Highway to Hell|AC/DC|2
Wonderwall|Oasis|2
Creep|Radiohead|3
Purple Rain|Prince|3
Rolling in the Deep|Adele|1
Hello|Adele|1
Skyfall|Adele|2
Shape of You|Ed Sheeran|1
Perfect|Ed Sheeran|2
Uptown Funk|Mark Ronson ft. Bruno Mars|2
Shake It Off|Taylor Swift|1
Blank Space|Taylor Swift|2
Anti-Hero|Taylor Swift|2
Bad Guy|Billie Eilish|1
Blinding Lights|The Weeknd|1
Despacito|Luis Fonsi|1
Gangnam Style|Psy|1
Dancing Queen|ABBA|1
Waterloo|ABBA|2
Mamma Mia|ABBA|2
Take On Me|a-ha|2
Wind of Change|Scorpions|2
99 Luftballons|Nena|1
Atemlos durch die Nacht|Helene Fischer|1
Ein Hoch auf uns|Andreas Bourani|2
Auf uns|Andreas Bourani|2
Major Tom (Völlig losgelöst)|Peter Schilling|2
Westerland|Die Ärzte|2
Schrei nach Liebe|Die Ärzte|2
Männer|Herbert Grönemeyer|2
Bochum|Herbert Grönemeyer|2
Über den Wolken|Reinhard Mey|2
Griechischer Wein|Udo Jürgens|2
Rock Me Amadeus|Falco|2
Happy|Pharrell Williams|1
Lose Yourself|Eminem|2
Crazy in Love|Beyoncé|2
Umbrella|Rihanna|2
Poker Face|Lady Gaga|2
Bad Romance|Lady Gaga|2
Shallow|Lady Gaga und Bradley Cooper|2
Toxic|Britney Spears|2
...Baby One More Time|Britney Spears|1
Wannabe|Spice Girls|1
I Will Always Love You|Whitney Houston|2
My Heart Will Go On|Céline Dion|1
Africa|Toto|2
Every Breath You Take|The Police|2
Sweet Dreams (Are Made of This)|Eurythmics|2
Girls Just Want to Have Fun|Cyndi Lauper|2
Livin’ on a Prayer|Bon Jovi|2
Don’t Stop Believin’|Journey|2
Under Pressure|Queen und David Bowie|3
Starman|David Bowie|3
Born to Run|Bruce Springsteen|3
Like a Rolling Stone|Bob Dylan|3
Johnny B. Goode|Chuck Berry|3
Jailhouse Rock|Elvis Presley|2
Hound Dog|Elvis Presley|3
What a Wonderful World|Louis Armstrong|2
My Way|Frank Sinatra|2
Hallelujah|Leonard Cohen|3
Mr. Brightside|The Killers|3
Seven Nation Army|The White Stripes|2
Smoke on the Water|Deep Purple|2
Enter Sandman|Metallica|2
Du hast|Rammstein|1
Sonne|Rammstein|2
Ich will|Rammstein|3
Yellow|Coldplay|2
Viva la Vida|Coldplay|2
Clocks|Coldplay|3
Chasing Cars|Snow Patrol|3
Complicated|Avril Lavigne|3
Mambo No. 5|Lou Bega|2
Macarena|Los del Río|2
Barbie Girl|Aqua|2
Chandelier|Sia|3
Roar|Katy Perry|2
Firework|Katy Perry|2
Levitating|Dua Lipa|2
Flowers|Miley Cyrus|2
As It Was|Harry Styles|2
Watermelon Sugar|Harry Styles|2
drivers license|Olivia Rodrigo|2
Believer|Imagine Dragons|2
Radioactive|Imagine Dragons|3
Counting Stars|OneRepublic|3
Old Town Road|Lil Nas X|2
Sunflower|Post Malone|3
Someone Like You|Adele|2
Tage wie diese|Die Toten Hosen|2
Haus am See|Peter Fox|2
Daddy Cool|Boney M.|2
Rasputin|Boney M.|3
Blue (Da Ba Dee)|Eiffel 65|3
Dragostea Din Tei (Numa Numa)|O-Zone|3
Hips Don’t Lie|Shakira|2
Waka Waka (This Time for Africa)|Shakira|2
Livin’ la Vida Loca|Ricky Martin|2
Alors on danse|Stromae|3
Papaoutai|Stromae|3
Skandal im Sperrbezirk|Spider Murphy Gang|3
Looking for Freedom|David Hasselhoff|3
Ohne dich|Münchener Freiheit|3
Let It Go|Idina Menzel|2
Gimme! Gimme! Gimme!|ABBA|3
Zombie|The Cranberries|3
Basket Case|Green Day|3
Numb|Linkin Park|2
In the End|Linkin Park|2
Californication|Red Hot Chili Peppers|3
Can’t Stop|Red Hot Chili Peppers|3
Wake Me Up|Avicii|2
Titanium|David Guetta ft. Sia|3
Cheap Thrills|Sia|3
Stay|The Kid LAROI und Justin Bieber|3
Sorry|Justin Bieber|2
Baby|Justin Bieber|2
Calm Down|Rema und Selena Gomez|3
Tattoo|Loreen|3
Euphoria|Loreen|3
Satellite|Lena|2
`;
const BANDS = `
Wer ist der Sänger von Queen?|Freddie Mercury|Mercury|1
Wer ist der Sänger von U2?|Bono|1
Wer ist der Sänger von Rammstein?|Till Lindemann|Lindemann|1
Wer ist der Sänger von Nirvana?|Kurt Cobain|Cobain|1
Wer ist der Sänger der Rolling Stones?|Mick Jagger|Jagger|1
Wer ist der Sänger von Coldplay?|Chris Martin|2
Wer ist der Sänger der Toten Hosen?|Campino|1
Wer ist der Sänger von Metallica?|James Hetfield|Hetfield|3
Wer ist der Sänger von Guns N’ Roses?|Axl Rose|3
Wer ist der Sänger von Bon Jovi?|Jon Bon Jovi|2
Wer ist der Sänger von Aerosmith?|Steven Tyler|3
Wer ist der Sänger von Led Zeppelin?|Robert Plant|3
Wer ist die Frontsängerin von Blondie?|Debbie Harry|3
Wer war Sänger von Linkin Park bis 2017?|Chester Bennington|3
Welcher Schlagzeuger spielte bei den Beatles?|Ringo Starr|Ringo|1
Welcher Beatle wurde 1980 in New York erschossen?|John Lennon|Lennon|2
Wie viele Mitglieder hatten die Beatles?|4|vier|1
Wie viele Mitglieder hat die K-Pop-Band BTS?|7|sieben|2
Aus welchem Land kommt die Band ABBA?|Schweden|1
Aus welcher Stadt kommen die Beatles?|Liverpool|1
Aus welchem Land kommt die Band AC/DC?|Australien|2
Aus welchem Land kommt die Band a-ha?|Norwegen|2
Aus welchem Land kommt die Sängerin Björk?|Island|2
Aus welchem Land kommt die Band Daft Punk?|Frankreich|2
Aus welchem Land kommt die Band Roxette?|Schweden|3
Aus welchem Land kommt die Gruppe BTS?|Südkorea|1
Aus welcher deutschen Stadt kommen die Scorpions?|Hannover|3
Aus welcher deutschen Stadt kommt die Band Kraftwerk?|Düsseldorf|3
Aus welcher deutschen Stadt kommt die Band Tokio Hotel?|Magdeburg|3
Aus welcher Stadt kommen Die Ärzte?|Berlin|2
Aus welcher Stadt kommen Die Toten Hosen?|Düsseldorf|2
Welche Band sang „Satisfaction“ und gründete sich 1962 in London?|The Rolling Stones|Rolling Stones|2
Wie heißt die Band, die Dave Grohl nach Nirvana gründete?|Foo Fighters|2
Welches Duo mit Roboterhelmen steckt hinter „Get Lucky“?|Daft Punk|3
Welcher Rapper heißt mit bürgerlichem Namen Marshall Mathers?|Eminem|1
Welche Sängerin heißt mit bürgerlichem Namen Stefani Germanotta?|Lady Gaga|2
Welcher Sänger heißt mit bürgerlichem Namen Peter Hernandez?|Bruno Mars|3
Welche Sängerin heißt mit bürgerlichem Namen Robyn Fenty?|Rihanna|3
Welcher Sänger wird „King of Pop“ genannt?|Michael Jackson|1
Welcher Sänger wird „King of Rock ’n’ Roll“ genannt?|Elvis Presley|Elvis|1
Wer wird „Queen of Pop“ genannt?|Madonna|2
Wer ist die „Queen of Soul“?|Aretha Franklin|3
Wer ist für „Gangnam Style“ bekannt?|Psy|2
Wer sang die Titelmelodie zu „Skyfall“?|Adele|2
Wer sang 2010 für Deutschland „Satellite“ und gewann den Eurovision Song Contest?|Lena Meyer-Landrut|Lena|1
Welche Band gewann 1974 mit „Waterloo“ den Eurovision Song Contest?|ABBA|2
Wer gewann 2014 den Eurovision Song Contest für Österreich?|Conchita Wurst|Conchita|2
Welche italienische Band gewann 2021 den Eurovision Song Contest?|Måneskin|Maneskin|2
Wer gewann den Eurovision Song Contest 2012 und 2023 für Schweden?|Loreen|3
Wer gewann 1982 den Eurovision Song Contest mit „Ein bisschen Frieden“?|Nicole|2
Welche Sängerin ist für den „Eras Tour“ bekannt?|Taylor Swift|1
Welche deutsche Sängerin singt „Atemlos durch die Nacht“?|Helene Fischer|1
Welcher deutsche Rapper heißt mit bürgerlichem Namen Marten Laciny?|Marteria|3
Wie heißt der Sänger „The Weeknd“ mit bürgerlichem Namen?|Abel Tesfaye|3
`;
const KOMP = `
Ludwig van Beethoven|die 9. Sinfonie mit der „Ode an die Freude“|1
Ludwig van Beethoven|„Für Elise“|1
Wolfgang Amadeus Mozart|„Eine kleine Nachtmusik“|1
Wolfgang Amadeus Mozart|die Oper „Die Zauberflöte“|1
Johann Sebastian Bach|die „Brandenburgischen Konzerte“|2
Johann Sebastian Bach|die „Matthäus-Passion“|3
Antonio Vivaldi|„Die vier Jahreszeiten“|1
Pjotr Tschaikowski|das Ballett „Schwanensee“|1
Pjotr Tschaikowski|das Ballett „Der Nussknacker“|2
Bedřich Smetana|die sinfonische Dichtung „Die Moldau“|3
Johann Strauss (Sohn)|den Walzer „An der schönen blauen Donau“|2
Georg Friedrich Händel|die „Wassermusik“|3
Carl Orff|die „Carmina Burana“|2
Giuseppe Verdi|die Oper „Aida“|2
Giacomo Puccini|die Oper „Tosca“|3
Richard Wagner|den „Ring des Nibelungen“|2
Edvard Grieg|die „Peer-Gynt-Suite“|3
Maurice Ravel|den „Boléro“|3
Modest Mussorgski|„Bilder einer Ausstellung“|3
Joseph Haydn|die „Schöpfung“|3
Franz Schubert|die Lieder „Die Forelle“ und „Der Erlkönig“|3
Frédéric Chopin|die „Nocturnes“ für Klavier|3
Claude Debussy|„Clair de lune“|3
Gioachino Rossini|die Oper „Der Barbier von Sevilla“|3
Georges Bizet|die Oper „Carmen“|2
Engelbert Humperdinck|die Oper „Hänsel und Gretel“|3
Carl Maria von Weber|die Oper „Der Freischütz“|3
Johannes Brahms|das „Wiegenlied“ („Guten Abend, gut’ Nacht“)|3
Felix Mendelssohn Bartholdy|den „Hochzeitsmarsch“ aus dem „Sommernachtstraum“|3
Antonín Dvořák|die Sinfonie „Aus der Neuen Welt“|3
Gustav Holst|„Die Planeten“|3
Igor Strawinsky|„Le sacre du printemps“ („Das Frühlingsopfer“)|3
Hans Zimmer|die Filmmusik von „Der König der Löwen“, „Inception“ und „Interstellar“|2
John Williams|die Filmmusik von „Star Wars“ und „Harry Potter“|2
Ennio Morricone|die Filmmusik von „Spiel mir das Lied vom Tod“|3
`;
const INSTR = `
Geige|Streichinstrument|1
Cello|Streichinstrument|1
Bratsche|Streichinstrument|2
Kontrabass|Streichinstrument|2
Trompete|Blechblasinstrument|1
Posaune|Blechblasinstrument|2
Tuba|Blechblasinstrument|2
Waldhorn|Blechblasinstrument|3
Querflöte|Holzblasinstrument|1
Klarinette|Holzblasinstrument|2
Oboe|Holzblasinstrument|3
Fagott|Holzblasinstrument|3
Saxofon|Holzblasinstrument|2
Klavier|Tasteninstrument|1
Orgel|Tasteninstrument|1
Cembalo|Tasteninstrument|3
Harfe|Zupfinstrument|2
Gitarre|Zupfinstrument|1
Xylofon|Schlaginstrument|2
Pauke|Schlaginstrument|2
Triangel|Schlaginstrument|1
`;
const FOLK = `
Dudelsack|Schottland|1
Alphorn|Schweiz|2
Didgeridoo|Australien|1
Sitar|Indien|2
Balalaika|Russland|2
Bouzouki|Griechenland|3
Ukulele|Hawaii|2
Kastagnetten|Spanien|2
Bandoneon|Argentinien|3
Zither|Bayern und Österreich|3
Mundharmonika|USA|3
Panflöte|Südamerika (Anden)|3
`;
const SERIEN = `
Friends|New York|1
How I Met Your Mother|New York|2
Stranger Things|Hawkins in Indiana|2
Die Simpsons|Springfield|1
Game of Thrones|Westeros|1
Breaking Bad|Albuquerque|3
The Office|Scranton|3
Sex and the City|New York|2
Baywatch|Kalifornien|2
Squid Game|Südkorea|1
Haus des Geldes (Money Heist)|Spanien|2
Dark (Netflix)|Winden|3
Grey’s Anatomy|Seattle|3
Gilmore Girls|Stars Hollow|3
The Big Bang Theory|Pasadena|3
Sherlock Holmes (Wohnort)|Baker Street 221B in London|2
SpongeBob Schwammkopf|Bikini Bottom|1
Die Sendung mit der Maus|Köln|3
Gute Zeiten, schlechte Zeiten|Berlin|2
Lindenstraße|München|3
Pippi Langstrumpf|Villa Kunterbunt|1
`;
const LINES = `
Welcher Film gewann 2020 den Oscar als bester Film und war der erste nicht-englischsprachige Gewinner?|Parasite|1
Welcher Film gewann 2024 den Oscar als bester Film?|Oppenheimer|1
Welcher Film gewann 1998 den Oscar als bester Film und räumte elf Oscars ab?|Titanic|2
Welche drei Filme haben je elf Oscars gewonnen?|Ben Hur, Titanic und Der Herr der Ringe: Die Rückkehr des Königs|3
Welcher Film gewann 2017 den Oscar als bester Film?|Moonlight|3
Welcher Film gewann 2012 den Oscar als bester Film (Schwarz-Weiß-Stummfilm)?|The Artist|3
Welcher Film wurde 2011 mit dem Oscar als bester Film ausgezeichnet und handelt vom stotternden König Georg VI.?|The King’s Speech|Die Rede des Königs|3
Wie heißt der goldene Preis der Filmindustrie (Trophäe der Academy)?|Oscar|1
Wie heißt der Hauptpreis der Filmfestspiele von Cannes?|Goldene Palme|Palme d’Or|2
Wie heißt der Hauptpreis der Berlinale?|Goldener Bär|2
Wie heißt der Hauptpreis der Filmfestspiele von Venedig?|Goldener Löwe|3
In welcher Stadt findet jährlich die Berlinale statt?|Berlin|1
In welcher Stadt werden die Oscars verliehen?|Los Angeles|2
Wie heißt die Hauptfigur in „Star Wars“, die später zu Darth Vader wird?|Anakin Skywalker|2
Wie heißt der Wookiee-Freund von Han Solo?|Chewbacca|1
Wie heißt der kleine grüne Jedi-Meister mit der verdrehten Satzstellung?|Yoda|1
Wie heißt der Droide, der ständig piept und rollt, in Star Wars?|R2-D2|1
Wie heißt der goldene Droide in Star Wars?|C-3PO|1
Wie heißt der Wüstenplanet, auf dem Luke aufwuchs?|Tatooine|2
Wie heißt der Todesstern-Planet, der in „Eine neue Hoffnung“ zerstört wird?|Alderaan|3
Wie heißt die Waffe der Jedi?|Lichtschwert|1
Wie heißt der Dunkle Herrscher in „Der Herr der Ringe“, der den Einen Ring sucht?|Sauron|2
Wie heißt der Zwerg in der Gefährten-Gemeinschaft?|Gimli|2
Wie heißt der Elb in der Gemeinschaft des Ringes mit Pfeil und Bogen?|Legolas|2
Wie heißt das Land, in dem Frodo aufwächst?|Auenland|1
Wie heißt der Berg, in dem der Ring zerstört wird?|Schicksalsberg|Orodruin|2
Wie heißt das Wesen, das den Ring „mein Schatz“ nennt?|Gollum|1
Wie heißt die Schule für Zauberei in Harry Potter?|Hogwarts|1
Wie heißt der Schulleiter von Hogwarts in den ersten Büchern?|Albus Dumbledore|Dumbledore|1
Wie heißt der Erzfeind von Harry Potter?|Lord Voldemort|Voldemort|1
Wie heißt Harrys Eule?|Hedwig|2
Wie heißt der Sport, der auf Besen gespielt wird, in Harry Potter?|Quidditch|1
Wie heißt der Bahnsteig, von dem der Hogwarts-Express abfährt?|Gleis 9 ¾|9 3/4|9¾|2
Wie heißt der Superheld, der Hammer und Donner führt?|Thor|1
Wie heißt der Milliardär hinter Iron Man?|Tony Stark|1
Wie heißt der grüne Riese, in den sich Bruce Banner verwandelt?|Hulk|1
Wie heißt der Bösewicht, der in „Avengers: Infinity War“ die Unendlichkeitssteine sucht?|Thanos|1
Wie heißt das fiktive Land von Black Panther?|Wakanda|1
Wie heißt der Onkel von Peter Parker?|Ben Parker|Onkel Ben|3
Wie heißt Batmans Stadt?|Gotham City|Gotham|1
Wie heißt Supermans Heimatplanet?|Krypton|2
Wie heißt der junge Löwe im Film „Der König der Löwen“?|Simba|1
Wie heißt der böse Onkel in „Der König der Löwen“?|Scar|1
Wie heißt das Erdmännchen in „Der König der Löwen“?|Timon|2
Wie heißt der kleine Clownfisch in „Findet Nemo“ mit Vater Marlin?|Nemo|1
Wie heißt die Fischdame mit Gedächtnisproblemen in „Findet Nemo“?|Dorie|Dory|1
Wie heißt das Cowboy-Spielzeug in „Toy Story“?|Woody|1
Wie heißt der Spielzeug-Astronaut in „Toy Story“?|Buzz Lightyear|Buzz|1
Wie heißt der Schneemann in „Die Eiskönigin“?|Olaf|1
Wie heißt die Schwester von Elsa in „Die Eiskönigin“?|Anna|1
Wie heißt der Tiger in „Das Dschungelbuch“?|Shir Khan|2
Wie heißt der Bär in „Das Dschungelbuch“?|Balu|1
Wie heißt der Panda-Held in „Kung Fu Panda“?|Po|1
Wie heißt der grüne Oger in „Shrek“?|Shrek|1
Wie heißt der sprechende Esel in „Shrek“?|Esel|Donkey|1
Wie heißt die Hauptfigur in „Die Schöne und das Biest“?|Belle|1
In welchem Star-Wars-Film sagt Darth Vader „Ich bin dein Vater“?|Das Imperium schlägt zurück|Star Wars: Das Imperium schlägt zurück|2
Aus welchem Film stammt der Satz „Möge die Macht mit dir sein“?|Star Wars|1
Aus welchem Film stammt die Szene „Ich bin der König der Welt!“?|Titanic|1
Aus welchem Film stammt der Satz „Ich komme wieder“ (I’ll be back)?|Terminator|1
Aus welchem Film stammt der Satz „Das Leben ist wie eine Schachtel Pralinen“?|Forrest Gump|2
Aus welchem Film stammt der Satz „Houston, wir haben ein Problem“?|Apollo 13|2
Aus welchem Film stammt der Satz „Mein Schatz“?|Der Herr der Ringe|2
Aus welchem Film stammt der Satz „Hasta la vista, Baby“?|Terminator 2|3
Welcher Film erzählt von einem Dinosaurier-Freizeitpark?|Jurassic Park|1
Wie heißt der Film über einen jungen Zauberer mit einer Narbe auf der Stirn?|Harry Potter|1
In welchem Film sucht eine Roboter-Müllpresse die Liebe auf der verlassenen Erde?|WALL·E|2
In welchem Film reist ein Junge mit einem Auto durch die Zeit?|Zurück in die Zukunft|1
Welcher Film handelt von einem Mann, der im Murmeltiertag gefangen ist?|Und täglich grüßt das Murmeltier|3
Wie viele Teile hat die Hauptreihe der „Harry Potter“-Filme?|8|acht|1
Wie viele Star-Wars-Filme bilden die Skywalker-Saga?|9|neun|2
Wie viele Filme hat die „Der Herr der Ringe“-Trilogie?|3|drei|1
Wie viele Oscars hat Leonardo DiCaprio für „The Revenant“ gewonnen?|1|einen|2
`;
module.exports = (api) => {
  const out = [];
  const L = (t) => t.trim().split("\n").map((l) => l.split("|"));
  for (const [f, y, lv] of L(FILME)) out.push({ cat: "Film & Musik", q: `In welchem Jahr kam der Film „${f}“ erstmals in die Kinos?`, a: [y], type: "num", tol: 0, lvl: +lv, f: "film-jahr" });
  const R = L(ROLLEN);
  for (const [who, rolle, lv] of R) out.push(api.T("Film & Musik", `Welche Rolle spielte ${who}?`, rolle, { lvl: +lv, f: "rolle-was", d: R.map((x) => x[1]).filter((x) => x !== rolle) }));
  for (const [who, rolle, lv] of R) out.push(api.T("Film & Musik", `Wer spielte ${rolle}?`, who, { lvl: +lv, g: "schauspieler", f: "rolle-wer" }));
  api.extra("schauspieler", ["Brad Pitt", "Tom Cruise", "Johnny Depp", "Will Smith", "Leonardo DiCaprio", "Matt Damon", "Ryan Gosling", "Hugh Jackman", "Jason Statham", "Dwayne Johnson", "Ryan Reynolds", "Bradley Cooper", "Morgan Freeman", "Jim Carrey", "Keanu Reeves", "Tom Hanks", "Harrison Ford", "Sandra Bullock", "Emma Stone", "Natalie Portman"]);
  const S = L(SONGS).filter((x) => x[1] !== "Wasserstoff");
  for (const [song, art, lv] of S) out.push(api.T("Film & Musik", `Von wem stammt der Song „${song}“?`, art.split(/ und | ft\. /).length > 1 ? [art, art.split(/ und | ft\. /)[0]] : art, { lvl: +lv, g: "interpret", f: "song-interpret" }));
  api.extra("interpret", [...new Set(S.map((x) => x[1]))]);
  api.extra("interpret", ["Rihanna", "Beyoncé", "Shakira", "Elton John", "Phil Collins", "Rod Stewart", "Tina Turner", "Cher", "U2", "Bee Gees", "Pink Floyd", "The Who", "Kiss", "Rick Astley", "Lady Gaga", "Katy Perry", "Bruno Mars", "Drake", "Coldplay", "Maroon 5"]);
  for (const l of L(BANDS)) {
    const lv = +l[l.length - 1], q = l[0], a = l.slice(1, -1);
    out.push(api.T("Film & Musik", q, a, { lvl: lv, f: "band-" + (/Sänger|Sängerin|Rapper|Schlagzeuger|Beatle/.test(q) ? "person" : /Aus welche/.test(q) ? "herkunft" : "sonst"), ...(/^\d+$/.test(a[0]) ? { type: "num", tol: 0 } : {}), ...(/Aus welche[rm]? (Land|deutschen Stadt|Stadt)/.test(q) ? { g: /Land/.test(q) ? "herkunft-land" : "herkunft-stadt" } : {}) }));
  }
  api.extra("herkunft-land", ["Schweden", "Norwegen", "Dänemark", "Finnland", "Island", "England", "Irland", "Schottland", "Australien", "Kanada", "USA", "Deutschland", "Frankreich", "Italien", "Spanien", "Südkorea", "Japan", "Niederlande"]);
  api.extra("herkunft-stadt", ["Hamburg", "Berlin", "München", "Köln", "Düsseldorf", "Hannover", "Bremen", "Frankfurt", "Leipzig", "Stuttgart", "Magdeburg", "Dresden"]);
  const K = L(KOMP);
  for (const [k, w, lv] of K) {
    out.push(api.T("Film & Musik", `Von wem stammt ${w}?`, k, { lvl: +lv, g: "komponist", f: "komponist-wer" }));
    out.push(api.T("Film & Musik", `Wofür ist ${k} berühmt?`, w, { lvl: +lv, f: "komponist-werk", d: K.map((x) => x[1]).filter((x) => x !== w) }));
  }
  api.extra("komponist", ["Ludwig van Beethoven", "Wolfgang Amadeus Mozart", "Johann Sebastian Bach", "Antonio Vivaldi", "Pjotr Tschaikowski", "Giuseppe Verdi", "Richard Wagner", "Joseph Haydn", "Frédéric Chopin", "Franz Schubert", "Johannes Brahms", "Georg Friedrich Händel", "Claude Debussy", "Franz Liszt", "Robert Schumann", "Igor Strawinsky"]);
  const ART = { Geige: "die", Cello: "das", Bratsche: "die", Kontrabass: "der", Trompete: "die", Posaune: "die", Tuba: "die", Waldhorn: "das", Querflöte: "die", Klarinette: "die", Oboe: "die", Fagott: "das", Saxofon: "das", Klavier: "das", Orgel: "die", Cembalo: "das", Harfe: "die", Gitarre: "die", Xylofon: "das", Pauke: "die", Triangel: "das" };
  for (const [i, fam, lv] of L(INSTR)) out.push(api.T("Film & Musik", `Zu welcher Instrumentengruppe gehört ${ART[i]} ${i}?`, fam, { lvl: +lv, d: ["Streichinstrument", "Blechblasinstrument", "Holzblasinstrument", "Tasteninstrument", "Zupfinstrument", "Schlaginstrument"], f: "instrument-gruppe" }));
  for (const [i, land, lv] of L(FOLK)) out.push(api.T("Film & Musik", `Aus welchem Land oder welcher Region stammt das Instrument „${i}“?`, land.split(" und ").length > 1 ? [land, ...land.split(" und ")] : land, { lvl: +lv, f: "instrument-herkunft", g: "instr-herkunft" }));
  api.extra("instr-herkunft", ["Schottland", "Schweiz", "Australien", "Indien", "Russland", "Griechenland", "Hawaii", "Spanien", "Argentinien", "Irland", "Brasilien", "Japan", "China", "Afrika", "Türkei"]);
  for (const [s, ort, lv] of L(SERIEN)) out.push(api.T("Film & Musik", `Wo spielt die Serie „${s.replace(/\s*\(.*\)/, "")}“?`, ort, { lvl: +lv, f: "serie-ort", g: "serie-ort" }));
  api.extra("serie-ort", ["New York", "Los Angeles", "London", "Berlin", "Hamburg", "München", "Seattle", "Chicago", "Boston", "Miami", "Las Vegas", "Philadelphia", "Westeros", "Gotham City", "Springfield", "Hawkins in Indiana"]);
  for (const l of L(LINES)) {
    if (l.length < 3) continue;
    const lv = +l[l.length - 1], q = l[0], a = l.slice(1, -1);
    if (/\?.*\?/.test(q)) continue;
    out.push(api.T("Film & Musik", q, a, { lvl: lv, f: /Aus welchem Film stammt/.test(q) ? "zitat" : /Wie viele/.test(q) ? "film-zahl" : /Oscar|Preis|Berlinale|Cannes/.test(q) ? "preise" : "film-figuren", ...(/^\d+$/.test(a[0]) ? { type: "num", tol: 0 } : {}) }));
  }
  return out.filter(Boolean);
};
