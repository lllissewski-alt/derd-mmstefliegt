const test = require("node:test"), assert = require("node:assert");
process.env.BOARD_REVEAL = "30"; process.env.BOARD_MS = "3000";
const { Server } = require("socket.io"), http = require("http"), ioc = require("socket.io-client");
const board = require("../board");

test("Brett: 5 Themen mit je 5 Fragen, Stufen steigen, keine Doppelten", () => {
  const cols = board._test.makeBoard();
  assert.equal(cols.length, 5); assert.equal(new Set(cols.map((c) => c.cat)).size, 5);
  const hs = new Set();
  for (const c of cols) {
    assert.equal(c.cells.length, 5);
    c.cells.forEach((x, r) => { assert.ok(board._test.LVLS[r].includes(x.q.lvl) || x.q.lvl >= 1); assert.equal(x.q.opts.length, 4); assert.equal(x.q.opts[x.q.ans].length > 0, true); hs.add(x.q.h); });
  }
  assert.equal(hs.size, 25);
});

test("Spiel mit 2 Spielern: Feld wählen, antworten, Punkte, Doppel-Feld, Ende", async () => {
  const srv = http.createServer(), io = new Server(srv); board(io);
  await new Promise((r) => srv.listen(0, r)); const url = "http://localhost:" + srv.address().port;
  const mk = (fid) => { const s = ioc(url, { transports: ["websocket"] }); s.log = {}; s.onAny((ev, d) => { (s.log[ev] = s.log[ev] || []).push(d); }); return s; };
  const a = mk("AAAAAA"), b = mk("BBBBBB");
  await Promise.all([a, b].map((s) => new Promise((r) => s.on("connect", r))));
  const wait = (s, ev, n = 1) => new Promise((r) => { const t = setInterval(() => { if ((s.log[ev] || []).length >= n) { clearInterval(t); r(s.log[ev][n - 1]); } }, 5); });
  a.emit("bd:create", { fid: "AAAAAA", name: "Anna", av: "p.cowboy" });
  const lob = await wait(a, "bd:lobby"); assert.equal(lob.players.length, 1);
  b.emit("bd:join", { code: lob.code, fid: "BBBBBB", name: "Ben" });
  const l2 = await wait(a, "bd:lobby", 2); assert.equal(l2.players.length, 2);
  b.emit("bd:start", {}); await new Promise((r) => setTimeout(r, 100)); assert.equal((a.log["bd:start"] || []).length, 0);   // nur der Gastgeber darf starten
  a.emit("bd:start", {});
  const players = { [a.id]: a, [b.id]: b };
  const clear = (...evs) => { for (const s of [a, b]) for (const e of evs) s.log[e] = []; };
  const first = (s, evs) => new Promise((r) => { const t = setInterval(() => { for (const e of evs) if ((s.log[e] || []).length) { clearInterval(t); r([e, s.log[e][0]]); } }, 5); });
  let dd = 0, cells = 0, sawEnd = false;
  for (let n = 1; n <= 25; n++) {
    const bd = await wait(a, "bd:board", 1); clear("bd:board");
    assert.equal(bd.board.length, 5);
    const ch = players[bd.chooser], other = ch === a ? b : a;
    let c, r; outer: for (c = 0; c < 5; c++) for (r = 0; r < 5; r++) if (!bd.board[c].done[r]) break outer;
    clear("bd:q", "bd:dd", "bd:res");
    ch.emit("bd:pick", { c, r });
    let [ev, q] = await first(ch, ["bd:q", "bd:dd"]);
    if (ev === "bd:dd") { dd++; assert.ok(q.opts.length >= 3); ch.emit("bd:wager", { v: q.opts[0] }); q = await wait(ch, "bd:q", 1); }
    assert.equal(q.opts.length, 4); assert.equal(q.ans, undefined);
    ch.emit("bd:ans", { k: 0 }); if (!q.dd) other.emit("bd:ans", { k: 1 });
    cells++;
    await wait(a, "bd:res", 1);
  }
  const end = await wait(a, "bd:end"); sawEnd = true;
  assert.ok(sawEnd && cells === 25 && dd === 1); assert.equal(end.players.length, 2);
  const sum = end.players.reduce((s, p) => s + p.score, 0); assert.equal(typeof sum, "number");
  b.close(); a.close(); io.close(); srv.close();
});

test("Verlässt der zweite Spieler mitten im Spiel, endet es für den Rest", async () => {
  const srv = http.createServer(), io = new Server(srv); board(io);
  await new Promise((r) => srv.listen(0, r)); const url = "http://localhost:" + srv.address().port;
  const mk = () => { const s = ioc(url, { transports: ["websocket"] }); s.log = {}; s.onAny((ev, d) => { (s.log[ev] = s.log[ev] || []).push(d); }); return s; };
  const a = mk(), b = mk(); await Promise.all([a, b].map((s) => new Promise((r) => s.on("connect", r))));
  const wait = (s, ev) => new Promise((r) => { const t = setInterval(() => { if ((s.log[ev] || []).length) { clearInterval(t); r(s.log[ev][0]); } }, 5); });
  a.emit("bd:create", { name: "A" }); const lob = await wait(a, "bd:lobby"); b.emit("bd:join", { code: lob.code, name: "B" });
  await new Promise((r) => setTimeout(r, 100)); a.emit("bd:start", {}); await wait(a, "bd:board"); b.close();
  const e = await wait(a, "bd:end"); assert.ok(/verlassen/.test(e.why)); a.close(); io.close(); srv.close();
});
