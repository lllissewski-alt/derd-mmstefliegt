// Fragen melden: Spieler können eine Frage als falsch / unklar / blöd melden.
// Ab BAN verschiedenen Meldern kommt die Frage nicht mehr vor. Die Meldungen liegen in einer Datei
// und (wenn Supabase eingerichtet ist) in der Tabelle "accounts" in der Zeile __reports__ (überlebt Neustarts).
const fs = require("fs"), path = require("path");
const Qs = require("./questions");
const SUF = global.QLANG && global.QLANG !== "de" ? global.QLANG + "__" : "";   // andere Sprache = eigene Ablage
const FILE = (process.env.REPORTS_FILE || path.join(__dirname, "reports.json")) + SUF;
const BAN = +process.env.REPORT_BAN || 3;
const ROW = "__reports__" + SUF;
const WHY = { falsch: "Antwort ist falsch", unklar: "Frage ist unklar", doof: "Frage ist blöd" };
let db = { r: {} }; try { const j = JSON.parse(fs.readFileSync(FILE, "utf8")); if (j && j.r) db = j; } catch (e) { /* neu */ }
const cleanUrl = (u) => { u = String(u || "").trim().replace(/^["']|["']$/g, "").replace(/\/rest\/v1.*$/, "").replace(/\/+$/, ""); if (u && !/^https?:\/\//.test(u)) u = "https://" + u; return u; };
const URL_ = cleanUrl(process.env.SUPABASE_URL), KEY = String(process.env.SUPABASE_KEY || "").trim().replace(/^["']|["']$/g, "");
const REMOTE = !!(URL_ && KEY);
const sb = (method, q, body, prefer) => fetch(URL_ + "/rest/v1/" + q, { method, signal: AbortSignal.timeout(9000), headers: { apikey: KEY, ...(KEY.startsWith("eyJ") ? { authorization: "Bearer " + KEY } : {}), "content-type": "application/json", ...(prefer ? { prefer } : {}) }, body: body ? JSON.stringify(body) : undefined });
let remoteOk = true;
const applyBans = () => { Qs.BANNED.clear(); for (const [h, v] of Object.entries(db.r)) if (v.by.length >= BAN && !v.ok) Qs.BANNED.add(h); };
const ready = (async () => {
  if (REMOTE) {
    try {
      const r = await sb("GET", "accounts?username=eq." + ROW + "&select=data");
      if (r.ok) { const j = await r.json(); if (j[0] && j[0].data && j[0].data.r) { for (const [h, v] of Object.entries(j[0].data.r)) { const a = db.r[h]; if (!a) db.r[h] = v; else a.by = [...new Set([...a.by, ...v.by])]; } } }
      else remoteOk = false;
    } catch (e) { remoteOk = false; }
  }
  applyBans();
})();
let dirty = false;
setInterval(async () => {
  if (!dirty) return; dirty = false;
  try { fs.writeFileSync(FILE + ".tmp", JSON.stringify(db)); fs.renameSync(FILE + ".tmp", FILE); } catch (e) { /* Datei ist nur Reserve */ }
  if (REMOTE && remoteOk) { try { await sb("POST", "accounts?on_conflict=username", { username: ROW, display: "reports", salt: "x", pass_hash: "!", data: db, updated_at: new Date().toISOString() }, "resolution=merge-duplicates"); } catch (e) { /* nächstes Mal */ } }
}, 4000).unref();

const clean = (s, n) => String(s || "").replace(/[<>\u0000-\u001f]/g, "").trim().slice(0, n);
const BYH = new Map(); for (const x of Qs.BASE) BYH.set(x.h, x);

function add(fid, text, img, why, id) {
  const given = BYH.get(id), h = given && (given.q === text || given.qs === text) ? id : Qs.fnv(text + (img || ""));
  const x = BYH.get(h);
  const e = db.r[h] || (db.r[h] = { q: clean(x ? x.q : text, 200), a: x ? x.a[0] : "", by: [], why: {}, t: Date.now(), ok: false });
  if (e.by.includes(fid)) return { dup: true, n: e.by.length };
  e.by.push(fid); e.why[why] = (e.why[why] || 0) + 1; e.t = Date.now();
  if (Object.keys(db.r).length > 5000) delete db.r[Object.keys(db.r)[0]];
  if (e.by.length >= BAN && !e.ok) Qs.BANNED.add(h);
  dirty = true;
  return { dup: false, n: e.by.length };
}

module.exports = (io, app) => {
  io.on("connection", (s) => {
    s.on("qreport", async (d) => {
      await ready;
      const now = Date.now(); s.rpT = (s.rpT || []).filter((t) => now - t < 60000);
      if (s.rpT.length >= 8) return s.emit("qreported", { err: "Langsam – du hast gerade schon viele Fragen gemeldet." });
      const fid = clean(s.fid || (d && d.fid), 10), text = clean(d && d.text, 400), why = WHY[d && d.why] ? d.why : "falsch";
      if (!/^[A-Z0-9]{6,10}$/.test(fid) || text.length < 5) return s.emit("qreported", { err: "Das ging leider nicht." });
      s.rpT.push(now);
      const r = add(fid, text, clean(d && d.img, 200), why, String((d && d.h) || ""));
      s.emit("qreported", { ok: true, dup: r.dup });
    });
  });
  // Für dich als Betreiber: https://DEINE-SEITE/api/reports?key=DEIN_ADMIN_KEY zeigt alle Meldungen.
  if (app && process.env.ADMIN_KEY) app.get("/api/reports", (req, res) => {
    if (String(req.query.key || "") !== process.env.ADMIN_KEY) return res.status(403).json({ error: "falscher Schlüssel" });
    const list = Object.entries(db.r).map(([h, v]) => ({ h, frage: v.q, antwort: v.a, melder: v.by.length, gruende: v.why, gesperrt: v.by.length >= BAN && !v.ok })).sort((a, b) => b.melder - a.melder);
    res.json(list);
  });
};
module.exports._test = { add, db: () => db, WHY };
