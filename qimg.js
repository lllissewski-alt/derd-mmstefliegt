// Erzeugt Rätselbilder (SVG) direkt beim Abruf: /qi/<art>/<parameter>.svg
// Uhren, Formen zählen, Muster fortsetzen und Länderumrisse. Keine Bilddateien nötig.
const GEO = require("./data/geo-paths.json");
const svg = (body, bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200"><rect width="200" height="200" rx="18" fill="${bg || "#f8fafc"}"/>${body}</svg>`;

function clock(p) {
  const h = +p.slice(0, 2) % 12, m = +p.slice(2, 4);
  const ang = (d) => (d - 90) * Math.PI / 180;
  const hd = h * 30 + m * 0.5, md = m * 6;
  const pt = (d, r) => `${(100 + r * Math.cos(ang(d))).toFixed(1)},${(100 + r * Math.sin(ang(d))).toFixed(1)}`;
  let t = `<circle cx="100" cy="100" r="88" fill="#fff" stroke="#1e293b" stroke-width="6"/>`;
  for (let i = 0; i < 60; i++) { const big = i % 5 === 0; t += `<line x1="${pt(i * 6, big ? 74 : 80).split(",")[0]}" y1="${pt(i * 6, big ? 74 : 80).split(",")[1]}" x2="${pt(i * 6, 84).split(",")[0]}" y2="${pt(i * 6, 84).split(",")[1]}" stroke="#1e293b" stroke-width="${big ? 3 : 1}"/>`; }
  for (let i = 1; i <= 12; i++) { const [x, y] = pt(i * 30, 62).split(","); t += `<text x="${x}" y="${(+y + 6).toFixed(1)}" font-size="17" font-family="sans-serif" font-weight="bold" text-anchor="middle" fill="#1e293b">${i}</text>`; }
  const [hx, hy] = pt(hd, 42).split(","), [mx, my] = pt(md, 66).split(",");
  t += `<line x1="100" y1="100" x2="${hx}" y2="${hy}" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/><line x1="100" y1="100" x2="${mx}" y2="${my}" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="6" fill="#dc2626"/>`;
  return svg(t);
}

const SH = {
  kreis: (x, y, c, s) => `<circle cx="${x}" cy="${y}" r="${s}" fill="${c}"/>`,
  quadrat: (x, y, c, s) => `<rect x="${x - s}" y="${y - s}" width="${2 * s}" height="${2 * s}" fill="${c}"/>`,
  dreieck: (x, y, c, s) => `<polygon points="${x},${y - s} ${x + s},${y + s} ${x - s},${y + s}" fill="${c}"/>`,
  stern: (x, y, c, s) => { let p = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? s * 0.45 : s * 1.1, a = (i * 36 - 90) * Math.PI / 180; p.push(`${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`); } return `<polygon points="${p.join(" ")}" fill="${c}"/>`; },
};
const COL = { kreis: "#ef4444", quadrat: "#3b82f6", dreieck: "#22c55e", stern: "#f59e0b" };
const rnd = (seed) => { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };

// cnt/<form><anzahl><seed> z. B. dreieck5-3 : Anzahl der gesuchten Form, dazwischen andere Formen
function cnt(p) {
  const m = p.match(/^([a-z]+)(\d+)-(\d+)$/); if (!m || !SH[m[1]]) return null;
  const form = m[1], n = +m[2], r = rnd(+m[3] * 7919 + n);
  const others = Object.keys(SH).filter((k) => k !== form);
  const cells = []; for (let gy = 0; gy < 4; gy++) for (let gx = 0; gx < 4; gx++) cells.push([gx, gy]);
  for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
  let t = "";
  const total = Math.min(16, n + 4 + Math.floor(r() * 3));
  for (let i = 0; i < total; i++) { const [gx, gy] = cells[i]; const f = i < n ? form : others[Math.floor(r() * others.length)]; t += SH[f](28 + gx * 48 + (r() * 8 - 4), 28 + gy * 48 + (r() * 8 - 4), COL[f], 14); }
  return svg(t);
}

// seq/<muster> z. B. seq/ksd : Reihe aus Formen, die sich wiederholt (k,q,d,s), das letzte Feld ist ein Fragezeichen
function seq(p) {
  const L = { k: "kreis", q: "quadrat", d: "dreieck", s: "stern" };
  if (!/^[kqds]{2,3}$/.test(p)) return null;
  let t = "";
  for (let i = 0; i < 6; i++) {
    const x = 20 + i * 32, f = L[p[i % p.length]];
    t += i < 5 ? SH[f](x + 6, 100, COL[f], 11) : `<text x="${x + 6}" y="114" font-size="40" font-weight="bold" text-anchor="middle" font-family="sans-serif" fill="#64748b">?</text>`;
  }
  return svg(t);
}

