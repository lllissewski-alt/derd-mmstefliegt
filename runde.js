// Zwei Runden-Modi mit gemeinsamer Lobby (nur Deutsch):
//   pin = Karten-Pin: Ort auf der Landkarte treffen, je näher, desto mehr Punkte (allein, mit Bots oder Freunden)
//         dazu Ranked online 1 gegen 1 (rangpin.js)
//   wer = Wer kennt wen?: Fragen über die eigene Gruppe (2 bis 8 Spieler, auch mit Bots; gefragt wird nur nach echten Spielern)
const LG = require("./sprachen"), LANG = global.QLANG || "de", ORTE = require("./data/orte"), MEHR = require("./data/mehr"), RANK = require("./rank"), { THEMEN, UEBER, EHER } = require("./data/kennt"), RP = require("./rangpin"), { readToken } = require("./accounts");
const clean = (s, n) => String(s || "").replace(/[<>\u0000-\u001f]/g, "").trim().slice(0, n), FID = /^[A-Z0-9]{6,10}$/;
const CODE = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", MAXP = 8, RES = +process.env.PK_RES || 9000, RR = 9, START = +process.env.PK_START || 3000, TIME = +process.env.PK_TIME || 0, SLACK = 600, EIL = +process.env.PK_EIL || 5000;
const TVP = 12, TVRES = +process.env.PK_RES || 16000, TVWEG = +process.env.TV_WEG || 120000, geheim = () => require("crypto").randomBytes(9).toString("hex");   // Fernseher-Modus: bis zu 12 Spieler, Handys dürfen kurz weg sein
const NAME = { pin: "Karten-Pin", wer: "Wer kennt wen?" }, WEITE = { welt: 2000, europa: 450, de: 110, afrika: 900, asien: 1100, amerika: 1100 };   // Entfernung, bei der noch gut ein Drittel der Punkte bleibt
const BOTN = [["Robo", "p.cowboy"], ["Pixel", "p.samurai"], ["Quizbot", "p.pharao"], ["Nova", "p.ranger"], ["Zack", "p.bayer"], ["Luna", "p.cowboy"], ["Max", "p.samurai"]];
const lobbies = new Map(); LG.regCodes(LANG, (c) => lobbies.has(c), "pk", (c) => ({ m: lobbies.get(c).mode }));
const newCode = () => { let c; do c = Array.from({ length: 4 }, () => CODE[Math.floor(Math.random() * CODE.length)]).join(""); while (lobbies.has(c)); return c; };
const RAD = Math.PI / 180;
const km = (a, b, c, d) => { const x = Math.sin((c - a) * RAD / 2) ** 2 + Math.cos(a * RAD) * Math.cos(c * RAD) * Math.sin((d - b) * RAD / 2) ** 2; return 12742 * Math.asin(Math.min(1, Math.sqrt(x))); };
const punkte = (dist, reg) => { const frei = WEITE[reg] / 40; return Math.round(1000 * Math.exp(-Math.max(0, dist - frei) / WEITE[reg])); };
const TH = new Set(THEMEN.map(([k]) => k)), aktiv = new Set(), suche = [];   // Konten, die gerade ein Rang-Spiel offen haben; wartende Spieler
// Nächste Frage ziehen: nichts doppelt in dieser Lobby, und was die Mitspieler schon aus früheren Spielen kennen, kommt zuletzt (das Älteste zuerst).
const zieh = (L, list, key, ok) => {
  let l = list.filter((x) => !L.used.has(key(x))); if (!l.length) { for (const x of list) L.used.delete(key(x)); l = list; }
  if (ok) { const m = l.filter(ok); if (m.length) l = m; }
  const alt = (x) => L.ps.reduce((n, p) => n + ((p.seen && p.seen.get(key(x))) || 0), 0), neu = l.filter((x) => !alt(x));
  if (neu.length) l = neu; else l = l.map((x) => [alt(x), x]).sort((a, b) => a[0] - b[0]).slice(0, Math.ceil(l.length * 0.4)).map((z) => z[1]);
  const x = l[Math.floor(Math.random() * l.length)]; L.used.add(key(x)); return x;
};
const seen = (a) => new Map((Array.isArray(a) ? a : []).slice(-700).filter((x) => typeof x === "string" && x.length < 160).map((x, i) => [x, i + 1]));
const NAH = { welt: 150, europa: 60, de: 15, afrika: 100, asien: 100, amerika: 100 };   // so weit müssen die Orte eines Spiels mindestens auseinanderliegen (nicht erst „Köln“, dann „Kölner Dom“)

