const express = require("express"), http = require("http"), { Server } = require("socket.io");
const app = express(), srv = http.createServer(app), io = new Server(srv);
app.use(express.static(__dirname + "/public"));

let Edge = null;
try { if (process.env.FREE_TTS !== "0") Edge = require("msedge-tts"); } catch (e) {}
let edgeFails = 0;

const { BASE = [], buildStaticPool, gen: genQ } = require("./questions");
const KEY = process.env.ANTHROPIC_API_KEY, MODEL = process.env.CLAUDE_MODEL || "claude-haiku-5-5", TTS = process.env.OPENAI_API_KEY;
const ttsOn = () => !!TTS || (!!Edge && edgeFails < 3);

const COL = ["#7c3aed", "#db2777", "#f59e0b", "#16a34a", "#0ea5e9", "#ef4444", "#14b8a6", "#64748b"], JT = ["pass", "hint", "time"];
const sleep = ms => new Promise(r => setTimeout(r, ms)), pick = a => a[Math.random() * a.length | 0], rnd = (a, b) => a + ((Math.random() * (b - a + 1)) | 0);
const DUMB = ["Pizza", "Der Mond", "Bayern München", "42", "Hund", "Schnitzel", "Napoleon", "Ich sag mal Berlin", "Mario", "WLAN", "Kartoffel", "Dinosaurier"];
const NAMES = ["Lena", "Max", "Tobi", "Jule", "Finn", "Mia", "Ole", "Emma", "Ben"], AV = ["🐸", "🐼", "🦁", "🐙", "🦄", "🐵", "🐧", "🤖", "👽", "🧙", "🥷", "🦖", "🐱", "🐶", "🐷"];
const gen = () => (typeof genQ === "function" ? genQ() : pick(BASE));

const fold = s => String(s).toLowerCase().trim().replace(/[.!?]/g, "").replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
function lev(a, b) {
  const m = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    let p = m[0]; m[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const t = m[j];
      m[j] = Math.min(m[j] + 1, m[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1));
      p = t;
    }
  }
  return m[b.length];
}
const fuzzy = (a, ans) => {
  a = fold(a);
  return ans.some(r => {
    r = fold(r);
    return r.length <= 3 ? a.split(/\s+/).includes(r) : a.includes(r) || lev(a, r) <= Math.floor(r.length / 4);
  });
};

async function claude(prompt, max) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": KEY, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: MODEL, max_tokens: max, messages: [{ role: "user", content: prompt }] })
  });
  const j = await r.json();
  return j.content[0].text;
}

async function judge(Q, a, ai) {
  a = String(a);
  if (Q.type === "exact") {
    const n = s => fold(s).replace(/[^a-z0-9]/g, "");
    return n(a) === n(Q.a[0]);
  }
  if (Q.type === "num" || Q.type === "est") {
    const m = a.replace(",", ".").match(/-?\d+(\.\d+)?/);
    if (!m) return false;
    const v = parseFloat(Q.a[0]);
    return Math.abs(+m[0] - v) <= Math.abs(v) * (Q.tol || 0) + 1e-9;
  }
  if (!ai || !KEY) return fuzzy(a, Q.a);
  try {
    const t = await claude(`Quizfrage: ${Q.q}\nRichtige Antwort: ${Q.a.join(" / ")}\nAntwort des Spielers: ${a}\nIst die Antwort inhaltlich richtig? Rechtschreib- und Tippfehler, andere Formulierungen und Synonyme sind egal. Antworte nur mit JA oder NEIN.`, 5);
    return /^ja/i.test(t.trim());
  } catch (e) {
    return fuzzy(a, Q.a);
  }
}

function hintFor(Q) {
  if (Q.hint) return Q.hint;
  const a = Q.a[0], v = parseFloat(a);
  if (Q.type === "num" || Q.type === "est") return `Die Zahl liegt zwischen ${Math.floor(v * .6)} und ${Math.ceil(v * 1.5)}.`;
  if (a.length === 1) return "Es ist ein " + ("AEIOUÄÖÜ".includes(a) ? "Vokal." : "Konsonant.");
  return Q.type === "exact" ? `Das Wort beginnt mit „${a[0].toUpperCase()}“ und hat ${a.length} Buchstaben.` : `Die Antwort hat ${a.replace(/ /g, "").length} Buchstaben.`;
}

