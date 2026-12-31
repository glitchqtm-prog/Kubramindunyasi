/* kisisel-yil.js: 2027 kişisel yıl hesaplama. Metinler sayfadan okunur (#yil-<sayı>, [data-ay-n], [data-fark]). Hesap tarayıcıda yapılır, bir şey kaydedilmez. */
(function () {
  "use strict";
  var D = document, K = D.querySelector("[data-kisiselyil]"); if (!K || window.__ky) return; window.__ky = 1;
  var Y = 2027, AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"], SG = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  function kok(n) { return (n - 1) % 9 + 1; }
  function yil(g, a, y) { return kok(kok(g) + kok(a) + kok(y)); }
  function $(s, r) { return (r || K).querySelector(s); }
  function yz(s) { var e = D.querySelector(s); return e ? e.textContent.trim() : ""; }
  function ad(n) { return yz("#yil-" + n + " .ky-ad"); }
  function renk(n) { return D.getElementById("yil-" + n).dataset.renk; }
  function esle(g, a) { function f() { var m = SG[a.value - 1] || 31, i; for (i = 29; i < 32; i++) g.options[i].disabled = i > m; if (+g.value > m) g.value = m; } a.addEventListener("change", f); f(); }
  var son = null, G = $(".ky-g"), A = $(".ky-a"); esle(G, A);
  function serit(n) {
    var b = Y - n + 1, h = "", i;
    for (i = 1; i <= 9; i++) h += '<li class="' + (i === n ? "simdi" : i < n ? "gecti" : "") + '" style="--r:' + renk(i) + '"><b>' + (b + i - 1) + "</b><i>" + i + "</i><span>" + ad(i).replace(/ yılı$/, "") + "</span></li>";
    return '<ol class="ky-serit">' + h + "</ol>";
  }
  function goster(g, a) {
    var n = yil(g, a, Y), s = $(".yk-sonuc"), m = "", i, p, bas = Y - n + 1;
    for (i = 1; i <= 12; i++) { p = kok(n + i); m += '<li class="' + (p === 1 || p === 8 ? "one" : "") + '"><b>' + AY[i - 1] + "</b><i>" + p + "</i><span>" + yz('[data-ay-n="' + p + '"]') + "</span></li>"; }
    son = { n: n, g: g, a: a };
    s.style.setProperty("--r", renk(n));
    s.innerHTML = '<div class="yk-bas"><span class="yk-gl ky-buyuk" aria-hidden="true">' + n + '</span><div><div class="yk-et">' + g + " " + AY[a - 1] + ' · 2027 kişisel yılın</div><div class="yk-ad">' + n + ". yıl: " + ad(n) + '</div><div class="yk-dr">Yılın rengi: ' + D.getElementById("yil-" + n).dataset.ad + "</div></div></div>" +
      '<p class="yk-kisa">' + yz("#yil-" + n + " p") + ' <a href="#yil-' + n + '">Aşk, iş ve dikkat edeceklerin</a></p>' +
      '<div class="ay-kart" hidden></div>' +
      '<div class="yy-kutu"><b>Dokuz yıllık döngün: ' + bas + " – " + (bas + 8) + "</b>" + serit(n) + "</div>" +
      '<div class="yy-kutu"><b>2018 de senin için ' + n + ". yıldı</b><p>" + yz("#yil-" + n + " .ky-18") + "</p></div>" +
      '<details class="yy-kutu ky-ayd" open><summary>2027 ay ay</summary><ol class="ky-ay">' + m + "</ol></details>" +
      '<div class="yk-dug"><button type="button" class="yk-btn3" data-paylas>Arkadaşına sor</button></div>' +
      '<p class="yk-rap">Merak ettiğin biri mi var? <a href="#cift">İkinizin yılına birlikte bak</a>. Ömür boyu değişmeyen sayın için <a href="/yasam-yolu">yaşam yolu hesaplama</a>.</p>';
    s.hidden = false; kartGoster(n);
    var g1 = D.querySelector(".ky-g1"), a1 = D.querySelector(".ky-a1"); if (g1) { a1.value = a; a1.dispatchEvent(new Event("change")); g1.value = g; }
    s.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    if (window.gtag) window.gtag("event", "kisisel_yil_hesap");
  }
  $("form").addEventListener("submit", function (e) {
    e.preventDefault(); var M = $(".yk-msg");
    if (!+G.value || !+A.value) { M.textContent = "Doğduğun günü ve ayı seç."; M.hidden = false; return; }
    M.hidden = true; goster(+G.value, +A.value);
  });
  // paylaşım kartı: halkadaki dokuz küre dokuz yıllık döngü, büyük olan bu yıl
  var SOZ = ["kaç yıldır “bir gün yaparım” dediğim şeye başlıyorum", "acele etmiyorum, yükü de tek başıma taşımıyorum", "çok gülücem, çok konuşucam, az uyuyucam", "önce çekmeceler, sonra bütün hayatım düzene giriyor", "aynı yerde durmak yok, gelecek yıl bu zaman ben bile şaşırırım", "bu yıl telefonum en çok evden çalacak", "aramazsam küsmeyin, biraz kafamı dinliyorum", "yıllardır verdiğim emeğin karşılığını alma sırası bende", "bitmesi gereken biter, ben de peşinden koşmam"];
  function kartBetik() { return window.AYKART ? Promise.resolve() : kartBetik.p || (kartBetik.p = new Promise(function (ok, no) { var e = document.createElement("script"); e.src = "/nadir-kart/kart.js?v=7"; e.onload = ok; e.onerror = function () { kartBetik.p = null; no(); }; document.head.appendChild(e); })); }
  function kartGoster(n) {
    kartBetik().then(function () {
      var C = window.AYKART, k = ad(n).split(" "), iki = k.length > 2, der = [], boy = [], i; for (i = 1; i <= 9; i++) { der.push((60 + (i - n) * 40 + 360) % 360); boy.push(i === n ? 38 : 17); }
      return C.yerlestir($(".ay-kart"), C.kart({ gorsel: C.hane(n), renk: C.SR[n], kuc: "2027 benim için", buyuk: iki ? k.slice(0, -2).join(" ") : k.join(" "), buyuk2: iki ? k.slice(-2).join(" ") : "", soz: SOZ[n - 1], not: ["2018 de benim için " + n + ". yıldı"], soru: "seninki kaç?", der: der, boy: boy }, "/nadir-kart/"), "2027 benim için " + ad(n), "2027-kisisel-yilim.jpg", "kisisel_yil_gorsel");
    }).catch(function () {});
  }
  $(".yk-sonuc").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || !son) return;
    var u = "https://astroyuvam.com/kisisel-yil-hesaplama", t = "2027 benim " + son.n + ". yılımmış: " + ad(son.n).toLocaleLowerCase("tr") + ". Seninki kaç?";
    if (!b.hasAttribute("data-paylas")) return;
    if (navigator.share) navigator.share({ title: "2027 kişisel yıl hesaplama", text: t, url: u }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(t + " " + u).then(function () { b.textContent = "Kopyalandı"; });
  });
  var C = D.querySelector("[data-ky-cift]");
  if (C) {
    esle($(".ky-g1", C), $(".ky-a1", C)); esle($(".ky-g2", C), $(".ky-a2", C));
    $("form", C).addEventListener("submit", function (e) {
      e.preventDefault(); var v = [".ky-g1", ".ky-a1", ".ky-g2", ".ky-a2"].map(function (s) { return +$(s, C).value; }), R = $(".ky-cs", C); R.hidden = false;
      if (v.indexOf(0) > -1) { R.innerHTML = "<p>İkinizin de gününü ve ayını seç.</p>"; return; }
      var p = yil(v[0], v[1], Y), q = yil(v[2], v[3], Y), f = Math.abs(p - q); f = Math.min(f, 9 - f);
      function kt(n, w) { return '<a href="#yil-' + n + '" style="--r:' + renk(n) + '"><small>' + w + "</small><b>" + n + "</b><span>" + ad(n) + "</span></a>"; }
      R.innerHTML = '<div class="ky-iki">' + kt(p, "Sen") + kt(q, "O") + "</div><p>" + yz('[data-fark="' + f + '"]') + "</p>";
      if (window.gtag) window.gtag("event", "kisisel_yil_cift");
    });
  }
  window.__kyTest = [yil, kok];
})();
