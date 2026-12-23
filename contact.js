// Kontaktformular: Nachrichten landen auf dem Server (Datei + Supabase-Zeile __contact__).
// Ansehen als Betreiber: https://DEINE-SEITE/api/contact?key=DEIN_ADMIN_KEY (ADMIN_KEY bei Render eintragen).
const express = require("express"), path = require("path");
const store = require("./store");
const PAGE = "<!doctype html><html lang=\"de\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"robots\" content=\"noindex\"><title>Kontakt – Der Dümmste fliegt</title><style>\nbody{margin:0;background:#1b1233;color:#ece8f7;font:16px/1.6 system-ui,Segoe UI,Roboto,sans-serif}main{max-width:560px;margin:0 auto;padding:22px 18px 60px}h1{font-size:28px}a{color:#c4b5fd}.back{display:inline-block;margin-bottom:10px}\nlabel{display:block;margin:14px 0 4px;font-weight:700}input,textarea{width:100%;box-sizing:border-box;padding:11px 12px;border-radius:10px;border:1px solid #5b4a8a;background:#271a4a;color:#fff;font:inherit}textarea{min-height:150px;resize:vertical}\nbutton{margin-top:16px;width:100%;padding:13px;border:0;border-radius:12px;background:linear-gradient(90deg,#8b3cf0,#e0287a);color:#fff;font:700 17px system-ui;cursor:pointer}button:disabled{opacity:.5}\n#msg{margin-top:14px;padding:11px 13px;border-radius:10px;display:none}#msg.ok{display:block;background:#12391f;border:1px solid #2f8f55}#msg.err{display:block;background:#4a1420;border:1px solid #c0405e}.web{position:absolute;left:-9999px}small{color:#b8afd6}\n</style></head><body><main><a class=\"back\" href=\"/\">← Zurück zum Spiel</a>\n<h1>Kontakt</h1>\n<p>Fragen, Fehler, Ideen oder ein Problem mit einem Inhalt? Schreib uns hier. Wir antworten per E-Mail.</p>\n<form id=\"f\" autocomplete=\"off\">\n<label for=\"n\">Name (freiwillig)</label><input id=\"n\" maxlength=\"60\">\n<label for=\"m\">Deine E-Mail-Adresse</label><input id=\"m\" type=\"email\" maxlength=\"120\" required>\n<div class=\"web\" aria-hidden=\"true\"><label for=\"w\">Nicht ausfüllen</label><input id=\"w\" tabindex=\"-1\"></div>\n<label for=\"t\">Nachricht</label><textarea id=\"t\" maxlength=\"2000\" required></textarea>\n<small>Mit dem Absenden speichern wir deine Angaben, um deine Anfrage zu beantworten. Mehr dazu in der <a href=\"/datenschutz.html\">Datenschutzerklärung</a>.</small>\n<button id=\"b\">Absenden</button><div id=\"msg\"></div></form>\n<script>\nconst f=document.getElementById(\"f\"),b=document.getElementById(\"b\"),o=document.getElementById(\"msg\");\nf.onsubmit=async e=>{e.preventDefault();b.disabled=true;o.className=\"\";o.style.display=\"none\";\ntry{const r=await fetch(\"/api/contact\",{method:\"POST\",headers:{\"content-type\":\"application/json\"},body:JSON.stringify({name:n.value,mail:m.value,text:t.value,web:w.value})});const j=await r.json();\nif(j.ok){o.className=\"ok\";o.textContent=\"Danke! Deine Nachricht ist angekommen.\";f.reset()}else{o.className=\"err\";o.textContent=j.err||\"Das ging leider nicht.\"}}\ncatch(x){o.className=\"err\";o.textContent=\"Keine Verbindung. Bitte versuche es gleich noch einmal.\"}b.disabled=false};\n</script></main></body></html>\n"; // Formular-Seite, falls public/kontakt.html fehlt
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
  const form = (req, res) => res.type("html").send(PAGE);
  app.get(["/kontakt", "/kontakt.html", "/contact"], form);
  app.get("/api/contact/ping", (req, res) => res.send("Kontakt-Funktion läuft. ADMIN_KEY " + (process.env.ADMIN_KEY ? "ist gesetzt." : "fehlt bei Render.")));
  app.get("/api/contact", async (req, res) => {
    if (!process.env.ADMIN_KEY) return res.status(503).send("Bei Render fehlt die Variable ADMIN_KEY.");
    if (String(req.query.key || "").trim() !== String(process.env.ADMIN_KEY).trim()) return res.status(403).send("falscher Schlüssel");
    await db.ready;
    const rows = db.data.m.slice().reverse().map((m) => `<div style="border:1px solid #ccc;border-radius:8px;padding:10px;margin:10px 0"><b>${esc(m.name || "(ohne Name)")}</b> &lt;<a href="mailto:${esc(m.mail)}">${esc(m.mail)}</a>&gt; · ${new Date(m.t).toLocaleString("de-DE", { timeZone: "Europe/Berlin" })}<p style="white-space:pre-wrap">${esc(m.text)}</p></div>`).join("");
    res.type("html").send(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nachrichten</title><body style="font:16px system-ui;max-width:760px;margin:20px auto;padding:0 14px"><h1>Nachrichten (${db.data.m.length})</h1>${rows || "<p>Noch keine Nachrichten.</p>"}`);
  });
};
module.exports._test = { add, db: () => db.data };
