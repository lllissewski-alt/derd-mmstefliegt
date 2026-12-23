// Kontaktformular: Nachrichten landen auf dem Server (Datei + Supabase-Zeile __contact__).
// Ansehen als Betreiber: https://DEINE-SEITE/api/contact?key=DEIN_ADMIN_KEY (ADMIN_KEY bei Render eintragen).
const express = require("express"), path = require("path");
const store = require("./store");
const db = store("__contact__", process.env.CONTACT_FILE || path.join(__dirname, "contact.json"), () => ({ m: [] }));
const clean = (s, n) => String(s || "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, n);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const hits = new Map();
const limited = (ip) => { const now = Date.now(), l = (hits.get(ip) || []).filter((t) => now - t < 600000); if (l.length >= 3) { hits.set(ip, l); return true; } l.push(now); hits.set(ip, l); return false; };
setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (!v.some((t) => now - t < 600000)) hits.delete(k); }, 600000).unref();

function add(d, ip) {
  if (!d || typeof d !== "object") return { err: "Das ging leider nicht." };
  if (d.web) return { ok: true }; // Spam-Falle: Bots füllen das versteckte Feld aus
  const name = clean(d.name, 60), mail = clean(d.mail, 120), text = clean(d.text, 2000);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) return { err: "Bitte gib eine gültige E-Mail-Adresse an, damit wir dir antworten können." };
  if (text.length < 10) return { err: "Bitte schreib etwas mehr (mindestens 10 Zeichen)." };
  if (ip && limited(ip)) return { err: "Du hast gerade schon mehrere Nachrichten geschickt. Bitte versuche es später noch einmal." };
  db.data.m.push({ t: Date.now(), name, mail, text, done: false });
  if (db.data.m.length > 500) db.data.m.shift();
  db.save();
  return { ok: true };
}

module.exports = (app) => {
  app.set("trust proxy", 1);
  app.post("/api/contact", express.json({ limit: "12kb" }), async (req, res) => {
    await db.ready;
    const r = add(req.body, req.ip);
    res.status(r.err ? 400 : 200).json(r);
  });
  if (process.env.ADMIN_KEY) app.get("/api/contact", async (req, res) => {
    if (String(req.query.key || "") !== process.env.ADMIN_KEY) return res.status(403).send("falscher Schlüssel");
    await db.ready;
    const rows = db.data.m.slice().reverse().map((m) => `<div style="border:1px solid #ccc;border-radius:8px;padding:10px;margin:10px 0"><b>${esc(m.name || "(ohne Name)")}</b> &lt;<a href="mailto:${esc(m.mail)}">${esc(m.mail)}</a>&gt; · ${new Date(m.t).toLocaleString("de-DE", { timeZone: "Europe/Berlin" })}<p style="white-space:pre-wrap">${esc(m.text)}</p></div>`).join("");
    res.type("html").send(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nachrichten</title><body style="font:16px system-ui;max-width:760px;margin:20px auto;padding:0 14px"><h1>Nachrichten (${db.data.m.length})</h1>${rows || "<p>Noch keine Nachrichten.</p>"}`);
  });
};
module.exports._test = { add, db: () => db.data };
