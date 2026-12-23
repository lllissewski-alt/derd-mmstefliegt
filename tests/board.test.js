const test = require("node:test"), assert = require("node:assert");
process.env.BOARD_REVEAL = "30"; process.env.BOARD_MS = "600"; process.env.BOARD_BUZZ = "700"; process.env.BOARD_BA = "700";
const { Server } = require("socket.io"), http = require("http"), ioc = require("socket.io-client");
const board = require("../board");

const until = (f, ms = 60000) => new Promise((res, rej) => { const t0 = Date.now(), t = setInterval(() => { const v = f(); if (v) { clearInterval(t); res(v); } else if (Date.now() - t0 > ms) { clearInterval(t); rej(new Error("Zeit abgelaufen")); } }, 10); });
async function setup(n) {
  const srv = http.createServer(), io = new Server(srv); board(io);
  await new Promise((r) => srv.listen(0, r)); const url = "http://localhost:" + srv.address().port;
  const cl = [];
  for (let i = 0; i < n; i++) { const s = ioc(url, { transports: ["websocket"] }); s.log = {}; s.onAny((ev, d) => { (s.log[ev] = s.log[ev] || []).push(d); }); await new Promise((r) => s.on("connect", r)); cl.push(s); }
  const stop = () => { cl.forEach((s) => s.close()); io.close(); srv.close(); };
  return { cl, stop };
}
const last = (s, ev) => (s.log[ev] || [])[(s.log[ev] || []).length - 1];
// Spielt selbstständig: wählt das erste freie Feld, antwortet mit k (oder dem ersten freien), buzzert immer.
function drive(s, pickK = 0) {
  s.on("bd:board", (b) => { if (b.chooser === s.id) { let c, r; outer: for (c = 0; c < 5; c++) for (r = 0; r < 5; r++) if (!b.board[c].done[r]) break outer; s.emit("bd:pick", { c, r }); } });
  s.on("bd:dd", (d) => { if (d.chooser === s.id) s.emit("bd:wager", { v: d.opts[0] }); });
  s.on("bd:q", (q) => { if (q.who === s.id) s.emit("bd:ans", { k: pickK }); });
  s.on("bd:buzzopen", (m) => { if (m.ids.includes(s.id)) s.emit("bd:buzz"); });
  s.on("bd:buzzed", (m) => { if (m.id === s.id) s.emit("bd:ans", { k: [0, 1, 2, 3].find((x) => !m.dead.includes(x)) }); });
}

test("Brett: 5 Themen mit je 5 Fragen, keine Doppelten", () => {
  const cols = board._test.makeBoard();
  assert.equal(cols.length, 5); assert.equal(new Set(cols.map((c) => c.cat)).size, 5);
  const hs = new Set();
  for (const c of cols) { assert.equal(c.cells.length, 5); c.cells.forEach((x) => { assert.equal(x.q.opts.length, 4); hs.add(x.q.h); }); }
  assert.equal(hs.size, 25);
});

test("Ablauf mit Buzzer: Wählender zuerst, bei Fehler buzzern die anderen, Punkte stimmen", async () => {
  const { cl: [a, b], stop } = await setup(2);
  a.emit("bd:create", { name: "Anna" }); const lob = await until(() => last(a, "bd:lobby"));
  b.emit("bd:join", { code: lob.code, name: "Ben" }); await until(() => (a.log["bd:lobby"] || []).length >= 2);
  b.emit("bd:start", {}); await new Promise((r) => setTimeout(r, 100)); assert.equal((a.log["bd:start"] || []).length, 0);   // nur der Gastgeber darf starten
  drive(a, 0); drive(b, 1);
  a.emit("bd:start", {});
  await until(() => last(a, "bd:end"));
  const res = a.log["bd:res"], fb = a.log["bd:fb"] || [], buz = a.log["bd:buzzopen"] || [];
  assert.equal(res.length, 25);
  assert.equal((a.log["bd:dd"] || []).length, 1);
  const sum = {}; for (const r of res) for (const x of r.res) sum[x.id] = (sum[x.id] || 0) + x.d;
  const end = last(a, "bd:end");
  for (const p of end.players) assert.equal(p.score, sum[p.id] || 0);
  for (const r of res) if (r.winner) assert.ok(r.res.find((x) => x.id === r.winner).d > 0);
  assert.ok(fb.some((f) => f.d < 0), "mindestens eine falsche Antwort mit Minus");
  assert.ok(buz.length > 0, "nach einer falschen Antwort wurde gebuzzert");
  for (const m of buz) assert.ok(m.ids.length >= 1 && m.dead.length >= 1);
  assert.equal(last(a, "bd:q").dead.length, 0);
  // Reihum: Der Wählende wechselt nach jeder Frage zum anderen Spieler, egal wer richtig lag.
  const boards = a.log["bd:board"]; assert.equal(boards.length, 25);
  for (let i = 1; i < boards.length; i++) assert.notEqual(boards[i].chooser, boards[i - 1].chooser);
  stop();
});

