// Ranglisten-System für das Duell (nur mit Konto).
// 3 Platzierungsspiele, danach eine Wertung (Elo). Alle 100 Punkte eine Stufe:
// Holz 1-3, Eisen 1-3, Silber 1-3, Gold 1-3, Diamant 1-3, danach "Investigated" (ab 1500) mit Bestenliste.
const path = require("path");
const store = require("./store");
const FILE = process.env.RANKED_FILE || path.join(__dirname, "ranked.json");
const db = store("__ranked__", FILE, () => ({ p: {} }));
require("./hooks").on("forgetUser", async (u) => { await db.ready; delete db.data.p[u]; db.save(); });

const NAMES = ["Holz", "Eisen", "Silber", "Gold", "Diamant"], ICONS = ["🪵", "⛓️", "🥈", "🥇", "💎"];
const TOP = 1500, PLACE = 3, K = 60, PROV = 600;
const info = (elo) => {
  if (elo >= TOP) return { name: "Investigated", ico: "👑", div: 0, pts: elo - TOP, tier: 5, label: "Investigated" };
  const i = Math.floor(Math.max(0, elo) / 100), t = Math.floor(i / 3), d = i % 3 + 1;
  return { name: NAMES[t], ico: ICONS[t], div: d, pts: Math.max(0, elo) % 100, tier: t, label: NAMES[t] + " " + d };
};
// Fragenstufen je nach Rang (Durchschnitt beider Spieler): [Stufen für die meisten Fragen, Stufen für jede dritte]
const diffFor = (elo) => elo < 300 ? [[1], [1, 2]] : elo < 600 ? [[1, 2], [2]] : elo < 900 ? [[1, 2], [2, 3]] : elo < 1200 ? [[2], [2, 3]] : [[2, 3], [3]];

const fresh = (u, fid, name, av) => ({ u, fid, name, av, elo: null, g: 0, w: 0, l: 0, d: 0, streak: 0, best: 0, pw: 0, pok: 0, pn: 0, t: Date.now() });
const get = (u) => db.data.p[u] || null;
const ensure = (u, fid, name, av) => { const r = db.data.p[u] || (db.data.p[u] = fresh(u, fid, name, av)); r.fid = fid || r.fid; r.name = name || r.name; r.av = av || r.av; return r; };
const eloOf = (r) => (r && r.elo != null ? r.elo : PROV);
const view = (r) => {
  if (!r) return { elo: null, g: 0, left: PLACE, w: 0, l: 0, d: 0, streak: 0, best: 0, ...{ label: "Ohne Rang", ico: "❔", div: 0, pts: 0, tier: -1 } };
  const base = r.elo != null ? info(r.elo) : { label: "Ohne Rang", ico: "❔", name: "", div: 0, pts: 0, tier: -1 };
  return { elo: r.elo, g: r.g, left: Math.max(0, PLACE - r.g), w: r.w, l: r.l, d: r.d, streak: r.streak, best: r.best, ...base };
};
const board = () => Object.values(db.data.p).filter((r) => r.elo != null && r.elo >= TOP).sort((a, b) => b.elo - a.elo || a.t - b.t).slice(0, 20).map((r, i) => ({ r: i + 1, name: r.name, av: r.av, elo: r.elo }));
const pos = (u) => { const r = get(u); if (!r || r.elo == null || r.elo < TOP) return 0; return Object.values(db.data.p).filter((x) => x.elo != null && (x.elo > r.elo || (x.elo === r.elo && x.t < r.t))).length + 1; };

// Ergebnis eines Spiels für beide Seiten. sc = Punkte, ok = richtige Antworten, n = Fragenzahl, w = 0/1 (Sieger) oder -1 (unentschieden), forfeit = jemand ist gegangen.
function result(ra, rb, sc, ok, n, w, forfeit, capped) {
  const out = [], rs = [ra, rb], max = n * 150;
  for (const side of [0, 1]) {
    const r = rs[side], o = rs[1 - side], S = w === -1 ? 0.5 : w === side ? 1 : 0;
    const before = r.elo, parts = [];
    r.g++; if (S === 1) r.w++; else if (S === 0) r.l++; else r.d++;
    r.streak = S === 1 ? r.streak + 1 : S === 0 ? 0 : r.streak;
    r.best = Math.max(r.best, r.streak);
    let delta = 0, placed = false;
    if (r.elo == null) {   // Platzierungsspiele
      r.pw += S; r.pok += ok[side]; r.pn += n;
      if (r.g >= PLACE) { r.elo = Math.max(100, Math.min(1100, Math.round(350 + r.pw * 200 + (r.pn ? r.pok / r.pn : 0) * 150))); placed = true; }
    } else if (!capped) {
      const E = 1 / (1 + Math.pow(10, (eloOf(o) - r.elo) / 400));
      const diff = Math.abs(sc[0] - sc[1]), mf = forfeit ? 1 : 0.75 + 0.5 * Math.min(1, diff / (0.6 * max));
      let d0 = Math.round(K * (S - E) * mf);
      if (S === 1) d0 = Math.max(8, d0); else if (S === 0) d0 = Math.min(-8, d0);
      delta = d0; parts.push({ l: S === 1 ? "Sieg" : S === 0 ? "Niederlage" : "Unentschieden", v: d0 });
      if (S === 1 && !forfeit) {
        if (ok[side] >= n) { delta += 5; parts.push({ l: "Alles richtig", v: 5 }); }
        if (r.streak >= 3) { const b = 5 * Math.min(3, r.streak - 2); delta += b; parts.push({ l: "Serie " + r.streak, v: b }); }
      }
      r.elo = Math.max(0, r.elo + delta);
    }
    out.push({ before, from: before != null ? info(before).label : null, after: r.elo, delta, parts, placed, capped: !!capped, view: view(r), pos: pos(r.u) });
  }
  db.save();
  return out;
}
// Ränge von Freunden (nur wer schon einen Rang hat). Gesucht wird über den Freundescode.
const byFids = (list) => {
  const out = {}, want = new Set(list); if (!want.size) return out;
  for (const r of Object.values(db.data.p)) if (r.elo != null && want.has(r.fid)) { const v = view(r); out[r.fid] = { label: v.label, ico: v.ico, tier: v.tier, elo: v.elo }; }
  return out;
};
// Nur für dich als Betreiber (ADMIN_KEY bei Render): /api/admin/rank?key=GEHEIM&user=KONTONAME&elo=1000 setzt die Wertung. Gold 2 = 1000.
const admin = (app) => {
  if (!app || !process.env.ADMIN_KEY) return;
  app.get("/api/admin/rank", async (req, res) => {
    if (String(req.query.key || "").trim() !== String(process.env.ADMIN_KEY).trim()) return res.status(403).send("falscher Schlüssel");
    await db.ready;
    const u = String(req.query.user || "").trim().toLowerCase(), elo = Math.floor(+req.query.elo);
    const r = get(u);
    if (!r) return res.status(404).send("Dieses Konto hat noch nie Ranked gespielt oder den Namen gibt es nicht. Spiel einmal ein Ranked-Duell mit dem Konto.");
    if (!(elo >= 0 && elo <= 3000)) return res.status(400).send("elo muss zwischen 0 und 3000 liegen.");
    r.elo = elo; r.g = Math.max(r.g, PLACE); db.save();
    res.send(u + " steht jetzt bei " + elo + " Elo = " + info(elo).label + ".");
  });
};
module.exports = { admin, byFids, db, info, diffFor, ensure, get, eloOf, view, board, pos, result, PLACE, PROV, TOP, K };