// Liegt der Punkt (x = Länge, y = Breite) im Umriss?
const innen = (x, y, r) => { let c = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if (r[i] > y !== r[j] > y && x < (r[j + 1] - r[i + 1]) * (y - r[i]) / (r[j] - r[i]) + r[i + 1]) c = !c; return c; };
// Alle Fragen für Karten-Pin in einer Form: a = Art (ort, verein, land, natur, fluss, wissen), q = Frage, n = Auflösung, h = schwer, t = Tipp für die letzten 5 Sekunden
const POOL = {}, ART = { ort: "orte", verein: "verein", land: "land", natur: "natur", fluss: "natur", wissen: "wissen" }, WAS = ["orte", "land", "natur", "wissen", "verein"];
// Kontinente nehmen ihre Fragen aus der Welt: alles, was in diesem Umriss (Breite, Länge, …) liegt
const TEIL = {
  afrika: [37.5, -7, 37.7, 11.3, 34.5, 12.5, 33, 22, 31.9, 32.3, 27.3, 35.2, 20, 39.5, 12.5, 43.4, 12.6, 52.5, -4, 52.5, -28, 52.5, -35.4, 28, -35.4, 17, -10, -5, 0, -18.5, 28, -18.5, 33, -9],
  asien: [41.2, 28.9, 42.5, 40, 46, 47, 53.5, 60, 53.5, 142, 45.7, 146, 35, 141.5, 20, 132, 5, 130, -10.8, 125, -10.8, 95, -8, 72, 12.4, 53, 12.4, 43.6, 20, 38.8, 27.6, 34.4, 31.2, 32.6, 34, 31, 36, 27.2],
  amerika: [61, -127, 61, -60, 48, -52, 20, -58, 5, -34.5, -8, -34.2, -35, -45, -55.9, -60, -55.9, -76, -20, -78, -3, -92, 18, -112, 34, -122, 48, -126.5]
};
for (const reg of ["welt", "europa", "de"]) {
  const P = (POOL[reg] = Object.fromEntries(WAS.map((w) => [w, []]))), hin = (k, n) => { const t = MEHR.tipp[k] && MEHR.tipp[k][n]; return t ? "liegt in: " + t : ""; };
  for (const [n, la, lo, h] of ORTE[reg]) P.orte.push({ a: "ort", q: n, n, la, lo, h, t: hin(reg, n), k: "o" + n });
  for (const [n, la, lo, h, st] of ORTE["v_" + reg]) P.verein.push({ a: "verein", q: n, n: n.includes(st) ? n : n + " (" + st + ")", la, lo, h, t: hin("v_" + reg, n), k: "v" + n });
  for (const x of MEHR[reg]) P[ART[x.a]].push({ ...x, n: x.n || x.q, k: "m" + x.a[0] + x.q });
}
for (const reg in TEIL) POOL[reg] = Object.fromEntries(WAS.map((w) => [w, POOL.welt[w].filter((x) => innen(x.lo, x.la, TEIL[reg]) && !/^Hier (leben die meisten Eisbären)/.test(x.q)).map((x) => ({ ...x, t: x.t2 || x.t }))]));
// Entfernung zum Ziel: Länder und Bundesländer zählen als ganze Fläche, Flüsse als Linie, Gebirge und Meere mit Umkreis. Dazu der nächste Punkt für die Linie auf der Karte.
const ziel = (o, la, lo) => {
  if (!o.p && !o.l) { const d = km(o.la, o.lo, la, lo); return { d: Math.max(0, d - (o.r || 0)), la: o.la, lo: o.lo }; }
  if (o.p && o.p.some((r) => innen(lo, la, r))) return { d: 0, la, lo };
  let best = { d: 1e9, la: o.la, lo: o.lo }; const c = Math.max(0.05, Math.cos(la * RAD));
  for (const r of o.p || o.l) for (let i = o.p ? 0 : 2; i < r.length; i += 2) {
    const j = i ? i - 2 : r.length - 2, u = (v) => { let q = v - lo; if (q > 180) q -= 360; else if (q < -180) q += 360; return q * c; }, ax = u(r[j + 1]), ay = r[j] - la, dx = u(r[i + 1]) - ax, dy = r[i] - r[j], n = dx * dx + dy * dy, t = n && Math.abs(dx) < 90 ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / n)) : 0;
    const x = lo + (ax + t * dx) / c, y = la + ay + t * dy, d = km(la, lo, y, x); if (d < best.d) best = { d, la: y, lo: ((x + 540) % 360) - 180 };
  }
  if (o.r) best.d = Math.max(0, best.d - o.r);   // kleine Zugabe, weil Gebirge und Meere keinen scharfen Rand haben
  return best;
};
// Ranked passt sich dem Rang an (Schnitt beider Spieler): Karten je Spiel und wie oft es schwere Fragen gibt. d = Deutschland, e = Europa, w = Welt
const PLAN = [["ddeddedde", 0], ["dededewde", 0], ["dewdewdew", 0], ["ewdewwdew", 0.2], ["ewwdwewew", 0.45], ["wewwewwew", 0.75]], KART = { d: "de", e: "europa", w: "welt" }, RARTEN = ["orte", "orte", "orte", "land", "land", "natur", "natur", "wissen", "wissen"];
const misch = (l) => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const planFuer = (elo) => { const [p, hart] = PLAN[RANK.info(elo).tier], n = { de: 0, europa: 0, welt: 0 }; for (const c of p) n[KART[c]]++; return { regs: [...p].map((c) => KART[c]), hart, n }; };

