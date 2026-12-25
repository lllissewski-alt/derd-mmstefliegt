/* Sprache der Oberfläche. Deutsch bleibt, wie es ist. Bei Englisch werden alle Texte vor dem Anzeigen übersetzt (Wörterbuch: sprache-en.js). */
(function () {
  var L = "de"; try { L = localStorage.getItem("df_lang") || "de"; } catch (e) {}
  if (L !== "en") L = "de";
  window.LANG = L;
  window.tr = function (s) { return s; };
  // Modus International: Alle spielen zusammen, jeder liest die Fragen in seiner Sprache. Gilt nur für dieses Fenster.
  window.INT = false; try { window.INT = sessionStorage.getItem("df_int") === "1"; } catch (e) {}
  window.NS = window.INT ? "int" : L;
  window.setLang = function (l, join) {   // l: "de", "en", "int" (International an) oder "aus" (International aus)
    try {
      if (l === "int") sessionStorage.setItem("df_int", "1"); else if (l === "aus") sessionStorage.removeItem("df_int");
      else { localStorage.setItem("df_lang", l); if (join) sessionStorage.removeItem("df_int"); }
      if (join) sessionStorage.setItem("df_join", JSON.stringify(join));
    } catch (e) {}
    location.href = location.pathname;
  };
  if (L === "de") return;
  document.documentElement.lang = L;
  var D = new Map(), P = [];
  (window.LANG_DICT || "").trim().split("\n").forEach(function (l) {
    var i = l.indexOf("="); while (i > 0 && l[i - 1] === " " && l[i + 1] === " ") i = l.indexOf("=", i + 1);   // " = " gehört zum Text
    if (i < 1) return; var a = l.slice(0, i), b = l.slice(i + 1);
    if (a.indexOf("{}") < 0) { D.set(a, b); return; }
    P.push([new RegExp("^" + a.split("{}").map(function (x) { return x.replace(/[.*+?^$()|[\]\\\/]/g, "\\$&"); }).join("([\\s\\S]*?)") + "$"), b, a.replace(/\{\}/g, "").length]);
  });
  P.sort(function (x, y) { return y[2] - x[2]; });   // genaueste Muster zuerst
  var cache = new Map();
  function core(t) {   // t ohne Leerzeichen am Rand
    if (D.has(t)) return D.get(t);
    var m = /^([\s\S]*?)([.!?…:]+)$/.exec(t), e = "";
    if (m && m[1]) { if (D.has(m[1])) return D.get(m[1]).replace(/[?!.]$/, "") + m[2]; e = m[2]; }
    for (var i = 0; i < P.length; i++) {
      var r = P[i][0].exec(t), x = ""; if (!r && e) { r = P[i][0].exec(m[1]); x = e; }
      if (r) { var k = 0; return P[i][1].replace(/\{\}/g, function () { var g = r[++k]; var h = g.trim(); return D.has(h) ? g.replace(h, function () { return D.get(h); }) : h && h !== t && /[a-zäöü]/i.test(h) ? one(g) : g; }) + x; }
    }
    return null;
  }
  function one(s) {
    var w = /^(\s*)([\s\S]*?)(\s*)$/.exec(s), t = w[2].replace(/\s+/g, " "); if (!/[A-Za-zÄÖÜäöü]{2}/.test(t)) return s;
    if (cache.has(t)) return w[1] + cache.get(t) + w[3];
    var o = core(t); if (o === t && !D.has(t)) o = null;
    if (o == null) { var z = /^([\s\S]*[.!?…])\s+([^A-Za-zÄÖÜäöüß0-9]+)$/.exec(t); if (z) { o = core(z[1]); if (o != null) o += " " + z[2]; } }   // Emoji am Ende
    if (o == null) { var p = /^([^A-Za-zÄÖÜäöüß0-9„(.,]+)([\s\S]+)$/.exec(t); if (p) { o = core(p[2]); if (o != null) o = p[1] + o; } }   // Symbol am Anfang
    if (o == null && t.indexOf(" · ") > 0) { var c = false, q = t.split(" · ").map(function (z) { var v = one(z); if (v !== z) c = true; return v; }); if (c) o = q.join(" · "); }
    if (o == null) o = t.replace(/\(keine Antwort\)/g, "(no answer)").replace(/\(du\)/gi, "(you)").replace(/„([^“”]*)[“”]/g, "“$1”").replace(/(\d) Stimme\(n\)/g, "$1 vote(s)");
    if (/same number of votes/.test(o)) o = o.replace(/ und /g, " and ");
    if (cache.size > 4000) cache.clear(); cache.set(t, o);
    return w[1] + o + w[3];
  }
  window.tr = function (s) { return typeof s === "string" ? one(s) : s; };
  var AT = ["placeholder", "title", "aria-label", "label"];
  function walk(n) {
    if (n.nodeType === 3) { if (n.parentNode && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName) || n.nodeValue.length > 900) return; var v = n.nodeValue, r = one(v); if (r !== v) n.nodeValue = r; return; }
    if (n.nodeType !== 1 || /^(SCRIPT|STYLE|SVG|svg|CANVAS|TEXTAREA)$/.test(n.nodeName) || n.hasAttribute("data-raw")) return;
    for (var i = 0; i < AT.length; i++) { var a = n.getAttribute(AT[i]); if (a) { var b = one(a); if (b !== a) n.setAttribute(AT[i], b); } }
    for (var c = n.firstChild; c; c = c.nextSibling) walk(c);
  }
  new MutationObserver(function (l) {
    for (var i = 0; i < l.length; i++) { var m = l[i]; if (m.type === "childList") m.addedNodes.forEach(walk); else if (m.type === "characterData") walk(m.target); }
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  if (document.body) walk(document.body);
  document.addEventListener("DOMContentLoaded", function () { walk(document.body); });
  var cf = window.confirm.bind(window); window.confirm = function (t) { return cf(one(t)); };
})();
