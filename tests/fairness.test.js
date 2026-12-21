const test = require("node:test"), assert = require("node:assert/strict");
const { normKey, hk, pickFair } = require("../fairness");
const { BASE, pickQuestion } = require("../questions");

test("Emoji-Fragen mit gleichem Fragetext haben verschiedene Schlüssel", () => {
  const a = { q: "Welcher Film wird hier durch Emojis dargestellt?", img: "🦁👑" };
  const b = { q: "Welcher Film wird hier durch Emojis dargestellt?", img: "🚢🧊" };
  assert.notEqual(hk(a), hk(b));
});
test("Schreibweise (Groß/Klein, Satzzeichen) ändert den Schlüssel nicht", () => {
  assert.equal(normKey({ q: "Wie heißt die Hauptstadt?!" }), normKey({ q: "wie heißt die  Hauptstadt" }));
});
test("Im ganzen Fragenpool gibt es keine zwei Fragen mit demselben Schlüssel", () => {
  const m = new Map();
  for (const Q of BASE) { const k = hk(Q); (m.get(k) || m.set(k, []).get(k)).push(Q.q + (Q.img || "")); }
  const dup = [...m.values()].filter((v) => v.length > 1);
  assert.deepEqual(dup, []);
});
test("pickFair nimmt die Frage, die am wenigsten Mitspieler kennen", () => {
  const cands = [{ Q: "a", n: 3 }, { Q: "b", n: 0 }, { Q: "c", n: 2 }];
  for (let i = 0; i < 50; i++) assert.equal(pickFair(cands, (c) => c.n).Q, "b");
});
test("Bei Gleichstand entscheidet der Zufall", () => {
  const cands = [{ Q: "a" }, { Q: "b" }];
  const got = new Set(); for (let i = 0; i < 200; i++) got.add(pickFair(cands, () => 0).Q);
  assert.equal(got.size, 2);
});
test("Simulation: 15 Spiele à 20 Fragen ohne Wiederholung für einen Stammspieler", () => {
  const seen = new Set(); let rep = 0;
  for (let g = 0; g < 15; g++) {
    const game = new Set();
    for (let i = 0; i < 20; i++) {
      const cands = []; for (let j = 0; j < 14; j++) { const Q = pickQuestion("Mix", game, "mittel", new Map()); if (Q) cands.push({ Q }); }
      const c = pickFair(cands, (x) => (seen.has(hk(x.Q)) ? 1 : 0));
      if (seen.has(hk(c.Q))) rep++;
      seen.add(hk(c.Q)); game.add(c.Q.q + (c.Q.img || ""));
    }
  }
  assert.ok(rep <= 5, "zu viele Wiederholungen: " + rep);
});
