/* burc-nadir.js — Astro Yuvam "Türkiye'de en çok ve en az görülen burçlar"
   Yükselen: ilin enleminde burçların bir gün içinde yükselme süresi. Güneş: 2025 aylık doğum sayıları, gün gün burçlara bölünmüş. */
(function () {
  "use strict";
  var K = document.querySelector("[data-nadir]"); if (!K) return;
  var B = ["Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak", "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"];
  var GL = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"], V = "\uFE0E";
  var G = [68128, 71161, 76165, 83177, 83439, 82369, 77904, 71975, 70008, 71862, 71053, 68133], GT = 895374;
  var EPS = 23.4385 * Math.PI / 180, LAT = {}, il = K.querySelector(".bn-il"), gs = K.querySelector(".bn-g"), yk = K.querySelector(".bn-y"), S = K.querySelector(".bn-s"), C = K.querySelector(".bn-c"), I = K.querySelector(".bn-il-s"), DG = null;
  function sade(s) { return s.toLocaleLowerCase("tr"); }
  function asc(a, f) { var x = Math.atan2(Math.cos(a), -(Math.sin(a) * Math.cos(EPS) + Math.tan(f) * Math.sin(EPS))) * 180 / Math.PI; return (x + 360) % 360; }
  function pay(lat) { var n = 21600, s = B.map(function () { return 0; }), f = lat * Math.PI / 180; for (var i = 0; i < n; i++) s[Math.floor(asc((i + .5) * 2 * Math.PI / n, f) / 30)]++; return s.map(function (x) { return x / n; }); }
  function yuz(x, h) { return "%" + (x * 100).toFixed(h == null ? 1 : h).replace(".", ","); }
  function sure(x) { var d = Math.round(x * 1436.07), s = Math.floor(d / 60); return (s ? s + " sa " : "") + (d % 60) + " dk"; }
  function secenek(e, ilk) { e.innerHTML = '<option value="">' + ilk + "</option>" + B.map(function (b, i) { return '<option value="' + i + '">' + b + "</option>"; }).join(""); }
  function ciz() {
    var ad = il.value, p = pay(LAT[ad]), en = Math.max.apply(0, p);
    C.innerHTML = '<div class="yk-serit-b">' + ad + "'" + ek(ad) + " yükselen burçların payı</div>" + p.map(function (x, i) { return { x: x, i: i }; }).sort(function (a, b) { return b.x - a.x || a.i - b.i; }).map(function (o) {
      return '<div class="yk-c' + (yk.value !== "" && +yk.value === o.i ? " bn-sen" : "") + '"><span class="yk-ci"><b aria-hidden="true">' + GL[o.i] + V + "</b> " + B[o.i] + '</span><span class="yk-cy"><i style="width:' + (o.x / en * 100).toFixed(1) + '%"></i></span><span class="yk-cs">' + yuz(o.x) + " · " + sure(o.x) + "</span></div>";
    }).join("");
    if (DG && DG[ad]) {
      var a = DG[ad][0], t25 = a.reduce(function (x, y) { return x + y; }, 0), c = a.indexOf(Math.max.apply(0, a)), z = a.indexOf(Math.min.apply(0, a));
      I.innerHTML = "2001-2025 arasında " + ad + "'" + ek(ad) + " en çok <b>" + B[c] + "</b> doğdu (" + yuz(a[c] / t25) + "), en az <b>" + B[z] + "</b> (" + yuz(a[z] / t25) + ")."; I.hidden = false;
    }
    if (gs.value === "" && yk.value === "") { S.hidden = true; return; }
    var g = gs.value === "" ? null : G[+gs.value] / GT, y = yk.value === "" ? null : p[+yk.value], t = (g == null ? 1 : g) * (y == null ? 1 : y), kac = Math.round(1 / t);
    var kim = g != null && y != null ? "Güneş burcu " + B[+gs.value] + ", yükseleni " + B[+yk.value] + " olan" : g != null ? "Güneş burcu " + B[+gs.value] + " olan" : "Yükseleni " + B[+yk.value] + " olan";
    var not = "";
    if (g != null && y != null) {
      var hep = []; G.forEach(function (a) { p.forEach(function (b) { hep.push(a / GT * b); }); });
      var sira = hep.filter(function (x) { return x < t - 1e-12; }).length + 1;
      not = "144 ikili arasında en nadirden başlayınca " + sira + ". sırada. " + (sira <= 24 ? "Gerçekten az rastlanan bir ikilisin." : sira <= 72 ? "Ortalamadan daha az rastlanıyorsun." : sira <= 120 ? "Ortalamadan biraz daha sık rastlanıyorsun." : "En sık rastlanan ikililerden birisin.");
    }
    S.innerHTML = '<div class="bn-kac"><small>Yaklaşık</small><b>' + kac.toLocaleString("tr-TR") + '</b><span>kişiden 1</span></div><p><b>' + kim + "</b> birine " + ad + "'" + ek(ad) + " bu sıklıkta rastlanıyor. " + not + "</p>";
    S.hidden = false;
  }
  function ek(a) { var s = sade(a), u = (s.match(/[aıoueiöüâ]/g) || ["a"]).pop(), son = s[s.length - 1]; return (/[fstkçşhp]/.test(son) ? "t" : "d") + (/[aıouâ]/.test(u) ? "a" : "e"); }
  secenek(gs, "Güneş burcum"); secenek(yk, "Yükselenim");
  fetch("/tr-yerler.json").then(function (r) { return r.json(); }).then(function (j) {
    var a = Object.keys(j).sort(function (x, y) { return x.localeCompare(y, "tr"); });
    a.forEach(function (x) { LAT[x] = j[x][""][0]; }); il.innerHTML = a.map(function (x) { return "<option" + (x === "İstanbul" ? " selected" : "") + ">" + x + "</option>"; }).join("");
    [il, gs, yk].forEach(function (e) { e.disabled = false; e.addEventListener("change", ciz); }); ciz();
  }).catch(function () { C.innerHTML = "<p>İl listesi yüklenemedi. Aşağıdaki tabloda bütün sonuçları görebilirsin.</p>"; });
  fetch("/veri/dogum-burc-81-il.json").then(function (r) { return r.json(); }).then(function (j) { DG = j; if (LAT[il.value]) ciz(); }).catch(function () {});
  var kop = document.querySelector("[data-kopya]");
  if (kop) kop.addEventListener("click", function () { var m = document.getElementById("bn-atif").textContent.trim(); (navigator.clipboard ? navigator.clipboard.writeText(m) : Promise.reject()).then(function () { kop.textContent = "Kopyalandı"; }, function () { var r = document.createRange(); r.selectNodeContents(document.getElementById("bn-atif")); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }); });
})();
