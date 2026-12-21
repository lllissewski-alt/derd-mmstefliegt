// Erzeugt alle Comic-Assets: node tools/build-comic-assets.js
const fs = require("fs"), path = require("path");
const AV = require("./comic-avatars"), { CARDS, FRAMES, EMBLEMS } = require("./comic-scenes");
const PUB = path.join(__dirname, "..", "public"), OUT = path.join(PUB, "assets");
const w = (rel, txt) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, txt); };
const uri = (svg) => "data:image/svg+xml," + encodeURIComponent(svg).replace(/'/g, "%27").replace(/\(/g, "%28").replace(/\)/g, "%29");

for (const a of AV) w(`avatars/${a.id.slice(1)}.svg`, a.svg);
for (const c of CARDS) w(`cards/${c.id}.svg`, c.svg);
for (const f of FRAMES) w(`frames/${f.id}.svg`, f.svg);
for (const e of EMBLEMS) w(`emblems/${e.id}.svg`, e.svg);

// Avatare als Inline-SVG-Texte für den Client (Figuren werden dort als HTML eingesetzt)
fs.writeFileSync(path.join(PUB, "comic.js"), "// AUTOMATISCH ERZEUGT von tools/build-comic-assets.js, nicht von Hand ändern.\nwindow.COMIC=" + JSON.stringify({ ids: AV.map((a) => a.id), names: Object.fromEntries(AV.map((a) => [a.id, a.name])), av: Object.fromEntries(AV.map((a) => [a.id, a.svg])) }) + ";\n");

let css = "/* AUTOMATISCH ERZEUGT von tools/build-comic-assets.js */\n";
css += ".crd-l{position:absolute;inset:0;background-repeat:no-repeat;background-position:center bottom;background-size:cover;pointer-events:none}\n";
for (const c of CARDS) css += `.crd-${c.id}{background-image:url("${uri(c.svg)}")}\n`;
css += ".frm{position:absolute;inset:0;border:10px solid transparent;border-image-slice:36;border-image-width:10px;border-image-repeat:round;pointer-events:none;z-index:3}\n";
for (const f of FRAMES) css += `.frm-${f.id}{border-image-source:url("${uri(f.svg)}")}\n`;
css += ".emb{position:absolute;top:50%;right:5px;margin-top:-14px;width:28px;height:28px;background-repeat:no-repeat;background-position:center;background-size:contain;pointer-events:none;z-index:2;display:none}\n";
for (const e of EMBLEMS) css += `.bn-${e.id} .emb{display:block;background-image:url("${uri(e.svg)}")}\n`;
css += "@keyframes frmShine{50%{filter:brightness(1.35) saturate(1.2)}}.frm-gold,.frm-steel{animation:frmShine 2.6s ease-in-out infinite}\n@media (prefers-reduced-motion:reduce){.frm{animation:none!important}}\n";
fs.writeFileSync(path.join(PUB, "comic.css"), css);
console.log(`Avatare ${AV.length}, Karten ${CARDS.length}, Rahmen ${FRAMES.length}, Embleme ${EMBLEMS.length}; comic.css ${(css.length / 1024).toFixed(0)} KB`);
