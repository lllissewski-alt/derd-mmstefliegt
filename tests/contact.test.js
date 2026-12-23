const test = require("node:test"), assert = require("node:assert");
process.env.CONTACT_FILE = require("path").join(require("os").tmpdir(), "contact-test-" + process.pid + ".json");
const c = require("../contact")._test;
test("Kontaktformular prüft Eingaben, Spam-Falle und Limit", () => {
  assert.ok(c.add({ mail: "kaputt", text: "Hallo das ist ein Test" }, "1.1.1.1").err);
  assert.ok(c.add({ mail: "a@b.de", text: "kurz" }, "1.1.1.1").err);
  const n = c.db().m.length;
  assert.ok(c.add({ web: "x", mail: "a@b.de", text: "Hallo das ist ein Test" }, "1.1.1.1").ok);
  assert.equal(c.db().m.length, n);
  for (let i = 0; i < 3; i++) assert.ok(c.add({ name: "<b>Lou</b>", mail: "a@b.de", text: "Hallo das ist ein Test" }, "2.2.2.2").ok);
  assert.ok(c.add({ mail: "a@b.de", text: "Hallo das ist ein Test" }, "2.2.2.2").err);
  assert.equal(c.db().m.length, n + 3);
});
