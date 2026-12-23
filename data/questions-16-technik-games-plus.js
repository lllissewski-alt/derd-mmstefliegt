// Paket 16: mehr Technik und Games. Zeile: Kategorie|Frage|Richtig|Falsch1|Falsch2|Falsch3|Stufe
const RAW = `
Technik & Games|Wie heißt der Klempner in den berühmtesten Nintendo-Spielen?|Mario|Luigi|Wario|Toad|1
Technik & Games|Wie heißt Marios grüner Bruder?|Luigi|Wario|Yoshi|Toad|1
Technik & Games|Wie heißt die Prinzessin, die Mario immer wieder retten muss?|Peach|Daisy|Zelda|Rosalina|1
Technik & Games|Wer ist der Erzfeind von Mario?|Bowser|Ganon|Donkey Kong|Wario|1
Technik & Games|Wie heißt die Prinzessin in der Zelda-Reihe?|Zelda|Peach|Rosalina|Samus|1
Technik & Games|Welches Pokémon ist gelb und kann Strom erzeugen?|Pikachu|Glumanda|Bisasam|Schiggy|1
Technik & Games|Welches Pokémon ist das Starter-Pokémon vom Typ Feuer in Pokémon Rot und Blau?|Glumanda|Bisasam|Schiggy|Pikachu|1
Technik & Games|Wie heißt der Trainer, der in der Anime-Serie Pokémon mit Pikachu reist?|Ash Ketchum|Gary Eich|Rocko|Misty|1
Technik & Games|Welches Spiel besteht aus Blöcken und lässt dich Welten bauen und abbauen?|Minecraft|Roblox|Terraria|Fortnite|1
Technik & Games|Wie heißt der grüne explodierende Gegner in Minecraft?|Creeper|Zombie|Enderman|Skelett|1
Technik & Games|Wie heißt der Drache am Ende von Minecraft?|Enderdrache|Feuerdrache|Wither|Warden|2
Technik & Games|Wer hat Minecraft ursprünglich entwickelt?|Markus Persson (Notch)|Bill Gates|Hideo Kojima|Gabe Newell|2
Technik & Games|Welche Firma kaufte Minecraft 2014?|Microsoft|Sony|Google|Apple|2
Technik & Games|In welchem Battle-Royale-Spiel gibt es eine fliegende Busfahrt zum Absprung?|Fortnite|Minecraft|Overwatch|Apex Legends|1
Technik & Games|Wie heißt das Spiel, in dem man als Crewmitglied Betrüger auf einem Raumschiff enttarnt?|Among Us|Fall Guys|Roblox|Fortnite|1
Technik & Games|Welches Spiel ist ein Puzzle-Klassiker mit fallenden Blöcken?|Tetris|Pac-Man|Pong|Snake|1
Technik & Games|Wer isst in einem Labyrinth Punkte und flüchtet vor Geistern?|Pac-Man|Mario|Sonic|Donkey Kong|1
Technik & Games|Wie heißt der blaue Igel von SEGA?|Sonic|Knuckles|Tails|Shadow|1
Technik & Games|Wie heißt Sonics zweischwänziger Freund?|Tails|Knuckles|Amy|Eggman|2
Technik & Games|Welches Spiel von 1972 gilt als eines der ersten erfolgreichen Videospiele?|Pong|Pac-Man|Tetris|Space Invaders|2
Technik & Games|Wie heißt die Firma, die Super Mario erfunden hat?|Nintendo|Sega|Sony|Atari|1
Technik & Games|Wie heißt Nintendos Konsole, die 2017 erschien und Handheld und Heimkonsole zugleich ist?|Nintendo Switch|Wii U|Game Boy|GameCube|1
Technik & Games|Wie heißt die Heimkonsole von Sony?|PlayStation|Xbox|Wii|Dreamcast|1
Technik & Games|Wie heißt die Spielkonsole von Microsoft?|Xbox|PlayStation|Switch|Steam Deck|1
Technik & Games|Wie heißt Nintendos Handheld mit austauschbaren Modulen aus den 90ern?|Game Boy|Game Gear|Lynx|PSP|2
Technik & Games|Wie heißt die große Online-Spieleplattform von Valve?|Steam|Epic|Origin|Battle.net|1
Technik & Games|Wie heißt das Spiel, in dem fünf gegen fünf Teams um eine Basis kämpfen und das von Riot Games stammt?|League of Legends|Dota 2|Overwatch|Valorant|2
Technik & Games|Welches Shooter-Spiel von Riot Games erschien 2020?|Valorant|Counter-Strike|Overwatch|Apex Legends|2
Technik & Games|Welches Spiel ist seit 1999 ein beliebter taktischer Teamshooter von Valve?|Counter-Strike|Call of Duty|Battlefield|Halo|2
Technik & Games|Welche Open-World-Reihe spielt in Los Santos?|Grand Theft Auto|Watch Dogs|Saints Row|Mafia|1
Technik & Games|Wie heißt die Stadt, in der GTA V spielt?|Los Santos|Vice City|Liberty City|San Fierro|2
Technik & Games|Wie heißt die Fußballserie von EA, die inzwischen anders heißt?|FIFA|PES|Kicker Manager|Pro Evolution|1
Technik & Games|Welche Firma entwickelte das Spiel The Witcher 3?|CD Projekt Red|Ubisoft|Bethesda|BioWare|3
Technik & Games|Welches Rollenspiel spielt in Himmelsrand und ist für den Spruch mit dem Pfeil im Knie bekannt?|Skyrim|Fallout 4|The Witcher 3|Dragon Age|2
Technik & Games|Wie heißt das Spiel mit dem Spruch „Ich war einmal ein Abenteurer wie ihr, bis ich einen Pfeil ins Knie bekam“?|Skyrim|Fallout|Oblivion|Dark Souls|2
Technik & Games|Wie heißt das berühmte Pferd in der Zelda-Reihe?|Epona|Silberblick|Spirit|Rapido|3
Technik & Games|Wie heißt die tragbare Spielkonsole von Valve?|Steam Deck|Switch|Vita|Ally|3
Technik & Games|Welches Spiel dreht sich um Farmen, Tiere und Dorfleben mit Nook als Händler?|Animal Crossing|Stardew Valley|Harvest Moon|Pokémon|2
Technik & Games|Wie heißt der Händler mit der Nase in Animal Crossing?|Tom Nook|Isabelle|K.K. Slider|Blathers|3
Technik & Games|Welches Spiel von Mojang beinhaltet Redstone?|Minecraft|Terraria|Roblox|Factorio|2
Technik & Games|Wie heißt das Unternehmen hinter dem iPhone?|Apple|Samsung|Huawei|Nokia|1
Technik & Games|In welchem Jahr stellte Steve Jobs das erste iPhone vor?|2007|2001|2010|2004|2
Technik & Games|Wer gründete zusammen mit Steve Wozniak die Firma Apple?|Steve Jobs|Bill Gates|Larry Page|Mark Zuckerberg|1
Technik & Games|Welcher Mitgründer von Microsoft ist als Milliardär und Stifter bekannt?|Bill Gates|Steve Jobs|Jeff Bezos|Elon Musk|1
Technik & Games|Wie heißt das Betriebssystem von Microsoft?|Windows|Linux|macOS|Android|1
Technik & Games|Wie heißt das freie Betriebssystem mit einem Pinguin als Maskottchen?|Linux|Windows|iOS|Unix|2
Technik & Games|Wie heißt der Pinguin, das Maskottchen von Linux?|Tux|Pingu|Skipper|Feathers|2
Technik & Games|Wer hat Linux entwickelt?|Linus Torvalds|Richard Stallman|Bill Gates|Dennis Ritchie|2
Technik & Games|Wie heißt das Betriebssystem der meisten Smartphones außer dem iPhone?|Android|Windows Phone|Symbian|BlackBerry OS|1
Technik & Games|Welche Firma entwickelt Android?|Google|Apple|Samsung|Microsoft|1
Technik & Games|Welche Suchmaschine wurde 1998 von Larry Page und Sergey Brin gegründet?|Google|Yahoo|Bing|AltaVista|1
Technik & Games|Welche Firma betreibt Facebook, Instagram und WhatsApp?|Meta|Google|Microsoft|Amazon|1
Technik & Games|Wer gründete Facebook?|Mark Zuckerberg|Jack Dorsey|Evan Spiegel|Kevin Systrom|1
Technik & Games|Zu welchem Unternehmen gehört TikTok?|ByteDance|Meta|Tencent|Snap|2
Technik & Games|Welche App ist bekannt für Fotos, die nach kurzer Zeit verschwinden?|Snapchat|Instagram|Pinterest|Telegram|1
Technik & Games|Wie heißt die Plattform für Kurznachrichten, die 2023 in X umbenannt wurde?|Twitter|Tumblr|Threads|Mastodon|1
Technik & Games|Wie heißt der Gründer von Amazon?|Jeff Bezos|Elon Musk|Jack Ma|Tim Cook|1
Technik & Games|Wer ist der bekannteste Gründer von Tesla und SpaceX?|Elon Musk|Jeff Bezos|Mark Zuckerberg|Richard Branson|1
Technik & Games|Was bedeutet die Abkürzung WLAN?|Wireless Local Area Network|World Local Access Net|Wide Link Area Net|Web Line Access Network|2
Technik & Games|Was bedeutet die Abkürzung USB?|Universal Serial Bus|United System Box|Ultra Speed Byte|Unified Storage Block|2
Technik & Games|Was bedeutet die Abkürzung PDF?|Portable Document Format|Printed Digital File|Page Data Format|Public Document File|2
Technik & Games|Was bedeutet die Abkürzung URL?|Uniform Resource Locator|Universal Remote Link|User Resource Line|United Reference List|3
Technik & Games|Was bedeutet HTML?|Hypertext Markup Language|High Tech Making Language|Home Tool Markup Link|Hyper Text Machine Logic|2
Technik & Games|Wofür steht die Abkürzung KI?|Künstliche Intelligenz|Kommunikations-Interface|Kleine Internetseite|Kabelloses Internet|1
Technik & Games|Welche Firma entwickelte den Chatbot ChatGPT?|OpenAI|Google|Meta|Microsoft|1
Technik & Games|Wie heißt der Chatbot von Anthropic?|Claude|Gemini|Copilot|Alexa|2
Technik & Games|Wie heißt der Sprachassistent von Amazon?|Alexa|Siri|Cortana|Bixby|1
Technik & Games|Wie heißt der Sprachassistent von Apple?|Siri|Alexa|Cortana|Bixby|1
Technik & Games|Welche Programmiersprache ist nach einer Schlange benannt?|Python|Ruby|Cobra|Java|1
Technik & Games|Welche Programmiersprache läuft in jedem Webbrowser?|JavaScript|Python|C++|Swift|2
Technik & Games|Wofür ist die Sprache HTML hauptsächlich zuständig?|Aufbau von Webseiten|Datenbanken|Spieleprogrammierung|Betriebssysteme|1
Technik & Games|Wofür steht CPU?|Central Processing Unit|Computer Personal Unit|Central Power Utility|Core Program Unit|2
Technik & Games|Wofür steht RAM?|Random Access Memory|Read And Move|Rapid Active Mode|Real Archive Memory|2
Technik & Games|Wie nennt man die kleinste Einheit digitaler Information?|Bit|Byte|Pixel|Hertz|1
Technik & Games|Wie viele Bit hat ein Byte?|8|4|16|10|2
Technik & Games|Welches Gerät speichert Daten ohne bewegliche Teile?|SSD|HDD|CD-ROM|Diskette|2
Technik & Games|Wie heißt das Programm, mit dem du Webseiten ansiehst?|Browser|Router|Server|Compiler|1
Technik & Games|Wie nennt man ein Gerät, das Netzwerke im Haus verbindet?|Router|Drucker|Scanner|Monitor|1
Technik & Games|Wer gilt als Erfinder des World Wide Web?|Tim Berners-Lee|Bill Gates|Steve Jobs|Vint Cerf|2
Technik & Games|Wie heißt die Funktechnik, die nach einem dänischen König benannt ist?|Bluetooth|WLAN|NFC|Infrarot|3
Technik & Games|Was misst ein Thermometer?|Temperatur|Luftdruck|Spannung|Feuchte|1
Technik & Games|Wie heißt das Gerät, mit dem man Töne in elektrische Signale umwandelt?|Mikrofon|Lautsprecher|Verstärker|Kopfhörer|1
Technik & Games|Was ist ein QR-Code?|Ein 2D-Code, den man scannt|Ein Passwort|Ein Virus|Ein Bildschirmschoner|1
Technik & Games|Was ist ein Hashtag?|Ein Schlagwort mit Doppelkreuz|Ein Dateityp|Ein Emoji|Ein Programm|1
Technik & Games|Was bedeutet das Wort „Streaming“?|Inhalte direkt aus dem Internet abspielen|Dateien löschen|Daten sichern|Bilder drucken|1
Technik & Games|Wie nennt man Programme zum Speichern von Passwörtern?|Passwortmanager|Browser|Virenscanner|Router|2
Technik & Games|Was ist Phishing?|Betrug mit gefälschten Nachrichten|Ein Videospiel|Ein Angeln im Netz|Eine Datenbank|2
Technik & Games|Wie nennt man ein Computerprogramm, das sich selbst verbreitet und Schaden anrichtet?|Virus|Browser|Treiber|Update|1
Technik & Games|Was bedeutet „Cloud“ in der Technik?|Speicher und Rechenleistung im Internet|Wetterdaten|Ein Spiel|Ein Kabel|1
Technik & Games|Wie heißt die weltweit bekannte Videoplattform von Google?|YouTube|Vimeo|Twitch|Dailymotion|1
Technik & Games|Wie heißt die Streamingplattform, auf der viele Gamer live spielen?|Twitch|Netflix|Spotify|Zoom|1
Technik & Games|Wie heißt die Musik-Streamingplattform mit schwedischem Ursprung?|Spotify|Deezer|Tidal|Apple Music|1
Technik & Games|Was bedeutet das englische Wort „Lag“ beim Spielen?|Verzögerung|Pause|Sieg|Neustart|1
Technik & Games|Was bedeutet das Kürzel „GG“ in Spielen?|Good Game|Great Gold|Go Go|Game Gone|1
Technik & Games|Was bedeutet „AFK“?|Away From Keyboard|Always For Killing|Add Friend Key|After Final Kill|1
Technik & Games|Was bedeutet „NPC“?|Nicht-Spieler-Charakter|Neuer Pro Champion|Neon Player Card|Niedrige Pixel Qualität|2
Technik & Games|Wie nennt man den letzten großen Gegner am Ende eines Levels?|Endboss|Support|Tank|Noob|1
Technik & Games|Was ist ein „Speedrun“?|Ein Spiel möglichst schnell durchspielen|Ein Wettlauf im Spiel gegen Bots|Ein Spiel ohne Pause|Ein Turnier|2
Technik & Games|Welches Spiel hat die Figur Kratos als Hauptfigur?|God of War|Uncharted|Halo|Devil May Cry|2
Technik & Games|Welche Spielfigur ist ein Bandicoot, also ein Beuteltier?|Crash Bandicoot|Spyro|Rayman|Sly Cooper|2
Technik & Games|Welches kleine lila Drachenwesen ist eine Spielfigur auf der PlayStation 1?|Spyro|Crash|Ratchet|Jak|3
Technik & Games|Wie heißt die Heldin von Tomb Raider?|Lara Croft|Samus Aran|Ellie|Aloy|1
Technik & Games|Wie heißt die Kopfgeldjägerin in Metroid?|Samus Aran|Lara Croft|Aloy|Bayonetta|3
Technik & Games|Wie heißt der Protagonist von The Last of Us (der Mann)?|Joel|Nathan Drake|Master Chief|Marcus|3
Technik & Games|Wie heißt die Autofußball-Reihe mit Raketenautos?|Rocket League|Forza Horizon|Need for Speed|Gran Turismo|1
Technik & Games|Wie heißt die Rennspiel-Reihe mit Mario und Freunden in Karts?|Mario Kart|Crash Team Racing|F-Zero|Diddy Kong Racing|1
Technik & Games|Wie heißt das Prügelspiel von Nintendo mit vielen Figuren aus anderen Spielen?|Super Smash Bros.|Street Fighter|Mortal Kombat|Tekken|2
Technik & Games|Wie heißt das beliebte Kartenspiel in Pokémon-Form?|Pokémon-Sammelkartenspiel|Magic|Yu-Gi-Oh|Hearthstone|1
Technik & Games|Wie heißt das Handyspiel, bei dem man mit Pokébällen draußen Pokémon fängt?|Pokémon GO|Candy Crush|Clash Royale|Angry Birds|1
Technik & Games|Was muss man in Candy Crush tun?|Gleiche Süßigkeiten kombinieren|Zombies bekämpfen|Häuser bauen|Autos fahren|1
Technik & Games|Wie heißen die Vögel, die in einem Handyspiel Schweine mit der Schleuder bekämpfen?|Angry Birds|Flappy Bird|Crazy Birds|Rovio Birds|1
Technik & Games|Wie heißt die Schachfigur, die sich in L-Form bewegt?|Springer|Läufer|Turm|Dame|1
Technik & Games|Welches digitale Geld wurde 2009 erfunden?|Bitcoin|Euro|Dollar|PayPal|2
Technik & Games|Wie nennt man Geräte, die Gegenstände im 3D-Druck erzeugen?|3D-Drucker|Plotter|Scanner|Beamer|1
Technik & Games|Wie nennt man ein kleines fliegendes ferngesteuertes Gerät mit Rotoren?|Drohne|Segler|Ballon|Rakete|1
Technik & Games|Was ist ein Roboterstaubsauger?|Ein selbstfahrendes Reinigungsgerät|Ein Gartenroboter|Ein Spielzeugauto|Ein Handy|1
Technik & Games|Wie heißt das Raumfahrtunternehmen von Elon Musk?|SpaceX|Blue Origin|NASA|ESA|1
Technik & Games|Wie heißt die Raumfahrtagentur der USA?|NASA|ESA|Roskosmos|JAXA|1
Technik & Games|Wie heißt die europäische Weltraumorganisation?|ESA|NASA|CERN|DLR|2
`;
module.exports = () => RAW.trim().split("\n").map((l) => {
  const p = l.split("|"); if (p.length < 7) return null;
  const [cat, q, a, d1, d2, d3, lv] = p;
  return { cat, q, a: [a], d: [d1, d2, d3], lvl: +lv || 2, type: "text" };
}).filter(Boolean);