function geo(p) {
  const d = GEO[p]; if (!d) return null;
  return svg(`<g transform="translate(10,10)"><path d="${d}" fill="#0ea5e9" stroke="#0369a1" stroke-width="1.5" stroke-linejoin="round"/></g>`, "#e0f2fe");
}

const KIND = { clock, cnt, seq, geo };
let FLAGS = {}; try { FLAGS = require("./data/flags.json"); } catch (e) { console.error("data/flags.json fehlt"); }
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
let TF = { fotos: [], BILD: {} }; try { TF = require("./data/tierfotos"); } catch (e) { console.error("data/tierfotos.js fehlt"); }
let FO = { fotos: [], datei: () => "" }; try { FO = require("./data/fotos"); } catch (e) { console.error("data/fotos.js fehlt"); }
const lizUrl = (l) => { if (l === "FAL") return "https://artlibre.org/licence/lal/de/"; const m = l.match(/^CC (BY(?:-SA)?) (\d\.\d)(?: (\w\w))?$/); return m ? `https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/${m[3] ? m[3] + "/" : ""}` : l === "CC0" ? "https://creativecommons.org/publicdomain/zero/1.0/" : ""; };
// Seite mit allen Fotografen und Lizenzen (bei freien Fotos vorgeschrieben)
const nachweis = () => `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Bildnachweise</title><style>body{font:16px/1.5 system-ui,sans-serif;max-width:800px;margin:0 auto;padding:24px 16px;background:#0f172a;color:#e2e8f0}a{color:#7dd3fc}li{margin:6px 0}</style></head><body><p><a href="/">← Zurück zum Spiel</a></p><h1>Bildnachweise</h1><p>Die Fotos stammen von Wikimedia Commons und wurden verkleinert. Für die verkleinerten Fotos gilt jeweils dieselbe Lizenz wie für das Original.</p><ul>${[...TF.fotos, ...FO.fotos].sort((a, b) => a.a[0].localeCompare(b.a[0], "de")).map((x) => { const u = lizUrl(x.liz), l = x.liz === "Public domain" ? "gemeinfrei" : x.liz; return `<li><a href="https://commons.wikimedia.org/wiki/File:${esc(encodeURIComponent(x.datei))}" target="_blank" rel="noopener">${esc(x.a[0])}</a>: ${esc(x.von)}, ${u ? `<a href="${u}" target="_blank" rel="noopener">${esc(l)}</a>` : esc(l)}</li>`; }).join("")}</ul></body></html>`;
function routes(app) {
  app.get("/bildnachweise", (req, res) => res.type("html").send(nachweis()));
  app.get("/qi/t/:c.jpg", (req, res) => {
    const b = Object.prototype.hasOwnProperty.call(TF.BILD, req.params.c) && TF.BILD[req.params.c];
    const f = b ? "" : FO.datei(req.params.c); if (f) return res.sendFile(f, { maxAge: 6048e5 });
    if (!b) return res.status(404).end();
    res.set("Content-Type", "image/jpeg").set("Cache-Control", "public, max-age=604800").send(Buffer.from(b, "base64"));
  });
  app.get("/qi/flag/:c.png", (req, res) => {
    const b = Object.prototype.hasOwnProperty.call(FLAGS, req.params.c) && FLAGS[req.params.c];
    if (!b) return /^[a-z-]{2,8}$/.test(req.params.c) ? res.redirect("https://flagcdn.com/w320/" + req.params.c + ".png") : res.status(404).end();
    res.set("Content-Type", "image/png").set("Cache-Control", "public, max-age=604800").send(Buffer.from(b, "base64"));
  });
  app.get("/qi/:kind/:p.svg", (req, res) => {
    const f = KIND[req.params.kind]; let out = null;
    try { if (f) out = f(decodeURIComponent(req.params.p)); } catch (e) {}
    if (!out) return res.status(404).end();
    res.set("Content-Type", "image/svg+xml; charset=utf-8").set("Cache-Control", "public, max-age=86400").send(out);
  });
}
module.exports = { routes, GEO, KIND };
