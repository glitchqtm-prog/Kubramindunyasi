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
      '<div class="yy-kutu"><b>Dokuz yıllık döngün: ' + bas + " – " + (bas + 8) + "</b>" + serit(n) + "</div>" +
      '<div class="yy-kutu"><b>2018 de senin için ' + n + ". yıldı</b><p>" + yz("#yil-" + n + " .ky-18") + "</p></div>" +
      '<details class="yy-kutu ky-ayd" open><summary>2027 ay ay</summary><ol class="ky-ay">' + m + "</ol></details>" +
      '<div class="yk-dug"><button type="button" class="yk-btn2" data-gorsel>Görselini indir</button><button type="button" class="yk-btn3" data-paylas>Arkadaşına sor</button></div>' +
      '<p class="yk-rap">Merak ettiğin biri mi var? <a href="#cift">İkinizin yılına birlikte bak</a>. Ömür boyu değişmeyen sayın için <a href="/yasam-yolu">yaşam yolu hesaplama</a>.</p>';
    s.hidden = false;
    var g1 = D.querySelector(".ky-g1"), a1 = D.querySelector(".ky-a1"); if (g1) { a1.value = a; a1.dispatchEvent(new Event("change")); g1.value = g; }
    s.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    if (window.gtag) window.gtag("event", "kisisel_yil_hesap");
  }
  $("form").addEventListener("submit", function (e) {
    e.preventDefault(); var M = $(".yk-msg");
    if (!+G.value || !+A.value) { M.textContent = "Doğduğun günü ve ayı seç."; M.hidden = false; return; }
    M.hidden = true; goster(+G.value, +A.value);
  });
  function kir(c, t, x, y, w, lh, en) { var k = t.split(" "), s = "", n = 0; k.forEach(function (q) { var d = s ? s + " " + q : q; if (c.measureText(d).width > w && s) { if (n < en) c.fillText(s, x, y + n * lh); n++; s = q; } else s = d; }); if (n < en) c.fillText(s, x, y + n * lh); return n + 1; }
  function gorsel() {
    var n = son.n, r = renk(n), W = 1080, H = 1350, c = D.createElement("canvas"), x = c.getContext("2d"), i, b = Y - n + 1, sf = 'Georgia,"Times New Roman",serif', ss = '"Segoe UI",system-ui,-apple-system,Roboto,sans-serif', g; c.width = W; c.height = H;
    x.fillStyle = "#060a18"; x.fillRect(0, 0, W, H); g = x.createRadialGradient(W / 2, 470, 40, W / 2, 470, 720); g.addColorStop(0, r); g.addColorStop(1, "rgba(6,10,24,0)"); x.globalAlpha = .34; x.fillStyle = g; x.fillRect(0, 0, W, H); x.globalAlpha = 1;
    x.textAlign = "center"; x.fillStyle = "#e7cf95"; x.font = "600 34px " + ss; x.fillText("2027 BENİM İÇİN", W / 2, 120);
    x.strokeStyle = r; x.lineWidth = 5; x.beginPath(); x.arc(W / 2, 390, 200, 0, 7); x.stroke(); x.globalAlpha = .35; x.lineWidth = 2; x.beginPath(); x.arc(W / 2, 390, 222, 0, 7); x.stroke(); x.globalAlpha = 1;
    x.fillStyle = "#fff8e6"; x.font = "400 280px " + sf; x.textBaseline = "middle"; g = x.measureText(n); x.fillText(n, W / 2, 390 + ((g.actualBoundingBoxAscent || 100) - (g.actualBoundingBoxDescent || 100)) / 2); x.textBaseline = "alphabetic";
    x.fillStyle = "#f7eedb"; x.font = "400 74px " + sf; x.fillText(ad(n), W / 2, 712);
    x.fillStyle = "#d8d3e8"; x.font = "400 35px " + ss; kir(x, yz("#yil-" + n + " p"), W / 2, 782, 850, 50, 5);
    for (i = 1; i <= 9; i++) { var X = 108 + (i - 1) * 108; x.fillStyle = i === n ? r : i < n ? "rgba(231,207,149,.35)" : "rgba(255,255,255,.12)"; x.beginPath(); x.arc(X, 1098, i === n ? 40 : 27, 0, 7); x.fill(); x.fillStyle = i === n ? "#0a0d1a" : "#f0e6d2"; x.font = (i === n ? "700 38px " : "600 26px ") + ss; x.fillText(i, X, 1098 + (i === n ? 13 : 9)); x.fillStyle = i === n ? "#fff" : "#a9a3c0"; x.font = (i === n ? "700 26px " : "400 23px ") + ss; x.fillText(b + i - 1, X, 1172); }
    x.fillStyle = "#e7cf95"; x.font = "400 34px " + sf; x.fillText("✦ ASTRO YUVAM", W / 2, 1282);
    return c;
  }
  $(".yk-sonuc").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || !son) return;
    var u = "https://astroyuvam.com/kisisel-yil-hesaplama", t = "2027 benim " + son.n + ". yılımmış: " + ad(son.n).toLocaleLowerCase("tr") + ". Seninki kaç?";
    if (b.hasAttribute("data-gorsel")) {
      gorsel().toBlob(function (o) { if (!o) return; var f = window.File ? new File([o], "2027-kisisel-yilim.png", { type: "image/png" }) : null;
        if (f && matchMedia("(pointer: coarse)").matches && navigator.canShare && navigator.canShare({ files: [f] })) return navigator.share({ files: [f] }).catch(function () {});
        var a = D.createElement("a"); a.href = URL.createObjectURL(o); a.download = "2027-kisisel-yilim.png"; D.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      }, "image/png"); if (window.gtag) window.gtag("event", "kisisel_yil_gorsel"); return;
    }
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
  window.__kyTest = [yil, kok, gorsel, function (n) { son = { n: n }; }];
})();
