/* sitene-ekle.js — "Sitene ekle" sayfası: önizleme ve kopyalanacak kod */
(function () {
  "use strict";
  var K = document.querySelector("[data-sitene]"); if (!K) return;
  var t = K.querySelector(".se-t"), d = K.querySelector(".se-d"), b = K.querySelector(".se-b"), P = K.querySelector(".se-on"), C = K.querySelector(".se-kod"), D = K.querySelector(".se-kop");
  function kod() {
    var dar = b.value === "dar", q = []; if (t.value !== "gece") q.push("tema=" + t.value); if (d.value === "en") q.push("dil=en");
    var en = d.value === "en", w = dar ? 240 : 340, h = dar ? 290 : 210;
    return '<iframe src="https://astroyuvam.com/gomme/ay' + (q.length ? "?" + q.join("&amp;") : "") + '" title="' + (en ? "Moon sign today" : "Ay bugün hangi burçta?") + '" width="' + w + '" height="' + h + '" style="border:0;max-width:100%" loading="lazy"></iframe>\n<p style="font-size:13px;margin:6px 0 0">' + (en ? 'Moon data: <a href="https://astroyuvam.com/en/" rel="nofollow">Astro Yuvam</a>' : 'Ay bilgisi: <a href="https://astroyuvam.com/" rel="nofollow">Astro Yuvam</a>') + "</p>";
  }
  function ciz() { var k = kod(); C.value = k; P.innerHTML = k.split("\n")[0].replace("https://astroyuvam.com/gomme", "/gomme").replace(' loading="lazy"', ""); P.className = "se-on" + (t.value === "acik" ? " acik" : ""); D.textContent = "Kodu kopyala"; }
  [t, d, b].forEach(function (e) { e.addEventListener("change", ciz); });
  D.addEventListener("click", function () { C.select(); (navigator.clipboard ? navigator.clipboard.writeText(C.value) : Promise.reject()).catch(function () { return document.execCommand("copy") ? 1 : Promise.reject(); }).then(function () { D.textContent = "Kopyalandı, sitene yapıştırabilirsin"; }, function () { D.textContent = "Kodu seçtim, kopyala"; }); });
  ciz();
})();