module.exports = (io) => {
  const to = (L, ev, d) => { for (const p of L.ps) p.s.emit(ev, d); if (L.tv) { for (const t of L.tvs) t.emit(ev, d); if (ev === "pk:round" || ev === "pk:res" || ev === "pk:end") L.stand = { ev, d, t: Date.now() }; } };
  const da = (L) => L.ps.filter((p) => !p.bot && !p.weg);   // echte Spieler, die gerade verbunden sind
  const humans = (L) => L.ps.filter((p) => !p.bot);
  const pub = (L) => L.ps.map((p) => ({ id: p.s.id, name: p.name, av: p.av, score: p.score, host: p === L.ps[0], bot: !!p.bot, ...(L.tv ? { c: p.c, weg: !!p.weg, neu: !!p.neu } : {}), ...(L.team ? { t: p.t, best: p.best || 0 } : {}) }));
  const sync = (L) => to(L, "pk:lobby", stand(L)), stand = (L) => ({ ...(L.tv ? { tv: L.tvs.size > 0, max: TVP } : {}), mode: L.mode, code: L.code, phase: L.phase, players: pub(L), rounds: L.rounds, time: L.time, reg: L.reg, art: L.art, own: L.own, was: L.was, bek: L.bek, th: L.th, team: !!L.team }), maxP = (L) => (L.tv ? TVP : MAXP);
  const later = (L, ms, fn) => { clearTimeout(L.timer); L.timer = setTimeout(() => { try { fn(); } catch (e) { console.log("[RUNDE]", e.message); } }, ms); };
  const clearBots = (L) => { L.bt.forEach(clearTimeout); L.bt = []; };
  // Team gegen Team (nur Karten-Pin): p.t = 0 rot, 1 blau. Pro Runde zählt der beste Pin im Team, L.ts sind die Punkte der Teams.
  const TN = ["Team Rot", "Team Blau"], TMAX = 4, inT = (L, t) => L.ps.filter((p) => p.t === t), klein = (L) => (inT(L, 0).length <= inT(L, 1).length ? 0 : 1);
  const teams = (L) => { for (const p of L.ps) p.t = undefined; for (const p of L.ps) p.t = klein(L); };
  const neuBot = (L) => { const used = new Set(L.ps.map((p) => p.name)), b = BOTN.find((q) => !used.has(q[0])) || ["Bot" + (++L.bn || (L.bn = 1)), "p.cowboy"]; return { s: { id: "bot-" + L.code + "-" + b[0], emit() {} }, name: b[0], av: b[1], score: 0, dran: 0, a: null, ok: false, bot: true, best: 0 }; };
  const mate = (L, p) => { if (L.team && p.a) for (const q of L.ps) if (q !== p && q.t === p.t) q.s.emit("pk:mate", { id: p.s.id, la: p.a[0], lo: p.a[1], ok: p.ok }); };   // den Pin sieht nur das eigene Team
  const must = (L) => (L.mode === "wer" ? 2 : 1);

  function leave(s) {
    const q = suche.findIndex((x) => x.s === s); if (q >= 0) aktiv.delete(suche.splice(q, 1)[0].u);
    const L = s.pk; if (!L) return; s.pk = null;
    if (L.rang) { if (L.phase !== "end") finish(L, "Dein Gegner hat das Spiel verlassen.", L.duo.findIndex((p) => p.s === s)); L.ps = L.ps.filter((p) => p.s !== s); if (!L.ps.length) lobbies.delete(L.code); return; }
    const p = L.ps.find((q) => q.s === s); if (p) raus(L, p);
  }
  function raus(L, was) {
    const i = L.ps.indexOf(was); if (i < 0) return; L.ps.splice(i, 1); clearTimeout(was.wt);
    if (!humans(L).length) { clearTimeout(L.timer); clearBots(L); if (!L.tv || !L.tvs.size) { lobbies.delete(L.code); return; } L.ps = []; L.phase = "lobby"; L.cur = L.about = L.stand = null; return sync(L); }   // am Fernseher bleibt die leere Lobby mit demselben Code stehen
    if (L.phase === "lobby") return sync(L);
    if (L.team && L.phase !== "end") {   // ein Bot übernimmt den Platz, damit das Team nicht zu klein wird
      const b = Object.assign(neuBot(L), { c: was.c, t: was.t, score: was.score, best: was.best, a: was.a, ok: L.phase === "play" && !!was.a }); L.ps.push(b);
      to(L, "pk:left", { name: was.name, bot: b.name, players: pub(L) });
      if (L.phase === "play") { mate(L, b); if (!b.ok) { const o = L.cur; L.bt.push(setTimeout(() => botPin(L, b, o), 600 + Math.random() * 1500)); } check(L); }
      return;
    }
    to(L, "pk:left", { name: was.name, players: pub(L) });
    if (L.phase === "end") return;
    if (L.ps.length < must(L)) return finish(L, "Es sind zu wenige Spieler übrig.");
    if (L.phase === "play") { if (L.about === was) next(L); else check(L); }   // Hauptperson weg: neue Frage
  }
  // ---------- Fernseher-Modus: Der Fernseher zeigt alles groß, die Handys sind die Fernbedienung ----------
  const farbe = (L) => { let c = 0; while (L.ps.some((p) => p.c === c)) c++; return c; };
  const wer = (L) => (L.phase === "lobby" ? sync(L) : to(L, "pk:wer", { players: pub(L) }));
  // Handy kurz weg (Bildschirm aus, Funkloch): Der Platz bleibt 2 Minuten frei, das Spiel läuft weiter
  function pause(L, p) {
    p.weg = true; if (L.ps[0] === p && da(L).length) { p.chef = true; L.ps.splice(0, 1); const i = L.ps.findIndex((q) => !q.bot && !q.weg); L.ps.unshift(L.ps.splice(i, 1)[0]); L.ps.splice(1, 0, p); }   // jemand anderes steuert so lange
    clearTimeout(p.wt); p.wt = setTimeout(() => { try { raus(L, p); } catch (e) { console.log("[RUNDE]", e.message); } }, TVWEG); wer(L); check(L);
  }
  // Neue Verbindung, gleicher Spieler: Kennung überall austauschen und den aktuellen Stand schicken
  function zurueck(L, p, s) {
    const a = p.s.id, n = s.id, um = (o) => JSON.parse(JSON.stringify(o).split(a).join(n)); if (p.s.pk === L) p.s.pk = null;
    clearTimeout(p.wt); p.s = s; p.weg = false; s.pk = L; for (const q of L.ps) if (q.a === a) q.a = n;
    if (L.cur && L.cur.ids) L.cur.ids = L.cur.ids.map((x) => (x === a ? n : x)); if (L.stand) L.stand.d = um(L.stand.d);
    if (p.chef || L.ps[0].weg) { p.chef = false; L.ps.splice(L.ps.indexOf(p), 1); L.ps.unshift(p); }
    for (const q of L.ps) if (q !== p) q.s.emit("pk:id", { alt: a, neu: n, players: pub(L) }); for (const t of L.tvs) t.emit("pk:id", { alt: a, neu: n, players: pub(L) });
    s.emit("pk:key", { code: L.code, key: p.key }); if (L.phase === "lobby") return sync(L); nach(L, s, p); wer(L);
  }
  // Aktuellen Stand an jemanden schicken, der (wieder) dazukommt
  function nach(L, s, p) {
    const z = L.stand; s.emit("pk:lobby", stand(L)); if (p && p.neu) return s.emit("pk:warte", {}); if (!z) return; const rest = z.d.ms ? Math.max(500, (L.phase === "play" ? L.ende : z.t + z.d.ms) - Date.now()) : 0;
    s.emit(z.ev, { ...z.d, ...(rest ? { ms: rest } : {}), players: pub(L), spaet: true }); if (L.phase !== "play") return;
    if (L.tippDa) s.emit("pk:tipp", { t: L.cur.t }); if (p && p.a != null) s.emit("pk:du", { a: p.a, ok: p.ok }); s.emit("pk:done", { ids: L.ps.filter((q) => q.ok && !q.neu).map((q) => q.s.id) });
  }
  const tvWeg = (s) => { const L = s.tvl; if (!L) return; s.tvl = null; L.tvs.delete(s); if (L.tvs.size) return; if (humans(L).length) return to(L, "pk:tvda", { da: false }); setTimeout(() => { if (!L.tvs.size && !humans(L).length) { clearTimeout(L.timer); lobbies.delete(L.code); } }, Math.min(TVWEG, 60000)).unref(); };

  // Gegner für Ranked: erst ähnliche Wertung, der Bereich wächst schnell, nach 20 Sekunden passt jeder (noch wenige Spieler)
  function paare() {
    const now = Date.now();
    for (let i = 0; i < suche.length; i++) for (let j = i + 1; j < suche.length; j++) {
      const a = suche[i], b = suche[j], warte = Math.max(now - a.t0, now - b.t0), weit = warte > 20000 ? Infinity : 200 + 100 * Math.floor(warte / 2000);
      if (a.u === b.u || !a.s.connected || !b.s.connected || Math.abs(RP.eloOf(RP.get(a.u)) - RP.eloOf(RP.get(b.u))) > weit) continue;
      suche.splice(j, 1); suche.splice(i, 1);
      const L = { mode: "pin", code: newCode(), ps: [a, b], duo: [a, b], phase: "start", rounds: RR, time: 20, reg: "welt", art: "mix", own: [], was: "mix", bek: true, plan: planFuer((RP.eloOf(RP.get(a.u)) + RP.eloOf(RP.get(b.u))) / 2), arten: misch(RARTEN), th: [], used: new Set(), bt: [], round: 0, timer: null, rang: true };
      lobbies.set(L.code, L); for (const p of L.ps) p.s.pk = L;
      for (const [p, o] of [[a, b], [b, a]]) p.s.emit("pk:match", { name: o.name, av: o.av, rk: RP.view(o.u), n: RR, plan: L.plan.n });
      L.nah = []; later(L, START, () => next(L)); return paare();
    }
  }
  setInterval(paare, 2000).unref();
  // Welche Fragen kommen infrage? „Gemischt“ nimmt alle Arten, „bekannt“ lässt die schwierigen weg.
  const auswahl = (L) => {
    let w = L.was, leicht = L.bek; if (L.rang) { w = L.arten[(L.round - 1) % L.arten.length]; leicht = Math.random() >= L.plan.hart; }
    else if (w === "mix") { const z = Math.random(); w = z < 0.34 ? "orte" : z < 0.53 ? "land" : z < 0.72 ? "natur" : z < 0.94 ? "wissen" : "verein"; }
    const l = POOL[L.reg][w]; const k = leicht ? l.filter((o) => !o.h) : l; return k.length >= 12 ? k : l.length >= 12 ? l : POOL[L.reg].orte;   // kleine Auswahl (z. B. Vereine in Afrika): lieber mehr als dauernd dasselbe
  };
  const thema = (L, l) => (L.th.length ? l.filter((x) => L.th.includes(x.k)) : l);
  function next(L) {
    clearTimeout(L.timer); clearBots(L); L.tippDa = false; L.ende = Date.now() + (TIME || L.time * 1000);
    if (L.round >= L.rounds) return finish(L);
    L.round++; L.phase = "play"; L.about = null; L.cur = null;
    for (const p of L.ps) { p.a = null; p.ok = p.weiter = p.neu = false; }
    const ms = TIME || L.time * 1000, base = { mode: L.mode, n: L.round, total: L.rounds, ms, players: pub(L), ...(L.tv ? { tv: L.tvs.size > 0 } : {}), ...(L.team ? { team: true, ts: L.ts } : {}) };
    if (L.mode === "pin") {
      if (L.rang) L.reg = L.plan.regs[L.round - 1];
      const o = L.cur = zieh(L, auswahl(L), (x) => x.k, (x) => !L.nah.some((n) => km(n.la, n.lo, x.la, x.lo) < NAH[L.reg])); L.nah.push(o);
      to(L, "pk:round", { ...base, reg: L.reg, q: o.q, art: o.a, verein: o.a === "verein", rang: !!L.rang, k: o.k, tipp: !!o.t });
      L.ende = Date.now() + ms; L.eil = L.tippDa = false;
      if (o.t) L.bt.push(setTimeout(() => tipp(L, o), ms > EIL ? ms - EIL : ms / 2));   // Tipp in den letzten 5 Sekunden, aber nur, wenn bis dahin noch keiner festgelegt hat
      for (const b of L.ps.filter((p) => p.bot)) L.bt.push(setTimeout(() => botPin(L, b, o), ms * (0.2 + Math.random() * 0.6)));
    } else {
      const eher = L.art === "eher" || L.art === "mix" && L.ps.length > 2 && L.round % 2 === 0;
      if (eher) {
        const own = L.own.filter((q) => !L.used.has("o" + q)), q = own.length ? own[0] : zieh(L, thema(L, EHER), (x) => "e" + x.q).q; if (own.length) L.used.add("o" + q);
        L.cur = { q, ids: L.ps.map((p) => p.s.id) }; to(L, "pk:round", { ...base, art: "eher", q, k: "e" + q });
      } else {
        const hs = L.tv && da(L).length ? da(L) : humans(L), wenig = Math.min(...hs.map((p) => p.dran)), l = hs.filter((p) => p.dran === wenig); L.about = l[Math.floor(Math.random() * l.length)]; L.about.dran++;   // alle kommen gleich oft dran
        L.cur = zieh(L, thema(L, UEBER), (x) => "u" + x.q); to(L, "pk:round", { ...base, art: "ueber", q: L.cur.q, opts: L.cur.o, about: L.about.s.id, k: "u" + L.cur.q });
      }
      // Bots raten bzw. stimmen ab. Beim Abstimmen schließen sie sich manchmal einer Stimme an, damit Mehrheiten entstehen.
      for (const b of L.ps.filter((p) => p.bot)) L.bt.push(setTimeout(() => {
        if (L.phase !== "play") return;
        if (L.about) b.a = Math.floor(Math.random() * L.cur.o.length);
        else { const da = L.ps.map((p) => p.a).filter((a) => a && L.ps.some((p) => p.s.id === a)), l = da.length && Math.random() < 0.45 ? da : L.ps.map((p) => p.s.id); b.a = l[Math.floor(Math.random() * l.length)]; }
        b.ok = true; check(L);
      }, Math.min(ms * 0.7, 2000 + Math.random() * 6000)));
    }
    later(L, ms + SLACK, () => solve(L));
  }
  const tipp = (L, o) => { if (L.phase !== "play" || L.cur !== o || L.tippDa || !o.t) return; L.tippDa = true; to(L, "pk:tipp", { t: o.t }); };
  const botPin = (L, b, o) => { if (L.phase !== "play" || L.cur !== o || b.ok) return; const r = WEITE[L.reg] * (0.05 + Math.random() ** 2 * 1.5) / 111, w = Math.random() * 7; b.a = [Math.max(-56, Math.min(80, o.la + r * Math.sin(w))), Math.max(-179, Math.min(179, o.lo + r * Math.cos(w)))]; b.ok = true; mate(L, b); check(L); };
  // Karten-Pin: Sobald der erste echte Spieler festgelegt hat, bleiben den anderen noch 5 Sekunden (einen Tipp gibt es dann nicht mehr)
  // Im Team startet das erst, wenn alle echten Spieler eines Teams fertig sind, sonst könnte man sich nicht absprechen.
  const eile = (L, p) => {
    if (L.team && !inT(L, p.t).every((q) => q.ok || q.bot)) return;
    if (L.phase !== "play" || L.eil || L.ende - Date.now() <= EIL || L.ps.every((q) => q.ok || q.weg)) return;
    L.eil = true; const o = L.cur; clearBots(L); L.ende = Date.now() + EIL; to(L, "pk:eil", { ms: EIL, id: p.s.id, name: L.team ? TN[p.t] : p.name }); later(L, EIL + SLACK, () => solve(L));
    const allein = humans(L).every((q) => q.ok); for (const b of L.ps.filter((q) => q.bot && !q.ok)) L.bt.push(setTimeout(() => botPin(L, b, o), allein ? 300 + Math.random() * 900 : EIL * (0.2 + Math.random() * 0.6)));
  };
  const check = (L) => { if (L.phase !== "play") return; if (L.ps.every((p) => p.ok || p.weg && da(L).length)) return solve(L); to(L, "pk:done", { ids: L.ps.filter((p) => p.ok && !p.neu).map((p) => p.s.id) }); };
  function solve(L) {
    if (L.phase !== "play") return; clearTimeout(L.timer); clearBots(L);
    const gain = new Map(L.ps.map((p) => [p, 0])), out = { mode: L.mode, last: L.round >= L.rounds, ms: L.tv && L.tvs.size ? TVRES : RES }, mit = L.ps.filter((p) => !p.neu);
    if (L.mode === "pin") {
      const o = L.cur; out.reg = L.reg; out.rang = !!L.rang; out.ort = { name: o.n, frage: o.n !== o.q && o.a === "wissen" ? o.q : "", art: o.a, la: o.la, lo: o.lo, r: o.r || 0, p: o.p, l: o.l };
      out.pins = mit.map((p) => { const d = p.a ? ziel(o, p.a[0], p.a[1]) : null; if (d) gain.set(p, punkte(d.d, L.reg)); return { id: p.s.id, la: p.a && p.a[0], lo: p.a && p.a[1], za: d && d.la, zo: d && d.lo, km: d ? Math.round(d.d) : null }; });
    } else if (L.about) {
      const r = L.about.a; out.art = "ueber"; out.about = L.about.s.id; out.q = L.cur.q; out.opts = L.cur.o; out.right = r; out.picks = mit.map((p) => ({ id: p.s.id, a: p.a }));
      if (r != null) { const good = L.ps.filter((p) => p !== L.about && p.a === r); for (const p of good) gain.set(p, 100); gain.set(L.about, good.length * 25); }
    } else {
      const n = new Map(); for (const p of L.ps) if (p.a) n.set(p.a, (n.get(p.a) || 0) + 1);
      const top = Math.max(0, ...n.values()); out.art = "eher"; out.q = L.cur.q; out.win = top > 1 ? [...n].filter(([, v]) => v === top).map(([id]) => id) : []; out.picks = mit.map((p) => ({ id: p.s.id, a: p.a }));
      for (const p of L.ps) if (p.a && out.win.includes(p.a)) gain.set(p, 100);
    }
    for (const p of L.ps) { p.score += gain.get(p); if (p.pts) p.pts.push(gain.get(p)); }
    if (L.team) {
      const g = [0, 1].map((t) => Math.max(0, ...inT(L, t).map((p) => gain.get(p)))); g.forEach((x, t) => { L.ts[t] += x; });
      const best = L.ps.filter((p) => gain.get(p) > 0 && gain.get(p) === g[p.t]); for (const p of best) p.best = (p.best || 0) + 1;
      out.team = { g, ts: L.ts, best: best.map((p) => p.s.id) };
    }
    L.phase = "res"; out.gain = Object.fromEntries([...gain].map(([p, g]) => [p.s.id, g])); out.players = pub(L);
    to(L, "pk:res", out); later(L, out.ms, () => next(L));
  }
  function finish(L, why, weg = -1) {
    clearTimeout(L.timer); clearBots(L); L.phase = "end";
    if (L.rang) {
      const { w, out } = RP.result(L.duo[0].u, L.duo[1].u, L.duo.map((p) => p.pts), L.rounds, weg);
      L.duo.forEach((p, i) => { aktiv.delete(p.u); if (i !== weg) p.s.emit("pk:end", { mode: "pin", rang: true, win: w < 0 ? null : w === i, me: p.score, opp: L.duo[1 - i].score, gegner: L.duo[1 - i].name, why: why || "", rk: out[i] }); });
      return;
    }
    const l = pub(L).sort((a, b) => b.score - a.score), top = l[0] ? l[0].score : 0;
    if (L.team) { const w = L.ts[0] === L.ts[1] ? -1 : L.ts[0] > L.ts[1] ? 0 : 1; return to(L, "pk:end", { mode: L.mode, team: { ts: L.ts, w, n: L.round }, players: l, winners: l.filter((p) => w < 0 || p.t === w).map((p) => p.id), why: why || "" }); }
    to(L, "pk:end", { mode: L.mode, players: l, winners: l.filter((p) => p.score === top).map((p) => p.id), why: why || "" });
  }

  io.on("connection", (s) => {
    const guard = (fn) => (m) => { try { fn(m && typeof m === "object" ? m : {}); } catch (e) { console.log("[RUNDE]", e.message); } };
    const who = (m) => ({ s, name: clean(m.name, 14) || "Spieler", av: clean(m.av, 40) || "p.cowboy", score: 0, dran: 0, a: null, ok: false, seen: seen(m.seen) });
    const me = () => { const L = s.pk, p = L && L.ps.find((x) => x.s === s); return p ? { L, p } : null; };
    const hostIn = (...ph) => { const x = me(); return x && x.L.ps[0].s === s && ph.includes(x.L.phase) ? x.L : null; };
    s.on("pk:create", guard((m) => {
      const mode = m.mode === "wer" ? "wer" : "pin"; leave(s);
      const L = { mode, code: newCode(), ps: [who(m)], phase: "lobby", rounds: mode === "pin" ? 5 : 10, time: mode === "pin" ? 20 : 30, reg: "welt", art: "mix", own: [], was: "mix", bek: true, th: [], used: new Set(), bt: [], round: 0, timer: null, team: mode === "pin" && m.team === true };
      if (L.team) teams(L); lobbies.set(L.code, L); s.pk = L; sync(L);
    }));
    s.on("pk:join", guard((m) => {
      const c = clean(m.code, 4).toUpperCase(), L = lobbies.get(c);
      if (!L && m.nur) return s.emit("pk:ohne");
      if (!L) return s.emit("pk:err", LG.noCode(LANG, c, "Diese Lobby gibt es nicht (mehr)."));
      if (s.pk === L) return sync(L);
      if (LG.sperre(L, s)) return s.emit("pk:err", LG.sperre(L, s));
      if (L.tv) { const alt = m.key && L.ps.find((p) => p.key && p.key === m.key); if (alt) { leave(s); return zurueck(L, alt, s); } if (m.nur) return s.emit("pk:ohne"); }
      const mitten = L.phase !== "lobby"; if (mitten && (!L.tv || L.team)) return s.emit("pk:err", "Das Spiel läuft schon. Warte, bis es zu Ende ist.");
      // im Team ersetzt ein echter Spieler immer einen Bot, am liebsten dort, wo die wenigsten echten Spieler sind
      let platz; if (L.team) { const hs = [0, 1].map((t) => inT(L, t).filter((p) => !p.bot).length), bs = L.ps.filter((p) => p.bot).sort((a, b) => hs[a.t] - hs[b.t]); if (bs.length) { platz = bs[0].t; L.ps.splice(L.ps.indexOf(bs[0]), 1); } }
      else if (!mitten && L.ps.length >= maxP(L) && L.ps[L.ps.length - 1].bot) L.ps.pop();
      if (L.ps.length >= maxP(L)) return s.emit("pk:err", "Die Lobby ist voll (höchstens " + maxP(L) + " Spieler).");
      leave(s); const neu = who(m); if (L.team) neu.t = platz ?? klein(L); if (L.tv) { neu.c = farbe(L); neu.key = geheim(); }
      if (!da(L).length) L.ps.unshift(neu); else L.ps.splice(humans(L).length, 0, neu); s.pk = L; if (L.tv) s.emit("pk:key", { code: L.code, key: neu.key });
      if (!mitten) return sync(L); neu.neu = neu.ok = true; neu.dran = Math.max(0, ...humans(L).map((p) => p.dran)) ; nach(L, s, neu); wer(L);
    }));
    // Der Fernseher öffnet eine leere Lobby und zeigt den QR-Code. Mit Schlüssel kommt er nach einer Unterbrechung zurück.
    s.on("tv:neu", guard((m) => {
      if (s.tvl) return; const alt = lobbies.get(clean(m.code, 4).toUpperCase());
      if (alt && alt.tv && m.key && alt.tvk === m.key) { const neu = !alt.tvs.size; alt.tvs.add(s); s.tvl = alt; s.emit("tv:da", { code: alt.code, key: alt.tvk }); if (neu) to(alt, "pk:tvda", { da: true }); const B = {}; for (const p of alt.ps) if (p.s.pic) B[p.s.id] = p.s.pic; s.emit("pics", B); if (alt.phase === "lobby") return sync(alt); return nach(alt, s); }
      if (lobbies.size > 3000) return; leave(s);
      const L = { mode: "pin", code: newCode(), ps: [], phase: "lobby", rounds: 5, time: 20, reg: "welt", art: "mix", own: [], was: "mix", bek: true, th: [], used: new Set(), bt: [], round: 0, timer: null, team: false, tv: true, tvk: geheim(), tvs: new Set([s]), stand: null };
      lobbies.set(L.code, L); s.tvl = L; s.emit("tv:da", { code: L.code, key: L.tvk }); sync(L);
    }));
    s.on("pk:set", guard((m) => {
      const L = hostIn("lobby"); if (!L) return;
      if (L.tv && (m.mode === "pin" || m.mode === "wer") && m.mode !== L.mode) { L.mode = m.mode; L.rounds = m.mode === "pin" ? 5 : 10; L.time = m.mode === "pin" ? 20 : 30; L.team = false; for (const p of L.ps) p.t = undefined; return sync(L); }   // am Fernseher bleibt der Code beim Wechsel gleich
      if ([5, 10, 15].includes(m.rounds)) L.rounds = m.rounds;
      if ([15, 20, 30, 45].includes(m.time)) L.time = m.time;
      if (Object.hasOwn(WEITE, String(m.reg))) L.reg = m.reg;
      if (["mix", "ueber", "eher"].includes(m.art)) L.art = m.art;
      if (m.was === "mix" || WAS.includes(m.was)) L.was = m.was;
      if (typeof m.bek === "boolean") L.bek = m.bek;
      if (typeof m.team === "boolean" && L.mode === "pin" && m.team !== !!L.team) { L.team = m.team; if (L.team) teams(L); else for (const p of L.ps) p.t = undefined; }
      if (Array.isArray(m.th)) { L.th = [...new Set(m.th)].filter((t) => TH.has(t)); if (L.th.length === TH.size) L.th = []; }
      sync(L);
    }));
    s.on("pk:own", guard((m) => {   // eigene „Wer würde am ehesten“-Fragen
      const L = hostIn("lobby"); if (!L || L.mode !== "wer") return;
      if (Number.isInteger(m.del)) { L.own.splice(m.del, 1); return sync(L); }
      let q = clean(m.q, 90).replace(/\s+/g, " "); if (q.length < 6) return s.emit("pk:err", "Die Frage ist zu kurz.");
      if (!/^wer\b/i.test(q)) q = "Wer würde am ehesten " + q; if (!/\?$/.test(q)) q += "?";
      if (L.own.includes(q)) return s.emit("pk:err", "Die Frage gibt es schon."); if (L.own.length >= 15) return s.emit("pk:err", "Höchstens 15 eigene Fragen.");
      L.own.push(q); if (L.art === "ueber") L.art = "mix"; sync(L);
    }));
    s.on("pk:kick", guard((m) => { const L = s.pk, p = L && L.tv && L.phase === "lobby" && L.ps[0].s === s && L.ps.find((q) => q.weg && q.s.id === m.id); if (p) return raus(L, p); LG.kick(L, s, m.id, leave, sync); }));
    s.on("pk:bots", guard((m) => {
      const L = hostIn("lobby"); if (!L) return;
      if (m.act === "clear") L.ps = humans(L);
      else { const want = m.act === "add" ? L.ps.length + 1 : Math.max(4, L.ps.length);
        while (L.ps.length < Math.min(want, maxP(L))) { const b = neuBot(L); if (L.tv) b.c = farbe(L); if (L.team) b.t = klein(L); L.ps.push(b); } }
      sync(L);
    }));
    // Team wechseln: jeder für sich selbst, der Gastgeber für alle; auslosen darf nur der Gastgeber
    s.on("pk:team", guard((m) => {
      const x = me(); if (!x || x.L.phase !== "lobby" || !x.L.team) return; const { L } = x, host = L.ps[0].s === s;
      if (m.los) { if (!host) return; const l = misch(L.ps); for (const p of L.ps) p.t = undefined; for (const p of l) p.t = klein(L); return sync(L); }
      const p = m.id == null ? x.p : L.ps.find((q) => q.s.id === m.id); if (!p || p !== x.p && !host || m.t !== 0 && m.t !== 1 || p.t === m.t) return;
      if (inT(L, m.t).length >= TMAX) { const b = inT(L, m.t).find((q) => q.bot); if (!b) return s.emit("pk:err", TN[m.t] + " ist voll."); b.t = p.t; }   // volles Team: mit einem Bot tauschen
      p.t = m.t; sync(L);
    }));
    s.on("pk:start", guard(() => {
      const L = hostIn("lobby"); if (!L) return;
      if (L.mode === "wer" && L.ps.length < (L.art === "eher" ? 3 : 2)) return s.emit("pk:err", L.art === "eher" ? "Dafür braucht ihr mindestens 3 Spieler." : "Dafür braucht ihr mindestens 2 Spieler.");
      if (L.team) { L.ts = [0, 0]; const n = Math.max(2, inT(L, 0).length, inT(L, 1).length); for (const t of [0, 1]) while (inT(L, t).length < n) { const b = neuBot(L); b.t = t; if (L.tv) b.c = farbe(L); L.ps.push(b); } }   // Bots füllen auf: gleich große Teams, mindestens 2 gegen 2
      L.round = 0; L.nah = []; for (const p of L.ps) { p.score = 0; p.dran = 0; p.best = 0; } next(L);
    }));
    // Antwort: pin = [Breite, Länge], kann bis „fertig“ verschoben werden; wer = Nummer der Antwort oder Kennung des Mitspielers
    s.on("pk:ans", guard((m) => {
      const x = me(); if (!x || x.L.phase !== "play" || x.p.ok) return; const { L, p } = x;
      if (L.mode === "pin") {
        if (Number.isFinite(m.la) && Number.isFinite(m.lo) && Math.abs(m.la) <= 90 && Math.abs(m.lo) <= 180) p.a = [m.la, m.lo];
        p.ok = !!m.ok && !!p.a; mate(L, p); if (!p.ok) return;
      } else if (L.about) { if (!Number.isInteger(m.a) || !L.cur.o[m.a]) return; p.a = m.a; }
      else { if (!L.cur.ids.includes(m.a) || !L.ps.some((q) => q.s.id === m.a)) return; p.a = m.a; }
      p.ok = true; check(L); if (L.mode === "pin") eile(L, p);
    }));
    // Ranked: Gegnersuche, nur mit Konto
    const konto = async (m) => { await RP.db.ready; return readToken(m && typeof m === "object" ? m.token : ""); };
    s.on("pk:rstat", async (m) => { try { const u = await konto(m); s.emit("pk:rstat", { acc: !!u, me: u ? RP.view(u) : null, board: RP.board(), warten: suche.length, plan: planFuer(RP.eloOf(u ? RP.get(u) : null)).n }); } catch (e) { console.log("[RUNDE]", e.message); } });
    s.on("pk:rang", async (m) => {
      try {
        const u = await konto(m); if (!u) return s.emit("pk:err", "Ranked geht nur mit Konto. Bitte melde dich an.");
        leave(s); if (!s.connected) return;
        if (aktiv.has(u)) return s.emit("pk:err", "Du suchst oder spielst schon in einem anderen Fenster.");
        const p = { ...who(m), u, pts: [], t0: Date.now() }; RP.ensure(u, p.name, p.av); aktiv.add(u); suche.push(p);
        s.emit("pk:wait", { me: RP.view(u) }); paare();
      } catch (e) { console.log("[RUNDE]", e.message); }
    });
    s.on("pk:skip", guard(() => {   // Weiter: in der Lobby der Gastgeber, in Ranked erst, wenn beide gedrückt haben
      const x = me(); if (!x || x.L.phase !== "res") return; const { L, p } = x;
      if (!L.rang) { if (L.ps[0].s === s) next(L); return; }
      p.weiter = true; if (L.ps.every((q) => q.weiter)) return next(L); to(L, "pk:weiter", { id: s.id, name: p.name });
    }));
    s.on("pk:again", guard(() => { const L = hostIn("end"); if (!L || L.rang) return; L.phase = "lobby"; for (const p of L.ps) p.score = 0; sync(L); }));
    s.on("pk:inv", guard((m) => {
      const x = me(); if (!x || x.L.phase !== "lobby" || !s.fid || !FID.test(String(m.to))) return;
      for (const n of LG.ios) for (const [, t] of n.sockets.sockets) if (t.fid === m.to && t.friends && t.friends.has(s.fid) && !t.rm && !t.noreq && !t.bl && !t.sl && !t.pk) t.emit("pk:inv", { name: x.p.name, code: x.L.code, mode: x.L.mode, titel: NAME[x.L.mode], lang: LANG });
    }));
    for (const ev of ["create", "join", "pub", "bd:create", "bd:join", "sl:create", "sl:join", "du:create", "du:join", "du:find", "du:bot"]) s.on(ev, () => leave(s));   // nie in zwei Lobbys gleichzeitig
    s.on("pk:leave", () => leave(s)); s.on("disconnect", () => { tvWeg(s); const x = me(); if (x && x.L.tv) { s.pk = null; return pause(x.L, x.p); } leave(s); });
  });
};
module.exports._test = { km, punkte, ziel, POOL, planFuer };
