// Großer Bildschirm (Fernseher): Eine „Bühne“ hat einen festen Code (QR-Code). Sie zeigt immer das Spiel, in dem die Gruppe gerade ist.
// Der Code bleibt gleich, auch wenn der Modus wechselt. Die Handys sind nur die Fernbedienung und dürfen kurz weg sein (Bildschirm aus, Seite neu geladen).
const LG = require("./sprachen"), crypto = require("crypto");
const WEG = +process.env.TV_WEG || 120000, ABC = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", KEY = /^[a-f0-9]{18}$/;
const B = new Map(), W = new Map(), M = {};   // Code -> Bühne, Wunsch (Übertragen vom Handy) -> Bühne, Modus -> Anschluss
LG.regCodes("de", (c) => B.has(c), "tv");
const geheim = () => crypto.randomBytes(9).toString("hex"), code = () => { let c; do c = Array.from({ length: 4 }, () => ABC[Math.floor(Math.random() * ABC.length)]).join(""); while (LG.finde(c)); return c; };
// Ereignisse, mit denen ein neues Bild anfängt: Was davor kam, braucht ein später dazugekommener Bildschirm nicht mehr
const NEU = new Set(["pk:round", "pk:res", "pk:end", "bd:start", "bd:board", "bd:dd", "bd:q", "bd:end", "sl:draw", "sl:round", "sl:vote", "sl:res", "sl:end", "round", "q", "vote", "result", "tie", "tiebreak", "perfect", "final", "end"]);
const LOBBY = { "pk:lobby": (d) => d.phase === "lobby", "bd:lobby": (d) => d.phase === "lobby", "sl:lobby": (d) => d.phase === "lobby", room: (d) => !d.on }, FLUECHTIG = new Set(["react", "ackreq", "zn", "zwart", "pics", "tv:id", "tv:wer", "count"]);
const obj = (d) => d && typeof d === "object" && !Array.isArray(d);

// Zwei Leute mit dem gleichen Namen: Der Zweite heißt „Ben 2“, sonst weiß am Bildschirm keiner, wer gemeint ist
const einmalig = (name, andere) => { const da = new Set(andere.map((x) => String(x).toLowerCase())); let n = name, i = 2; while (da.has(n.toLowerCase())) { const z = " " + i++; n = Array.from(name).slice(0, 14 - z.length).join("").trim() + z; } return n; };