function poolFromQuestions(cat) {
  if (typeof buildStaticPool === "function") {
    const p = buildStaticPool(cat);
    if (Array.isArray(p) && p.length) return p;
  }
  return shuf(BASE);
}

async function refill(r) {
  if (KEY) {
    try {
      const t = await claude(`Erstelle 20 anspruchsvolle deutsche Quizfragen (Thema: ${r.set.cat === "Mix" ? "gemischtes Wissen" : r.set.cat}, gehobenes bis schweres Niveau, knifflig aber fair), 14 normale Fragen mit kurzer eindeutiger Antwort und 6 Schätzfragen (t="est", a = eine Zahl, tol = erlaubte Abweichung 0.1 bis 0.2). Gib zu jeder Frage einen kleinen Tipp "h", der die Antwort nicht verrät. Bereits gestellt, nicht wiederholen: ${[...r.seen].slice(-40).join(" | ")}. Nur JSON: [{"q":"...","a":["Antwort","Alternative"],"t":"text","tol":0,"h":"..."}]`, 4000);
      r.pool = JSON.parse(t.slice(t.indexOf("["), t.lastIndexOf("]") + 1)).map(x => ({
        q: x.t === "est" && !/^Schätze/.test(x.q) ? "Schätze: " + x.q : x.q,
        a: x.a.map(String),
        type: x.t === "est" ? "est" : "text",
        tol: x.tol || .15,
        hint: x.h
      }));
    } catch (e) {}
  }
  if (!r.pool.length) r.pool = poolFromQuestions(r.set.cat);
}

async function nextQ(r) {
  for (let i = 0; i < 40; i++) {
    let Q;
    if (Math.random() < (r.set.cat === "Mix" || r.set.cat === "Sprache & Logik" ? .25 : 0)) {
      Q = gen();
    } else {
      if (!r.pool.length) await refill(r);
      Q = r.pool.pop();
    }
    const key = Q && Q.q + (Q.img || "");
    if (Q && !r.seen.has(key)) {
      r.seen.add(key);
      return Q;
    }
  }
  r.seen.clear();
  return gen();
}

function typo(s) {
  if (s.length < 4) return s;
  const i = 1 + (Math.random() * (s.length - 2) | 0);
  return Math.random() < .5 ? s.slice(0, i) + s.slice(i + 1) : s.slice(0, i) + s[i] + s.slice(i);
}

function botAns(p, Q) {
  const ok = Math.random() < p.skill, v = parseFloat(Q.a[0]);
  if (Q.type === "num" || Q.type === "est") {
    const t = Q.tol || 0;
    if (ok) return String(Math.round(v * (1 + (Math.random() * 2 - 1) * t * .8) * 100) / 100);
    const d = Math.random() < .5 ? -1 : 1;
    return String(t ? Math.round(v * (1 + d * (t + .15 + Math.random() * .6))) : v + d * rnd(1, 9));
  }
  if (Q.type === "exact") return ok ? Q.a[0] : typo(Q.a[0]);
  if (ok) {
    const a = pick(Q.a);
    return Math.random() < .25 ? typo(a) : a;
  }
  const x = Math.random();
  if (x < .5 && BASE.length) return pick(BASE).a[0];
  if (x < .65) return pick(["Keine Ahnung", "Hmm, weiß nicht", "Ähm... Dienstag?"]);
  return pick(DUMB);
}

const rooms = new Map();
function mk(pub) {
  let c;
  do c = Array.from({ length: 4 }, () => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[Math.random() * 31 | 0]).join("");
  while (rooms.has(c));
  const r = { code: c, pub, ps: [], on: false, dead: false, pool: [], seen: new Set(), pend: null, cur: null, timer: null, grace: null, set: { hearts: 3, t: 15, per: 2, fin: 5, cat: "Mix", jok: 3 } };
  rooms.set(c, r);
  return r;
}
const emit = (r, e, d) => io.to(r.code).emit(e, d), host = r => r.ps.find(p => !p.bot);
const sync = r => emit(r, "room", {
  code: r.code, pub: r.pub, on: r.on, host: host(r)?.id, hmax: r.set.hearts, per: r.set.per, t: r.set.t, ai: !!KEY, tts: ttsOn(),
  ps: r.ps.map(p => ({
    id: p.id, name: p.name, av: p.av, color: p.color, motto: p.motto, pic: p.pic,
    h: p.h, dots: p.dots, jk: p.jk, bot: !!p.bot,
    wrong: p.log.filter(l => !l.ok).map(l => ({ q: l.q, a: l.a, r: l.r }))
  }))
});

