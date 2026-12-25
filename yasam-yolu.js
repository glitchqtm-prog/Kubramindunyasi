/* yasam-yolu.js — Astro Yuvam "Yaşam yolu sayısı hesaplama". Hesap tarayıcıda yapılır; metinler sayfadan okunur (#yol-<sayı>, [data-yil="1-9"]). */
(function () {
  "use strict";
  var K = document.querySelector("[data-yasamyolu]"); if (!K || window.__yyl) return; window.__yyl = 1;
  function $(s) { return K.querySelector(s); }
  function rak(n) { return String(n).split("").reduce(function (s, d) { return s + +d; }, 0); }
  function indir(n, tek) { while (n > 9 && (tek || (n !== 11 && n !== 22 && n !== 33))) n = rak(n); return n; }
  function adim(n) { var l = [n]; while (n > 9 && n !== 11 && n !== 22 && n !== 33) { n = rak(n); l.push(n); } return l.join(" → "); }
  function yol(g, a, y) { return indir(indir(g) + indir(a) + indir(rak(y))); }
  function kyil(g, a, y) { return indir(indir(g, 1) + indir(a, 1) + indir(y, 1), 1); }
  function oku(s, i) { var e = document.querySelectorAll(s)[i || 0]; return e ? e.textContent.trim() : ""; }
  var son = 0;
  function goster(p) {
    var g = p[2], a = p[1], y = p[0], s = yol(g, a, y), d = indir(rak(g) + rak(a) + rak(y)), dg = indir(g), by = new Date().getFullYear(), k1 = kyil(g, a, by), k2 = kyil(g, a, by + 1), t = indir(g) + indir(a) + indir(rak(y));
    $(".yk-sonuc").innerHTML = '<div class="yk-bas"><span class="yk-gl" aria-hidden="true">' + s + '</span><div><div class="yk-et">Yaşam yolu sayın</div><div class="yk-ad">' + s + '</div><div class="yk-dr">' + oku("#yol-" + s + " .yl-ad") + "</div></div></div>" +
      '<p class="yk-kisa">' + oku("#yol-" + s + " p") + ' <a href="#yol-' + s + '">Devamını oku</a></p>' +
      '<div class="yy-kutu"><b>Nasıl çıktı?</b><p>Gün: ' + adim(g) + "<br>Ay: " + adim(a) + "<br>Yıl: " + y.toString().split("").join("+") + " = " + adim(rak(y)) + "<br>Toplam: " + indir(g) + " + " + indir(a) + " + " + indir(rak(y)) + " = " + adim(t) + "</p>" + (d !== s ? "<p>Bütün rakamları tek seferde toplayan yöntemde " + d + " çıkar. İkisi aynı ailedendir, <a href=\"#yol-" + d + '">' + d + " anlatımını</a> da oku.</p>" : "") + "</div>" +
      '<div class="yy-kutu"><b>' + by + " kişisel yılın " + k1 + ", " + (by + 1) + " kişisel yılın " + k2 + "</b><p>" + (by + 1) + ": " + oku('[data-yil="' + k2 + '"]') + "</p></div>" +
      '<div class="yy-kutu"><b>Doğum günü sayın ' + dg + "</b><p>" + (dg === s ? "Yaşam yolunla aynı. Bu sayının özellikleri sende çok belirgin." : "Yanında taşıdığın yetenek: " + oku("#yol-" + dg + " p")) + "</p></div>" +
      '<div class="yk-dug"><a class="yk-btn2" href="/kader-matrisi-hesaplama">Kader matrisimi de çiz</a><button type="button" class="yk-btn3" data-paylas>Arkadaşına gönder</button></div>' +
      '<p class="yk-rap">İsminin sayıları, karmik borçların ve bu yılın tek raporda: <a href="/numeroloji-analizi">Kişisel Numeroloji</a>, 13 sayfadan uzun PDF, 250 TL, tek seferlik.</p>';
    son = s;
  }
  function msg(x) { var M = $(".yk-msg"); M.textContent = x || ""; M.hidden = !x; }
  $("form").addEventListener("submit", function (e) {
    e.preventDefault(); msg("");
    var T = $(".yk-tarih").value; if (!/^\d{4}-\d\d-\d\d$/.test(T)) return msg("Doğum tarihini gün, ay, yıl olarak yaz.");
    goster(T.split("-").map(Number)); var S = $(".yk-sonuc"); S.hidden = false; S.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    if (window.gtag) window.gtag("event", "yasam_yolu_hesap");
  });
  $(".yk-sonuc").addEventListener("click", function (e) {
    var b = e.target.closest("[data-paylas]"); if (!b) return;
    var u = "https://astroyuvam.com/yasam-yolu", x = "Yaşam yolu sayım " + son + ". Seninki kaç?";
    if (navigator.share) navigator.share({ title: "Yaşam yolu sayısı hesaplama", text: x, url: u }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(x + " " + u).then(function () { b.textContent = "Kopyalandı"; });
  });
  window.__yylTest = [yol, kyil];
})();
