// Freischalt-Katalog: eine Quelle für Client (window.UNLOCKS) und Server (require).
// Eintrag: [id, Name, Bedingung als Text, Prüffunktion(stats)].
// Neue Assets (Rahmen, Kartenhintergründe, Charaktere): hier eintragen und in CATALOG aufnehmen.
(function (root, f) { if (typeof module === "object" && module.exports) module.exports = f(); else root.UNLOCKS = f(); })(typeof self !== "undefined" ? self : this, function () {
  const lvl = (s) => 1 + Math.floor(Math.sqrt((s.xp || 0) / 40)), xpFor = (l) => (l - 1) * (l - 1) * 40;
  const TITLES = [["neuling","Neuling","Immer",()=>true],["stamm","Stammspieler","10 Spiele",s=>s.games>=10],["sieger","Sieger","1 Sieg",s=>s.wins>=1],["koenig","Quiz-König","10 Siege",s=>s.wins>=10],["profi","Quizprofi","Level 5",s=>lvl(s)>=5],["meister","Quizmeister","Level 10",s=>lvl(s)>=10],["legende","Legende","Level 20",s=>lvl(s)>=20],["treff","Treffsicher","75 % richtig (100 Antworten)",s=>s.answers>=100&&s.correct/s.answers>=.75],["serie","Serienheld","Serie 5",s=>s.best>=5],["joker","Joker-Fan","5 Joker",s=>s.jokers>=5],["perf","Perfektionist","Perfekte Runde",s=>s.perfect>=1],["herz","Herzensbrecher","10 Herzen verloren",s=>s.hl>=10],["flamme","Flammenträger","Serie 7 Tage",s=>s.sbest>=7],["feuer","Dauerbrenner","Serie 30 Tage",s=>s.sbest>=30],["duell","Duellant","3 Duelle gewonnen",s=>s.duw>=3],["ueber","Überlebenskünstler","15 richtig in einer Überleben-Runde",s=>s.surv>=15]];
  const BANNERS = [["std","Standard","Immer",()=>true],["sun","Sonnenuntergang","Level 2",s=>lvl(s)>=2],["ocean","Ozean","Level 4",s=>lvl(s)>=4],["galaxy","Galaxie","Level 6",s=>lvl(s)>=6],["neon","Neon","Level 8",s=>lvl(s)>=8],["gold","Gold","Erster Sieg",s=>s.wins>=1],["rainbow","Regenbogen","10 Siege",s=>s.wins>=10],["fire","Glut","Serie 5",s=>s.best>=5],["ice","Eis","Perfekte Runde",s=>s.perfect>=1],["mint","Minze","Level 3",s=>lvl(s)>=3],["candy","Zuckerwatte","Level 5",s=>lvl(s)>=5],["forest","Waldgeist","Level 7",s=>lvl(s)>=7],["midnight","Mitternacht","Level 9",s=>lvl(s)>=9],["lava","Lava","Level 10",s=>lvl(s)>=10],["desert","Wüstenglut","Level 12",s=>lvl(s)>=12],["pirat","Piratenflagge","5 Siege",s=>s.wins>=5],["cyber","Cyber","Serie 8",s=>s.best>=8],["diamant","Diamant","Level 15",s=>lvl(s)>=15],["royal","Königlich","Level 20",s=>lvl(s)>=20]];
  const ANIMS = [["none","Keine","Immer",()=>true],["glow","Glühen","Level 3",s=>lvl(s)>=3],["pulse","Puls","Level 7",s=>lvl(s)>=7],["spark","Funkeln","Perfekte Runde",s=>s.perfect>=1],["flame","Flamme","Serie 5",s=>s.best>=5],["bolt","Blitz","Serie 10",s=>s.best>=10],["rainbow","Regenbogenrand","10 Siege",s=>s.wins>=10]];
  const FRAMES = [["none","Kein Rahmen","Immer",()=>true],["ink","Comic-Rahmen","Immer",()=>true],["dots","Raster-Rahmen","Level 4",s=>lvl(s)>=4],["gold","Goldrahmen","Erster Sieg",s=>s.wins>=1],["rope","Seil-Rahmen","Serie 5",s=>s.best>=5],["steel","P.I.X.A.L.-Stahl","Level 8",s=>lvl(s)>=8],["laurel","Lorbeer-Rahmen","10 Siege",s=>s.wins>=10]];
  const CARDS = [["none","Keiner","Immer",()=>true],["wueste","Wüste mit Vögeln","Immer",()=>true],["rays","Comic-Strahlen","Immer",()=>true],["west","Wilder Westen","Level 2",s=>lvl(s)>=2],["schnee","Schneeberge mit Nordlicht","Level 4",s=>lvl(s)>=4],["space","Weltraum","Level 5",s=>lvl(s)>=5],["pirate","Piratenbucht","Erster Sieg",s=>s.wins>=1],["castle","Ritterburg","Level 9",s=>lvl(s)>=9],["unterwasser","Unterwasserwelt","Level 11",s=>lvl(s)>=11],["city","Großstadt bei Nacht","Serie 5",s=>s.best>=5],["jungle","Dschungel","10 Siege",s=>s.wins>=10],["strand","Strand mit Palmen","Level 3",s=>lvl(s)>=3],["japan","Kirschblüten","Level 6",s=>lvl(s)>=6],["mars","Mars","Level 7",s=>lvl(s)>=7],["vulkan","Vulkaninsel","Level 8",s=>lvl(s)>=8],["gewitter","Gewitternacht","5 Siege",s=>s.wins>=5],["farm","Bauernhof","Level 10",s=>lvl(s)>=10],["werkstatt","Werkstatt mit Garten","Level 3",s=>lvl(s)>=3],["wiese","Wiese mit Hügeln","Level 4",s=>lvl(s)>=4],["daecher","Dächer bei Nacht","Level 6",s=>lvl(s)>=6],["dachboden","Dachboden bei Nacht","Level 8",s=>lvl(s)>=8],["drachenberg","Drachenberg","Level 12",s=>lvl(s)>=12],["planet","Kleiner Planet","Level 14",s=>lvl(s)>=14]];
  const AVLOCK = {"~Z":["Level 3",s=>lvl(s)>=3],"~D":["Level 6",s=>lvl(s)>=6],"~B":["Level 9",s=>lvl(s)>=9],"~J":["Erster Sieg",s=>s.wins>=1],"~G":["10 Siege",s=>s.wins>=10],"~L":["Serie 5",s=>s.best>=5],
    // Comic-Figuren (~k1, ~k2 und ~k4 sind von Anfang an frei)
    "~k3":["Level 3",s=>lvl(s)>=3],"~k5":["Level 5",s=>lvl(s)>=5],"~k6":["Serie 5",s=>s.best>=5],"~k7":["Level 7",s=>lvl(s)>=7],"~k8":["10 Siege",s=>s.wins>=10],"~k9":["Erster Sieg",s=>s.wins>=1],"~k10":["Level 10",s=>lvl(s)>=10],"~k11":["Perfekte Runde",s=>s.perfect>=1],"~k12":["75 % richtig (100 Antworten)",s=>s.answers>=100&&s.correct/s.answers>=.75]};
  // Feld im Spielerprofil -> Liste. Neue Kategorien (z. B. frm, card) hier ergänzen.
  const NAMEFX = [["std","Standard","Immer",()=>true],["comic","Comic","Level 2",s=>lvl(s)>=2],["neon","Neon","Level 3",s=>lvl(s)>=3],["retro","Retro","Level 5",s=>lvl(s)>=5],["gold","Gold","Erster Sieg",s=>s.wins>=1],["glitzer","Glitzer","Level 8",s=>lvl(s)>=8],["eis","Eis","Perfekte Runde",s=>s.perfect>=1],["feuer","Feuer","Serie 5",s=>s.best>=5],["galaxie","Galaxie","Level 10",s=>lvl(s)>=10],["regenbogen","Regenbogen","10 Siege",s=>s.wins>=10]];
  const CATALOG = { nms: NAMEFX, ttl: TITLES, bnr: BANNERS, anm: ANIMS, frm: FRAMES, crd: CARDS };
  const FIELDS = ["games","wins","finals","answers","correct","streak","best","jokers","hl","perfect","xp","sday","sn","sbest","sfz","shist","duw","surv"];

  // Statistik vom Client säubern: nur bekannte Felder, nur endliche, nicht-negative Ganzzahlen.
  function normStats(raw) {
    const o = {}, r = raw && typeof raw === "object" ? raw : {};
    for (const k of FIELDS) { const v = Number(r[k]); o[k] = Number.isFinite(v) && v > 0 ? Math.min(Math.floor(v), 1e7) : 0; }
    return o;
  }
  const isUnlocked = (list, id, st) => { const x = list.find((y) => y[0] === id); return !!x && !!x[3](st); };
  // Setzt nicht freigeschaltete oder unbekannte Kosmetik auf den Standard zurück.
  function sanitize(c, st) {
    const out = {};
    for (const [field, list] of Object.entries(CATALOG)) out[field] = isUnlocked(list, c[field], st) ? c[field] : list[0][0];
    const AVT = typeof AVATAR !== "undefined" ? AVATAR : (typeof require === "function" ? require("./avatar.js") : null);
    if (AVT && AVT.isFig(c.av)) out.av = AVT.sanitize(c.av, st);
    else out.av = (/^~k\d+$/.test(c.av) || /^b(\.\d+)+$/.test(c.av)) ? (AVT ? AVT.DEFAULT : "🦊") : AVLOCK[c.av] && !AVLOCK[c.av][1](st) ? "🦊" : c.av;
    return out;
  }
  return { lvl, xpFor, NAMEFX, TITLES, BANNERS, ANIMS, FRAMES, CARDS, AVLOCK, CATALOG, normStats, isUnlocked, sanitize };
});