function join(sock, r, d) {
  if (r.on || r.ps.length >= 10) return sock.emit("err", "Raum ist voll oder das Spiel läuft schon.");
  clearTimeout(r.grace);
  sock.join(r.code); sock.rm = r;
  const pic = typeof d.pic === "string" && d.pic.startsWith("data:image/jpeg;base64,") && d.pic.length < 45000 ? d.pic : "";
  r.ps.push({ id: sock.id, name: String(d.name || "Spieler").slice(0, 14), av: String(d.av || "🦊").slice(0, 4), color: /^#[0-9a-f]{6}$/i.test(d.color) ? d.color : "#7c3aed", motto: String(d.motto || "").slice(0, 30), pic, h: 3, log: [], dots: [], jk: [] });
  sync(r);
  if (r.pub) {
    if (r.ps.length >= 10) begin(r, 4);
    else if (!r.timer) { r.timer = setTimeout(() => begin(r, 4), 20000); emit(r, "count", 20); }
  }
}

function drop(sock) {
  const r = sock.rm; if (!r) return;
  sock.leave(r.code); sock.rm = null;
  const p = r.ps.find(x => x.id === sock.id); if (!p) return;
  if (!r.on) {
    setTimeout(() => { if (!io.sockets.sockets.get(p.id)) r.ps = r.ps.filter(x => x !== p); sync(r); }, 15000);
  } else {
    p.bot = true; p.skill = .5; p.wasHuman = true;
  }
  if (r.pend) {
    r.pend.ids = r.pend.ids.filter(i => i !== p.id);
    if (r.pend.ids.every(i => i in r.pend.got)) r.pend.done();
  }
  if (!host(r)) {
    clearTimeout(r.grace);
    r.grace = setTimeout(() => { if (!host(r)) { r.dead = true; clearTimeout(r.timer); rooms.delete(r.code); if (r.pend) r.pend.done(); } }, 180000);
  } else sync(r);
}

function submit(sock, v) {
  const r = sock.rm, w = r && r.pend;
  if (!w || !w.ids.includes(sock.id) || sock.id in w.got) return;
  w.got[sock.id] = v;
  if (w.ids.every(i => i in w.got)) w.done();
}

const ask = (r, ids, ms) => new Promise(res => {
  const got = {}; let t, end = Date.now() + ms;
  const done = () => { clearTimeout(t); r.pend = null; res(got); };
  t = setTimeout(done, ms);
  r.pend = { ids, got, done, left: () => Math.max(0, end - Date.now()), ext: x => { clearTimeout(t); const l = Math.max(0, end - Date.now()) + x; end = Date.now() + l; t = setTimeout(done, l); } };
});

function begin(r, min, d) {
  if (r.on || r.dead || !host(r)) return;
  clearTimeout(r.timer); r.timer = null; r.pool = [];
  if (d) {
    const c = (v, a, b) => Math.min(b, Math.max(a, Math.round(+v) || a));
    r.set = { hearts: c(d.hearts, 1, 5), t: [10, 15, 20].includes(+d.t) ? +d.t : 15, per: c(d.per, 1, 3), fin: +d.fin === 10 ? 10 : 5, cat: String(d.cat || "Mix").slice(0, 20), jok: c(d.jok, 0, 3) };
  }
  const want = Math.max(min, r.ps.length);
  while (r.ps.length < want) {
    const n = pick(NAMES.filter(x => !r.ps.some(p => p.name === x)));
    const used = r.ps.map(p => p.av);
    r.ps.push({ id: "bot" + Math.random(), name: n, av: pick(AV.filter(a => !used.includes(a))), color: pick(COL), motto: "", h: 3, log: [], dots: [], jk: [], bot: true, skill: .45 + Math.random() * .35 });
  }
  r.ps.forEach(p => { p.h = r.set.hearts; p.jk = p.bot ? [] : JT.slice(0, r.set.jok); p.dots = []; p.log = []; });
  r.on = true; sync(r); play(r).catch(e => { if (e !== "x") console.error(e); });
}

async function play(r) {
  const T = r.set.t * 1000, nap = async ms => { await sleep(ms); if (r.dead) throw "x"; }, alive = () => r.ps.filter(p => p.h > 0), lead = t => 600 + t.length * 45 + (ttsOn() ? 600 : 0), sayMs = t => 1000 + t.length * 75 + (ttsOn() ? 1000 : 0);

  async function estimateTiebreak(players, reasonText) {
    const allEst = poolFromQuestions("Mix").filter(q => q.type === "est");
    const Q = pick(allEst) || { q: "Schätze: Wie hoch ist der Eiffelturm in Metern?", a: ["330"], type: "est" };
    const target = parseFloat(Q.a[0]);
    emit(r, "q", { id: "all", text: reasonText + " Schätzfrage: " + Q.q, label: "Stechen", img: Q.img });
    await nap(lead(Q.q));
    emit(r, "go", { id: "all", ms: T });
    const hs = players.filter(p => !p.bot).map(p => p.id);
    const g = hs.length ? await ask(r, hs, T) : {};
    if (r.dead) throw "x";
    emit(r, "stop");
    let worst = players[0], maxDiff = -1;
    const res = players.map(p => {
      const raw = p.bot ? botAns(p, Q) : (g[p.id] || "");
      const m = String(raw).replace(",", ".").match(/-?\d+(\.\d+)?/);
      const val = m ? parseFloat(m[0]) : NaN;
      const diff = isNaN(val) ? Infinity : Math.abs(val - target);
      if (diff > maxDiff) { maxDiff = diff; worst = p; }
      return { name: p.name, a: raw || "(keine)", diff: isFinite(diff) ? Math.round(diff) : "—" };
    });
    worst.h--; sync(r);
    emit(r, "result", { tally: res.map(x => ({ name: `${x.name} (${x.a})`, v: x.diff })), out: worst.name, dead: worst.h < 1 });
    await nap(Math.max(6000, sayMs(worst.name + " lag am weitesten daneben und verliert ein Herz!")));
  }

  async function doTurn(p, Q, label, forced) {
    r.cur = { id: p.id, Q, forced: !!forced, fin: false };
    emit(r, "q", { id: p.id, text: Q.q, img: Q.img, label, forced: !!forced });
    await nap(lead(Q.q));
    emit(r, "go", { id: p.id, ms: T });
    let a;
    if (p.bot) { await nap(2000 + Math.random() * (T - 4500)); a = botAns(p, Q); }
    else { const g = await ask(r, [p.id], T); if (r.dead) throw "x"; a = g[p.id] || "(keine Antwort)"; }
    emit(r, "stop");
    if (a === "__pass__" && !forced) {
      p.dots.push("s"); sync(r);
      emit(r, "verdict", { id: p.id, name: p.name, pass: 1 });
      await nap(Math.max(2200, sayMs(p.name + " gibt die Frage weiter.")));
      const al = alive(), o = al[(al.indexOf(p) + 1) % al.length];
      if (o && o !== p) await doTurn(o, Q, "Weitergegeben von " + p.name, true);
      return;
    }
    const ok = await judge(Q, a, !p.bot);
    p.log.push({ q: Q.q, i: Q.img, a, ok, r: Q.a[0] });
    p.dots.push(ok ? "g" : "r"); sync(r);
    emit(r, "verdict", { id: p.id, name: p.name, a, ok, right: Q.a[0] });
    await nap(Math.max(ok ? 2200 : 3200, sayMs(ok ? "Genau, das stimmt!" : "Leider falsch. Die richtige Antwort lautet: " + Q.a[0])));
  }

  let round = 0;
  while (alive().length > 2) {
    round++; const order = alive(); order.forEach(p => { p.log = []; p.dots = []; }); sync(r);
    emit(r, "round", round); await nap(Math.max(1500, sayMs("Runde " + round)));
    for (let k = 0; k < r.set.per; k++) for (const p of order) { if (p.h < 1) continue; await doTurn(p, await nextQ(r), "Runde " + round); }
    const cand = alive();
    if (cand.every(p => p.log.every(l => l.ok))) {
      await estimateTiebreak(cand, "Alle hatten alles richtig!");
      continue;
    }
    emit(r, "vote", { ps: cand.map(p => ({ id: p.id, wrong: p.log.filter(l => !l.ok) })), ms: 30000 });
    const humans = cand.filter(p => !p.bot).map(p => p.id); const g = humans.length ? await ask(r, humans, 30000) : {}; if (r.dead) throw "x";
    const tally = Object.fromEntries(cand.map(p => [p.id, 0]));
    for (const [id, v] of Object.entries(g)) if (v !== id && id in tally && v in tally) tally[v]++;
    for (const b of cand.filter(p => p.bot)) { const w = cand.filter(x => x !== b).map(x => [x, x.log.filter(l => !l.ok).length + Math.random() * 1.2]).sort((x, y) => y[1] - x[1])[0][0]; tally[w.id]++; }
    const mx = Math.max(...Object.values(tally));
    const tied = cand.filter(p => tally[p.id] === mx);
    if (tied.length > 1) {
      await estimateTiebreak(tied, "Gleichstand beim Voting!");
    } else {
      const out = tied[0]; out.h--; sync(r);
      emit(r, "result", { tally: cand.map(p => ({ name: p.name, v: tally[p.id] })), out: out.name, dead: out.h < 1 });
      await nap(Math.max(5500, sayMs(out.name + " fliegt raus!")));
    }
  }

  const f = alive(); f.forEach(p => p.dots = []); sync(r); let sc = [0, 0], n = 0;
  emit(r, "final", f.map(p => p.name));
  await nap(Math.max(3500, sayMs("Das Finale. " + f[0].name + " gegen " + f[1].name)));
  while (n < r.set.fin || sc[0] === sc[1]) {
    n++; const Q = await nextQ(r); r.cur = { id: "all", Q, fin: true };
    emit(r, "q", { id: "all", text: Q.q, img: Q.img, label: n > r.set.fin ? "Stechen" : `Finale ${n} von ${r.set.fin}` });
    await nap(lead(Q.q)); emit(r, "go", { id: "all", ms: T });
    const hs = f.filter(p => !p.bot).map(p => p.id); let g = {};
    if (hs.length) g = await ask(r, hs, T); else await nap(5000);
    if (r.dead) throw "x";
    emit(r, "stop");
    const answers = f.map(p => p.bot ? botAns(p, Q) : (g[p.id] || "(keine Antwort)"));
    const res = await Promise.all(f.map((p, i) => judge(Q, answers[i], !p.bot)));
    res.forEach((x, i) => { if (x) sc[i]++; });
    emit(r, "fverdict", {
      right: Q.a[0],
      res: f.map((p, i) => ({ name: p.name, ok: res[i], a: answers[i] })),
      sc
    });
    await nap(Math.max(5500, sayMs("Die richtige Antwort lautet: " + Q.a[0])));
  }
  const w = sc[0] > sc[1] ? f[0] : f[1]; emit(r, "end", { name: w.name, av: w.av, sc });
  await nap(Math.max(7000, sayMs(w.name + " gewinnt!")));
  r.ps = r.ps.filter(p => !p.bot); r.ps.forEach(p => { p.h = r.set.hearts; p.log = []; p.dots = []; p.jk = []; }); r.on = false; r.cur = null; sync(r);
}

const cache = new Map(), hits = new Map(); setInterval(() => hits.clear(), 60000);
const esc = t => t.replace(/[<>&"']/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" }[c]));
function edgeSpeak(text) {
  return new Promise(async (res, rej) => {
    try {
      const t = new Edge.MsEdgeTTS();
      await t.setMetadata(process.env.TTS_VOICE_FREE || "de-DE-ConradNeural", Edge.OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
      const { audioStream } = t.toStream(esc(text));
      const ch = [];
      audioStream.on("data", d => ch.push(d));
      audioStream.on("end", () => ch.length ? res(Buffer.concat(ch)) : rej(new Error("leer")));
      audioStream.on("close", () => ch.length && res(Buffer.concat(ch)));
      audioStream.on("error", rej);
      setTimeout(() => rej(new Error("zeit")), 12000);
    } catch (e) { rej(e); }
  });
}

app.get("/tts", async (q, res) => {
  const t = String(q.query.t || "").slice(0, 300); if (!ttsOn() || !t) return res.sendStatus(404);
  const n = (hits.get(q.ip) || 0) + 1; hits.set(q.ip, n); if (n > 150) return res.sendStatus(429);
  try {
    let b = cache.get(t);
    if (!b) {
      if (TTS) {
        const r = await fetch("https://api.openai.com/v1/audio/speech", {
          method: "POST",
          headers: { "content-type": "application/json", authorization: "Bearer " + TTS },
          body: JSON.stringify({ model: process.env.TTS_MODEL || "gpt-4o-mini-tts", voice: process.env.TTS_VOICE || "ash", input: t, instructions: "Sprich Deutsch wie ein charmanter, lebendiger Quizshow-Moderator.", response_format: "mp3" })
        });
        if (!r.ok) return res.sendStatus(502);
        b = Buffer.from(await r.arrayBuffer());
      } else {
        try { b = await edgeSpeak(t); edgeFails = 0; }
        catch (e) { edgeFails++; console.error("Gratis-Stimme fehlgeschlagen:", e.message); return res.sendStatus(502); }
      }
      cache.set(t, b);
      if (cache.size > 300) cache.delete(cache.keys().next().value);
    }
    res.set("content-type", "audio/mpeg").send(b);
  } catch (e) { res.sendStatus(500); }
});

io.on("connection", s => {
  s.on("pub", d => { drop(s); join(s, [...rooms.values()].find(x => x.pub && !x.on && x.ps.length < 10) || mk(true), d); });
  s.on("create", d => { drop(s); join(s, mk(false), d); });
  s.on("join", d => { drop(s); const r = rooms.get(String(d.code || "").toUpperCase().replace(/[^A-Z0-9]/g, "")); if (!r) return s.emit("err", "Diesen Raum gibt es nicht."); join(s, r, d); });
  s.on("rejoin", d => {
    const r = rooms.get(String(d.code || "").toUpperCase().replace(/[^A-Z0-9]/g, ""));
    if (!r) return s.emit("err", "Raum existiert nicht mehr.");
    const old = r.ps.find(p => p.name === String(d.name || "").slice(0, 14) && (p.bot || p.wasHuman));
    if (old) {
      old.id = s.id; old.bot = false; old.wasHuman = false;
      s.join(r.code); s.rm = r; sync(r);
      return s.emit("rejoined", { code: r.code });
    }
    join(s, r, d);
  });
  s.on("start", d => { const r = s.rm; if (r && !r.pub && host(r)?.id === s.id && d) begin(r, Math.min(10, Math.max(3, +d.fill || 4)), d); });
  s.on("answer", v => { v = String(v).slice(0, 200); submit(s, v === "__pass__" ? "__pass__" : v); });
  s.on("vote", v => submit(s, String(v)));
  s.on("joker", t => {
    const r = s.rm; if (!r || !r.on || !r.cur || !r.pend) return;
    const p = r.ps.find(x => x.id === s.id);
    if (!p || !r.pend.ids.includes(s.id) || !p.jk.includes(t) || (!r.cur.fin && r.cur.id !== s.id) || (t === "pass" && (r.cur.fin || r.cur.forced))) return;
    p.jk = p.jk.filter(x => x !== t);
    if (t === "hint") s.emit("hint", hintFor(r.cur.Q));
    if (t === "time") { const left = r.pend.left(); r.pend.ext(15000); emit(r, "pause", { ms: 15000, left }); }
    if (t === "pass") submit(s, "__pass__");
    sync(r);
  });
  s.on("rtc", d => { const r = s.rm; if (!r || r.pub || !d) return; const to = io.sockets.sockets.get(d.to); if (to && to.rm === r) to.emit("rtc", { from: s.id, data: d.data }); });
  s.on("leave", () => { drop(s); s.emit("left"); });
  s.on("disconnect", () => drop(s));
});

srv.listen(process.env.PORT || 3000, () => console.log("läuft auf Port " + (process.env.PORT || 3000)));
