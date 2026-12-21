// Gemeinsame Helfer für die faire Fragenauswahl (vom Server und von den Tests genutzt).
const fnv = (x) => { let h = 2166136261; for (let i = 0; i < x.length; i++) { h ^= x.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };

// Schlüssel einer Frage. WICHTIG: Emojis bleiben erhalten, sonst sind alle
// Emoji-Rätsel mit gleichem Fragetext ("Welcher Film wird hier durch Emojis dargestellt?")
// scheinbar dieselbe Frage.
const KEEP = /[^\p{L}\p{N}\p{Extended_Pictographic}\p{Regional_Indicator} ]/gu;
const normKey = (Q) => String((Q.q || "") + " " + (Q.img || "")).toLowerCase().replace(KEEP, " ").replace(/\s+/g, " ").trim();
const hk = (Q) => fnv(normKey(Q));

// Wählt aus Kandidaten {Q,src} den, den die wenigsten Mitspieler schon gesehen haben.
// score(c) liefert die Anzahl; rnd sorgt nur für Zufall bei Gleichstand.
function pickFair(cands, score, rnd = Math.random) {
  let best = null, bs = Infinity;
  for (const c of cands) { const sc = score(c) + rnd() * 0.4; if (sc < bs) { bs = sc; best = c; } }
  return best;
}
module.exports = { fnv, normKey, hk, pickFair };
