// Rang für Karten-Pin (nur mit Konto): online 1 gegen 1, beide bekommen dieselben Orte. Wertung (Elo) und Ränge wie im Duell, zählen aber getrennt.
const path = require("path"), rank = require("./rank");
const db = require("./store")("__rankpin1v1__", process.env.RANKPIN_FILE || path.join(__dirname, "rankpin.json"), () => ({ p: {} }));
require("./hooks").on("forgetUser", async (u) => { await db.ready; delete db.data.p[u]; db.save(); });
const GUT = 700, recent = new Map();   // Paar -> Zeiten der letzten Spiele (gegen Wertungs-Tausch)
const get = (u) => (Object.hasOwn(db.data.p, u) ? db.data.p[u] : null);
const pos = (u) => { const r = get(u); return !r || r.elo == null ? 0 : Object.values(db.data.p).filter((x) => x.elo != null && x.elo > r.elo).length + 1; };
const view = (u) => ({ ...rank.view(get(u)), place: rank.PLACE, pos: pos(u) });
const ensure = (u, name, av) => { const r = get(u) || (db.data.p[u] = { u, elo: null, g: 0, w: 0, l: 0, d: 0, streak: 0, best: 0, pw: 0, pok: 0, pn: 0, t: Date.now() }); r.name = name; r.av = av; return r; };
const board = () => Object.values(db.data.p).filter((r) => r.elo != null).sort((a, b) => b.elo - a.elo || a.t - b.t).slice(0, 20).map((r, i) => { const v = rank.info(r.elo); return { r: i + 1, name: r.name, av: r.av, elo: r.elo, ico: v.ico, label: v.label }; });
// pts = Punkte je Runde für beide Spieler, weg = 0/1, wenn dieser Spieler gegangen ist (sonst -1)
function result(ua, ub, pts, n, weg) {
  const key = [ua, ub].sort().join("|"), now = Date.now(), l = (recent.get(key) || []).filter((t) => now - t < 36e5), capped = l.length >= 4;
  l.push(now); recent.set(key, l);
  const sum = pts.map((x) => x.reduce((a, b) => a + b, 0)), w = weg >= 0 ? 1 - weg : sum[0] === sum[1] ? -1 : sum[0] > sum[1] ? 0 : 1;
  const out = rank.result(get(ua), get(ub), sum.map((x) => x / 4), pts.map((x) => x.filter((y) => y >= GUT).length), n, w, weg >= 0, capped);
  out.forEach((o, i) => { o.view = view(i ? ub : ua); o.pos = o.view.pos; for (const p of o.parts) if (p.l === "Alles richtig") p.l = "Alle Orte stark"; }); db.save();
  return { w, out };
}
module.exports = { db, view, board, ensure, get, result, eloOf: rank.eloOf };
