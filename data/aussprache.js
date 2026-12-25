// Sprech-Fassung für die Stimme. Auf dem Bildschirm ändert sich nichts.
// 1. Abkürzungen, Element-Symbole, Kennzeichen und römische Zahlen werden buchstabiert, damit die Stimme die Lösung nicht verrät (MwSt. -> „Mehrwertsteuer“).
// 2. Englische Wörter stehen so da, wie eine deutsche Stimme sie richtig ausspricht.
// Klingt ein Wort falsch? Unten bei WORT eine Zeile ergänzen oder ändern: Wort=Lautschrift
const BST = { a: "Ah", b: "Beh", c: "Zeh", d: "Deh", e: "Eh", f: "Eff", g: "Geh", h: "Hah", i: "Ih", j: "Jott", k: "Kah", l: "Ell", m: "Emm", n: "Enn", o: "Oh", p: "Peh", q: "Kuh", r: "Err", s: "Ess", t: "Teh", u: "Uh", v: "Vau", w: "Weh", x: "Iks", y: "Üpsilon", z: "Zett" };
const spell = (s) => [...s.replace(/[^A-Za-z]/g, "").toLowerCase()].map((c) => BST[c]).join("-");
// Diese Abkürzungen spricht man anders als Buchstabe für Buchstabe
const ABK = { NATO: "Nato", UNO: "Uno", PIN: "Pinn", SIM: "Simm", GIF: "Giff", RAM: "Ramm", JPEG: "Dscheh-Peg", WLAN: "Weh-Lahn", LOL: "Loll", VIP: "Wi-Ei-Pi", DJ: "Di-Dscheh", CEO: "Ssi-I-Oh", GG: "Dschi-Dschi", AFK: "Eh-Eff-Keh", PDF: "Peh-Deh-Eff", LASER: "Lehser", FIFA: "Fifa", UEFA: "Uefa", NASA: "Nasa", AIDS: "Ehds" };
const abk = (s) => ABK[s.replace(/\./g, "").toUpperCase()] || spell(s);

