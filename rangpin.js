// Rang für Karten-Pin (nur mit Konto): 10 Orte allein, die Punkte im Schnitt bestimmen, ob es hoch oder runter geht.
// Ein echter Gegner ist nicht nötig. Die Ränge heißen wie im Duell (Holz bis Investigated), zählen aber getrennt.
const path = require("path"), { info } = require("./rank");
const db = require("./store")("__rankpin__", process.env.RANKPIN_FILE || path.join(__dirname, "rankpin.json"), () => ({ p: {} }));
require("./hooks").on("forgetUser", async (u) => { await db.ready; delete db.data.p[u]; db.save(); });
const PLACE = 3, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const perf = (avg) => (avg - 250) / 0.4;                         // Schnitt 250 = Holz 1, 550 = Silber 2, 850 = Investigated
const soll = (elo) => Math.min(930, Math.round(250 + elo * 0.4));   // so viele Punkte im Schnitt hält den Rang
const get = (u) => (Object.hasOwn(db.data.p, u) ? db.data.p[u] : null);
const pos = (u) => { const r = get(u); return !r || r.elo == null ? 0 : Object.values(db.data.p).filter((x) => x.elo != null && x.elo > r.elo).length + 1; };
const view = (u) => { const r = get(u), base = r && r.elo != null ? info(r.elo) : { label: "Ohne Rang", ico: "❔", div: 0, pts: 0, tier: -1 }; return { ...base, elo: r ? r.elo : null, g: r ? r.g : 0, place: PLACE, best: r ? r.best : 0, soll: r && r.elo != null ? soll(r.elo) : null, pos: pos(u) }; };
const board = () => Object.values(db.data.p).filter((r) => r.elo != null).sort((a, b) => b.elo - a.elo || a.t - b.t).slice(0, 20).map((r, i) => { const v = info(r.elo); return { r: i + 1, name: r.name, av: r.av, elo: r.elo, ico: v.ico, label: v.label }; });
function result(u, name, av, avg) {
  const r = get(u) || (db.data.p[u] = { elo: null, g: 0, sum: 0, best: 0, t: 0 }), before = r.elo; let placed = false;
  r.name = name; r.av = av; r.t = Date.now(); r.g++; r.best = Math.max(r.best, Math.round(avg));
  if (r.elo == null) { r.sum += avg; if (r.g >= PLACE) { r.elo = Math.round(clamp(perf(r.sum / r.g), 50, 1100)); placed = true; } }
  else { const d = Math.round((perf(avg) - r.elo) * 0.12); r.elo = Math.max(0, r.elo + (perf(avg) >= r.elo ? clamp(d, 5, 50) : clamp(d, -50, -5))); }
  db.save();
  return { before, from: before == null ? null : info(before).label, delta: before == null ? 0 : r.elo - before, placed, avg: Math.round(avg), view: view(u) };
}
module.exports = { db, view, board, result, soll, PLACE };
