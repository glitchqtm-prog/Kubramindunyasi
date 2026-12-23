/* ad-cevir.js: the chart engine returns some sign, planet and aspect names in Turkish; this shows them in English. */
(function () {
  "use strict";
  if (window.AYAD) return;
  var M = { "Kuzey Ay Düğümü": "North Node", "Güney Ay Düğümü": "South Node", "Doğum Haritası": "Birth Chart", "Türkiye Cumhuriyeti": "Turkey", "Türkiye": "Turkey", "Şans Noktası": "Part of Fortune",
    "Koç": "Aries", "Boğa": "Taurus", "İkizler": "Gemini", "Yengeç": "Cancer", "Aslan": "Leo", "Başak": "Virgo", "Terazi": "Libra", "Akrep": "Scorpio", "Yay": "Sagittarius", "Oğlak": "Capricorn", "Kova": "Aquarius", "Balık": "Pisces",
    "Güneş": "Sun", "Ay": "Moon", "Merkür": "Mercury", "Venüs": "Venus", "Jüpiter": "Jupiter", "Satürn": "Saturn", "Uranüs": "Uranus", "Neptün": "Neptune", "Plüton": "Pluto", "Yükselen": "Ascendant", "Alçalan": "Descendant",
    "Kavuşum": "Conjunction", "Karşıt": "Opposition", "Kare": "Square", "Üçgen": "Trine", "Sekstil": "Sextile", "Ateş": "Fire", "Toprak": "Earth", "Hava": "Air", "Su": "Water", "Öncü": "Cardinal", "Sabit": "Fixed", "Değişken": "Mutable" };
  var A = Object.keys(M).sort(function (a, b) { return b.length - a.length; });
  var R = new RegExp("(^|[^A-Za-zÇĞİÖŞÜçğıöşü])(" + A.join("|") + ")(?![A-Za-zÇĞİÖŞÜçğıöşü])", "g");
  function cevir(s) { if (!s) return s; s = String(s); var o; do { o = s; s = s.replace(R, function (_, b, k) { return b + M[k]; }); } while (o !== s); return s.replace(/(\d)\. ev(e|de|i)?\b/g, "house $1"); }
  var AT = ["aria-label", "title", "alt", "placeholder"];
  function dolas(n) {
    if (n.nodeType === 3) { var v = n.nodeValue, y = cevir(v); if (y !== v) n.nodeValue = y; return; }
    if (n.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA)$/i.test(n.tagName) || n.lang === "tr") return;
    AT.forEach(function (a) { if (n.hasAttribute(a)) { var v = n.getAttribute(a), y = cevir(v); if (y !== v) n.setAttribute(a, y); } });
    for (var c = n.firstChild; c; c = c.nextSibling) dolas(c);
  }
  window.AYAD = { cevir: cevir };
  function bas() {
    var k = document.querySelector("main,article,.wrap,.kap") || document.body; k = document.body;
    dolas(k);
    new MutationObserver(function (L) { L.forEach(function (m) { if (m.type === "childList") m.addedNodes.forEach(dolas); else dolas(m.target); }); })
      .observe(k, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: AT });
  }
  if (document.body) bas(); else document.addEventListener("DOMContentLoaded", bas);
})();
