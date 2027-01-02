// Zweite Sprache: Das Spiel läuft pro Sprache einmal (Deutsch und Englisch), mit eigenen Fragen, Lobbys und Ranglisten.
// Konten, Freunde, Freischaltungen und Ranks (accounts.js, rank.js, store.js, hooks.js) gibt es nur einmal, für alle Sprachen zusammen.
const fs = require("fs"), path = require("path");
const PER = ["questions", "judge", "mcq", "themen", "brain", "daily", "reports", "duel", "survive", "board", "slf", "train", "giveaway", "korrektur", "aliases", "aussprache"].map((n) => path.join(__dirname, n + ".js"));
const kept = {};   // Sprache -> geladene Module
// Führt fn aus. Alle require() darin liefern die Module der gewünschten Sprache (geht auch verschachtelt, z. B. Deutsch innerhalb von Englisch).
function withLang(lang, fn) {
  const cur = global.QLANG || "de"; if (lang === cur) return fn();
  const K = (l) => (kept[l] = kept[l] || {}), old = {};
  for (const f of PER) { old[f] = require.cache[f]; if (old[f]) K(cur)[f] = old[f]; delete require.cache[f]; if (K(lang)[f]) require.cache[f] = K(lang)[f]; }
  const before = global.QLANG; global.QLANG = lang === "de" ? undefined : lang;
  try { return fn(); } finally {
    for (const f of PER) { if (require.cache[f]) K(lang)[f] = require.cache[f]; if (old[f]) require.cache[f] = old[f]; else delete require.cache[f]; }
    global.QLANG = before;
  }
}
// Gibt es einen Lobby-Code in einer anderen Sprache? (für einen hilfreichen Hinweis)
const codes = {};
const regCodes = (lang, has, kind, info) => { has.kind = kind; has.info = info; (codes[lang] = codes[lang] || []).push(has); };
// Einladungslink: In welcher Sprache und welchem Modus gibt es diesen Code? k: rm = Klassisch, bd = Quiz-Board, sl = Stadt-Land-Fluss, pk = Karten-Pin / Wer kennt wen, du = Duell, zu = Zuschauer
const finde = (code) => { for (const l in codes) for (const f of codes[l]) if (f.kind && f(code)) return { l, k: f.kind, ...(f.info ? f.info(code) : {}) }; return null; };
const elsewhere = (lang, code) => { for (const l in codes) if (l !== lang && codes[l].some((f) => f(code))) return l; return ""; };
const NAME = { de: "Deutsch", en: "Englisch", int: "International" };
// Fehlermeldung bei unbekanntem Code
const noCode = (lang, code, msg) => { const l = elsewhere(lang, code); return l === "int" ? "Dieser Code gehört zum Modus International. Wähle im Menü International aus." : l ? "Dieser Code gehört zu einem Spiel auf " + NAME[l] + ". Stelle oben im Menü die Sprache um." : msg; };
// Der Gastgeber entfernt jemanden aus der Lobby (Quiz-Board, Stadt-Land-Fluss, Karten-Pin, Wer kennt wen). Der Entfernte kann 2 Minuten nicht zurück.
const kick = (L, s, id, leave, sync, raus) => {
  if (!L || L.phase !== "lobby" || !L.ps[0] || L.ps[0].s !== s) return; const i = L.ps.findIndex((p) => p.s.id === id); if (i < 1) return;
  const p = L.ps[i]; if (p.bot) { L.ps.splice(i, 1); return sync(L); }
  if (p.weg && raus) return raus(L, p);
  (L.ban = L.ban || new Map()).set(p.s.fid || id, Date.now() + 120000); leave(p.s); p.s.emit("lob:kick");
};
const sperre = (L, s) => { const t = L.ban && L.ban.get(s.fid || s.id); return t > Date.now() ? "Du wurdest aus diesem Raum entfernt. Versuche es in " + Math.ceil((t - Date.now()) / 1000) + " Sekunden wieder." : ""; };
const ios = [];   // Verbindungen aller Sprachen (für Einladungen an Freunde)
// Englisch startet nur, wenn alle englischen Dateien im Ordner data liegen. Sonst läuft das deutsche Spiel ganz normal weiter.
const have = () => { try { const l = fs.readdirSync(path.join(__dirname, "data")); return l.includes("en-aliases.js") && l.includes("en-slf-words.js") && l.filter((f) => /^en-\d\d-.+\.js$/.test(f)).length > 0; } catch (e) { return false; } };
// „int“ = Modus International: alle spielen zusammen, jeder liest die Fragen in seiner Sprache (Übersetzungen: data/int-fragen.js)
const langs = have() ? ["de", "en"] : ["de"];
if (langs.length > 1 && fs.existsSync(path.join(__dirname, "data", "int-fragen.js"))) langs.push("int");
if (langs.length < 2) console.error("Englisch ist aus: Im Ordner data fehlen die Dateien, die mit en- anfangen.");
// Übersetzungen: Kennung der deutschen Frage -> { q, a: [...], d: Map(deutsch -> englisch) }
let TR = null;
function trans() {
  if (TR) return TR; TR = new Map(); let t = ""; try { t = require("./data/int-fragen"); } catch (e) { return TR; }
  for (const l of t.split("\n")) {
    const p = l.split("|"); if (p.length !== 4) continue;
    const up = / word for "/.test(p[1]) ? (s) => s : (s) => (/^[a-z]([a-z -]|$)/.test(s) && !/^(macOS|al dente)/.test(s) ? s[0].toUpperCase() + s.slice(1) : s);   // Auswahl einheitlich groß, sonst fällt die richtige Antwort auf
    const a = p[2].split(";"); a[0] = up(a[0]);
    TR.set(p[0], { q: p[1], a, d: new Map(p[3] ? p[3].split(";").map((z) => { const i = z.indexOf("="); return i < 0 ? [z, up(z)] : [z.slice(0, i), up(z.slice(i + 1))]; }) : []) });
  }
  // Tierfotos: Übersetzung kommt direkt aus der Fotoliste
  try {
    const F = require("./data/tierfotos"), { fnv } = require("./fairness");
    for (const [k, q, x] of F.uebersetzt()) TR.set(fnv(k), { q, a: [...x.en], d: new Map(x.d.filter((z) => F.EN.has(z)).map((z) => [z, F.EN.get(z)])) });
  } catch (e) { console.error("Tierfotos (Englisch):", e.message); }
  // Andere Fotos und Emoji-Filme: genauso
  try { const { fnv } = require("./fairness"); for (const [k, q, a, d] of [...require("./data/fotos").uebersetzt(), ...require("./data/foto-wissen").uebersetzt()]) TR.set(fnv(k), { q, a: [...a], d }); } catch (e) { console.error("Fotos (Englisch):", e.message); }
  return TR;
}
module.exports = { trans, ios, withLang, regCodes, finde, kick, sperre, noCode, langs };
