// Findet Fragen, in denen die Antwort (oder ein Teil davon) schon in der Frage steckt:
// „Wer erfand den Dieselmotor? → Rudolf Diesel“, „Wie nennt man Tiere, die Fleisch fressen? → Fleischfresser“.
const norm = (s) => String(s).toLowerCase().replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const SKIP = new Set("eine einen einer eines einem welche welcher welches welchem welchen heisst heissen nennt lautet steht gibt wird werden oder nicht sich auch und von mit fur auf aus bei ist sind war man wie was wer wohin worin woraus wofur etwas viele ersten erste erster nach ohne unter uber beim ihre seine seinem seiner ihrem ihrer dessen deren dieser diese dieses haben hatte sein land lander stadt stadte insel fluss berg meer tier tiere vogel fisch baum blume pflanze farbe film band team verein spiel spieler serie marke firma konig konigin gott gottin ozean kontinent vitamin winkel syndrom skala superheld bube jemand jemanden jemandem nichts leben machen geben euro grad".split(" "));
if (global.QLANG === "en") for (const w of "mount mountain mountains canal falls waterfalls palace tunnel wall lake snake forest captain brothers acid pole south north game games bird birds code ball series song film street city river island country king queen prince princess band called with that what which does have from your their there after before into kind type fast food company brand jersey horse dance music player team league cup tour".split(" ")) SKIP.add(w);
// Allgemeine Wortteile, die nichts verraten (Deutsch-LAND, Schnabel-TIER, Suez-KANAL ...)
const PART = new Set(((global.QLANG === "en" ? "snake brothers canal lake falls mount forest acid pole ball fish bird land school island house street king queen snow water moon star book game park head hand wood stone light ship card wall york united south north west east america american france french british great world first national state cream port war black white blue green gold golden silver line time day night year number people president country city united russia china inter play player music song band movie film character " : "") + "land tier stadt fluss kanal fisch vogel schule ozean insel berge gebirge jahre spiel motor wasser stein blume strasse schloss kirche turm brucke stadion konigin meister mann haus platz karte schiff frucht maschine system punkte krieg wagen ball wurst milch saft bohne blatt schlussel hahn birne brille uhr").split(" ").map((w) => w));
const NUM = { 3: "drei|trilogie|trio", 4: "vier", 5: "funf", 6: "sechs", 7: "sieben", 8: "acht", 10: "zehn", 11: "elf", 12: "zwolf", 100: "hundert" };
function numAway(x) {   // „Wie viele Disziplinen hat der Zehnkampf? → 10“
  const n = String(x.a[0]).trim(); if (!NUM[n]) return "";
  const w = norm(x.q).split(" ").find((q) => new RegExp("(^(" + NUM[n] + ")[a-z]{2,}|trilogie$)").test(q) && !/^(achte[nrs]?|vierte[nrsl]*|viertel|dreieck)$/.test(q) && global.QLANG !== "en");
  return w ? n + "~" + w : "";
}
function giveaway(x) {
  if (x.cmp || x.img) return "";
  const nu = numAway(x); if (nu) return nu;
  if (global.QLANG === "en" && x.ok) return "";
  if (x.type !== "text" || x.cmp || x.img || (x.show && /^Was ist die Mehrzahl/.test(x.q)) || /:.*,|Rätsel|[„“"].*…/.test(x.q)) return "";
  const qw = norm(x.q).split(" ").filter((w) => w.length > 3 && !SKIP.has(w)), aw = norm(x.a[0].replace(/\(.*?\)/g, "")).split(" ").filter((w) => w.length > 3 && !SKIP.has(w));
  for (const a of aw) for (const q of qw) {
    let p = 0; while (p < a.length && p < q.length && a[p] === q[p]) p++;
    if (p >= 4 && p >= Math.min(a.length, q.length) * 0.55 && !(p < 6 && /^(ober|unte|inne|auss|groß|gros|klei|vier|acht|haup|gene|kont|kons|inte|tran|prot|kata|mono|poly|elek|inst|prod|prog|komp|komm)/.test(a.slice(0, 4)))) return a + "~" + q;   // gleicher Wortanfang
    const [s, l] = a.length < q.length ? [a, q] : [q, a];
    if (s.length >= 4 && l.includes(s) && !PART.has(s)) return a + "~" + q;   // steckt als Teil im anderen Wort
    for (const [u, v] of [[a, q], [q, a]]) {   // Wortstamm steckt mitten im anderen Wort (Südvietnam ~ Vietnamkrieg, springt ~ Turmspringen)
      let k = 5; if (u.length < k || !v.includes(u.slice(0, k))) continue;
      while (k < u.length && v.includes(u.slice(0, k + 1))) k++;
      const st = u.slice(0, k); if ([...PART].some((w) => st.startsWith(w) || w.startsWith(st)) || /^(super|sicht|zentrum|instrument|schicht|stand|tasche|bedeut)/.test(st)) continue;
      return a + "~" + q;
    }
  }
  return "";
}
module.exports = { giveaway, norm };