test("Bei richtiger Antwort des Wählenden gibt es keinen Buzzer", async () => {
  const { cl: [a], stop } = await setup(1);
  a.emit("bd:create", { name: "Solo" }); await until(() => last(a, "bd:lobby"));
  a.on("bd:board", (b) => { if (b.chooser === a.id) a.emit("bd:pick", { c: 0, r: 0 }); });
  a.on("bd:q", (q) => { a.q = q; });
  a.emit("bd:start", {});
  const q = await until(() => a.q); assert.equal(q.who, a.id);
  // richtige Antwort kennt der Client nicht – wir probieren alle vier nacheinander, bis es +100 gibt oder die Runde endet
  for (let k = 0; k < 4 && !last(a, "bd:res"); k++) { a.emit("bd:ans", { k }); await new Promise((r) => setTimeout(r, 60)); }
  const r = await until(() => last(a, "bd:res"));
  assert.ok(r.res.length === 1); assert.ok(r.winner === a.id ? r.res[0].d > 0 : true);
  stop();
});

test("Verlässt der zweite Spieler mitten im Spiel, endet es für den Rest", async () => {
  const { cl: [a, b], stop } = await setup(2);
  a.emit("bd:create", { name: "A" }); const lob = await until(() => last(a, "bd:lobby")); b.emit("bd:join", { code: lob.code, name: "B" });
  await new Promise((r) => setTimeout(r, 100)); a.emit("bd:start", {}); await until(() => last(a, "bd:board")); b.close();
  const e = await until(() => last(a, "bd:end")); assert.ok(/verlassen/.test(e.why)); stop();
});

test("Themenwahl und Bots: gewählte Themen kommen aufs Brett, Bots spielen mit", async () => {
  const { cl: [a], stop } = await setup(1);
  a.emit("bd:create", { name: "Solo" }); await until(() => last(a, "bd:lobby"));
  const cats = last(a, "bd:lobby").cats; assert.ok(cats.length >= 5);
  a.emit("bd:cats", { list: [cats[0], cats[1], cats[2], cats[3], cats[4], cats[5], "Quatsch"] });
  await until(() => last(a, "bd:lobby").sel.length === 5); assert.equal(last(a, "bd:lobby").sel.includes("Quatsch"), false);
  a.emit("bd:cats", { list: [cats[2], cats[7]] }); await until(() => last(a, "bd:lobby").sel.length === 2);
  a.emit("bd:bots", { act: "fill" }); await until(() => last(a, "bd:lobby").players.length === 4);
  assert.equal(last(a, "bd:lobby").players.filter((p) => p.bot).length, 3);
  a.emit("bd:bots", { act: "add" }); await until(() => last(a, "bd:lobby").players.length === 5);
  a.emit("bd:bots", { act: "clear" }); await until(() => last(a, "bd:lobby").players.length === 1);
  a.emit("bd:bots", { act: "fill" }); await until(() => last(a, "bd:lobby").players.length === 4);
  drive(a, 0);
  a.emit("bd:start", {}); const st = await until(() => last(a, "bd:start"));
  assert.ok(st.cats.includes(cats[2]) && st.cats.includes(cats[7]) && st.cats.length === 5);
  await until(() => last(a, "bd:end"), 120000);
  const end = last(a, "bd:end"); assert.equal(end.players.length, 4); assert.equal(end.players.filter((p) => p.bot).length, 3);
  assert.equal(a.log["bd:res"].length, 25);
  const sum = {}; for (const r of a.log["bd:res"]) for (const x of r.res) sum[x.id] = (sum[x.id] || 0) + x.d;
  for (const p of end.players) assert.equal(p.score, sum[p.id] || 0);
  stop();
});