// Feste Titel und Ausdrücke (gehen vor)
const SATZ = `
Die Hard=Dei Hard
Mr. Beast=Mister Biest
MrBeast=Mister Biest
Super Mario Bros.=Super Mario Brassers
Super Smash Bros.=Super Smäsch Brassers
Warner Bros.=Worner Brassers
Bros.=Brassers
Robert Downey Jr.=Robert Dauni Dschunior
Jr.=Dschunior
Mrs.=Missis
Mr.=Mister
Dr. Dre=Doktor Dreh
AC/DC=Eh-Ssi Di-Ssi
Guns N’ Roses=Gans en Rohses
Rock ’n’ Roll=Rock en Roll
R2-D2=Ar-tu Di-tu
C-3PO=Ssi-ssri-pi-oh
Led Zeppelin=Ledd Zeppelin
The Last of Us=Sä Lahst off Ass
Among Us=Among Ass
Bad Bunny=Bäd Banni
Bad Guy=Bäd Gei
Breaking Bad=Brehking Bäd
Angry Birds=Ängri Börds
Red Dead Redemption=Redd Dedd Ridempschen
Red Hot Chili Peppers=Redd Hott Tschilli Peppers
Red Bull=Redd Bull
Home Alone=Hohm Älohn
Call of Duty=Kohl off Djuti
Fall Guys=Fohl Geis
Fallout=Fohl-Aut
Fall Out Boy=Fohl Aut Beu
Man in the Mirror=Männ in sä Mirror
Iron Man=Eiren Männ
Pac-Man=Päck-Männ
Spider-Man=Speider-Männ
Ant-Man=Änt-Männ
Rocket Man=Rocket Männ
Man City=Männ Ssiti
Hells Bells=Hells Bells
Born in the U.S.A.=Born in sä Ju-Ess-Eh
In the End=In si End
Smells Like Teen Spirit=Smells Leik Tien Spirit
What a Wonderful World=Wott ä Wanderful Wörld
All Star=Ohl Star
All I Want for Christmas Is You=Ohl Ei Wont for Krissmess Is Ju
Bed of Roses=Bedd off Rohses
Us=Ass
Star Wars=Star Wors
God of War=Godd off Wor
Gears of War=Giers off Wor
World War Z=Wörld Wor Sie
World War=Wörld Wor
Will Smith=Will Smiss
Will Ferrell=Will Ferrel
Big Ben=Bigg Benn
Black Mirror=Bläck Mirror
Top Gun=Topp Gann
Half-Life=Hahf-Leif
Fast & Furious=Fahst änd Fjuries
Fast and Furious=Fahst änd Fjuries
Take That=Tehk Sätt
Man of Steel=Männ off Stiel
Stand by Me=Ständ bei Mi
No Man’s Sky=Noh Männs Skei
Buckingham Palace=Backinghäm Pälles
Tower Bridge=Tauer Bridsch
Central Park=Ssentrel Park
Times Square=Teims Skwär
Wall Street=Wohl Striet
White House=Weit Haus
Hyde Park=Heid Park
Abbey Road=Äbbi Rohd
Route 66=Ruht Sechsundsechzig
Super Bowl=Super Bohl
Grand Slam=Gränd Slämm
Grand Canyon=Gränd Känjen
Grand Theft Auto=Gränd Sseft Oto
GTA V=Dschi-Ti-Eh fünf
Santa Claus=Sänta Klohs
Halloween=Hällowien
Planet Hollywood=Plännet Holliwudd
GTA=Dschi-Ti-Eh
NBA=Enn-Bi-Eh
NFL=Enn-Eff-Ell
NHL=Enn-Eitsch-Ell
LeBron James=Lebronn Dschehms
Mount Everest=Maunt Everest
Mount Rushmore=Maunt Raschmor
Life of Pi=Leif off Pei
Ice Age=Eis Ehdsch
Age of Empires=Ehdsch off Empeiers
Game of Thrones=Gehm off Ssrohns
Squid Game=Skwidd Gehm
How I Met Your Mother=Hau Ei Mett Jur Masser
Back to the Future=Bäck tu sä Fjutscher
Let It Be=Lett It Bi
Let It Go=Lett It Goh
Hey Jude=Heh Dschuhd
I Will Always Love You=Ei Will Ohlwehs Laff Ju
We Will Rock You=Wi Will Rock Ju
We Are the Champions=Wi Ar sä Tschämpjens
Take On Me=Tehk Onn Mi
Shape of You=Schehp off Ju
Rolling in the Deep=Rohling in sä Diep
Another One Bites the Dust=Änasser Wann Beits sä Dast
Someone Like You=Samwann Leik Ju
Someone like you=Samwann Leik Ju
Hit Me Baby One More Time=Hitt Mi Behbi Wann Mor Teim
Baby One More Time=Behbi Wann Mor Teim
Call Me Maybe=Kohl Mi Mehbi
Call Me=Kohl Mi
The Rock=Sä Rock
Kings of Leon=Kings off Lijon
Rage Against the Machine=Rehdsch Ägenst sä Maschien
One Direction=Wann Direkschen
One Piece=Wann Pies
One Republic=Wann Ripablik
Toy Story=Teu Stori
Good Game=Gudd Gehm
`;
// Einzelne Wörter (Groß-/Kleinschreibung wie angegeben)
const WORT = `
The=Sä;the=sä;Of=Off;of=off;And=Änd;and=änd;You=Ju;you=ju;Your=Jur;Yourself=Jurself;We’re=Wir;I’ll=Eil;I’m=Eim;It’s=Itts;Don’t=Dohnt;Can’t=Kahnt;Ain’t=Ehnt;This=Siss;That=Sätt;These=Sies;Things=Ssings;Think=Ssink;What=Wott;Who=Huh;Why=Wei;How=Hau;Where=Wär;Are=Ar;Have=Häff;Like=Leik;Every=Evri;Everything=Evrissing;Something=Samssing;Someone=Samwann;Always=Ohlwehs;Another=Änasser;Away=Äweh;Back=Bäck;Down=Daun;Over=Ohwer;Under=Ander;Without=Wissaut
Abraham Lincoln=Ehbräham Linken;Academy=Äkkädemi;Access=Äkzess;Adams=Ädems;Adele=Ädell;Adventure=Ädwentscher;Adventures=Ädwentschers;Alien=Ehljen;Aliens=Ehljens;Alive=Äleif;Amazing=Ämehsing;Amazon=Ämmäsonn;American=Ämerrikän;Amy=Ehmi;Andrew=Ändru;Andy=Ändi;Angeles=Ändscheles;Angelina=Ändschelina;Animal=Ännimell;Anime=Annimeh;Ape=Ehp;Apex=Ehpeks;Apple=Äppel;Aquaman=Äkwämänn;Arcade=Arkehd;Arkansas=Arkensoh;Armstrong=Armstrong;Assassin’s=Ässässins;Assassin=Ässässin;Atkinson=Ättkinsen;Austin=Ohstin;Avatar=Avatar;Avengers=Äwendschers;Awards=Äwords
Backstreet=Bäckstriet;Backup=Bäckapp;Badminton=Bädminten;Bagel=Behgel;Baker=Behker;Balboa=Bälboha;Bale=Behl;Banks=Bänks;Banksy=Bänksi;Barack=Baräck;Barry=Bärri;Bart=Bart;Batman=Bättmänn;Batgirl=Bättgörl;Battle=Bättel;Battlefield=Bättelfield;Bay=Beh;Beach=Bietsch;Beatles=Bietels;Beats=Biets;Beauty=Bjuti;Beat=Biet;Beckham=Beckem;Bee=Bie;Bees=Bies;Believer=Beliewer;Bellingham=Bellinghäm;Beyoncé=Bijonseh;Beyonce=Bijonseh;Bezos=Behsohs;Biden=Beiden;Bieber=Bieber;Big=Bigg;Bill=Bill;Billie=Billi;Billy=Billi;Eilish=Eilisch;Bird=Börd;Birdie=Bördi;Birmingham=Börminghäm;Black=Bläck;Blade=Blehd;Blake=Blehk;Blinding=Bleinding;Blizzard=Blissard;Bloody=Bladdi;Bloom=Bluhm;Blue=Bluh;Blues=Bluhs;Bluetooth=Bluhtuhs;Bluey=Blui;Board=Bord;Bond=Bond;Bohemian=Bohiemjen;Bolt=Bohlt;Bounty=Baunti;Bowie=Boh-i;Bowl=Bohl;Bowling=Bohling;Bowser=Bauser;Boy=Beu;Boys=Beus;Bradley=Brädli;Brad=Brädd;Brawl=Brohl;Breaking=Brehking;Breakfast=Breckfest;Breath=Bress;Brian=Breien;Bridge=Bridsch;Brexit=Brecksit;Brisbane=Brissben;British=Brittisch;Britney=Brittni;Broadway=Brohdweh;Brown=Braun;Bruce=Bruhs;Bryant=Breient;Bryan=Breien;Buffalo=Baffelo;Buckingham=Backinghäm;Bugs=Baggs;Bunny=Banni;Buffy=Baffi;Bulls=Bulls;Bullseye=Bulls-Ei;Burger=Börger;Burns=Börns;Burton=Börten;Bush=Busch;Buzz=Bass;Buzzer=Basser;Byte=Beit
Cage=Kehdsch;Cake=Kehk;California=Källifornja;Calvin=Källwin;Cambridge=Kehmbridsch;Cameron=Kämmeren;Camp=Kämp;Campbell=Kämpbell;Canberra=Känberra;Candy=Kändi;Canyon=Känjen;Capcom=Käpkomm;Captain=Käpten;Card=Kard;Cardi=Kardi;Carey=Kärri;Carrey=Kärri;Carolina=Kärroleina;Carter=Karter;Cash=Käsch;Cars=Kars;Cat=Kätt;Cats=Kätts;Catwoman=Kättwummen;Cavill=Kävill;Central=Ssentrel;Chad=Tschäd;Challenge=Tschällendsch;Champion=Tschämpjen;Champions=Tschämpjens;Championship=Tschämpjenschipp;Chandler=Tschändler;Chandelier=Schändelier;Change=Tschehndsch;Channing=Tschänning;Chaplin=Tschäplin;Character=Kärrekter;Charles=Tscharls;Charlie=Tscharli;Chase=Tschehs;Chat=Tschätt;Cheap=Tschiep;Cheddar=Tschedder;Cheesecake=Tschieskehk;Chelsea=Tschelsi;Chester=Tschester;Chewbacca=Tschubacka;Chicago=Schikago;Chicken=Tschicken;Chief=Tschief;Chip=Tschipp;Chips=Tschipps;Chris=Kriss;Christmas=Krissmess;Christopher=Kristoffer;Chuck=Tschack;Churchill=Tschörtschill;Cinderella=Ssinderella;Circle=Ssörkel;City=Ssiti;Civilization=Ssiwileisehschen;Clark=Klark;Clash=Kläsch;Clapton=Kläpten;Clean=Klien;Cleveland=Kliewländ;Clint=Klint;Clinton=Klinten;Clone=Klohn;Clooney=Kluhni;Cloud=Klaud;Coach=Kohtsch;Coldplay=Kohldpleh;Code=Kohd;Coffee=Koffi;Collins=Kollins;Colorado=Kollorado;Comic=Kommik;Company=Kampeni;Connecticut=Konnettikett;Controller=Kontroller;Cook=Kuck;Cookie=Kucki;Cookies=Kuckis;Cool=Kuhl;Cooper=Kuper;Copyright=Koppireit;Counter=Kaunter;Country=Kauntri;Cover=Kawwer;Cranston=Kränsten;Crash=Kräsch;Crazy=Krehsi;Creed=Kried;Creep=Kriep;Creeper=Krieper;Crew=Kruh;Crocs=Krocks;Crossing=Krossing;Crowdfunding=Kraudfanding;Crowe=Kroh;Cruise=Kruhs;Crush=Krasch;Cruz=Kruhs;Crystal=Kristel;Cube=Kjub;Cup=Kapp;Curling=Körling;Curry=Körri;Cyberpunk=Sseiberpank;Cyrus=Sseires
Daft=Dahft;Daisy=Dehsi;Dakota=Däkota;Dance=Dähns;Dancing=Dänsing;Dark=Dark;Dashboard=Däschbord;Dave=Dehf;David Bowie=Dehwid Boh-i;David Beckham=Dehwid Beckem;Davis=Dehwis;Day=Deh;Days=Dehs;Dead=Dedd;Deadpool=Deddpuhl;Dear=Dier;Death=Dess;Deep=Diep;Delaware=Dellewär;Depeche Mode=Depesch Mohd;Design=Disein;Desktop=Desktopp;Destiny=Destini;Diesel=Diesel;Digger=Digger;Direction=Direkschen;Discord=Diskord;Disney=Disni;Disneyland=Disniländ;Dirty=Dörti;Display=Displeh;Dog=Dogg;Dogs=Doggs;Domain=Domehn;Donkey=Donki;Doom=Duhm;Dora=Dora;Double=Dabbel;Downey=Dauni;Downtown=Dauntaun;Doyle=Deul;Dragon=Drägen;Dragons=Drägens;Drake=Drehk;Dream=Driem;Dreams=Driems;Dribbling=Dribbling;Drive=Dreiw;Duck=Dack;Dumbledore=Dambeldor;Dunk=Dank;Duty=Djuti;Dwayne=Dwehn;Dylan=Dillen;Dynamite=Deinämeit
Eagle=Iegel;Eagles=Iegels;Earth=Örss;East=Iest;Eastwood=Iestwudd;eBay=Ie-Beh;Ed Sheeran=Edd Schieren;Edge=Edsch;Edinburgh=Eddinborro;Elden=Ellden;Electronic=Elektronik;Elijah=Ileischa;Elizabeth=Ilisebess;Elon=Ielon;Elton=Ellten;E-Mail=Ie-Mehl;Eminem=Emminemm;Empire=Empeier;Empires=Empeiers;Endgame=Endgehm;England=England;Entertainment=Entertehnment;Epic=Eppik;Eric=Errik;Ethan=Iessen;Evans=Ewwens;Evil=Iewel;Executive=Eksekkjutiw;Explorer=Eksplorer;Express=Express;Eye=Ei
Facebook=Fehsbuck;Face=Fehs;Fake=Fehk;Fallon=Fällen;Family=Fämmili;Fantasy=Fäntäsi;Fame=Fehm;Farm=Farm;Father=Fahser;Fiction=Fickschen;Fight=Feit;Fighter=Feiter;Fighters=Feiters;Fire=Feier;Firefox=Feierfocks;Fisher=Fischer;Fish=Fisch;Flash=Fläsch;Flintstones=Flintstohns;Florida=Florida;Flowers=Flauers;Floyd=Fleud;Foo=Fuh;Food=Fuhd;Football=Futtbohl;Ford=Ford;Foreman=Formän;Forrest=Forrest;Fortnite=Fortneit;Fox=Focks;Francisco=Fränzisko;Frank Sinatra=Fränk Ssinatra;Franklin=Fränklin;Freddie=Freddi;Freddy=Freddi;Free=Frie;Freestyle=Friesteil;Freeman=Friemän;French=Frentsch;Friends=Frends;Frisbee=Frissbi;Frozen=Frohsen;Full=Full;Funk=Fank;Furious=Fjuries;Future=Fjutscher
Gaga=Gaga;Game=Gehm;Gameboy=Gehmbeu;Games=Gehms;Gaming=Gehming;Gamer=Gehmer;Gandalf=Gandalf;Gangnam=Gangnam;Garfield=Garfield;Gates=Gehts;Gay=Geh;Gear=Gier;George=Dschordsch;Georgia=Dschordscha;Germany’s=Dschörmenis;Germanys=Dschörmenis;Germany=Dschörmeni;Get=Gett;Ghost=Gohst;Ghostbusters=Gohstbasters;Gibson=Gibsen;Gilmore=Gillmor;Gin=Dschinn;Ginger=Dschindscher;Girl=Görl;Girls=Görls;Goal=Gohl;Going=Goh-ing;Good=Gudd;Google=Gugel;Goofy=Gufi;Gordon=Gorden;Gosling=Gossling;Gotham=Gossem;Graham=Grehäm;Grammy=Grämmi;Grammys=Grämmis;Granger=Grehndscher;Graphics=Gräffiks;Gravity=Grävviti;Grease=Gries;Great=Greht;Green=Grien;Green Day=Grien Deh;Grey=Greh;Grey’s=Grehs;Greys=Grehs;Group=Gruhp;Gump=Gamp;Gunners=Ganners;Guns=Ganns;Guy=Gei;Guys=Geis
Hackman=Häckmän;Hacker=Häcker;Haaland=Hohland;Half=Hahf;Halloween=Hällowien;Hallelujah=Halleluja;Halo=Hehlo;Hamburger=Hamburger;Hamilton=Hämmilten;Hamill=Hämmill;Handheld=Händheld;Hangover=Hängohwer;Hanks=Hänks;Happy=Häppi;Hardware=Hardwär;Harrison=Härrisen;Harry=Härri;Harley=Harli;Hashtag=Häschtägg;Hathaway=Hässäweh;Hawaii=Hawai;Hawking=Hohking;Hawkeye=Hohkei;Head=Hedd;Heart=Hart;Heath=Hiess;Heaven=Hewwen;Hedgehog=Hedschhogg;Hello=Hällo;Hemingway=Hemmingweh;Hemsworth=Hemswörss;Hendrix=Hendriks;Henry=Henri;Hepburn=Heppbörn;Hero=Hiero;Heroes=Hieros;Highway=Heiweh;High=Hei;Hill=Hill;Hills=Hills;Hilton=Hillten;Hip-Hop=Hipp-Hopp;Hitchcock=Hitschkock;Hogwarts=Hogwarts;Hole=Hohl;Hollywood=Holliwudd;Holmes=Hohms;Home=Hohm;Homer=Hohmer;Hood=Hudd;Hook=Huck;Hotspur=Hottspör;House=Haus;Houston=Hjusten;Howard=Hauerd;Hudson=Hadsen;Hugh=Hjuh;Hughes=Hjuhs;Hulk=Halk;Human=Hjumen;Hunger=Hanger;Hurricane=Harriken;Hurrikan=Harrikan;Hybrid=Hübrid
Ian=I-en;Idaho=Eidäho;Identification=Eidentifikehschen;Identity=Eidentiti;Illinois=Illineu;Imagine=Immädschin;Imagine Dragons=Immädschin Drägens;Inception=Insepschen;Indiana=Indiänna;Infinity=Infinniti;Information=Information;Inside=Innseid;Instagram=Instagram;Interface=Interfehs;Interstellar=Interstellar;Invaders=Inwehders;iPad=Ei-Päd;iPhone=Ei-Fohn;iPod=Ei-Podd;Iowa=Eiowa;Irish=Eirisch;Iron=Eiren;Island=Island;Isaac=Eisäk
Jabba=Dschabba;Jack=Dschäck;Jackie=Dschäcki;Jackman=Dschäckmän;Jackson=Dschäcksen;Jailhouse=Dschehlhaus;Jagger=Dschägger;James=Dschehms;Jamie=Dschehmi;Jane=Dschehn;Janis=Dschännis;Jason=Dschehsen;Jay=Dscheh;Jeans=Dschiens;Jedi=Dschedei;Jeep=Dschiep;Jeff=Dscheff;Jefferson=Dscheffersen;Jennifer=Dschennifer;Jeopardy=Dschepperdi;Jerry=Dscherri;Jersey=Dschörsi;Jessica=Dschessika;Jesse=Dschessi;Jetsons=Dschettsens;Jill=Dschill;Jim=Dschimm;Jimi=Dschimmi;Jimmy=Dschimmi;Joanne=Dscho-änn;Jobs=Dschobbs;Jockey=Dschocki;Joe=Dschoh;Joel=Dschohl;Joey=Dschoh-i;John=Dschonn;Johnny=Dschonni;Johnson=Dschonnsen;Johansson=Johänssen;Joker=Dschohker;Jolie=Dscholie;Jolly=Dscholli;Jon=Dschonn;Jones=Dschohns;Joplin=Dschopplin;Jordan=Dschorden;Journey=Dschörni;Joystick=Dscheustick;Joyce=Dscheuß;Judy=Dschudi;Julia Roberts=Dschulja Robberts;Jump=Dschamp;Jumper=Dschamper;Jungle=Dschangel;Jurassic=Dschurässik;Just=Dschast;Justice=Dschastis;Justin=Dschastin
Kanye=Kanjeh;Kansas=Känses;Kate=Keht;Katy=Kehti;Keanu=Ki-anu;Keith=Kiess;Kelly=Kelli;Ken=Kenn;Kennedy=Kennedi;Kentucky=Kentacki;Kevin=Kewwin;Key=Kie;Keyboard=Kiebord;Kick=Kick;Kid=Kidd;Kids=Kidds;Kill=Kill;King=King;Kingdom=Kingdem;Kirby=Körbi;Kit=Kitt;Knight=Neit;Knights=Neits;Knockout=Nockaut;Knuckles=Nackels;Kobe=Kohbi;Krabs=Kräbs;Krusty=Krasti;Kurt Cobain=Kört Kobehn;Kylie=Keili
Lady=Lehdi;Lakers=Lehkers;Lamar=Lamar;Lana=Lana;Language=Längwidsch;Laptop=Läpptopp;Lara Croft=Lara Kroft;Laser=Lehser;Laurel=Lorrel;Law=Loh;Lawrence=Lorrens;Layup=Leh-app;League=Lieg;Lebowski=Lebauski;Lee=Lie;Legend=Ledschend;Legends=Ledschends;Leonard=Lennard;Let=Lett;Levels=Lewwels;Levi’s=Liewais;Lewis=Luhis;Liberty=Libberti;Life=Leif;Light=Leit;Lights=Leits;Lightning=Leitning;Lightyear=Leitjier;Lil=Lill;Limerick=Limmerick;Lincoln=Linken;Little=Littel;Liverpool=Liwwerpuhl;Lloyd=Leud;Local=Lohkel;Lockdown=Lockdaun;Logan=Lohgen;Long=Long;Looney=Luhni;Lord=Lord;Lou=Luh;Louie=Luhi;Louisiana=Luhisiänna;Love=Laff;Lucas=Lukas;Luke=Luhk;Lucky=Lacki;Lunch=Lantsch
Machine=Maschien;Macbeth=Mäckbess;MacBook=Mäckbuck;Madagascar=Madagaskar;Mad=Mädd;Madison=Mäddisen;Maggie=Mäggi;Magic=Mädschick;Maine=Mehn;Major=Mehdscher;Making=Mehking;Malcolm=Mälkem;Maleficent=Mäleffissent;Mandalorian=Mandalorien;Manchester=Mäntschester;Manhattan=Mänhättn;Marge=Mardsch;Margaret=Margret;Mark Zuckerberg=Mark Zuckerbörg;Mark Twain=Mark Twehn;Markup=Markapp;Marley=Marli;Mars=Mars;Marshall=Marschel;Marshmallow=Marschmälloh;Marvel=Marwel;Mary=Märi;Maryland=Märiländ;Massachusetts=Mässetschusetts;Master=Mahster;Matrix=Matrix;Matt=Mätt;Matthew=Mässju;Maverick=Mäwwerick;Mayflower=Mehflauer;McCartney=Mäckartni;McDonald’s=Mäckdonnelds;McDonalds=Mäckdonnelds;McDonald=Mäckdonneld;McFly=Mäckflei;McGregor=Mäckgregger;Melbourne=Mellbörn;Memory=Memmori;Meme=Miem;Memes=Miems;Men=Menn;Mercury=Mörkjuri;Message=Messidsch;Metal=Mettel;Metallica=Metällika;Miami=Mei-ämmi;Michael Jackson=Meikel Dschäcksen;Michael Jordan=Meikel Dschorden;Michael Phelps=Meikel Felps;Michigan=Mischigen;Mickey=Micki;Microsoft=Meikrossoft;Midnight=Middneit;Mike=Meik;Miles=Meils;Miley=Meili;Milkshake=Milkschehk;Miller=Miller;Millie=Milli;Minecraft=Meinkrahft;Minnesota=Minnesohta;Minions=Minjens;Minogue=Minohg;Misty=Misti;Mississippi=Mississippi;Missouri=Misuri;Mobile=Mohbeil;Moe=Moh;Money=Manni;Monkey=Manki;Monroe=Monroh;Montgomery=Montgammeri;Moon=Muhn;Moonwalk=Muhnwohk;Moore=Mur;Morgan Freeman=Morgen Friemän;Mortal=Mortel;Mother=Masser;Mountain=Maunten;Mouse=Maus;Move=Muhf;Muffin=Maffin;Muffins=Maffins;Muhammad=Mohammed;Mulan=Mulan;Muppets=Mappets;Murphy=Mörfi;Murray=Marri;Music=Mjusik;Musk=Mask;Mustang=Mastäng
Nashville=Näschwill;Nathan=Nehßen;Nation=Nehschen;National=Näschenel;Nations=Nehschens;Naughty=Nohti;Nebraska=Nebräska;Ned=Nedd;Need=Nied;Neil=Niel;Netflix=Nettflicks;Network=Nettwörk;Nevada=Newahda;Never=Newwer;Nevermind=Newwermeind;New=Njuh;Newcastle=Njukassel;Newton=Njuten;Nick=Nick;Nicholson=Nickelsen;Nicole Kidman=Nikohl Kiddmän;Nicki Minaj=Nicki Minahsch;Night=Neit;Nightmare=Neitmär;Nike=Neiki;Nintendo=Nintendo;Nirvana=Nörwana;Nobody=Nohboddi;Nolan=Nohlen;North=Norss;Notch=Nottsch;Nuggets=Naggets
Oasis=Oh-ehsis;Obi-Wan=Obi-Wann;Ocean=Ohschen;Ocean’s=Ohschens;Odyssey=Oddissi;Office=Offis;Officer=Offisser;Ohio=Oheio;One=Wann;OnlyFans=Ohnli-Fänns;Open=Ohpen;Oregon=Orregen;Oreo=Oreo;Organization=Organeisehschen;Orlando=Orländo;Orleans=Orliens;Orwell=Orwell;Outfit=Autfitt;Overwatch=Ohwerwottsch;Owen=Oh-en;Oxford=Oksferd;Ozzy=Ossi
Pacino=Patschino;Paint=Pehnt;Palace=Pälles;Pancake=Pännkehk;Pancakes=Pännkehks;Paramount=Pärrämaunt;Parker=Parker;Patrick Star=Pättrick Star;Patrick Stewart=Pättrick Stjuert;Pattinson=Pättinsen;Paul McCartney=Pohl Mäckartni;Paul Walker=Pohl Wohker;Paw=Poh;Peaky=Pieki;Pearl=Pörl;Peanuts=Pienatts;Peanut=Pienatt;Pennsylvania=Pennsilwehnja;Peppers=Peppers;Perfect=Pörfekt;Perry=Perri;Pete=Piet;Peter Jackson=Pieter Dschäcksen;Peter Parker=Pieter Parker;Pharrell=Färrell;Phelps=Felps;Philadelphia=Filadelfia;Phineas=Finnjes;Phoenix=Fienix;Phone=Fohn;Photoshop=Fotoschopp;Pie=Pei;Piece=Pies;Pierce=Pierß;Pink=Pink;Pinterest=Pinterest;Pirates=Peirets;Pitt=Pitt;Pixar=Picksar;Place=Plehs;Planet of the Apes=Plännet off si Ehps;Play=Pleh;Player=Pleh-er;Players=Pleh-ers;Playoffs=Pleh-offs;PlayStation=Plehstehschen;Playstation=Plehstehschen;Plymouth=Plimmess;Pocahontas=Pokahontas;Poe=Poh;Police=Polies;Pool=Puhl;Pooh=Puh;Popeye=Poppei;Portable=Portäbel;Potter=Potter;Power=Pauer;Premier League=Premjer Lieg;Presley=Pressli;Preston=Presten;Pretty=Pritti;Prime=Preim;Prince=Prinns;Princeton=Prinnsten;Processing=Proßessing;Pronghorn=Pronghorn;Psycho=Seiko;PUBG=Pabb-Dschi;Pulp=Palp;Pumpkin=Pampkin;Punk=Pank;Purple=Pörpel;Puzzle=Passel
Quarterback=Kworterbäck;Queen=Kwien;Queens=Kwiens;Quentin=Kwenntin;Quick=Kwick;Quidditch=Kwidditsch
Rachel=Rehtschel;Race=Rehs;Racing=Rehsing;Radcliffe=Rättkliff;Radiohead=Rehdjohedd;Raiders=Rehders;Rain=Rehn;Rainbow=Rehnboh;Raleigh=Rohli;Ramsay=Rämmsi;Random=Rändem;Range Rover=Rehndsch Rohwer;Rapper=Räpper;Rap=Räpp;Ray=Reh;Reagan=Rehgen;Real Life=Riel Leif;Reality=Riälliti;Recall=Rikohl;Record=Reckord;Redford=Reddferd;Redemption=Ridempschen;Reeves=Riews;Remix=Riemicks;Resident=Residdent;Resident Evil=Residdent Iewel;Response=Rispons;Reynolds=Rennolds;Rhode Island=Rohd Eiländ;Rhapsody=Räppsodi;Rice=Reis;Richard Gere=Ritscherd Gier;Richmond=Ritschmend;Rick=Rick;Ride=Reid;Ridley=Riddli;Rihanna=Rihanna;Ring=Ring;Riot=Reiett;River=Riwwer;Road=Rohd;Robbie=Robbi;Robert De Niro=Robbert De Niro;Roberts=Robberts;Robin Hood=Robbin Hudd;Robin Williams=Robbin Williams;Robinson=Robbinsen;Roblox=Rohblocks;Rocket=Rocket;Rockstar=Rockstar;Rocky=Rocki;Roger Moore=Rodscher Mur;Roger=Rodscher;Rogue=Rohg;Roll=Rohl;Rolling=Rohling;Roger Federer=Rodscher Federer;Romeo=Romeo;Ronald Reagan=Ronneld Rehgen;Roosevelt=Rohsewelt;Rover=Rohwer;Rowan=Roh-en;Rowling=Rohling;Royal=Reujel;Royale=Reujahl;Rugby=Ragbi;Run=Rann;Runner=Ranner;Runners=Ranners;Running=Ranning;Rush=Rasch;Ruth=Ruhs;Ryan=Reien;Ryder=Reider
Sabbath=Säbbess;Sally=Sälli;Salem=Sehlem;Sandler=Sändler;Sandman=Sändmän;Sandwich=Sändwitsch;Sandy=Sändi;Satisfaction=Sättisfäckschen;Savage=Säwidsch;Saw=Soh;Sawyer=Soh-jer;Scarlett=Skarlett;School=Skuhl;Scooby=Skubi;Scooter=Skuter;Score=Skor;Scorsese=Skorsehsi;Scotch=Skottsch;Scott=Skott;Scotland=Skottländ;Screenshot=Skrienschott;Sean=Schohn;Sea=Sie;Seattle=Si-ättel;Sega=Sehga;Selfie=Sellfi;Seven=Sewwen;Shakespeare=Schehkspier;Shake=Schehk;Shadow=Schäddoh;Shallow=Schälloh;Shaquille=Schäkiel;Shark=Schark;Shaun=Schohn;Shazam=Schäsämm;Sheeran=Schieren;Sheldon=Schellden;Shelley=Schelli;Sherlock=Schörlock;Shining=Scheining;Shooter=Schuter;Short=Schort;Shrek=Schreck;Sia=Ssia;Side=Seid;Silence=Seilens;Silver=Sillwer;Simon Cowell=Seimen Kauel;Simpson=Simpsen;Simpsons=Simpsens;Sims=Simms;Skateboard=Skehtbord;Skate=Skeht;Sky=Skei;Skyfall=Skeifohl;Skyline=Skeilein;Skype=Skeip;Skyrim=Skeirimm;Skywalker=Skeiwohker;Slash=Släsch;Sleep=Sliep;Slim Shady=Slimm Schehdi;Slytherin=Slisserin;Smartphone=Smartfohn;Smash=Smäsch;Smith=Smiss;Smiley=Smeili;Smoke=Smohk;Smoothie=Smußi;Snake=Snehk;Snapchat=Snäpptschätt;Snoop=Snuhp;Snoopy=Snupi;Snow=Snoh;Snowboard=Snohbord;Soccer=Socker;Software=Softwär;Someone=Samwann;Sonic=Sonnick;Sons=Sanns;Soul=Sohl;Soulslike=Sohlsleik;Sound=Saund;South=Sauss;Southampton=Saussämpten;Space=Spehs;SpaceX=Spehs-Ex;Spacey=Spehsi;Sparrow=Spärroh;Speed=Spied;Spears=Spiers;Spice=Speis;Spider=Speider;Spike=Speik;Spielberg=Spielbörg;Spock=Spock;Spongebob=Spandschbobb;SpongeBob=Spandschbobb;Sprite=Spreit;Springsteen=Springstien;Sputnik=Sputnik;Squad=Skwodd;Square=Skwär;Squash=Skwosch;Squid=Skwidd;Stallone=Stälohn;Stanley=Stännli;Starbucks=Starbacks;Starman=Starmänn;Stark=Stark;State=Steht;Statham=Stehßem;Stayin’=Steh-in;Steam=Stiem;Stewart=Stjuert;Stewie=Stjui;Steve=Stiew;Steven=Stiewen;Stephen=Stiewen;Sting=Sting;Stoker=Stohker;Stone=Stohn;Stones=Stohns;Stories=Storis;Story=Stori;Straight=Streht;Stranger=Strehndscher;Streaming=Strieming;Street=Striet;Strike=Streik;Strings=Strings;Style=Steil;Styles=Steils;Subway=Sabbweh;Suits=Sjuhts;Summer=Sammer;Sun=Sann;Superman=Supermänn;Supergirl=Supergörl;Supercell=Superssell;Surfer=Sörfer;Surfen=Sörfen;Survivor=Sörweiwer;Swayze=Swehsi;Sweet=Swiet;Swift=Swift;Switch=Swittsch;Sydney=Siddni;System of a Down=Sistem off ä Daun
Tails=Tehls;Taio=Teio;Take=Tehk;Taylor=Tehler;Tech=Teck;Teen=Tien;Ted=Tedd;Tennessee=Tennessi;Tesla=Tessla;Texas=Texas;Thatcher=Ssätscher;Theft=Sseft;Theory=Ssieri;Thriller=Ssriller;Thrones=Ssrohns;Thunder=Ssander;Thunderstruck=Ssanderstrack;Tiger Woods=Teiger Wudds;TikTok=Ticktock;Time=Teim;Times=Teims;Timberlake=Timberlehk;Toad=Tohd;Tobey=Tohbi;Tom Cruise=Tomm Kruhs;Tomb=Tuhm;Tony=Tohni;Tool=Tuhl;Tottenham=Tottenem;Touchdown=Tatschdaun;Touch=Tatsch;Tower=Tauer;Town=Taun;Toy=Teu;Toys=Teus;Tracer=Trehser;Track=Träck;Trailer=Trehler;Trainspotting=Trehnspotting;Transformers=Tränsformers;Treaty=Trieti;Trinity=Trinniti;Truman=Trumän;Trump=Tramp;Tubman=Tabbmän;Tunes=Tjuhns;Turing=Tjuring;Turner=Törner;Twain=Twehn;Tweet=Twiet;Twenty=Twenti;Twilight=Tweileit;Twist=Twist;Twitch=Twittsch;Twitter=Twitter;Tyler=Teiler;Tyson=Teisen
Uber=Uber;Umbrella=Ambrella;Uncharted=Antscharted;Underground=Andergraund;Underwood=Anderwudd;Undertale=Andertehl;Uniform=Juniform;Union Jack=Junjen Dschäck;United=Juneited;Universal=Juniwörsel;Universe=Juniwörs;Up=App;Update=Appdeht;Uptown=Apptaun;Utah=Jutah
Valley=Välli;Valve=Välw;Vader=Wehder;Vancouver=Wänkuwer;Vegas=Wehgas;Vice=Weis;Village=Willidsch;Vin Diesel=Winn Diesel;Virginia=Wördschinja;Virtual=Wörtschuel;Visual=Wischuel;Voice=Weuß;
Wade=Wehd;Wahlberg=Wohlbörg;Wales=Wehls;Walk=Wohk;Walker=Wohker;Walking=Wohking;Wall-E=Woll-Ie;Wallace=Wolless;Walt=Wohlt;Walter White=Wohlter Weit;Wannabe=Wonnäbi;Warcraft=Worcraft;Warhol=Worhol;Warriors=Worriers;Watch=Wottsch;Water=Wohter;Watergate=Wohtergeht;Waters=Wohters;Watson=Wottsen;Watt=Watt;Wayne=Wehn;Weasley=Wiesli;Weather=Wesser;Web=Webb;Webcam=Webbkämm;Website=Webbseit;Weekend=Wiekend;Weeknd=Wiekend;Welcome=Wellkamm;Wellington=Wellingten;Wembley=Wembli;Wendy=Wendi;Wendy’s=Wendis;Wes=Wess;West=West;Westworld=Westwörld;WhatsApp=Wottsäpp;White=Weit;Whitney=Wittni;Whopper=Wopper;Wide=Weid;Widow=Widdoh;Williams=Williams;Willis=Willis;Wilson=Willsen;Wimbledon=Wimbelden;Wind=Wind;Windows=Windohs;Winehouse=Weinhaus;Winfrey=Winnfri;Winslet=Winslett;Winston=Winsten;Wireless=Weierless;Wisconsin=Wiskonsin;Wish=Wisch;Witch=Wittsch;Witcher=Wittscher;Wizard=Wisserd;Woman=Wummen;Women=Wimmin;Wonder=Wander;Wonderland=Wanderländ;Wonderwall=Wanderwohl;Wonka=Wonka;Wood=Wudd;Woods=Wudds;Woodstock=Wuddstock;Woody=Wuddi;Workout=Wörkaut;World=Wörld;Worlds=Wörlds;Wright=Reit;Wrestling=Ressling;Wyoming=Weiohming
Yeezy=Jiesi;Yellow=Jelloh;Yesterday=Jesterdeh;Yoda=Joda;Young=Jang;Yorke=Jork;YouTube=Jutjub;Youtube=Jutjub;Youtuber=Jutjuber;YouTuber=Jutjuber;Zelda=Zelda;Zendaya=Sendeja;Zombie=Sombi;Zombies=Sombis;Zone=Sohn;Zoom=Suhm;Ziggy=Siggi
Addition=Ädischen;Air=Är;Alan=Ällen;Albany=Ohlbeni;Albuquerque=Älbekörki;Ally=Älli;Anfield=Ännfield;Angel=Ehndschel;Annapolis=Ännäppolis;Anthony=Änsseni;Army=Armi;Arthritis=Arthritis;Atlantic=Ättläntik;Auckland=Ohkländ;Augusta=Ohgasta;Australian=Ostrehljen;Bain=Behn;Bang=Bäng;Barrier=Bärrier;Beast=Biest;Beastie=Biesti;Beatle=Bietel;Beaufort=Bohfort;Beer=Bier;Before=Bifor;Bethesda=Bessesda;Birdman=Bördmänn;Blackbeard=Bläckbierd;Blaster=Blahster;Blur=Blör;Bob=Bobb;Bobby=Bobbi;Bogey=Bohgi;Boise=Beusi;Boyd=Beud;Brady=Brehdi;Brandon=Bränden;Branson=Bränsen;Bridgetown=Bridschtaun;Buck=Back;Bucks=Backs;Bug=Bagg;Building=Billding;Buildings=Billdings;Bully=Bulli;Butler=Battler;Button=Batten;Bye=Bei;Calm=Kahm;Caribbean=Kärribi-en;Carrie=Kärri;Carroll=Kärrel;Casey=Kehsi;Cast=Kahst;Celtics=Sseltiks;Center=Ssenter;Charleston=Tscharlsten;Chasing=Tschehsing;Check=Tscheck;Cherry=Tscherri;Child=Tscheild;Clarke=Klark;Clayton=Klehten;Cold=Kohld;Colonel=Körnel;Columbus=Kolumbus;Complicated=Komplikehted;Connect=Konnekt;Connection=Konnekschen;Cosplay=Kossple;Counting=Kaunting;Court=Kort;Cracker=Kräcker;Craig=Krehg;Cranberries=Kränberris;Crosby=Krossbi;Cry=Krei;Cub=Kabb;Custer=Kaster;Daddy=Däddi;Daffy=Däffi;Dallas=Dälles;Daredevil=Därdewwel;Data=Dehta;Dawson=Dohsen;Deal=Diel;Debbie=Debbi;Defense=Difens;Denver=Denwer;Devil=Dewwel;Devils=Dewwels;Dickens=Dickens;Diddy=Diddi;Discovery=Diskawweri;Division=Diwischen;Donaldson=Donneldsen;Doo=Duh;Dorothy=Dorossi;Dorsey=Dorsi;Dory=Dori;Douglas=Dagles;Dover=Dohwer;DreamWorks=Driemwörks;Dreamcast=Driemkahst;Drink=Drink;Duff=Daff;Duffy=Daffi;Duncan=Danken;Dune=Djuhn;Dunkin’=Dankin;Earhart=Ärhart;Eddie=Eddi;Eleven=Ilewwen;Ellie=Elli;Endeavour=Endewwer;Energy=Ennerdschi;Enter=Enter;Eras=Ieras;Ernie=Örni;Evolution=Ewoluhschen;Experts=Expörts;Far=Far;Fashioned=Fäschend;Fawkes=Fohks;Feathers=Fessers;Field=Field;Firework=Feierwörk;Firm=Förm;Fisherman’s=Fischermäns;Flanders=Fländers;Flower=Flauer;Flush=Flasch;Follow=Folloh;Francis=Frähnsis;Frankfort=Fränkfort;Frazier=Frehscher;Freak=Friek;Freedom=Friedem;Freetown=Frietaun;Fun=Fann;Fury=Fjuri;Gateway=Gehtweh;Genesis=Dschennesis;Georgetown=Dschordschtaun;Gimme=Gimmi;Glenn=Glenn;Glitch=Glittsch;Golden=Gohlden;Gone=Gonn;Goode=Gudd;Granny=Gränni;Grass=Grahs;Grayson=Grehsen;Greatest=Grehtest;Griffin=Griffin;Grohl=Grohl;Hacking=Häcking;Hall=Hohl;Hammett=Hämmett;Hampshire=Hämpscher;Harbor=Harber;Harbour=Harber;Harington=Härringten;Harriet=Härriet;Hartford=Hartferd;Harvest=Harwest;Hastings=Hehstings;Hawkins=Hohkins;Hawthorne=Hohssorn;Help=Helpp;Hiddleston=Hiddelsten;Horizons=Horeisens;Hound=Haund;Huey=Hjui;Imagination=Immädschinehschen;Impossible=Impossibel;Impostor=Imposter;Inspector=Inspekter;Item=Eitem;Items=Eitems;Jared=Dschärred;Joan=Dschohn;Joaquin=Wokien;Juneau=Dschunoh;Juniors=Dschunjers;Kane=Kehn;Kenneth=Kennes;Kermit=Körmitt;Kingston=Kingsten;Kipling=Kippling;Kirk=Körk;Knees=Nies;Kyle=Keil;Lacrosse=Lakross;Lake=Lehk;Lansing=Länsing;Lantern=Läntern;Larry=Lärri;Lauper=Lauper;Lavigne=Läwien;Ledger=Ledscher;Lennon=Lennen;Levitating=Lewwitehting;Line=Lein;Lipton=Lippten;Looking=Lucking;Lorde=Lord;Lyndon=Linden;Maguire=Mägweier;Malone=Mälohn;Manager=Männedscher;Manning=Männing;Marty=Marti;Mate=Meht;Maybelline=Mehbellin;Media=Miedia;Melville=Mellwill;Messenger=Messindscher;Mick=Mick;Million=Milljen;Minnie=Minni;Moments=Mohments;Monopoly=Monopoli;Montpelier=Montpieljer;Moonlight=Muhnleit;Mount=Maunt;Mullen=Mallen;Murdock=Mördock;Mushroom=Maschruhm;Naan=Nahn;Needle=Niedel;Neill=Niel;Nelson=Nellsen;Neville=Newwill;Next=Nekst;Nixon=Nicksen;Numb=Namm;O’Neal=Oh-Niel;Oblivion=Oblivjen;Oddity=Odditi;Once=Wanns;Operation=Operehschen;Origins=Orridschins;Origin=Orridschin;Organizer=Organeiser;Parks=Parks;Patriots=Pehtriots;Patrol=Pätrohl;Peach=Pietsch;Perth=Pörss;Photographic=Fotogräffik;Pins=Pinns;Pitcher=Pittscher;Plaza=Pläsa;Points=Peunts;Porridge=Porridsch;Positioning=Posischening;Powell=Pauel;Prayer=Prär;Predator=Preddeter;Program=Prohgrämm;Programme=Prohgrämm;Providence=Prowwidens;Public=Pablik;Puck=Pack;Pucks=Packs;Pup=Papp;Pussy=Pussi;Quest=Kwest;Raid=Rehd;Radioactive=Rehdjoäcktiw;Rapid=Räppid;Reaction=Riäckschen;Redmond=Reddmend;Redwood=Reddwudd;Reed=Ried;Reef=Rief;Reefs=Riefs;Reels=Riels;Remote=Rimoht;Report=Riport;Resource=Risorß;Richards=Ritscherds;Ricky=Ricki;Riddle=Riddel;Roar=Ror;Robocop=Robokopp;Roleplay=Rohlpleh;Romance=Romänns;Ronnie=Ronni;Ronson=Ronnsen;Rooney=Runi;Ruby=Rubi;Ruffalo=Raffaloh;Safe=Sehf;Saint=Sehnt;Saints=Sehnts;Salt=Solt;Sam=Sämm;Sanders=Sänders;Sands=Sänds;Satellite=Sättelleit;Satoshi=Satoschi;Scar=Skar;Scottie=Skotti;Scranton=Skränten;Scrolls=Skrohls;Secret=Siekret;Sendak=Senndack;Sense=Senns;Series=Sieries;Shailene=Schehlien;Shandy=Schändi;Shawn=Schohn;Shepard=Schepperd;Sherry=Scherri;Shogun=Schogun;Shopping=Schopping;Shore=Schor;Skipper=Skipper;Skull=Skall;Slider=Sleider;Slinky=Slinki;Small=Smohl;Smallville=Smohlwill;Snack=Snäck;Snap=Snäpp;Social=Sohschel;Someday=Sammdeh;Sorry=Sorri;Spain=Spehn;Spamming=Spämming;Spare=Spär;Speech=Spietsch;Spotlight=Spottleit;Spurs=Spörs;Spy=Spei;Spyware=Speiwär;Stadium=Stehdjem;Stairway=Stärweh;Starlight=Starleit;Stephenson=Stiewensen;Stevenson=Stiewensen;Stilton=Stillten;Stitch=Stittsch;Stonewall=Stohnwohl;Storage=Storidsch;Stripes=Streips;Stuart=Stjuert;Stylist=Steilist;Sugar=Schugger;Sunflower=Sannflauer;Sunrise=Sannreis;Support=Sapport;Surface=Sörfes;Surfers=Sörfers;Swan=Swonn;Talking=Tohking;Tallahassee=Tällehässi;Tattoo=Tättuh;Teams=Tiems;Tell=Tell;Thor=Tor;Thorpe=Ssorp;Threads=Ssredds;Thrills=Ssrills;Tidal=Teidel;Tie=Tei;Tigger=Tigger;Trade=Trehd;Trafalgar=Träfälger;Trafford=Träfferd;Traitor=Trehter;Travel=Träwwel;Trenton=Trennten;Triple=Trippel;Trophy=Trohfi;Try=Trei;Tutorial=Tutoriel;Twice=Tweis;Unity=Juniti;Unit=Junit;Valentine=Wällentein;Vermont=Wörmont;View=Wjuh;Vikings=Weikings;Vince=Winns;Vine=Wein;Vines=Weins;Vinson=Winnsen;Wake=Wehk;Watermelon=Wohtermellen;Webb=Webb;Westlife=Westleif;Wharf=Worf;Wire=Weier;Wired=Weierd;Wires=Weiers;Wizards=Wisserds;Wombat=Wombat;Woodley=Wuddli;Wrap=Räpp;Wrestler=Ressler;Zero=Siero;Year=Jier;York=Jork;Quarter=Kworter;laughing=lahfing;keyboard=kiebord
`;
// Nur im Zusammenhang mit einem anderen englischen Wort (allein sind sie auch deutsch oder unklar)
const DAZU = `All=Ohl;A=Ä;a=ä;Bad=Bäd;Ball=Bohl;Band=Bänd;Be=Bi;be=bi;Bell=Bell;Best=Best;By=Bei;by=bei;Boot=Buht;Can=Känn;Call=Kohl;Come=Kamm;Do=Du;Fall=Fohl;Fast=Fahst;for=for;Go=Goh;go=goh;God=Godd;Gun=Gann;Hand=Händ;He=Hi;Held=Held;Her=Hör;Hey=Heh;Hot=Hott;I=Ei;Is=Is;is=is;It=Itt;it=itt;Last=Lahst;Man=Männ;Me=Mi;me=mi;More=Mor;My=Mei;my=mei;Name=Nehm;No=Noh;Not=Nott;Off=Off;On=Onn;on=onn;Old=Ohld;Out=Aut;out=aut;Page=Pehdsch;Red=Redd;Rose=Rohs;Roses=Rohses;See=Sie;She=Schi;Star=Star;Stay=Steh;Tale=Tehl;To=Tu;to=tu;Two=Tuh;Three=Ssrie;War=Wor;Wars=Wors;We=Wi;we=wi;With=Wiss;with=wiss;Will=Will;One=Wann;Man’s=Männs;States=Stehts;Personal=Pörsenel;Private=Preiwet;Modern=Moddern;Wild=Weild;Made=Mehd;Final=Feinel;Lose=Luhs;Global=Glohbel;Portal=Portel;Planet=Plännet;Arts=Arts;Area=Äria;Net=Nett;Point=Peunt;Son=Sann;Number=Namber;Under=Ander;out=aut;loud=laud;person=pörsen;from=fromm;away=äweh;Orange=Orrindsch;Before=Bifor;Moments=Mohments;Hair=Här;Lie=Lei;Down=Daun;Eleven=Ilewwen;Case=Kehs;Data=Dehta;Main=Mehn;Way=Weh;Super=Super;Park=Park;Club=Klabb`;

