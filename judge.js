// Prüft getippte Antworten: Tippfehler, Zahlwörter, "1,5 Millionen", "300.000", Nachnamen, "stimmt nicht" ...
const Qs = require("./questions");
const norm = (s) => String(s == null ? "" : s).toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
  .normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9+#%@&*/ ]+/g, " ").replace(/\s+/g, " ").trim();
function lev(a, b) { const m = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = m[0]; m[0] = i; for (let j = 1; j <= b.length; j++) { const t = m[j]; m[j] = Math.min(m[j] + 1, m[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return m[b.length]; }

// ---------- Zahlen ----------
const EIN = { null: 0, ein: 1, eins: 1, eine: 1, einen: 1, zwei: 2, zwo: 2, drei: 3, vier: 4, fuenf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10, elf: 11, zwoelf: 12, dreizehn: 13, vierzehn: 14, fuenfzehn: 15, sechzehn: 16, siebzehn: 17, achtzehn: 18, neunzehn: 19 };
const ZEH = { zwanzig: 20, dreissig: 30, vierzig: 40, fuenfzig: 50, sechzig: 60, siebzig: 70, achtzig: 80, neunzig: 90 };
const EN = global.QLANG === "en";
const E1 = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" "), E10 = "twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
const small = (w) => { const i = E1.indexOf(w); if (i >= 0) return i; const j = E10.indexOf(w); return j >= 0 ? 20 + j * 10 : null; };
// "two hundred and twenty-five" -> 225: liest Zahlwörter ab Stelle i, gibt [Wert, nächste Stelle] oder null
function wordsEn(ws, i) {
  let total = 0, cur = 0, n = i, any = false;
  for (; n < ws.length; n++) {
    const w = ws[n], v = small(w);
    if (v != null) { cur += v; any = true; }
    else if (w === "hundred") { cur = (cur || 1) * 100; any = true; }
    else if (w === "thousand") { total += (cur || 1) * 1000; cur = 0; any = true; }
    else if (w === "million" || w === "billion") { total += (cur || 1) * (w === "million" ? 1e6 : 1e9); cur = 0; any = true; }
    else if (w === "and" && any && n + 1 < ws.length && small(ws[n + 1]) != null) continue;
    else break;
  }
  return any ? [total + cur, n] : null;
}
function word(w) {   // "zweihundertfuenfundzwanzig" -> 225, sonst null
  if (!w) return null; if (EN) { const r = wordsEn(w.split(" "), 0); return r && r[1] === w.split(" ").length ? r[0] : null; } if (w in EIN) return EIN[w]; if (w in ZEH) return ZEH[w];
  let i = w.indexOf("tausend");
  if (i >= 0) { const a = i ? word(w.slice(0, i)) : 1, r = w.slice(i + 7).replace(/^und/, ""), b = r ? word(r) : 0; return a == null || b == null ? null : a * 1000 + b; }
  i = w.indexOf("hundert");
  if (i >= 0) { const a = i ? word(w.slice(0, i)) : 1, r = w.slice(i + 7).replace(/^und/, ""), b = r ? word(r) : 0; return a == null || b == null || a > 99 ? null : a * 100 + b; }
  const m = w.match(/^(.+?)und(.+)$/);
  if (m && m[1] in EIN && EIN[m[1]] > 0 && EIN[m[1]] < 10 && m[2] in ZEH) return ZEH[m[2]] + EIN[m[1]];
  return null;
}
const MUL = EN ? [[/^\s*(bn|billions?)\b/, 1e9], [/^\s*(mio|m|mn|millions?)\b/, 1e6], [/^\s*(thousand|k)\b/, 1e3]] : [[/^\s*(mrd|milliarden?)\b/, 1e9], [/^\s*(mio|millionen|million)\b/, 1e6], [/^\s*(tsd|tausend|k)\b/, 1e3]];
// Alle sinnvollen Lesarten einer Zahl ("1.500" ist 1500, könnte aber auch 1,5 heißen).
function nums(s) {
  const t = String(s == null ? "" : s).toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[−–]/g, "-").replace(/\bminus\s+/g, "-");
  const m = t.match(/(?<![\d])-?\d{1,3}(?:[ .'’,]\d{3})+(?![\d])(?:[.,]\d+)?|-?\d+(?:[.,]\d+)?/);
  let vals = [], rest = "";
  if (m) {
    const r = m[0]; rest = t.slice(m.index + r.length);
    if (/^-?\d{1,3}(?:[ .'’,]\d{3})+/.test(r)) {
      const g = r.match(/^-?\d{1,3}(?:[ .'’,]\d{3})+/)[0], tail = r.slice(g.length).replace(",", ".");
      vals.push(parseFloat(g.replace(/[ .'’,]/g, "") + tail));
      if (/^-?\d{1,3}[.,]\d{3}$/.test(r)) vals.push(parseFloat(r.replace(",", ".")));
      if (/^-?\d{1,3} \d{3}/.test(r)) vals.push(parseFloat(r));
    } else vals.push(parseFloat(r.replace(",", ".")));
  } else {
    const ws = norm(t).split(" ");
    if (EN) for (let i = 0; i < ws.length; i++) { const v = wordsEn(ws, i); if (v) return [v[0]]; }
    for (let i = 0; i < ws.length && !vals.length; i++) { const v = word(ws[i]); if (v != null) { vals.push(v); rest = " " + ws.slice(i + 1).join(" "); } }
    if (!vals.length) { const i = ws.findIndex((w) => /^(million|milliarde)$/.test(w)); if (i >= 0) vals.push(ws[i] === "million" ? 1e6 : 1e9); }
  }
  for (const [re, f] of MUL) if (re.test(rest)) { vals = [...vals.map((v) => v * f), ...vals]; break; }
  return vals.filter((v) => isFinite(v));
}
const closest = (s, v) => { const l = nums(s); return l.length ? l.reduce((b, x) => (Math.abs(x - v) < Math.abs(b - v) ? x : b)) : null; };

// ---------- Wahr oder falsch ----------
const like = (w, l) => l.some((x) => w === x || (x.length >= 4 && w.length >= 3 && Math.abs(w.length - x.length) < 2 && lev(w, x) <= 1));
function truth(s) {   // true, false oder null (unklar / beides)
  const ws = norm(s).split(" ").filter(Boolean), not = ws.includes("nicht"), got = new Set();
  for (const w of ws) {
    if (/^(falsch|unwahr|unrichtig|nein|nee|gelogen|f|false|luege|quatsch)$/.test(w)) got.add(not && !/^nein|nee$/.test(w) ? true : false);
    else if (/^(wahr|richtig|stimmt|ja|korrekt|w|true|jo|jep)$/.test(w)) got.add(!not);
    else if (like(w, ["falsch", "unwahr"])) got.add(not);
    else if (like(w, ["wahr", "richtig", "stimmt", "korrekt"])) got.add(!not);
  }
  return got.size === 1 ? [...got][0] : null;
}

// ---------- Text ----------
const FILL = new Set(((EN ? "i think guess say its it is it’s was are were maybe probably perhaps a an the of in on at by from to with my answer must be be um uh hmm er take go called mr mrs sir " : "") + "der die das den dem des ein eine einen einem einer eines ich glaube denke meine tippe sage nehme es ist sind war waren wohl bestimmt sicher vielleicht vllt in im von vom aus auf bei am an zu zum zur mal auch ja also hm hmm aeh oehm und mit heisst heissen nach fuer wuerde sagen mein tipp antwort lautet natuerlich genau mr mrs herr frau the").split(" "));
const ART = EN ? /^(the|a|an|la|le|el) /  : /^(der|die|das|den|dem|ein|eine|einen|the|la|le|el|il) /;
const WHO = EN ? /^(Who|Whose|By whom|Which (\w+ )?(singer|actor|actress|player|president|boxer|driver|painter|composer|sprinter|physicist|director|footballer|rapper|scientist|author|inventor|explorer|comedian|philosopher|golfer|swimmer|billionaire|streamer|youtuber)|What is the (real )?name of the (singer|actor|author))\b/i : /^(Wer|Von wem|Wessen|Wie heißt der (Autor|Sänger|Erfinder|Maler|Komponist)|Welche[rn]? [\wäöüß-]*(maler|komponist|autor|sänger|physiker|schauspieler|regisseur|schriftsteller|philosoph|fußballer|dichter|rapper|erfinder|forscher|wissenschaftler|politiker|kanzler|präsident|spieler|fahrer)(in)?)\b/i;
let CATA = null;   // Kategorie -> alle bekannten Antworten: "Irak" ist kein Tippfehler von "Iran"
const known = (cat) => {
  if (!CATA) { CATA = {}; for (const x of Qs.BASE) if (x.type === "text") { const S = CATA[x.cat] = CATA[x.cat] || new Set(); for (const s of [...x.a.slice(0, x.n0 || 99), ...(x.d || [])]) S.add(norm(s).replace(ART, "")); } }
  return CATA[cat] || new Set();
};
const rivalsOf = (Q) => { const own = new Set(Q.a.map(norm)); return [...(Q.d || []), ...Qs.groupOf(Q.g), ...Qs.groupOf(Q.g2)].map(norm).filter((x) => x.length > 2 && !own.has(x)); };
// Herrscher mit Nummer: „Ludwig XIV.“ = „Ludwig 14“ = „König Ludwig der Vierzehnte“, aber nicht „Ludwig 15“
const ROM = "i ii iii iv v vi vii viii ix x xi xii xiii xiv xv xvi xvii xviii".split(" "), ORDN = (EN ? "first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth" : "erste zweite dritte vierte fuenfte sechste siebte achte neunte zehnte elfte zwoelfte dreizehnte vierzehnte fuenfzehnte sechzehnte siebzehnte achtzehnte").split(" ");
function ruler(s) {
  const w = norm(s).split(" ").filter((x) => !/^(konig|konigin|koenig|koenigin|kaiser|kaiserin|zar|zarin|queen|king|papst|der|die|the|von|of|emperor|pope|tsar|prince|france|bayern|frankreich|england|preussen|russland)$/.test(x));
  if (w.length < 2 || w.length > 3) return null;
  const l = w.pop(), n = /^\d+$/.test(l) ? +l : ROM.indexOf(l) + 1 || ORDN.indexOf(l) + 1;
  return n ? { name: w.join(" "), n } : null;
}
function textOk(Q, input) {
  const raw = String(input == null ? "" : input).trim().toLowerCase(); if (raw && Q.a.some((r) => raw === String(r).toLowerCase())) return true;
  let a = norm(input); if (!a || /^keine antwort$/.test(a)) return false;
  const rs = Q.a.map(norm).filter(Boolean), bare = a.replace(ART, ""), flat = (s) => s.replace(/ /g, "");
  if (!rs.length) return false;
  if (rs.some((r) => { const b = r.replace(ART, ""); return a === r || bare === b || (b.length > 3 && flat(bare) === flat(b)); })) return true;
  const ri = ruler(input), rr = ri && Q.a.filter((r) => /\s[IVX]+\b/.test(r)).map(ruler).filter(Boolean);
  if (rr && rr.length) return rr.some((r) => r.n === ri.n && lev(r.name, ri.name) <= (r.name.length > 6 ? 2 : 1));
  // Zahlen als Antwort: 8 = acht
  for (const r of rs) { const rv = /^\d+$/.test(r) ? +r : word(r); if (rv != null) { if (nums(input).includes(rv)) return true; } }
  if (rs.every((r) => /^\d+$/.test(r))) return false;
  if ((EN ? /\b(not|isnt|never)\b/ : /\b(nicht|kein|keine|keiner)\b/).test(a) && !rs.some((r) => /\b(nicht|kein|keine)\b/.test(r))) return false;
  // Aufzählungen ("Adam und Eva", "Rot, Grün und Blau"): Reihenfolge und "und" sind egal
  const bag = (t) => t.split(" ").filter((w) => w && w !== "und" && w !== "and").sort().join(" ");
  for (let i = 0; i < Q.a.length; i++) if (/ und | and |,/.test(Q.a[i]) && !/von oben nach unten/.test(Q.q)) { const b = bag(norm(Q.a[i])); if (b.includes(" ") && bag(a) === b) return true; }
  const riv = rivalsOf(Q);
  if (riv.includes(a) || riv.some((x) => x.replace(ART, "") === bare)) return false;   // genau eine der bekannten falschen Antworten
  const core = bare.split(" ").filter((w) => !FILL.has(w)).join(" ") || bare, others = known(Q.cat);
  for (const r0 of rs) {
    const r = r0.replace(ART, "");
    if (r.length >= 4 && !/\d/.test(r)) {   // Tippfehler
      const tol = r.length < 8 ? 1 : Math.min(4, Math.floor(r.length / 4));
      for (const c of [bare, core]) if (Math.abs(c.length - r.length) <= tol && !others.has(c) && lev(c, r) <= tol) return true;
    }
    if ((" " + a + " ").includes(" " + r + " ")) {   // richtige Antwort in einem kurzen Satz, aber keine Aufzählung
      const extra = (" " + a + " ").replace(" " + r + " ", " ").trim(), left = extra.split(" ").filter((w) => w && !FILL.has(w));
      if (left.length <= 2 && !(left.length && riv.some((x) => (" " + extra + " ").includes(" " + x + " ")))) return true;
    }
  }
  // Nachname reicht bei Personen
  if (WHO.test(Q.q)) for (const r of rs) {
    const w = r.split(" "); if (w.length < 2) continue;
    for (let i = 1; i < w.length; i++) { const tail = w.slice(i).join(" "); if (tail.length < 4) continue; if (core === tail || bare === tail || (tail.length >= 6 && lev(core, tail) <= 1 && !others.has(core))) return true; }
  }
  return false;
}
function check(Q, input) {
  if (Q.type === "exact") { const n = (s) => norm(s).replace(/[^a-z0-9]/g, ""); return n(input) === n(Q.a[0]); }
  if (Q.type === "num" || Q.type === "est") { const v = parseFloat(Q.a[0]), tol = Math.abs(v) * (Q.tol || 0) + 1e-9; const alt = Q.a.slice(1).map(Number).filter((x) => isFinite(x)), t = norm(input);
    return nums(input).some((x) => Math.abs(x - v) <= tol || alt.includes(x)) || Q.a.slice(1).some((r) => /[a-z]/i.test(r) && norm(r) === t); }
  if (/^Wahr oder falsch/.test(Q.q)) { const t = truth(input); return t !== null && t === (Q.a[0] === "Wahr"); }
  return textOk(Q, input);
}
// Modus International: Eine Antwort zählt in beiden Sprachen.
const ENJ = global.QLANG === "int" ? require("./sprachen").withLang("en", () => require("./judge")) : null;
const wrongIn = (Q, input) => { const a = norm(input), h = (l) => (l || []).some((z) => norm(z) === a); if (h(Q.a) || h(Q.en && Q.en.a)) return false; if (h(Q.d) || h(Q.en && Q.en.d)) return true;
  const G = [...Qs.groupOf(Q.g), ...Qs.groupOf(Q.g2)]; return h(G) || h(G.map((z) => Qs.TO.get(String(z).toLowerCase().trim())).filter(Boolean)); };   // bekannte falsche Antwort, egal in welcher Sprache
const checkInt = (Q, input) => !wrongIn(Q, input) && check(Q, input) || !wrongIn(Q, input) && (Q.en ? ENJ.check(Q.en, input) : (Q.type === "num" && ENJ.check(Q, input)));
module.exports = { check: ENJ ? checkInt : check, nums, closest, truth, norm };
