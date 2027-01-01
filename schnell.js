// Schneller laden: Jede Datei bekommt in der Seite eine Kennung (?v=…), die sich nur ändert, wenn die Datei sich ändert.
// So muss das Handy beim nächsten Besuch nichts neu fragen und bekommt nach einem Update trotzdem sofort die neue Fassung.
const fs = require("fs"), path = require("path"), crypto = require("crypto"), P = path.join(__dirname, "public"), V = new Map();
const kennung = (f) => { if (!V.has(f)) { let v = ""; try { v = crypto.createHash("md5").update(fs.readFileSync(path.join(P, f))).digest("hex").slice(0, 10); } catch (e) {} V.set(f, v); } return V.get(f); };
const seite = (html) => html.replace(/(<(?:script|link)\b[^>]*?\b(?:src|href)=")\/([\w-]+\.(?:js|css))"/g, (a, vor, f) => { const v = kennung(f); return v ? `${vor}/${f}?v=${v}"` : a; });
const kopf = (res, datei) => {
  const f = path.relative(P, datei).split(path.sep).join("/"), v = res.req && res.req.query && res.req.query.v;
  if (v && v === kennung(f)) res.set("cache-control", "public, max-age=31536000, immutable");
  else if (/^(karten|assets)\/|^bg[\w-]*\.jpg$|^icon-/.test(f)) res.set("cache-control", "public, max-age=604800");
};
module.exports = { seite, kopf, kennung };
