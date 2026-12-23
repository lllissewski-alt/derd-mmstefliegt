const test = require("node:test"), assert = require("node:assert");
process.env.DUEL_REVEAL = "30"; process.env.SURVIVE_REVEAL = "30"; process.env.DUEL_ROUNDS = "4"; process.env.DUEL_BOT_MS = "300";
process.env.SURVIVE_FILE = require("path").join(require("os").tmpdir(), "surv-test-" + process.pid + "-" + Date.now() + ".json");
process.env.SUPABASE_URL = ""; process.env.SUPABASE_KEY = "";
const { Server } = require("socket.io"), http = require("http"), ioc = require("socket.io-client");
const boot = async () => { const srv = http.createServer(), io = new Server(srv); require("../duel")(io); require("../survive")(io); await new Promise((r) => srv.listen(0, r)); return { srv, io, url: "http://localhost:" + srv.address().port }; };
const client = (url) => new Promise((res) => { const c = ioc(url, { forceNew: true }); c.on("connect", () => res(c)); });
const collect = (c, withAnswer) => { const o = { qs: [], res: [], end: null, match: null, again: 0 };
  c.on("du:match", (m) => (o.match = m)); c.on("du:q", (q) => { o.qs.push(q); if (withAnswer !== false) setTimeout(() => c.emit("du:ans", { i: q.i, k: 0 }), 5); });
  c.on("du:res", (r) => o.res.push(r)); c.on("du:end", (e) => (o.end = e)); c.on("du:again", () => o.again++); return o; };
const until = (f, ms = 15000) => new Promise((res, rej) => { const t0 = Date.now(); const id = setInterval(() => { if (f()) { clearInterval(id); res(); } else if (Date.now() - t0 > ms) { clearInterval(id); rej(new Error("Zeit abgelaufen")); } }, 20); });

test("Duell: Schnellsuche, gleiche Fragen, Ergebnis passt zusammen, Revanche", async () => {
  const { srv, io, url } = await boot(); const a = await client(url), b = await client(url), oa = collect(a), ob = collect(b);
  a.emit("du:find", { fid: "AAAAAA", name: "A", av: "p.cowboy" });
  await new Promise((r) => setTimeout(r, 100)); b.emit("du:find", { fid: "BBBBBB", name: "B", av: "p.cowboy" });
  await until(() => oa.end && ob.end);
  assert.equal(oa.qs.length, 4); assert.deepEqual(oa.qs.map((q) => q.text), ob.qs.map((q) => q.text));
  assert.ok(oa.qs.every((q) => q.opts.length === 4 && !("ans" in q)));
  assert.equal(oa.match.opp.name, "B"); assert.equal(ob.match.opp.name, "A");
  assert.equal(oa.end.me, ob.end.opp); assert.equal(oa.end.opp, ob.end.me);
  if (oa.end.me === oa.end.opp) assert.ok(oa.end.win === null && ob.end.win === null); else assert.notEqual(oa.end.win, ob.end.win);
  assert.equal(oa.res.length, 4);
  // Revanche: erst wenn beide wollen
  a.emit("du:again"); await new Promise((r) => setTimeout(r, 150)); assert.equal(ob.again, 1); assert.equal(oa.qs.length, 4);
  b.emit("du:again"); await until(() => oa.qs.length === 5 && ob.qs.length === 5);
  a.close(); b.close(); io.close(); srv.close();
}, { timeout: 30000 });

test("Duell: Raumcode, nicht mit sich selbst, Aufgeben, Computer-Gegner", async () => {
  const { srv, io, url } = await boot(); const a = await client(url), b = await client(url), oa = collect(a, false), ob = collect(b, false);
  let code; a.on("du:wait", (w) => { if (w.code) code = w.code; });
  a.emit("du:create", { fid: "AAAAAA", name: "A" }); await until(() => code);
  const e = []; b.on("du:err", (m) => e.push(m)); b.emit("du:join", { fid: "BBBBBB", name: "B", code: "ZZZZ" }); await until(() => e.length);
  b.emit("du:join", { fid: "BBBBBB", name: "B", code }); await until(() => oa.qs.length && ob.qs.length);
  b.close(); await until(() => oa.end);   // Gegner weg -> du gewinnst
  assert.equal(oa.end.win, true); assert.match(oa.end.why, /verlassen/);
  const c = await client(url), oc = collect(c);
  c.emit("du:find", { fid: "CCCCCC", name: "C" }); await new Promise((r) => setTimeout(r, 100));
  const d = await client(url); d.emit("du:find", { fid: "CCCCCC", name: "C2" }); await new Promise((r) => setTimeout(r, 100));
  assert.equal(oc.match, null, "kein Duell mit sich selbst");
  c.emit("du:bot", { fid: "CCCCCC", name: "C" }); await until(() => oc.end, 25000);
  assert.ok(oc.match.opp.bot); assert.equal(oc.qs.length, 4);
  a.close(); c.close(); d.close(); io.close(); srv.close();
}, { timeout: 40000 });

test("Überleben: 3 Herzen, Ende, Bestenliste", async () => {
  const { srv, io, url } = await boot(); const c = await client(url); const qs = [], res = []; let end;
  c.on("sv:q", (q) => { qs.push(q); setTimeout(() => c.emit("sv:ans", { i: q.i, k: -1 }), 5); }); c.on("sv:res", (r) => res.push(r)); c.on("sv:end", (e) => (end = e));
  c.emit("sv:start", { fid: "AAAAAA", name: "A" }); await until(() => end);
  assert.equal(res.length, 3, "3 falsche Antworten = Ende"); assert.equal(end.hearts, 0); assert.ok(qs.every((q) => q.opts.length === 4 && !("ans" in q)));
  assert.deepEqual(res.map((r) => r.hearts), [2, 1, 0]);
  c.close(); io.close(); srv.close();
}, { timeout: 30000 });

test("Überleben: Stufen steigen", () => { const l = require("../survive")._lvlsFor; assert.deepEqual(l(0), [1]); assert.ok(l(8).includes(2)); assert.deepEqual(l(30), [3]); });

test("Fragen für Duell/Überleben: richtige Antwort steckt an der gemerkten Stelle und es gibt keine doppelten Antworten", () => {
  const mcq = require("../mcq"), Q = require("../questions"), by = new Map(Q.BASE.map((x) => [x.h, x]));
  for (let i = 0; i < 400; i++) {
    const q = mcq.one([1, 2, 3], null, null); assert.ok(q);
    assert.equal(q.opts[q.ans], by.get(q.h).a[0]); assert.equal(new Set(q.opts.map((o) => o.toLowerCase())).size, 4);
    assert.ok(!/^https?:/.test(q.img));
  }
});
test("Schwierigkeit: Überleben und Duell", () => {
  const l = require("../survive")._lvlsFor, mcq = require("../mcq");
  assert.deepEqual(l(0, "leicht"), [1]); assert.deepEqual(l(0, "mittel"), [1, 2]); assert.deepEqual(l(0, "schwer"), [2]);
  assert.deepEqual(l(20, "schwer"), [3]); assert.deepEqual(l(20, "mittel"), [3]);
  const hard = mcq.many(8, [3], [3]); assert.equal(hard.length, 8); assert.ok(hard.every(q => q.lvl === 3), "schwer = nur Stufe 3");
  const mid = mcq.many(8, [2], [2, 3]); assert.ok(mid.every(q => q.lvl >= 2));
});
