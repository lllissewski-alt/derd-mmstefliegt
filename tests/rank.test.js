const test = require("node:test"), assert = require("node:assert");
process.env.DUEL_REVEAL = "30"; process.env.DUEL_ROUNDS = "4"; process.env.DUEL_BOT_MS = "300";
process.env.RANKED_FILE = require("path").join(require("os").tmpdir(), "rk-test-" + process.pid + "-" + Date.now() + ".json");
process.env.SURVIVE_FILE = process.env.RANKED_FILE + ".s"; process.env.ACCOUNTS_FILE = process.env.RANKED_FILE + ".a";
process.env.SUPABASE_URL = ""; process.env.SUPABASE_KEY = "";
const rank = require("../rank"), accounts = require("../accounts");
const { Server } = require("socket.io"), http = require("http"), ioc = require("socket.io-client");

test("Ränge: Holz bis Diamant je 3 Stufen à 100, ab 1500 Investigated", () => {
  const L = (e) => rank.info(e).label;
  assert.equal(L(0), "Holz 1"); assert.equal(L(99), "Holz 1"); assert.equal(L(100), "Holz 2"); assert.equal(L(299), "Holz 3");
  assert.equal(L(300), "Eisen 1"); assert.equal(L(600), "Silber 1"); assert.equal(L(900), "Gold 1"); assert.equal(L(1200), "Diamant 1");
  assert.equal(L(1499), "Diamant 3"); assert.equal(L(1500), "Investigated"); assert.equal(L(2100), "Investigated");
  assert.equal(rank.info(1534).pts, 34); assert.equal(rank.info(1250).pts, 50);
});

test("Fragenniveau steigt mit dem Rang", () => {
  const f = (e) => rank.diffFor(e)[0].join();
  assert.equal(f(100), "1"); assert.equal(f(450), "1,2"); assert.equal(f(700), "2"); assert.equal(f(1000), "2,3"); assert.equal(f(1300), "3");
});

test("Platzierung: nach 3 Spielen gibt es eine Wertung, vorher keine", () => {
  const a = rank.ensure("pa", "AAAAAA", "A", "x"), b = rank.ensure("pb", "BBBBBB", "B", "x");
  for (let i = 0; i < 3; i++) {
    assert.equal(a.elo, null);
    const r = rank.result(a, b, [800, 300], [4, 1], 4, 0, false, false);
    assert.equal(r[0].placed, i === 2); assert.equal(r[0].delta, 0);
  }
  assert.ok(a.elo >= 900 && a.elo <= 1100, "3 Siege: hoch (" + a.elo + ")"); assert.ok(b.elo >= 350 && b.elo < 600, "3 Niederlagen: niedrig (" + b.elo + ")");
});

test("Wertung: ca. +30 bei Sieg gegen Gleichstarke, Perfekt +5, Serie, Verlierer minus, nie unter 0", () => {
  const a = rank.ensure("ea", "AAAAAB", "A", "x"), b = rank.ensure("eb", "BBBBBC", "B", "x");
  a.elo = 1000; b.elo = 1000; a.g = b.g = 9; a.streak = 0;
  let r = rank.result(a, b, [400, 380], [3, 3], 4, 0, false, false);       // knapp, nicht perfekt
  assert.ok(r[0].delta >= 20 && r[0].delta <= 30, "knapper Sieg " + r[0].delta); assert.ok(r[1].delta <= -20 && r[1].delta >= -30);
  a.elo = b.elo = 1000; a.streak = 0;
  r = rank.result(a, b, [600, 100], [4, 1], 4, 0, false, false);           // klar und perfekt
  assert.ok(r[0].parts.some((p) => p.l === "Alles richtig" && p.v === 5)); assert.ok(r[0].delta >= 35, "klarer Sieg " + r[0].delta);
  a.elo = b.elo = 1000; a.streak = 2;                                       // dritter Sieg in Folge
  r = rank.result(a, b, [500, 300], [3, 2], 4, 0, false, false);
  assert.ok(r[0].parts.some((p) => /^Serie/.test(p.l) && p.v === 5));
  a.elo = 1000; b.elo = 400; a.streak = 0; r = rank.result(a, b, [500, 300], [3, 2], 4, 0, false, false);
  assert.ok(r[0].delta < 15 && r[0].delta >= 8, "Favorit gewinnt wenig " + r[0].delta); assert.ok(r[1].delta <= -8 && r[1].delta > -20);
  a.elo = 1000; b.elo = 400; r = rank.result(a, b, [100, 600], [1, 4], 4, 1, false, false); assert.ok(r[1].delta >= 45, "Außenseiter gewinnt viel " + r[1].delta);
  b.elo = 5; a.elo = 1000; rank.result(a, b, [600, 100], [4, 1], 4, 0, false, false); assert.ok(b.elo >= 0);
  a.elo = b.elo = 1000; r = rank.result(a, b, [300, 300], [2, 2], 4, -1, false, false); assert.equal(r[0].delta, 0 + r[0].delta); assert.ok(Math.abs(r[0].delta) <= 8);
});

test("Investigated: Bestenliste", () => {
  const a = rank.ensure("ia", "IAAAAA", "Top1", "x"), b = rank.ensure("ib", "IBBBBB", "Top2", "x");
  a.elo = 1620; b.elo = 1555; const bd = rank.board();
  assert.equal(bd[0].name, "Top1"); assert.equal(bd[0].r, 1); assert.equal(rank.pos("ib"), 2); assert.ok(!bd.some((x) => x.elo < 1500));
});

test("Ranked per Socket: nur mit Konto, Match mit Wertung, keine Revanche", async () => {
  const srv = http.createServer(), io = new Server(srv); require("../duel")(io); await new Promise((r) => srv.listen(0, r));
  const url = "http://localhost:" + srv.address().port, mk = () => new Promise((res) => { const c = ioc(url, { forceNew: true }); c.on("connect", () => res(c)); });
  const a = await mk(), b = await mk(), n = await mk();
  const err = []; n.on("du:err", (m) => err.push(m)); n.emit("du:rfind", { fid: "NNNNNN", name: "N", av: "p.cowboy" });
  await new Promise((r) => setTimeout(r, 200)); assert.equal(err.length, 1);
  const ends = {}; for (const [k, c] of [["a", a], ["b", b]]) { c.on("du:q", (q) => setTimeout(() => c.emit("du:ans", { i: q.i, k: 0 }), 5)); c.on("du:end", (e) => (ends[k] = e)); }
  let m1; a.on("du:match", (m) => (m1 = m));
  a.emit("du:rfind", { fid: "RAAAAA", name: "RA", av: "p.cowboy", token: accounts.makeToken("rana") });
  b.emit("du:rfind", { fid: "RBBBBB", name: "RB", av: "p.cowboy", token: accounts.makeToken("ranb") });
  const t0 = Date.now(); while (!(ends.a && ends.b) && Date.now() - t0 < 20000) await new Promise((r) => setTimeout(r, 50));
  assert.ok(ends.a && ends.b); assert.equal(m1.ranked, true); assert.ok(m1.opp.rk);
  assert.equal(ends.a.ranked, true); assert.equal(ends.a.rk.view.g, 1); assert.equal(ends.a.rk.before, null);
  a.emit("du:again"); await new Promise((r) => setTimeout(r, 100));
  const st = await new Promise((res) => { a.once("rk:status", res); a.emit("rk:status", { token: accounts.makeToken("rana") }); });
  assert.equal(st.acc, true); assert.equal(st.me.g, 1); assert.equal(st.me.left, 2);
  a.close(); b.close(); n.close(); io.close(); srv.close();
}, { timeout: 40000 });
