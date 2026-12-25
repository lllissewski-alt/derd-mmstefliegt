// Zweite Sprache: Das Spiel läuft pro Sprache einmal (Deutsch und Englisch), mit eigenen Fragen, Lobbys und Ranglisten.
// Konten, Freunde, Freischaltungen und Ranks (accounts.js, rank.js, store.js, hooks.js) gibt es nur einmal, für alle Sprachen zusammen.
const fs = require("fs"), path = require("path");
const PER = ["questions", "judge", "mcq", "brain", "daily", "reports", "duel", "survive", "board", "slf", "train", "giveaway", "aliases", "aussprache"].map((n) => path.join(__dirname, n + ".js"));
const kept = {};   // Sprache -> geladene Module
// Führt fn aus. Alle require() darin liefern die Module der gewünschten Sprache.
function withLang(lang, fn) {
  if (lang === "de") return fn();
  const old = {}; for (const f of PER) { old[f] = require.cache[f]; delete require.cache[f]; if (kept[lang] && kept[lang][f]) require.cache[f] = kept[lang][f]; }
  const before = global.QLANG; global.QLANG = lang;
  try { return fn(); } finally {
    kept[lang] = kept[lang] || {};
    for (const f of PER) { if (require.cache[f]) kept[lang][f] = require.cache[f]; if (old[f]) require.cache[f] = old[f]; else delete require.cache[f]; }
    global.QLANG = before;
  }
}
// Gibt es einen Lobby-Code in einer anderen Sprache? (für einen hilfreichen Hinweis)
const codes = {};
const regCodes = (lang, has) => { (codes[lang] = codes[lang] || []).push(has); };
const elsewhere = (lang, code) => { for (const l in codes) if (l !== lang && codes[l].some((f) => f(code))) return l; return ""; };
const NAME = { de: "Deutsch", en: "Englisch" };
// Fehlermeldung bei unbekanntem Code
const noCode = (lang, code, msg) => { const l = elsewhere(lang, code); return l ? "Dieser Code gehört zu einem Spiel auf " + NAME[l] + ". Stelle oben im Menü die Sprache um." : msg; };
const ios = [];   // Verbindungen aller Sprachen (für Einladungen an Freunde)
// Englisch startet nur, wenn alle englischen Dateien im Ordner data liegen. Sonst läuft das deutsche Spiel ganz normal weiter.
const have = () => { try { const l = fs.readdirSync(path.join(__dirname, "data")); return l.includes("en-aliases.js") && l.includes("en-slf-words.js") && l.filter((f) => /^en-\d\d-.+\.js$/.test(f)).length > 0; } catch (e) { return false; } };
const langs = have() ? ["de", "en"] : ["de"];
if (langs.length < 2) console.error("Englisch ist aus: Im Ordner data fehlen die Dateien, die mit en- anfangen.");
module.exports = { ios, withLang, regCodes, noCode, langs };
