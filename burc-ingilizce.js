/* burc-ingilizce.js: burç adını arama ve sesli okuma (tarayıcının kendi İngilizce sesi). */
(function () {
  "use strict";
  if (window.__BI) return; window.__BI = 1;
  function sade(s) { return s.toLocaleLowerCase("tr").replace(/ı/g, "i").replace(/ğ/g, "g").replace(/ş/g, "s").replace(/ç/g, "c").replace(/ö/g, "o").replace(/ü/g, "u").trim(); }
  function bas() {
    var a = document.getElementById("en-ara"), k = [].slice.call(document.querySelectorAll(".en-k")), y = document.getElementById("en-yok");
    if (a) { a.addEventListener("input", function () { var q = sade(a.value), n = 0; k.forEach(function (x) { var v = !q || sade(x.dataset.a).indexOf(q) > -1; x.hidden = !v; if (v) n++; }); y.hidden = n > 0; }); a.addEventListener("keydown", function (e) { if (e.key !== "Enter") return; e.preventDefault(); var g = k.filter(function (x) { return !x.hidden; }); if (a.value.trim() && g.length) location.hash = g[0].getAttribute("href"); }); }
    var S = window.speechSynthesis;
    [].forEach.call(document.querySelectorAll(".en-ses"), function (b) {
      if (!S) { b.hidden = true; return; }
      b.addEventListener("click", function () { S.cancel(); var u = new SpeechSynthesisUtterance(b.dataset.oku), v = S.getVoices().filter(function (x) { return /^en/i.test(x.lang); }); u.lang = "en-US"; u.rate = .85; if (v.length) u.voice = v.filter(function (x) { return /en[-_]US/i.test(x.lang); })[0] || v[0]; b.classList.add("on"); u.onend = u.onerror = function () { b.classList.remove("on"); }; S.speak(u); });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bas); else bas();
})();
