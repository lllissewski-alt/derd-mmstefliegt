// Paket 18: Promis & Streamer. Nur gesicherte, zeitlose Fakten. Zeile: Kategorie|Frage|Richtig|F1|F2|F3|Stufe
const RAW = `
Promis & Streamer|Auf welcher Plattform lädt man Videos hoch, die Millionen Abonnenten haben können?|YouTube|Twitch|Netflix|Spotify|1
Promis & Streamer|Wie nennt man jemanden, der live Videospiele überträgt?|Streamer|Podcaster|Blogger|Moderator|1
Promis & Streamer|Auf welcher Plattform streamen viele Gamer live?|Twitch|Netflix|Zoom|Pinterest|1
Promis & Streamer|Wie nennt man es, wenn ein Streamer auf Twitch einen anderen Kanal zu seinen Zuschauern schickt?|Raid|Hype|Drop|Follow|3
Promis & Streamer|Welcher Mann steckt hinter dem YouTube-Kanal MrBeast?|Jimmy Donaldson|Felix Kjellberg|Ryan Kaji|Casey Neistat|2
Promis & Streamer|Wie heißt der schwedische YouTuber mit dem Namen PewDiePie mit richtigem Namen?|Felix Kjellberg|Ali-A|Markus Persson|Jacksepticeye|3
Promis & Streamer|Welcher YouTuber ist für Videos mit Geldgeschenken und Challenges bekannt?|MrBeast|PewDiePie|Markiplier|Dream|1
Promis & Streamer|Mit welchem Spiel wurde Gronkh bekannt?|Minecraft|Fortnite|FIFA|League of Legends|3
Promis & Streamer|Wie nennt man Videos, in denen man Dinge auspackt und zeigt?|Unboxing|Tutorial|Vlog|Reaction|1
Promis & Streamer|Wie nennt man ein Video-Tagebuch?|Vlog|Podcast|Livestream|Tutorial|1
Promis & Streamer|Wie nennt man die kurze Videoplattform mit Tanz-Trends, die zu ByteDance gehört?|TikTok|Twitch|Vimeo|Snapchat|1
Promis & Streamer|Wie nennt man Kurzvideos bei YouTube?|Shorts|Reels|Stories|Clips|2
Promis & Streamer|Wie nennt man Kurzvideos bei Instagram?|Reels|Shorts|Vines|Moments|2
Promis & Streamer|Wie hieß die Plattform für 6-Sekunden-Videos, die 2017 endete?|Vine|Dubsmash|Musical.ly|Periscope|3
Promis & Streamer|Wie heißt der Gründer der Plattform Facebook?|Mark Zuckerberg|Jack Dorsey|Evan Spiegel|Kevin Systrom|1
Promis & Streamer|Welcher Fußballer wurde mit dem Spitznamen CR7 bekannt?|Cristiano Ronaldo|Lionel Messi|Neymar|Robert Lewandowski|1
Promis & Streamer|Welcher Fußballer wird La Pulga genannt?|Lionel Messi|Cristiano Ronaldo|Diego Maradona|Neymar|3
Promis & Streamer|Welche Sängerin ist als Queen of Pop bekannt?|Madonna|Beyoncé|Rihanna|Taylor Swift|2
Promis & Streamer|Welcher Sänger nannte sich King of Pop?|Michael Jackson|Elvis Presley|Prince|Justin Timberlake|1
Promis & Streamer|Welcher Sänger wird The King of Rock 'n' Roll genannt?|Elvis Presley|Chuck Berry|Little Richard|Johnny Cash|2
Promis & Streamer|Aus welchem Land stammt die Sängerin Rihanna?|Barbados|USA|Jamaika|Brasilien|3
Promis & Streamer|Aus welchem Land stammt die Sängerin Shakira?|Kolumbien|Spanien|Mexiko|Argentinien|3
Promis & Streamer|Wie heißt der Sänger von Coldplay?|Chris Martin|Bono|Thom Yorke|Ed Sheeran|2
Promis & Streamer|Welche Sängerin heißt mit Nachnamen Swift?|Taylor|Selena|Ariana|Katy|1
Promis & Streamer|Welche Sängerin ist für „Shake It Off“ bekannt?|Taylor Swift|Katy Perry|Rihanna|Lady Gaga|2
Promis & Streamer|Welche Sängerin ist für „Poker Face“ bekannt?|Lady Gaga|Katy Perry|Adele|Pink|3
Promis & Streamer|Welche britische Sängerin ist für „Hello“ und „Someone Like You“ bekannt?|Adele|Dua Lipa|Amy Winehouse|Lorde|3
Promis & Streamer|Welcher kanadische Sänger wurde als Teenager über YouTube entdeckt?|Justin Bieber|Drake|The Weeknd|Shawn Mendes|2
Promis & Streamer|Welche Band wurde in Liverpool gegründet und gilt als berühmteste Band der 60er?|The Beatles|The Rolling Stones|Queen|Oasis|3
Promis & Streamer|Wer war der Sänger der Band Queen?|Freddie Mercury|Robert Plant|Mick Jagger|David Bowie|3
Promis & Streamer|Welche koreanische Gruppe wurde weltweit mit „Dynamite“ bekannt?|BTS|Blackpink|EXO|Twice|2
Promis & Streamer|Welcher koreanische Künstler wurde mit „Gangnam Style“ weltberühmt?|Psy|Rain|G-Dragon|Jungkook|3
Promis & Streamer|Welcher deutsche Moderator führte lange die Show „Wetten, dass..?“?|Thomas Gottschalk|Günther Jauch|Stefan Raab|Hape Kerkeling|3
Promis & Streamer|Wie heißt der Moderator der Show „Wer wird Millionär?“?|Günther Jauch|Thomas Gottschalk|Jörg Pilawa|Oliver Geissen|1
Promis & Streamer|Welcher Showmaster hat die Sendung TV total moderiert?|Stefan Raab|Matthias Opdenhövel|Elton|Johannes B. Kerner|2
Promis & Streamer|Wer moderiert die Show „Germany's Next Topmodel“?|Heidi Klum|Barbara Schöneberger|Sylvie Meis|Collien Fernandes|1
Promis & Streamer|Welcher Schauspieler spielt Iron Man im Marvel-Universum?|Robert Downey Jr.|Chris Evans|Chris Hemsworth|Mark Ruffalo|1
Promis & Streamer|Welcher Schauspieler spielt Thor im Marvel-Universum?|Chris Hemsworth|Chris Pratt|Chris Evans|Tom Hiddleston|2
Promis & Streamer|Welcher Schauspieler spielt Captain America im Marvel-Universum?|Chris Evans|Chris Pratt|Chris Hemsworth|Sebastian Stan|2
Promis & Streamer|Welcher Schauspieler spielt Jack Sparrow in Fluch der Karibik?|Johnny Depp|Orlando Bloom|Brad Pitt|Tom Cruise|1
Promis & Streamer|Welche Schauspielerin spielte Hermine Granger in Harry Potter?|Emma Watson|Emma Stone|Emma Roberts|Keira Knightley|1
Promis & Streamer|Welcher Schauspieler spielte Harry Potter in den Filmen?|Daniel Radcliffe|Rupert Grint|Elijah Wood|Tom Felton|1
Promis & Streamer|Welcher Schauspieler spielte Frodo in Der Herr der Ringe?|Elijah Wood|Sean Astin|Orlando Bloom|Viggo Mortensen|2
Promis & Streamer|Welcher Schauspieler spielt den Joker im Film von 2019?|Joaquin Phoenix|Heath Ledger|Jared Leto|Jack Nicholson|3
Promis & Streamer|Welche Schauspielerin spielt Katniss in Die Tribute von Panem?|Jennifer Lawrence|Emma Stone|Shailene Woodley|Kristen Stewart|2
Promis & Streamer|Welcher Schauspieler spielte Jack in Titanic?|Leonardo DiCaprio|Brad Pitt|Matt Damon|Tom Hanks|1
Promis & Streamer|Welcher Schauspieler ist als Terminator bekannt?|Arnold Schwarzenegger|Sylvester Stallone|Bruce Willis|Jean-Claude Van Damme|1
Promis & Streamer|Aus welchem Land stammt Arnold Schwarzenegger?|Österreich|Deutschland|Schweiz|USA|2
Promis & Streamer|Welcher Schauspieler wurde mit Rocky bekannt?|Sylvester Stallone|Arnold Schwarzenegger|Bruce Willis|Mel Gibson|2
Promis & Streamer|Welcher deutsche Schauspieler spielte Fack ju Göhte als Lehrer?|Elyas M'Barek|Til Schweiger|Matthias Schweighöfer|Jan Josef Liefers|2
Promis & Streamer|Welcher deutsche Schauspieler und Regisseur ist durch „Honig im Kopf“ bekannt?|Til Schweiger|Matthias Schweighöfer|Florian David Fitz|Christoph Waltz|3
Promis & Streamer|Welcher österreichische Schauspieler gewann zwei Oscars für Tarantino-Filme?|Christoph Waltz|Arnold Schwarzenegger|Daniel Brühl|Til Schweiger|3
Promis & Streamer|Welcher deutsche Comedian ist als Hape bekannt, mit Nachnamen?|Kerkeling|Hallervorden|Pocher|Schmitt|3
Promis & Streamer|Welcher Basketballer ist als King James bekannt?|LeBron James|Stephen Curry|Kevin Durant|Kobe Bryant|2
Promis & Streamer|Welcher Fußballer hatte den Spitznamen „Der Kaiser“?|Franz Beckenbauer|Gerd Müller|Lothar Matthäus|Uwe Seeler|3
Promis & Streamer|Welcher Torhüter wurde Titan genannt?|Oliver Kahn|Manuel Neuer|Jens Lehmann|Sepp Maier|3
Promis & Streamer|Wie heißt der Sänger von „Shape of You“?|Ed Sheeran|Justin Bieber|Bruno Mars|Sam Smith|1
Promis & Streamer|Wie heißt der Sänger von „Uptown Funk“ mit Mark Ronson?|Bruno Mars|The Weeknd|Pharrell Williams|Justin Timberlake|2
Promis & Streamer|Wie heißt der Sänger von „Blinding Lights“?|The Weeknd|Drake|Post Malone|Harry Styles|3
Promis & Streamer|Welche Boyband schloss sich in London 2010 durch X Factor zusammen?|One Direction|Take That|Backstreet Boys|Westlife|2
Promis & Streamer|Wie heißt die beliebte deutsche Band mit „Westerland“?|Die Ärzte|Die Toten Hosen|Rammstein|Silbermond|3
Promis & Streamer|Welche deutsche Band ist für Industrial-Metal und „Du hast“ bekannt?|Rammstein|Die Ärzte|Scorpions|Böhse Onkelz|2
Promis & Streamer|Welche deutsche Band singt „Wind of Change“?|Scorpions|Rammstein|Nena|Die Toten Hosen|3
Promis & Streamer|Welche deutsche Sängerin ist für „99 Luftballons“ bekannt?|Nena|Alexandra|Ina Müller|Inga Humpe|3
Promis & Streamer|Welcher deutsche Sänger wurde mit „Männer“ bekannt?|Herbert Grönemeyer|Udo Lindenberg|Peter Maffay|Xavier Naidoo|2
Promis & Streamer|Welcher deutsche Sänger trägt immer Hut und Sonnenbrille?|Udo Lindenberg|Herbert Grönemeyer|Marteria|Mark Forster|2
`;
module.exports = () => RAW.trim().split("\n").map((l) => {
  const p = l.split("|"); if (p.length < 7) return null;
  const [cat, q, a, d1, d2, d3, lv] = p;
  return { cat, q, a: [a], d: [d1, d2, d3], lvl: +lv || 2, type: "text" };
}).filter(Boolean);