class Buehne {
  constructor() { this.code = code(); this.key = geheim(); this.tvs = new Set(); this.lob = null; this.log = []; this.stand = null; this.warten = new Set(); B.set(this.code, this); }
  alle(ev, d) { for (const t of this.tvs) t.emit(ev, d); }
  // Alles, was die Spieler sehen, geht auch an den Bildschirm und wird für Nachzügler gemerkt
  send(ev, d) {
    this.alle(ev, d); if (FLUECHTIG.has(ev)) return;
    if (LOBBY[ev]) { this.stand = { ev, d }; if (LOBBY[ev](d)) { this.log = []; setImmediate(() => this.einlass()); } return; }
    if (NEU.has(ev)) this.log = []; this.log.push({ ev, d, t: Date.now() }); if (this.log.length > 60) this.log.splice(1, 1);
  }
  zeig(s, raum = true) {   // aktuellen Stand nachreichen
    if (raum && this.stand) s.emit(this.stand.ev, this.stand.d);
    for (const { ev, d, t } of this.log) s.emit(ev, obj(d) ? { ...d, ...(d.ms ? { ms: Math.max(400, d.ms - (Date.now() - t)) } : {}), spaet: true } : d);
  }
  // Spieler gehört zur Gruppe: Schlüssel (damit er zurückkommen kann) und Farbe
  mit(s, p) {
    s.tvr = this; if (!s.tvkey) s.tvkey = geheim(); this.warten.delete(s); if (this.neu === s) this.neu = null; if (!p) return this.an(s); p.key = s.tvkey;
    if (this.lob) p.name = einmalig(p.name, M[this.lob.k].ps(this.lob.L).filter((q) => q !== p).map((q) => q.name));
    if (p.c == null) this.farbe(p); this.an(s);
  }
  farbe(p) { const l = this.lob ? M[this.lob.k].ps(this.lob.L) : []; let c = 0; while (l.some((q) => q !== p && q.c === c)) c++; p.c = c; }
  an(s) { s.emit("tv:an", { da: this.tvs.size > 0, code: this.code, key: s.tvkey }); }
  leute() { return this.lob ? M[this.lob.k].leute(this.lob.L) : []; }
  sagen() { for (const p of this.leute()) { const s = M[this.lob.k].sock(p); if (s) this.an(s); } }
  // Lobby auf den Bildschirm holen
  nimm(k, L) {
    if (this.lob || L.T) return; this.lob = { k, L }; this.log = []; this.stand = null; L.T = this; L.tvs = this.tvs; const m = {};
    for (const p of M[k].ps(L)) { const s = !p.bot && M[k].sock(p); if (s) { this.mit(s, p); const b = p.pic || s.pic; if (b) m[s.id] = b; } else if (p.c == null) this.farbe(p); }
    if (Object.keys(m).length) this.alle("pics", m); M[k].sync(L);
  }
  leer(L) {
    if (!this.lob || this.lob.L !== L) return; this.lob = null; this.log = []; this.stand = null; L.T = null; if (!this.tvs.size) return this.weg();
    clearTimeout(this.lt); this.lt = setTimeout(() => { if (!this.lob) { this.alle("tv:leer", { code: this.code }); this.einlass(); } }, 1200);
  }
  weg() { if (this.lob || this.tvs.size) return; B.delete(this.code); if (this.w) W.delete(this.w); for (const s of this.warten) s.emit("tv:ohne"); this.warten.clear(); }
  offen() { const l = this.lob; return !!l && (M[l.k].lobby(l.L) || l.k === "pk" && !l.L.team); }   // Karten-Pin und Wer kennt wen lassen auch mitten im Spiel rein
  geh(s) { const l = this.lob; s.emit("tv:geh", { k: l.k, c: l.L.code, m: l.L.mode }); }
  rein(s) {
    if (this.lob) { if (this.offen()) return this.geh(s); this.warten.add(s); return s.emit("tv:warte", {}); }
    if (!this.neu || !this.neu.connected || Date.now() - this.neuT > 8000) { this.neu = s; this.neuT = Date.now(); return s.emit("tv:geh", { neu: true }); }   // der Erste macht die Lobby auf
    this.warten.add(s); s.emit("tv:warte", { gleich: true }); setTimeout(() => this.einlass(), 8500).unref();
  }
  einlass() { if (!this.warten.size || this.lob && !this.offen()) return; const l = [...this.warten]; this.warten.clear(); for (const s of l) if (s.connected && s.tvr === this) this.rein(s); }
  // Neue Verbindung, gleicher Spieler: Kennung überall austauschen
  tausch(alt, neu, players) { const um = (o) => JSON.parse(JSON.stringify(o).split(alt).join(neu)); this.log = this.log.map((x) => ({ ...x, d: x.d === undefined ? x.d : um(x.d) })); if (this.stand) this.stand.d = um(this.stand.d); const m = { alt, neu, players }; this.alle("tv:id", m); for (const p of this.leute()) { const s = M[this.lob.k].sock(p); if (s && s.id !== neu) s.emit("tv:id", m); } }
}

// Für Quiz-Board, Stadt-Land-Fluss, Karten-Pin und Wer kennt wen: Platz freihalten und zurückgeben
const pause = (L, p, raus) => {
  p.weg = true; const da = L.ps.filter((q) => !q.bot && !q.weg);
  if (L.ps[0] === p && da.length) { p.chef = true; L.ps = [da[0], p, ...L.ps.filter((q) => q !== p && q !== da[0])]; }   // jemand anderes steuert so lange
  clearTimeout(p.wt); p.wt = setTimeout(() => { try { raus(L, p); } catch (e) { console.log("[BÜHNE]", e.message); } }, WEG);
};
// Sind nur noch weggelegte Handys übrig, ist die Lobby zu Ende
const niemand = (L) => { if (L.ps.some((q) => !q.bot && !q.weg)) return; for (const q of L.ps) clearTimeout(q.wt); L.ps = L.ps.filter((q) => q.bot); };
const heim = (L, p, s, feld, pub) => {
  const alt = p.s.id; if (p.s[feld] === L) p.s[feld] = null; clearTimeout(p.wt); s.pic = p.s.pic; p.s = s; p.weg = false; s[feld] = L;
  if (p.chef || L.ps[0].weg) { p.chef = false; L.ps = [p, ...L.ps.filter((q) => q !== p)]; }
  L.T.mit(s, p); L.T.tausch(alt, s.id, pub(L));
};

