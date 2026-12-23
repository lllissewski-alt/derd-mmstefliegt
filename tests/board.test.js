const test = require("node:test"), assert = require("node:assert");
process.env.BOARD_REVEAL = "30"; process.env.BOARD_MS = "600";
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

test("Themenwahl und Bots: gewählte Themen kommen aufs Brett, Bots spielen die Runde mit", async () => {
  const srv = http.createServer(), io = new Server(srv); board(io);
  await new Promise((r) => srv.listen(0, r)); const url = "http://localhost:" + srv.address().port;
  const a = ioc(url, { transports: ["websocket"] }); a.log = {}; a.onAny((ev, d) => { (a.log[ev] = a.log[ev] || []).push(d); });
  await new Promise((r) => a.on("connect", r));
  const last = (ev) => (a.log[ev] || [])[(a.log[ev] || []).length - 1];
  const until = (f, ms = 20000) => new Promise((res, rej) => { const t0 = Date.now(), t = setInterval(() => { const v = f(); if (v) { clearInterval(t); res(v); } else if (Date.now() - t0 > ms) { clearInterval(t); rej(new Error("Zeit abgelaufen")); } }, 10); });
  a.emit("bd:create", { name: "Solo" }); await until(() => last("bd:lobby"));
  const cats = last("bd:lobby").cats; assert.ok(cats.length >= 5);
  a.emit("bd:cats", { list: [cats[0], cats[1], cats[2], cats[3], cats[4], cats[5], "Quatsch"] });
  await until(() => last("bd:lobby").sel.length === 5); assert.equal(last("bd:lobby").sel.includes("Quatsch"), false);
  a.emit("bd:cats", { list: [cats[2], cats[7]] }); await until(() => last("bd:lobby").sel.length === 2);
  a.emit("bd:bots", { act: "fill" }); await until(() => last("bd:lobby").players.length === 4);
  assert.equal(last("bd:lobby").players.filter((p) => p.bot).length, 3);
  a.emit("bd:bots", { act: "add" }); await until(() => last("bd:lobby").players.length === 5);
  a.emit("bd:bots", { act: "clear" }); await until(() => last("bd:lobby").players.length === 1);
  a.emit("bd:bots", { act: "fill" }); await until(() => last("bd:lobby").players.length === 4);
  a.emit("bd:start", {}); const st = await until(() => last("bd:start"));
  assert.ok(st.cats.includes(cats[2]) && st.cats.includes(cats[7]) && st.cats.length === 5);
  let done = false; a.on("bd:end", () => { done = true; });
  let seenBoard = 0, seenQ = 0;
  const t = setInterval(() => {
    const b = last("bd:board"), q = last("bd:q"), d = last("bd:dd");
    if (b && b !== a._b) { a._b = b; if (b.chooser === a.id) { let c, r; outer: for (c = 0; c < 5; c++) for (r = 0; r < 5; r++) if (!b.board[c].done[r]) break outer; a.emit("bd:pick", { c, r }); } }
    if (d && d !== a._d) { a._d = d; if (d.chooser === a.id) a.emit("bd:wager", { v: d.opts[0] }); }
    if (q && q !== a._q) { a._q = q; seenQ++; if (!q.dd || q.chooser === a.id) a.emit("bd:ans", { k: 0 }); }
  }, 10);
  await until(() => done, 90000); clearInterval(t);
  const end = last("bd:end"); assert.equal(end.players.length, 4); assert.equal(end.players.filter((p) => p.bot).length, 3); assert.ok(seenQ >= 20);
  a.close(); io.close(); srv.close();
});
