// Konten: Nutzername + Passwort. Die Daten liegen in Supabase (dauerhaft). Ohne Supabase-Einstellungen
// werden sie nur in einer Datei gespeichert (geht bei Render nach einem Neustart verloren) - gut zum Testen.
const hooks = require("./hooks");
const crypto = require("crypto"), fs = require("fs"), path = require("path"), express = require("express");
const cleanUrl = (u) => { u = String(u || "").trim().replace(/^["\']|["\']$/g, "").replace(/\/rest\/v1.*$/, "").replace(/\/+$/, ""); if (u && !/^https?:\/\//.test(u)) u = "https://" + u; return u; };
const URL_ = cleanUrl(process.env.SUPABASE_URL), KEY = String(process.env.SUPABASE_KEY || "").trim().replace(/^["']|["']$/g, "");
const USE_DB = !!(URL_ && KEY);
const SECRET = process.env.TOKEN_SECRET || crypto.createHash("sha256").update("df-token|" + (KEY || "lokal")).digest("hex");
const FILE = process.env.ACCOUNTS_FILE || path.join(__dirname, "accounts.json");
const NAME_RE = /^[A-Za-z0-9_]{3,16}$/, MAX_DATA = 240000, TTL = 90 * 864e5;

/* ---------- Speicher ---------- */
let mem = {};
if (!USE_DB) { try { mem = JSON.parse(fs.readFileSync(FILE, "utf8")); } catch (e) { mem = {}; } }
let dirty = false;
const flush = () => { if (!dirty) return; dirty = false; try { fs.writeFileSync(FILE + ".tmp", JSON.stringify(mem)); fs.renameSync(FILE + ".tmp", FILE); } catch (e) { dirty = true; } };
setInterval(flush, 5000).unref();
const sb = async (method, pathq, body, prefer) => {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 9000);
  try {
    const r = await fetch(URL_ + "/rest/v1/" + pathq, { method, signal: ctl.signal, headers: { apikey: KEY, ...(KEY.startsWith("eyJ") ? { authorization: "Bearer " + KEY } : {}), "content-type": "application/json", ...(prefer ? { prefer } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const txt = await r.text();
    return { ok: r.ok, status: r.status, json: txt ? (() => { try { return JSON.parse(txt); } catch (e) { return null; } })() : null };
  } finally { clearTimeout(t); }
};
const getAcc = async (u) => {
  if (!USE_DB) return mem[u] || null;
  const r = await sb("GET", `accounts?username=eq.${encodeURIComponent(u)}&select=username,display,salt,pass_hash,data`);
  if (!r.ok) throw new Error("db " + r.status);
  return r.json && r.json[0] || null;
};
const addAcc = async (a) => {
  if (!USE_DB) { if (mem[a.username]) return false; mem[a.username] = a; dirty = true; return true; }
  const r = await sb("POST", "accounts", a, "return=minimal");
  if (r.status === 409) return false;
  if (!r.ok) throw new Error("db " + r.status);
  return true;
};
const delAcc = async (u) => {
  if (!USE_DB) { delete mem[u]; dirty = true; return; }
  const r = await sb("DELETE", `accounts?username=eq.${encodeURIComponent(u)}`, null, "return=minimal");
  if (!r.ok) throw new Error("db " + r.status);
};
const setData = async (u, data) => {
  if (!USE_DB) { if (mem[u]) { mem[u].data = data; dirty = true; } return; }
  const r = await sb("PATCH", `accounts?username=eq.${encodeURIComponent(u)}`, { data, updated_at: new Date().toISOString() }, "return=minimal");
  if (!r.ok) throw new Error("db " + r.status);
};

/* ---------- Passwort & Anmelde-Token ---------- */
const hashPw = (pw, salt) => crypto.scryptSync(pw, salt, 32).toString("hex");
const b64 = (x) => Buffer.from(x).toString("base64url");
const sign = (p) => crypto.createHmac("sha256", SECRET).update(p).digest("base64url");
const makeToken = (u) => { const p = b64(JSON.stringify({ u, e: Date.now() + TTL })); return p + "." + sign(p); };
function readToken(t) {
  const [p, s] = String(t || "").split(".");
  if (!p || !s) return null;
  const e = sign(p);
  if (e.length !== s.length || !crypto.timingSafeEqual(Buffer.from(e), Buffer.from(s))) return null;
  try { const o = JSON.parse(Buffer.from(p, "base64url").toString()); return o.e > Date.now() && NAME_RE.test(o.u) ? o.u : null; } catch (e) { return null; }
}

/* ---------- Eingaben säubern ---------- */
function cleanData(d) {
  if (!d || typeof d !== "object") return {};
  const s = JSON.stringify(d);
  if (s.length > MAX_DATA) throw new Error("zu groß");
  const o = {};
  for (const k of ["S", "ST", "H"]) if (d[k] !== undefined) o[k] = d[k];
  if (o.S && (typeof o.S !== "object" || Array.isArray(o.S))) delete o.S;
  if (o.ST && (typeof o.ST !== "object" || Array.isArray(o.ST))) delete o.ST;
  if (o.H && !Array.isArray(o.H)) delete o.H;
  return o;
}

/* ---------- Freischalt-Codes ----------
   Die Codes stehen NICHT im Code, sondern geheim bei Render unter "Environment" in der Variable CODES.
   Schreibweise: CODE=Recht+Recht;CODE2=Recht   (Einträge mit ; oder Zeilenumbruch trennen)
   Rechte: alles | pro | karte:ID | titel:ID | banner:ID | name:ID | rahmen:ID | effekt:ID
   Beispiel: GOAT=alles;FREUNDE=pro+karte:nebel+titel:koenig */
const UNL = require("./public/unlocks.js");
const CAT = { karte: "crd", titel: "ttl", banner: "bnr", name: "nms", rahmen: "frm", effekt: "anm" };
const normCode = (c) => String(c || "").toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 40);
function parseCodes(src) {
  const m = new Map();
  String(src || "").split(/[;\n]/).forEach((part, n) => {
    const i = part.indexOf("="); if (i < 1) { if (part.trim()) console.warn("[Codes] Eintrag", n + 1, "ohne '=' ignoriert"); return; }
    const code = normCode(part.slice(0, i)), grants = [];
    for (const g of part.slice(i + 1).split(/[+,]/)) {
      const t = g.trim().toLowerCase(); if (!t) continue;
      if (t === "alles" || t === "all") { grants.push("all"); continue; }
      if (t === "pro") { grants.push("pro"); continue; }
      const [c, id] = t.split(":"), f = CAT[c];
      if (f && UNL.CATALOG[f] && UNL.CATALOG[f].some((x) => x[0] === id)) grants.push(f + ":" + id);
      else console.warn("[Codes] Eintrag", n + 1, ": '" + t + "' ist unbekannt und wird ignoriert");
    }
    if (code.length >= 3 && grants.length) m.set(code, grants);
    else console.warn("[Codes] Eintrag", n + 1, "ignoriert (Code zu kurz oder keine gültigen Rechte)");
  });
  return m;
}
const getCodes = () => parseCodes(process.env.CODES);

/* ---------- Begrenzung gegen Raten ---------- */
const hits = new Map();
setInterval(() => hits.clear(), 60000).unref();
const limit = (key, max) => { const n = (hits.get(key) || 0) + 1; hits.set(key, n); return n > max; };

module.exports = function mount(app) {
  app.use("/api", express.json({ limit: "300kb" }));
  const wrap = (f) => async (req, res) => { try { await f(req, res); } catch (e) { console.error("[Konto]", e.message); res.status(500).json({ err: "Der Server hat gerade ein Problem. Bitte versuche es gleich noch einmal." }); } };
  const auth = (req) => readToken((req.headers.authorization || "").replace(/^Bearer /, ""));
  app.get("/api/status", async (q, res) => {
    if (!USE_DB) return res.json({ ok: true, db: false, hinweis: "SUPABASE_URL oder SUPABASE_KEY fehlt bei Render" });
    try { const r = await sb("GET", "accounts?select=username&limit=1"); res.json({ ok: r.ok, db: r.ok, supabase_status: r.status, url_beginnt: URL_.slice(0, 12) + "…" + URL_.slice(-12), key_beginnt: KEY.slice(0, 10) + "…", antwort: r.json && (r.json.message || r.json.hint || r.json.code) ? { code: r.json.code, message: r.json.message, hint: r.json.hint } : undefined, hinweis: r.ok ? "Alles verbunden" : r.status === 401 || r.status === 403 ? "Der Schluessel wird abgelehnt (SUPABASE_KEY pruefen)" : r.status === 404 ? "Tabelle accounts oder URL nicht gefunden (SQL-Schritt und SUPABASE_URL pruefen)" : "Supabase meldet einen Fehler" }); }
    catch (e) { res.json({ ok: false, db: false, hinweis: "Keine Verbindung zu Supabase (SUPABASE_URL pruefen)" }); }
  });

  app.post("/api/register", wrap(async (req, res) => {
    const ip = req.ip;
    if (limit("reg" + ip, +process.env.REG_LIMIT || 6)) return res.status(429).json({ err: "Zu viele Versuche. Bitte warte eine Minute." });
    const user = String(req.body.user || "").trim(), pw = String(req.body.pass || "");
    if (!NAME_RE.test(user)) return res.status(400).json({ err: "Der Nutzername braucht 3 bis 16 Zeichen (Buchstaben, Zahlen, _)." });
    if (user.startsWith("__")) return res.status(400).json({ err: "Dieser Nutzername ist reserviert." });
    if (pw.length < 6 || pw.length > 100) return res.status(400).json({ err: "Das Passwort braucht mindestens 6 Zeichen." });
    if (req.body.agree !== true) return res.status(400).json({ err: "Bitte bestätige, dass du mindestens 16 Jahre alt bist und die Datenschutzerklärung gelesen hast." });
    let data; try { data = cleanData(req.body.data); } catch (e) { return res.status(400).json({ err: "Die Profildaten sind zu groß." }); }
    const salt = crypto.randomBytes(16).toString("hex");
    const ok = await addAcc({ username: user.toLowerCase(), display: user, salt, pass_hash: hashPw(pw, salt), data });
    if (!ok) return res.status(409).json({ err: "Diesen Nutzernamen gibt es schon." });
    res.json({ token: makeToken(user.toLowerCase()), user, data });
  }));

  app.post("/api/login", wrap(async (req, res) => {
    const user = String(req.body.user || "").trim().toLowerCase(), pw = String(req.body.pass || "");
    if (limit("log" + req.ip, 12) || limit("lu" + user, 8)) return res.status(429).json({ err: "Zu viele Versuche. Bitte warte eine Minute." });
    const a = NAME_RE.test(user) && await getAcc(user);
    const bad = () => res.status(401).json({ err: "Nutzername oder Passwort stimmt nicht." });
    if (!a) { hashPw(pw.slice(0, 100), "00".repeat(16)); return bad(); }
    const h = hashPw(pw.slice(0, 100), a.salt);
    if (h.length !== a.pass_hash.length || !crypto.timingSafeEqual(Buffer.from(h), Buffer.from(a.pass_hash))) return bad();
    res.json({ token: makeToken(user), user: a.display, data: a.data || {} });
  }));

  app.get("/api/me", wrap(async (req, res) => {
    const u = auth(req); if (!u) return res.status(401).json({ err: "Bitte melde dich neu an." });
    const a = await getAcc(u); if (!a) return res.status(401).json({ err: "Bitte melde dich neu an." });
    res.json({ user: a.display, data: a.data || {} });
  }));

  app.post("/api/save", wrap(async (req, res) => {
    const u = auth(req); if (!u) return res.status(401).json({ err: "Bitte melde dich neu an." });
    if (limit("sv" + u, 40)) return res.status(429).json({ err: "Zu viele Speichervorgänge." });
    let data; try { data = cleanData(req.body.data); } catch (e) { return res.status(400).json({ err: "Die Profildaten sind zu groß." }); }
    const cur = await getAcc(u); if (cur && cur.data && Array.isArray(cur.data.cx)) data.cx = cur.data.cx; // eingelöste Codes kann der Client nicht ändern
    await setData(u, data); res.json({ ok: true });
  }));

  app.post("/api/password", wrap(async (req, res) => {
    const u = auth(req); if (!u) return res.status(401).json({ err: "Bitte melde dich neu an." });
    const a = await getAcc(u), old = String(req.body.old || ""), nw = String(req.body.pass || "");
    if (!a || nw.length < 6 || nw.length > 100) return res.status(400).json({ err: "Das neue Passwort braucht mindestens 6 Zeichen." });
    const h = hashPw(old.slice(0, 100), a.salt);
    if (h.length !== a.pass_hash.length || !crypto.timingSafeEqual(Buffer.from(h), Buffer.from(a.pass_hash))) return res.status(401).json({ err: "Das alte Passwort stimmt nicht." });
    const salt = crypto.randomBytes(16).toString("hex");
    if (USE_DB) { const r = await sb("PATCH", `accounts?username=eq.${encodeURIComponent(u)}`, { salt, pass_hash: hashPw(nw, salt) }, "return=minimal"); if (!r.ok) throw new Error("db"); }
    else { mem[u].salt = salt; mem[u].pass_hash = hashPw(nw, salt); dirty = true; }
    res.json({ ok: true });
  }));
  // Code einlösen (nur mit Konto): trägt die Rechte dauerhaft im Konto ein.
  app.post("/api/redeem", wrap(async (req, res) => {
    const u = auth(req); if (!u) return res.status(401).json({ err: "Zum Einlösen brauchst du ein Konto. Melde dich bitte an." });
    if (limit("rd" + u, 6) || limit("rdip" + req.ip, 20)) return res.status(429).json({ err: "Zu viele Versuche. Bitte warte eine Minute." });
    const grants = getCodes().get(normCode(req.body.code));
    if (!grants) return res.status(404).json({ err: "Diesen Code gibt es nicht." });
    const a = await getAcc(u); if (!a) return res.status(401).json({ err: "Bitte melde dich neu an." });
    const have = new Set(Array.isArray(a.data && a.data.cx) ? a.data.cx : []);
    const added = grants.filter((g) => !have.has(g));
    if (added.length) { const cx = [...have, ...added].slice(0, 200); await setData(u, { ...(a.data || {}), cx }); console.log("[Code] eingelöst von", u); return res.json({ ok: true, added, cx }); }
    res.json({ ok: true, already: true, added: [], cx: [...have] });
  }));

  // Konto endgültig löschen (nur mit Passwort). Entfernt auch die Einträge in den Ranglisten.
  app.post("/api/delete", wrap(async (req, res) => {
    const u = auth(req); if (!u) return res.status(401).json({ err: "Bitte melde dich neu an." });
    if (limit("del" + u, 5)) return res.status(429).json({ err: "Zu viele Versuche. Bitte warte eine Minute." });
    const a = await getAcc(u); if (!a) return res.status(401).json({ err: "Bitte melde dich neu an." });
    const h = hashPw(String(req.body.pass || "").slice(0, 100), a.salt);
    if (h.length !== a.pass_hash.length || !crypto.timingSafeEqual(Buffer.from(h), Buffer.from(a.pass_hash))) return res.status(401).json({ err: "Das Passwort stimmt nicht." });
    await delAcc(u);
    const fid = a.data && a.data.S && a.data.S.fid;
    if (/^[A-Z0-9]{6,10}$/.test(String(fid))) hooks.emit("forget", fid);
    hooks.emit("forgetUser", u);
    res.json({ ok: true });
  }));
  process.once("exit", flush);
};
// Bild, Name und Freunde zu Freundescodes (für die Freundesliste, wenn der Freund gerade offline ist). Bei doppelten Codes zählt das zuletzt gespeicherte Konto.
module.exports.picsByFid = async (list) => {
  const l = [...new Set(list)].filter((x) => /^[A-Z0-9]{6,10}$/.test(String(x))).slice(0, 60), out = {}; if (!l.length) return out;
  const put = (fid, pic, name, av, fr) => { if (l.includes(fid) && !out[fid]) out[fid] = { pic: String(pic || ""), name, av, fr: new Set((Array.isArray(fr) ? fr : []).map((x) => x && x.fid)) }; };
  if (!USE_DB) { for (const a of Object.values(mem)) { const S = a.data && a.data.S; if (S) put(S.fid, S.pic, S.name, S.av, S.friends); } return out; }
  const e = encodeURIComponent, r = await sb("GET", `accounts?${e("data->S->>fid")}=in.(${l.join(",")})&select=${["fid:data->S->>fid", "pic:data->S->>pic", "name:data->S->>name", "av:data->S->>av", "fr:data->S->friends"].map(e).join(",")}&order=updated_at.desc.nullslast&limit=120`);
  if (!r.ok) throw new Error("db " + r.status);
  for (const x of r.json || []) put(x.fid, x.pic, x.name, x.av, x.fr); return out;
};
module.exports.readToken = readToken;
module.exports.makeToken = makeToken;
