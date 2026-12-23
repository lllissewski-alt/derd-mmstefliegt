const test = require("node:test"), assert = require("node:assert/strict"), fs = require("fs"), path = require("path");
const U = require("../public/unlocks.js");
const pub = (f) => fs.readFileSync(path.join(__dirname, "..", "public", f), "utf8");
const COMIC = new Function("window", pub("comic.js") + ";return window.COMIC")({});
const css = pub("comic.css");
const SC = new Function("window", pub("scenes.js") + ";" + pub("scenes-more.js") + ";" + pub("scenes-themen.js") + ";return window.SCENES||globalThis.SCENES")({});
const html = pub("index.html");

test("Jede Rahmen- und Kartenauswahl (außer 'none') hat eine CSS-Klasse", () => {
  for (const [id] of U.FRAMES.filter((x) => x[0] !== "none")) assert.ok(css.includes(`.frm-${id}{`), "Rahmen fehlt: " + id);
  for (const [id] of U.CARDS.filter((x) => x[0] !== "none")) assert.ok(SC[id], "Szene fehlt: " + id);
});
test("Jedes Banner außer 'std' hat ein Emblem", () => {
  for (const [id] of U.BANNERS.filter((x) => x[0] !== "std")) assert.ok(css.includes(`.bn-${id} .emb{`) || html.includes(`.bn-${id} .emb{`), "Emblem fehlt: " + id);
});
test("Jeder gesperrte Comic-Avatar existiert, und jeder Comic-Avatar ist bekannt", () => {
  for (const id of Object.keys(U.AVLOCK).filter((k) => /^~k\d+$/.test(k))) assert.ok(COMIC.av[id], "Avatar fehlt: " + id);
  assert.equal(new Set(COMIC.ids).size, COMIC.ids.length);
  for (const id of COMIC.ids) assert.ok(id.length <= 4, "ID zu lang (Server kürzt auf 4 Zeichen): " + id);
});
test("Avatare enthalten keinen Text und haben eindeutige defs-IDs", () => {
  const ids = [];
  for (const [id, svg] of Object.entries(COMIC.av)) {
    assert.ok(!/<text/i.test(svg), "Text in " + id);
    ids.push(...[...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
  }
  assert.equal(new Set(ids).size, ids.length, "doppelte SVG-IDs");
});
test("Server begrenzt av auf 4 Zeichen: alle Comic-IDs überleben das", () => {
  for (const id of COMIC.ids) assert.equal(id.slice(0, 4), id);
});

test("Jeder Namens-Stil hat eine CSS-Klasse", () => {
  for (const [id] of U.NAMEFX.filter((x) => x[0] !== "std")) assert.ok(html.includes(`.nms-${id}`), "Namens-Stil fehlt: " + id);
});

test("Jede Flagge hat eine Bilddatei, und es gibt eine Lizenzdatei", () => {
  for (const [id] of U.FLAGS.filter((x) => x[0] !== "none")) assert.ok(fs.existsSync(path.join(__dirname, "..", "public", "assets", "flags", id + ".svg")), "Flagge fehlt: " + id);
  assert.ok(fs.existsSync(path.join(__dirname, "..", "public", "assets", "flags", "LICENSE.txt")));
});
test("Jede neue Karte, jedes Banner und jeder Titel hat eine eindeutige ID", () => {
  for (const k of ["CARDS", "BANNERS", "TITLES", "FLAGS"]) { const ids = U[k].map((x) => x[0]); assert.equal(new Set(ids).size, ids.length, "doppelt in " + k); }
});
