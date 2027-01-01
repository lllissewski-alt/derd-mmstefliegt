// Platz freihalten in jedem Modus: Handy gesperrt, Funkloch oder Seite neu geladen ist kein Problem.
// Jeder Spieler bekommt einen geheimen Schlüssel (wd:key), der nur in seinem Browser liegt. Damit kommt er mit „Zurück“ (wd) genau auf seinen Platz.
const crypto = require("crypto");
const HALT = +process.env.TV_WEG || 120000;   // so lange bleibt der Platz frei
const P = new Map(), RM = Object.create(null);   // Schlüssel -> { k, lang, da, hin, raus }, Sprache -> Prüfung fürs Hauptspiel
// Ereignisse, mit denen ein neues Bild anfängt: Was davor kam, braucht jemand, der dazukommt, nicht mehr
const NEU = new Set(["pk:round", "pk:res", "pk:end", "bd:start", "bd:board", "bd:dd", "bd:q", "bd:end", "sl:draw", "sl:round", "sl:vote", "sl:res", "sl:end", "round", "q", "vote", "result", "tie", "tiebreak", "perfect", "final", "end", "sv:q", "sv:end", "tr:q", "dq:q", "dq:end", "du:match", "du:end"]);
const LOBBY = { "pk:lobby": (d) => d.phase === "lobby", "bd:lobby": (d) => d.phase === "lobby", "sl:lobby": (d) => d.phase === "lobby", room: (d) => !d.on }, FLUECHTIG = new Set(["react", "ackreq", "zn", "zwart", "pics", "tv:id", "tv:wer", "count"]);
const obj = (d) => d && typeof d === "object" && !Array.isArray(d);

// Merkt sich, was gerade zu sehen ist, und schickt es jemandem, der (wieder) dazukommt
class Merk {
  constructor() { this.log = []; this.stand = null; }
  send(ev, d) { return this.merke(ev, d); }
  merke(ev, d) {   // true = die Gruppe ist wieder in der Lobby
    if (FLUECHTIG.has(ev)) return false;
    if (LOBBY[ev]) { this.stand = { ev, d }; if (!LOBBY[ev](d)) return false; this.log = []; return true; }
    if (NEU.has(ev)) this.log = []; this.log.push({ ev, d, t: Date.now() }); if (this.log.length > 60) this.log.splice(1, 1); return false;
  }
  zeig(s, raum = true, schon = false) {   // schon = das Ergebnis hat er schon gesehen (keine doppelten Punkte fürs Profil)
    if (raum && this.stand) s.emit(this.stand.ev, this.stand.d);
    for (const { ev, d, t } of this.log) s.emit(ev, obj(d) ? { ...d, ...(d.ms ? { ms: Math.max(400, d.ms - (Date.now() - t)) } : {}), spaet: true, ...(schon && /:end$/.test(ev) ? { schon: true } : {}) } : d);
  }
  um(alt, neu) { const u = (o) => JSON.parse(JSON.stringify(o).split(alt).join(neu)); this.log = this.log.map((x) => ({ ...x, d: x.d === undefined ? x.d : u(x.d) })); if (this.stand) this.stand.d = u(this.stand.d); }
}

// Spieler p bekommt seinen Schlüssel. i = { k, lang, code, m, da(): gibt es den Platz noch?, hin(s): setz ihn wieder hin, raus(): Platz aufgeben }
function geben(s, p, i) { if (!p.wk) p.wk = crypto.randomBytes(9).toString("hex"); P.set(p.wk, i); s.emit("wd:key", { k: i.k, code: i.code || "", m: i.m || "", key: p.wk }); }
const gut = (e) => { try { return !!e && (e.um ? Date.now() - e.t < 6e5 : e.da()); } catch (x) { return false; } };
// Die Gruppe ist in einen anderen Modus gewechselt, während jemand kurz weg war: Er kommt in der neuen Lobby dazu
const umzug = (keys, to, code) => { for (const k of keys) { const e = P.get(k); if (e) P.set(k, { lang: e.lang, um: { to, code }, t: Date.now() }); } };
setInterval(() => { for (const [k, e] of P) if (!gut(e)) P.delete(k); }, 60000).unref();

function attach(io, lang) {
  io.on("connection", (s) => {
    const guard = (fn) => (m) => { try { fn(obj(m) ? m : {}); } catch (e) { console.log("[PLATZ]", e.message); s.emit("wd:weg", {}); } };
    s.on("wd", guard((m) => {
      const e = P.get(String(m.key)); if (!e || e.lang !== lang || !gut(e)) return s.emit("wd:weg", {});
      if (e.um) { P.delete(String(m.key)); return s.emit("wd:um", e.um); }
      e.hin(s);
    }));
    // Startseite: Gibt es den Platz noch? Nur dann zeigt sie den Knopf.
    s.on("wd:gibts", guard((m) => { const ok = m.k === "rm" ? !!RM[m.ns] && RM[m.ns](String(m.code), m.pid) : gut(P.get(String(m.key))); s.emit("wd:gibts", { id: String(m.key || m.code).slice(0, 40), ok }); }));
    s.on("wd:nein", guard((m) => { const k = String(m.key), e = P.get(k); if (!e) return; P.delete(k); if (!e.um && gut(e)) e.raus(); }));   // etwas anderes angefangen: Platz sofort freigeben
  });
}
// Alte Verbindung desselben Spielers (zweites Fenster) abmelden
const ersetzt = (alt, neu) => { if (alt && alt !== neu && alt.connected) alt.emit("wd:weg", { woanders: true }); };
module.exports = { HALT, Merk, geben, umzug, attach, ersetzt, RM, _test: { P } };
