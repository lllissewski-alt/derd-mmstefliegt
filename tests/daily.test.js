const test = require("node:test"), assert = require("node:assert");
process.env.DAILY_REVEAL = "30";
process.env.DAILY_FILE = require("path").join(require("os").tmpdir(), "daily-test-" + process.pid + ".json");
const { Server } = require("socket.io"), http = require("http"), ioc = require("socket.io-client");
test("Tägliche Challenge: gleiche Fragen, einmal spielbar, Rangliste", async () => {
  const srv = http.createServer(), io = new Server(srv); require("../daily")(io);
  await new Promise((r) => srv.listen(0, r)); const url = "http://localhost:" + srv.address().port;
  const play = (fid, pickRight) => new Promise((res) => {
    const c = ioc(url), qs = []; let end;
    c.on("dq:q", (q) => { qs.push(q); setTimeout(() => c.emit("dq:ans", { i: q.i, k: pickRight ? -2 : 0 }), 10); });
    c.on("dq:end", (e) => { end = e; c.close(); res({ qs, end }); });
    c.on("connect", () => c.emit("dq:start", { fid, name: "T" + fid, av: "p.cowboy" }));
  });
  const a = await play("AAAAAA", false), b = await play("BBBBBB", false);
  assert.equal(a.qs.length, 10); assert.deepEqual(a.qs.map((q) => q.text), b.qs.map((q) => q.text));
  assert.ok(a.qs.every((q) => q.opts.length === 4 && !("ans" in q)));
  assert.equal(b.end.total, 2);
  const again = await new Promise((res) => { const c = ioc(url); c.on("connect", () => c.emit("dq:start", { fid: "AAAAAA", name: "x" })); c.on("dq:status", (s) => { c.close(); res(s); }); });
  assert.equal(again.played, true);
  io.close(); srv.close();
}, { timeout: 60000 });