const parse = (t) => new Map(t.trim().split(/[\n;]/).filter(Boolean).map((l) => { const i = l.indexOf("="); return [l.slice(0, i).replace(/'/g, "’"), l.slice(i + 1)]; }));
const W0 = parse(WORT), D = parse(DAZU), S = parse(SATZ), W = new Map();
for (const [k, v] of W0) (/ /.test(k) ? S : W).set(k, v);   // Einträge mit Leerzeichen sind feste Ausdrücke
const rx = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/’/g, "[’'‘]");
const SR = new RegExp("(?<![\\p{L}\\d])(" + [...S.keys()].sort((a, b) => b.length - a.length).map(rx).join("|") + ")(?![\\p{L}\\d])", "gu");
const TOK = /\p{L}[\p{L}\d]*(?:[’'‘]\p{L}+)*/gu;
const word = (w) => {
  w = w.replace(/['‘]/g, "’"); if (W.has(w)) return W.get(w);
  const m = /^(.{4,}?)’?s$/.exec(w); return m && W.has(m[1]) ? W.get(m[1]) + "s" : null;   // Jacksons, Disney’s
};
function english(t) {
  const fix = []; t = t.replace(SR, (m) => { fix.push(S.get(m.replace(/['‘]/g, "’"))); return "\uE000" + (fix.length - 1) + "\uE001"; });
  const toks = [...t.matchAll(/\uE000\d+\uE001|\p{L}[\p{L}\d]*(?:[’'‘]\p{L}+)*/gu)].map((m) => ({ i: m.index, s: m[0], w: m[0][0] === "\uE000" ? m[0] : word(m[0]) }));
  // Nachbarwörter mitnehmen: „My Heart Will Go On“
  const near = (a, b) => a && b && /^[ -]$/.test(t.slice(a.i + a.s.length, b.i));
  for (const dir of [1, -1]) for (let k = dir > 0 ? 1 : toks.length - 2; k >= 0 && k < toks.length; k += dir) {
    const p = toks[k - dir], c = toks[k]; if (c.w || !p || !p.w) continue;
    if (near(dir > 0 ? p : c, dir > 0 ? c : p) && D.has(c.s)) c.w = D.get(c.s);
  }
  let o = "", p = 0; for (const x of toks) { if (!x.w) continue; o += t.slice(p, x.i) + x.w; p = x.i + x.s.length; }
  return (o + t.slice(p)).replace(/\uE000(\d+)\uE001/g, (_, n) => fix[+n]);
}
function speak(text, deutsch = true) {   // deutsch=false: Stimme kann selbst Englisch, nur Abkürzungen buchstabieren
  let t = String(text).replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, "").replace(/\s+/g, " ").trim();
  const hold = [], put = (s) => { hold.push(s); return "\uE002" + String.fromCharCode(0xE100 + hold.length - 1); };
  // „Wofür steht (die Abkürzung) MwSt.?“
  t = t.replace(/((?:Wofür steht|Was bedeutet|Was heißt)(?: (?:die Abkürzung|das Kürzel|die Buchstaben))? )([„"“]?)([A-ZÄÖÜ][A-Za-z.]*[A-Z.][A-Za-z.]*)(?=[“”"]?(?:[ ?(,]|$))/g, (m, a, q, k) => (k.replace(/\./g, "").length <= 6 && (k.match(/[A-Z]/g) || []).length > 1 ? a + q + put(abk(k)) : m));
  t = t.replace(/(\bSymbol |Kennzeichen |Formel )([A-Z][A-Za-z]{0,2})(?=[?.,]| (?!=)|$)/g, (m, a, k) => a + put(spell(k)));
  t = t.replace(/(Welche Zahl ist )([IVXLCDM]+)(?= )/g, (m, a, k) => a + put(spell(k)));
  t = t.replace(/(Die richtige Antwort lautet: )([A-Z][a-z]?|[IVXLCDM]{2,})(?=\.|$)/g, (m, a, k) => a + put(spell(k)));
  t = t.replace(/\bbzw\./g, "beziehungsweise").replace(/\(ca\.\)/g, "(ungefähr)").replace(/\bca\./g, "circa").replace(/\bu\. ?a\./g, "unter anderem").replace(/\bz\. ?B\./g, "zum Beispiel");
  return (deutsch ? english(t) : t).replace(/\uE002(.)/gu, (_, c) => hold[c.charCodeAt(0) - 0xE100]);
}
// Englische Stimme: braucht keine Lautschrift. Nur Zahlzeichen, Symbole und Abkürzungen werden buchstabiert, damit nichts verraten wird.
function speakEn(text) {
  const sp = (k) => k.replace(/[^A-Za-z]/g, "").toUpperCase().split("").join(". ") + ".";
  let t = String(text).replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, "").replace(/\s+/g, " ").trim();
  t = t.replace(/((?:number is|numeral) )([IVXLCDM]+)(?=[ ?.,]|$)/g, (m, a, k) => a + sp(k)).replace(/(\bsymbol )([A-Z][a-z]?)(?=[ ?.,]|$)/g, (m, a, k) => a + sp(k));
  t = t.replace(/(What does (?:the abbreviation )?)([A-Z][A-Za-z.]{1,5})(?= stand for)/g, (m, a, k) => (/^(NASA|NATO|LASER|RAM|SIM|GIF|PIN|FIFA|SCUBA|JPEG)$/.test(k) ? m : a + sp(k)));
  return t;
}
module.exports = { speakEn, speak, spell, W, S, D };
