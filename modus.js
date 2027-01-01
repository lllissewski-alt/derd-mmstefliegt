// Lobby-Extras für private Runden:
// 1. Modus wechseln: Der Gastgeber nimmt alle Mitspieler in einen anderen Modus mit (Klassisch, Quiz-Board, Stadt-Land-Fluss, Karten-Pin, Wer kennt wen?), ohne neuen Code.
// 2. Eigene Profilbilder auch in Quiz-Board, Stadt-Land-Fluss und Duell mit Freunden zeigen.
const BU = require("./buehne"), PL = require("./platz");
const MAX = { priv: 10, board: 6, slf: 8, pin: 8, wer: 8 }, NAME = { priv: "Klassisch", board: "Quiz-Board", slf: "Stadt-Land-Fluss", pin: "Karten-Pin", wer: "Wer kennt wen?" };
const CREATE = { create: "priv", "bd:create": "board", "sl:create": "slf", "pk:create": "pk" }, WAIT = +process.env.SW_WAIT || 8000;
const okPic = (p) => (typeof p === "string" && p.length < 45000 && /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(p) ? p : "");
module.exports = (io, { drop, slf = true, runde = true }) => {
  const sockOf = (id) => io.sockets.sockets.get(id);
  // In welcher privaten Lobby ist der Spieler gerade? (nur vor oder nach einem Spiel)
  const where = (s) => {
    if (s.rm) { const r = s.rm, hs = r.ps.filter((p) => !p.bot); return r.pub || r.on ? null : { mode: "priv", code: r.code, host: hs[0] && hs[0].id === s.id, all: hs.map((p) => sockOf(p.id)).filter(Boolean) }; }
    const L = s.bl || s.sl || s.pk; if (!L || L.rang || (L.phase !== "lobby" && L.phase !== "end")) return null;
    return { mode: s.bl ? "board" : s.sl ? "slf" : L.mode, code: L.code, host: L.ps[0].s === s, all: L.ps.filter((p) => !p.bot && !p.weg).map((p) => p.s), fehlt: L.ps.filter((p) => p.weg && p.wk).map((p) => p.wk) };
  };
  const quit = (s) => { s.swq = true; try { raus(s); } finally { s.swq = false; } }, raus = (s) => { if (s.rm) drop(s); for (const [k, ev] of [["bl", "bd:leave"], ["sl", "sl:leave"], ["pk", "pk:leave"]]) if (s[k]) s.listeners(ev).forEach((f) => f()); };
  const pics = (list, tvs = []) => { const m = {}; for (const t of list) if (t.pic) m[t.id] = t.pic; if (Object.keys(m).length) for (const t of [...list, ...tvs]) t.emit("pics", m); };
  const duel = (s) => { const m = s.dm; if (!m || m.over || !m.a.s || !m.b.s) return; if (m.a.s.pic) m.b.s.emit("pics", { opp: m.a.s.pic }); if (m.b.s.pic) m.a.s.emit("pics", { opp: m.b.s.pic }); };

  io.on("connection", (s) => {
    const safe = (fn) => (m) => { try { fn(m && typeof m === "object" ? m : {}); } catch (e) { console.log("[MODUS]", e.message); } };
    s.on("lob:sw", safe((m) => {
      const to = String(m.to), w = where(s); if (!MAX[to] || (to === "slf" && !slf) || ((to === "pin" || to === "wer") && !runde) || !w || !w.host || w.mode === to || s.swg) return;
      const B = s.tvr && s.tvr.lob && !s.tvr.lob.L.pub ? s.tvr : null, max = B && to === "board" ? 8 : B && (to === "pin" || to === "wer") ? 12 : MAX[to];   // am Fernseher passen mehr
      if (w.all.length > max) return s.emit("lob:err", NAME[to] + " geht mit höchstens " + max + " Spielern.");
      if (B && B.lob.k !== "rm") for (const p of B.leute().filter((q) => q.weg)) BU.M[B.lob.k].raus(B.lob.L, p);
      const g = { to, fehlt: w.fehlt || [], others: w.all.filter((t) => t !== s) };
      for (const t of g.others) { quit(t); t.swf = g; } quit(s); s.swg = g;
      for (const t of g.others) t.emit("lob:go", { to });
      s.emit("lob:go", { to, host: true });
      g.timer = setTimeout(() => { if (s.swg !== g) return; s.swg = null; for (const t of g.others) if (t.swf === g) { t.swf = null; t.emit("lob:fail"); } }, WAIT);
    }));
    // Der Gastgeber hat die neue Lobby erstellt: alle anderen kommen automatisch nach.
    for (const [ev, mode] of Object.entries(CREATE)) s.on(ev, safe(() => {
      s.swf = null; const g = s.swg; if (!g) return; s.swg = null; clearTimeout(g.timer);
      const w = where(s), ok = w && w.mode === g.to && (mode === g.to || mode === "pk");
      if (ok) PL.umzug(g.fehlt, g.to, w.code);   // wer gerade kurz weg ist, findet so in die neue Lobby
      for (const t of g.others) if (t.swf === g) { t.swf = null; if (t.connected && !t.rm && !t.bl && !t.sl && !t.pk) t.emit(ok ? "lob:go" : "lob:fail", ok ? { to: g.to, code: w.code } : undefined); }
    }));
    for (const ev of ["join", "bd:join", "sl:join", "pk:join", "du:create", "du:join", "du:find", "du:bot", "pub"]) s.on(ev, () => { s.swf = null; });
    // Profilbilder: einmal beim Betreten an alle in der Lobby schicken
    for (const [ev, k] of [["bd:create", "bl"], ["bd:join", "bl"], ["sl:create", "sl"], ["sl:join", "sl"], ["pk:create", "pk"], ["pk:join", "pk"]]) s.on(ev, safe((m) => { s.pic = okPic(m.pic); const L = s[k]; if (L) pics(L.ps.filter((p) => !p.bot).map((p) => p.s), L.tvs || []); }));
    s.on("du:create", safe((m) => { s.pic = okPic(m.pic); }));
    s.on("du:join", safe((m) => { s.pic = okPic(m.pic); const d = s.dm; if (d && d.b.s === s) { d.a.priv = d.b.priv = true; duel(s); } }));   // nur unter Freunden (Code), nicht bei zufälligen Gegnern
    s.on("du:again", safe(() => { if (s.dm && s.dm.a.priv && s.dm.b.priv && s.dm.i < 0) duel(s); }));
    s.on("disconnect", () => { const g = s.swg; if (!g) return; s.swg = null; clearTimeout(g.timer); for (const t of g.others) if (t.swf === g) { t.swf = null; t.emit("lob:fail"); } });
  });
};
