// Baut public/tv.js aus tv.src.js: Karte (runde-ui.js) und Figuren (index.html) werden übernommen, damit beides immer gleich ist.
// Aufruf: node tools/tv/bauen.js  (braucht esbuild, z. B. ESBUILD=/pfad/node_modules/esbuild)
const fs = require("fs"), path = require("path"), W = path.join(__dirname, "..", ".."), lies = (f) => fs.readFileSync(path.join(W, f), "utf8");
function quelle() {
  const r = lies("public/runde-ui.js"), i = lies("public/index.html"), zw = (t, a, b) => { const x = t.indexOf(a), y = t.indexOf(b, x); if (x < 0 || y < 0) throw new Error("Nicht gefunden: " + a); return t.slice(x, y); };
  const karte = "let pkV=null;\n" + zw(r, "/* ----- Karte ----- */", "/* ----- Ende Karte ----- */").replace('scale(${V.k})`))', 'scale(${V.k*(+g.dataset.gr||1)})`))').replace("V={M,x:0", "V={M,s,x:0").replace("s=$(\"#pks\"),V=pkV={M,x:0", "s=$(\"#pks\"),V=pkV={M,s,x:0");
  const bilder = zw(i, "const isU=", "/* Verpixeltes Bild") + zw(i, "let pixK=", "const imgH=").replace("curQ?curQ.text", "Q?Q.text");   // Fragebilder (auch Schatten und verpixelt)
  const fig = zw(i, "const PRINCE=", "const emc=") + zw(i, "const avf=", "\n").replace("FIG[a]||", "FIG[a]||");
  return lies("tools/tv/tv.src.js").replace("/*QR*/", () => lies("tools/tv/qrcode.js")).replace("/*FIGUREN*/", () => fig).replace("/*BILDER*/", () => bilder).replace("/*KARTE*/", () => karte);
}
const hash = (t) => require("crypto").createHash("sha256").update(t).digest("hex").slice(0, 16);
module.exports = { quelle, hash };
if (require.main === module) {
  const q = quelle(), o = require(process.env.ESBUILD || "esbuild").transformSync(q, { target: "chrome60", minify: true, charset: "utf8", format: "iife", legalComments: "inline" });
  fs.writeFileSync(path.join(W, "public/tv.js"), "/* Gebaut aus tools/tv/tv.src.js, Stand " + hash(q) + ". Nicht hier ändern. QR-Code: qrcode-generator von Kazuhiko Arase (MIT). */\n" + o.code); console.log("tv.js", o.code.length);
}
