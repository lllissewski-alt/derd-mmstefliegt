const test = require("node:test"), assert = require("node:assert/strict");
const U = require("../public/unlocks.js");

test("Level aus XP", () => { assert.equal(U.lvl({ xp: 0 }), 1); assert.equal(U.lvl({ xp: 160 }), 3); assert.equal(U.xpFor(3), 160); });
test("normStats verwirft Müll und Negatives", () => {
  const s = U.normStats({ wins: "5", xp: -3, games: NaN, best: Infinity, evil: 1, hl: 1e12 });
  assert.equal(s.wins, 5); assert.equal(s.xp, 0); assert.equal(s.games, 0); assert.equal(s.best, 0); assert.equal(s.hl, 1e7); assert.equal(s.evil, undefined);
});
test("normStats(undefined) ergibt Nullstatistik", () => assert.equal(U.normStats(undefined).xp, 0));
test("Nicht freigeschaltete Kosmetik fällt auf Standard zurück", () => {
  const c = U.sanitize({ ttl: "legende", bnr: "rainbow", anm: "bolt", av: "~G" }, U.normStats({}));
  assert.deepEqual(c, { ttl: "neuling", bnr: "std", anm: "none", frm: "none", crd: "none", nms: "std", av: "🦊" });
});
test("Freigeschaltete Kosmetik bleibt erhalten", () => {
  const st = U.normStats({ wins: 10, best: 10, xp: 40 * 19 * 19 });
  const c = U.sanitize({ ttl: "legende", bnr: "rainbow", anm: "bolt", av: "~G" }, st);
  assert.deepEqual(c, { ttl: "legende", bnr: "rainbow", anm: "bolt", frm: "none", crd: "none", nms: "std", av: "~G" });
});
test("Unbekannte IDs werden zurückgesetzt, normale Emoji-Avatare bleiben", () => {
  const c = U.sanitize({ ttl: "hax", bnr: "", anm: undefined, av: "🐸" }, U.normStats({}));
  assert.deepEqual(c, { ttl: "neuling", bnr: "std", anm: "none", frm: "none", crd: "none", nms: "std", av: "🐸" });
});
test("Jeder Katalog beginnt mit einem immer freigeschalteten Eintrag", () => {
  for (const list of Object.values(U.CATALOG)) assert.ok(list[0][3](U.normStats({})));
});
test("Krieger: Quarz ab 10, Silber ab 50, Gold ab 100, Schwarz ab 150", () => {
  const A = require("../public/avatar.js"), xp = (l) => 40 * (l - 1) * (l - 1);
  for (const [id, l] of [["quarz", 10], ["silber", 50], ["gold", 100], ["krieger", 150]]) {
    assert.ok(A.presetLock("p." + id, { xp: xp(l - 1) }) && !A.presetLock("p." + id, { xp: xp(l) }), id);
    const v = A.svg("p." + id); assert.ok(v.includes("<svg") && !v.includes("undefined") && !v.includes("NaN"), id + " Zeichnung ok");
  }
  assert.ok(!A.PRESETS.some((x) => x.id === "marmor"), "alter Marmor-Entwurf ist weg");
});