function attach(io) {
  const wo = (s) => { for (const k in M) { const L = M[k].of(s); if (L) return { k, L }; } return null; };
  io.on("connection", (s) => {
    const guard = (fn) => (m) => { try { fn(obj(m) ? m : {}); } catch (e) { console.log("[BÜHNE]", e.message); } }, such = (m) => (m.w ? W.get(String(m.w).slice(0, 40)) : B.get(String(m.code || "").toUpperCase().slice(0, 4)));
    // Der Bildschirm meldet sich. Mit Schlüssel kommt er nach einer Unterbrechung zurück.
    s.on("tv:neu", guard((m) => {
      if (s.tvl) return; let t = such({ code: m.code }); if (!t || t.key !== m.key) t = null;
      if (!t) { if (B.size > 3000) return; t = new Buehne(); if (/^[a-f0-9]{16,40}$/.test(String(m.w || "")) && !W.has(m.w)) { t.w = m.w; W.set(m.w, t); } }
      const erst = !t.tvs.size; t.tvs.add(s); s.tvl = t; s.emit("tv:da", { code: t.code, key: t.key }); if (erst && t.lob) t.sagen();
      const b = {}; for (const p of t.leute()) { const q = M[t.lob.k].sock(p), x = p.pic || q && q.pic; if (x) b[q ? q.id : p.id] = x; } s.emit("pics", b); if (t.lob) t.zeig(s); else s.emit("tv:leer", { code: t.code });
    }));
    // Ein Handy kommt dazu (QR-Code oder Code eingetippt) oder nach einer Unterbrechung zurück
    s.on("tv:rein", guard((m) => {
      const t = such(m); if (!t) return s.emit(m.w ? "tv:noch" : m.nur ? "tv:ohne" : "tv:fehlt");
      const hier = wo(s); if (hier && hier.L.T === t) return t.an(s); if (hier) M[hier.k].leave(s); if (s.tvr && s.tvr !== t) s.tvr.warten.delete(s);
      s.tvkey = KEY.test(String(m.key)) ? m.key : geheim(); s.tvr = t; t.an(s);
      const p = t.leute().find((q) => q.key === s.tvkey); if (p) { const l = t.lob; s.emit("tv:modus", { k: l.k, m: l.L.mode }); return M[l.k].zurueck(l.L, p, s); }
      t.rein(s);
    }));
    // Der Gastgeber holt seine schon offene Lobby auf den Bildschirm
    s.on("tv:dran", guard((m) => {
      const t = such(m), h = wo(s); if (!t) return s.emit(m.w ? "tv:noch" : "tv:fehlt"); if (!h || h.L.pub || h.L.rang || h.L.T === t) return;
      if (h.L.T || M[h.k].chef(h.L) !== s || !M[h.k].lobby(h.L)) return s.emit("tv:nein", "Das kann nur der Gastgeber in der Lobby."); if (t.lob) return s.emit("tv:nein", "Auf dem Bildschirm läuft schon ein Spiel.");
      t.nimm(h.k, h.L);
    }));
    for (const [ev, k] of [["create", "rm"], ["bd:create", "bd"], ["sl:create", "sl"], ["pk:create", "pk"]]) s.on(ev, guard(() => { const t = s.tvr, L = t && M[k] && M[k].of(s); if (L && !L.T && !L.pub) t.nimm(k, L); }));
    for (const ev of ["leave", "bd:leave", "sl:leave", "pk:leave"]) s.on(ev, () => { if (s.swq || !s.tvr) return; s.tvr.warten.delete(s); if (s.tvr.neu === s) s.tvr.neu = null; s.tvr = null; s.tvkey = null; });
    s.on("disconnect", () => { if (s.tvr) s.tvr.warten.delete(s); const t = s.tvl; if (!t) return; s.tvl = null; t.tvs.delete(s); if (t.tvs.size) return; t.sagen(); setTimeout(() => t.weg(), Math.min(WEG, 60000)).unref(); });
  });
}
module.exports = { einmalig, M, attach, pause, heim, niemand, _test: { B } };
