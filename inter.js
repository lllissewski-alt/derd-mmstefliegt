// Modus International: Alle spielen im selben Raum dieselbe Frage, aber jeder bekommt sie in seiner Sprache.
// Das Spiel läuft intern auf Deutsch. Was an einen englischen Spieler geht, wird hier vor dem Senden übersetzt.
const FIX = { "Keine Ahnung": "No idea", "Hmm, weiß nicht": "Hmm, not sure", "Ich tippe mal drauf, bin aber unsicher": "Just a wild guess", "Puh, schwierig": "Oof, that’s hard", "Der Mond": "The Moon", "Bayern München": "Bayern Munich", "Hund": "A dog", "Schnitzel": "Schnitzel", "Ich sag mal Berlin": "I’ll just say Berlin", "WLAN": "WiFi", "Kartoffel": "Potato", "Dinosaurier": "A dinosaur" };
const KEYS = new Set(["text", "q", "a", "r", "right", "opts", "k", "info"]), SEP = "  ·  ";
const low = (s) => s.toLowerCase().trim();
module.exports = (n, Q) => {
  const byH = new Map(), byQ = new Map();
  for (const x of Q.BASE) { byH.set(x.h, x); byQ.set(x.q + "|" + (x.img || ""), x); x.toL = new Map(); for (const a of x.a) x.toL.set(low(a), x.en.a[0]); for (const [k, v] of x.to) x.toL.set(low(k), v); }
  const word = (t, x) => {
    if (x && x.toL.has(low(t))) return x.toL.get(low(t));
    if (FIX[t]) return FIX[t]; if (Q.TO.has(low(t))) return Q.TO.get(low(t));
    return /^-?\d{1,3}(\.\d{3})+$/.test(t) ? t.replace(/\./g, ",") : /^-?\d+,\d+$/.test(t) ? t.replace(",", ".") : t;
  };
  const quest = (t, x) => (x && x.q === t ? x.en.q : Q.DYN.get(t) || t);
  const walk = (s, v, x) => {
    if (Array.isArray(v)) return v.map((y) => (y && typeof y === "object" ? walk(s, y, x) : y));
    if (!v || typeof v !== "object") return v;
    const t = typeof v.text === "string" ? v.text : typeof v.q === "string" ? v.q : null;
    if (t != null || v.h) { const y = (typeof v.h === "string" && byH.get(v.h)) || (t != null && byQ.get(t + "|" + (v.img || v.i || ""))) || null; if (typeof v.text === "string") s.qx = y; if (y || t != null) x = y; }
    const o = {};
    for (const k in v) { const y = v[k];
      if (typeof y === "string" && KEYS.has(k)) { if (k === "info") continue; o[k] = k === "text" || k === "q" ? quest(y, x) : word(y, x); }
      else if (k === "opts" && Array.isArray(y)) o[k] = y.map((z) => (typeof z === "string" ? word(z, x) : z));
      else o[k] = y && typeof y === "object" && !Buffer.isBuffer(y) ? walk(s, y, x) : y; }
    return o;
  };
  const hint = (t, x) => {   // Tipp-Joker
    const m = /^(Es ist eine davon: )([\s\S]+)$/.exec(t); if (m) return m[1] + m[2].split(SEP).map((z) => word(z, x)).join(SEP);
    if (x && /^Die Antwort (besteht|ist)/.test(t)) { const a = x.en.a[0], w = a.split(/\s+/).length, L = a.replace(/[^\p{L}]/gu, "").length; return (w > 1 ? "Die Antwort besteht aus " + w + " Wörtern" : "Die Antwort ist ein einzelner Begriff") + (L >= 3 && L <= 22 ? " mit " + L + " Buchstaben und beginnt mit „" + a[0].toUpperCase() + "“." : "."); }
    return t;
  };
  const out = (s, e, d) => (e === "hint" && typeof d === "string" ? hint(d, s.qx) : e === "rtc" ? d : walk(s, d, s.qx));
  const wrap = (s) => { s.lang2 = String((s.handshake.query || {}).l) === "en" ? "en" : "de"; if (s.lang2 !== "en") return; const raw = s.emit.bind(s); s.emit = (e, ...a) => raw(e, ...a.map((d) => out(s, e, d))); };
  n.use((s, next) => { wrap(s); next(); });
  return {
    on: (e, f) => n.on(e, f), sockets: { sockets: n.sockets },
    emit: (...a) => { for (const s of n.sockets.values()) s.emit(...a); },
    to: (r) => ({ emit: (...a) => { for (const id of n.adapter.rooms.get(r) || []) { const s = n.sockets.get(id); if (s) s.emit(...a); } } }),
    _test: { walk, word, hint },
  };
};
