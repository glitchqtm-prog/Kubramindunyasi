/* nokta-burcu.js — Astro Yuvam: Mars, Juno ve Chiron burcu hesaplama.
   Hesap tarayıcıda yapılır (yukselen.js'teki ortak hesap; Juno ve Chiron gömülü tablodan). Doğum bilgisi hiçbir yere gönderilmez. Metinler sayfadan okunur. */
(function () {
  "use strict";
  var K = document.querySelector("[data-nokta]"), H = window.AyHesap; if (!K || !H) return;
  var N = K.getAttribute("data-nokta"), VS = "\uFE0E", TR = "Europe/Istanbul", GUN = 864e5, YIL = 365.2425 * GUN;
  var AD = { mars: "Mars", juno: "Juno", chiron: "Chiron" }[N], IS = { mars: "♂", juno: "⚵", chiron: "⚷" }[N];
  var BN = ["Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak", "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"];
  var SL = ["koc", "boga", "ikizler", "yengec", "aslan", "basak", "terazi", "akrep", "yay", "oglak", "kova", "balik"];
  var GL = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"], AYL = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  var CEV = "'ün"; if (N === "juno") CEV = "'nun"; if (N === "mars") CEV = "'ın"; if (N === "chiron") CEV = "'un";
  function $(s) { return K.querySelector(s); }
  function oku(s) { var e = document.querySelector(s); return e ? e.textContent.trim() : ""; }
  var TB = null;
  function tablo(t) {
    var J = N === "juno" ? window.AY_JUNO : window.AY_CHIRON, c = N === "juno" ? 1 / 100 : 360 / 65536; if (!TB) TB = atob(J.v);
    function v(i) { return (TB.charCodeAt(2 * i) | (TB.charCodeAt(2 * i + 1) << 8)) * c; }
    var x = (t / GUN + 2440587.5 - J.j0) / J.adim, i = Math.floor(x), u = x - i, p = [v(i - 1), v(i), v(i + 1), v(i + 2)];
    for (var k = 1; k < 4; k++) { while (p[k] - p[k - 1] > 180) p[k] -= 360; while (p[k] - p[k - 1] < -180) p[k] += 360; }
    return H.norm(-u * (u - 1) * (u - 2) / 6 * p[0] + (u + 1) * (u - 1) * (u - 2) / 2 * p[1] - (u + 1) * u * (u - 2) / 2 * p[2] + (u + 1) * u * (u - 1) / 6 * p[3]);
  }
  function L(t) { return N === "mars" ? H.boylam("Mars", t) : tablo(t); }
  function b(t) { return Math.floor(L(t) / 30) % 12; }
  function fark(a, c) { return ((a - c + 540) % 360) - 180; }
  function tarih(t) { var d = new Date(t + 108e5); return d.getUTCDate() + " " + AYL[d.getUTCMonth()] + " " + d.getUTCFullYear(); }
  function yil(t) { return new Date(t + 108e5).getUTCFullYear(); }
  function bul(T, S) {
    var p = T.split("-").map(Number), n = new Date(Date.UTC(p[0], p[1] - 1, p[2] + 1)), t0 = H.yerelUTC(p[0], p[1], p[2], 0, 0, TR), t1 = H.yerelUTC(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate(), 0, 0, TR) - 1000;
    var t = S ? H.yerelUTC(p[0], p[1], p[2], +S.slice(0, 2), +S.slice(3), TR) : (t0 + t1) / 2, o = { t: t, b: b(t), l: L(t), r: fark(L(t + GUN / 2), L(t - GUN / 2)) < 0 };
    if (!S && b(t0) !== b(t1)) { var x = t0, y = t1, s0 = b(t0); while (y - x > 3e4) { var k = (x + y) / 2; if (b(k) === s0) x = k; else y = k; } o.gecis = y; o.once = s0; o.sonra = b(t1); }
    return o;
  }
  var ben = null;
  function sinirAra(t, s, yon, adim, en) { for (var x = t, i = 0; i < en; i++, x += yon * adim) if ((b(x) === s) !== (b(t) === s)) return x; return null; }
  function ozel(o) {
    var s = BN[o.b], h = "", t, a, z;
    if (N === "mars") {
      var simdi = Date.now();
      if (b(simdi) === o.b) { z = sinirAra(simdi, o.b, 1, GUN / 4, 1400); h = "Mars şu an tam senin Mars burcunda. " + (z ? tarih(z) + " gününe kadar " : "") + "işe başlamak ve ertelediğin konuşmayı yapmak için hızın yerinde."; }
      else { a = sinirAra(simdi, o.b, 1, GUN / 4, 4400); z = a && sinirAra(a, o.b, 1, GUN / 4, 1400); if (a && z) h = "Mars yeniden " + s + " burcuna " + tarih(a) + " günü giriyor ve " + tarih(z) + " gününe kadar kalıyor. İki yılda bir gelen bu haftalar senin en hızlı çalıştığın haftalardır."; }
      return h ? '<div class="yy-kutu"><b>Mars senin burcuna ne zaman geliyor?</b><p>' + h + "</p></div>" : "";
    }
    if (N === "chiron") {
      var L0 = [], once = null; for (t = o.t + 44 * YIL; t < o.t + 56 * YIL && t < Date.UTC(2035, 11, 1); t += 4 * GUN) { var f = fark(L(t), o.l); if (once !== null && Math.abs(f) < 5 && once * f <= 0) L0.push(t); once = f; }
      if (L0.length) { a = yil(L0[0]); z = yil(L0[L0.length - 1]); var gec = L0[L0.length - 1] < Date.now(); h = "Chiron doğduğun andaki yerine " + (a === z ? a + " yılında" : a + " ile " + z + " arasında") + (gec ? " döndü" : " dönüyor") + ". O zaman " + Math.floor((L0[0] - o.t) / YIL) + (Math.floor((L0[L0.length - 1] - o.t) / YIL) > Math.floor((L0[0] - o.t) / YIL) ? "-" + Math.floor((L0[L0.length - 1] - o.t) / YIL) : "") + (gec ? " yaşındaydın." : " yaşında olacaksın.") + " Eski bir konu yeniden açılır, bu kez elinde daha çok tecrübe vardır."; }
      else h = "Chiron doğduğun andaki yerine yaklaşık 50 yaşında, " + (yil(o.t) + 50) + " civarında döner.";
      return '<div class="yy-kutu"><b>Chiron dönüşün</b><p>' + h + "</p></div>";
    }
    return '<div class="yy-kutu nb-es"><b>Aradığın kişi o mu?</b><p>Onun doğum tarihini yaz. Güneş, Ay ve Venüs burcu senin Juno' + "'na uyuyor mu bakalım.</p><label>Onun doğum tarihi<input type=\"date\" class=\"nb-t2\" data-dg min=\"1900-01-01\" max=\"2030-12-31\"></label><div class=\"nb-r2\" aria-live=\"polite\"></div></div>";
  }
  function esBak(T) {
    var p = T.split("-").map(Number); if (!p[0] || p[0] < 1900) return; var t = H.yerelUTC(p[0], p[1], p[2], 12, 0, TR), G = [["Güneş", "Sun", "kim olduğu"], ["Ay", "Moon", "evdeki hali"], ["Venüs", "Venus", "sevme biçimi"]], n = 0;
    var h = G.map(function (g) { var s = Math.floor(H.boylam(g[1], t) / 30), u = Math.abs(s - ben.b); u = u > 6 ? 12 - u : u; var y = u === 0 ? [2, "Aradığın şeyin ta kendisi."] : u === 4 ? [2, "Aynı dilden, kendiliğinden anlaşırsınız."] : u === 2 ? [1, "Kolay uyum sağlanır."] : u === 6 ? [1, "Zıt ama tamamlayan bir çekim."] : [0, "Burada emek ister."]; n += y[0]; return "<li><b>" + g[0] + "'" + (g[0] === "Ay" ? "ı " : g[0] === "Güneş" ? "i " : "ü ") + BN[s] + ":</b> " + y[1] + "</li>"; }).join("");
    $(".nb-r2").innerHTML = "<ul>" + h + "</ul><p><b>" + (n >= 4 ? "Söz verdiğin kişiye çok benziyor." : n >= 2 ? "Aradığının bir kısmı onda var." : "Aradığın şeyi ona anlatman gerekecek.") + "</b> " + (n >= 2 ? "Kalanını birlikte yaşayarak öğrenirsiniz." : "Bu ilişki yürümez demek değil, yalnız kendiliğinden anlaşılmaz.") + "</p>";
  }
  function goster(o, saat) {
    var i = o.b, h; ben = o;
    h = '<div class="yk-bas"><span class="yk-gl" aria-hidden="true">' + GL[i] + VS + '</span><div><div class="yk-et">' + AD + ' burcun</div><div class="yk-ad">' + BN[i] + '</div><div class="yk-dr">' + IS + VS + " " + BN[i] + " " + Math.floor(o.l % 30) + "°" + (o.r ? " · retro" : "") + (o.gecis || saat ? "" : " · doğum tarihin yetti") + "</div></div></div>";
    if (o.gecis) h += '<div class="yy-kutu"><b>O gün ' + AD + " burç değiştirdi</b><p>Saat " + (N === "mars" ? H.saatYaz(o.gecis, TR) : "yaklaşık " + H.saatYaz(Math.round(o.gecis / 36e5) * 36e5, TR)) + " öncesinde doğduysan " + BN[o.once] + ", sonrasında doğduysan " + BN[o.sonra] + '. Saatini yazarsan kesinleşir. Bilmiyorsan ikisini de oku: <a href="#' + N + "-" + SL[o.once] + '">' + BN[o.once] + '</a>, <a href="#' + N + "-" + SL[o.sonra] + '">' + BN[o.sonra] + "</a>.</p></div>";
    h += '<p class="yk-kisa">' + H.esc(oku("#" + N + "-" + SL[i] + " p")) + ' <a href="#' + N + "-" + SL[i] + '">Devamını oku</a></p>' + ozel(o) + '<div class="ay-kart" hidden></div><p class="yk-dugme"><button type="button" class="ev-btn" data-paylas>Sonucunu paylaş</button> <a href="/dogum-haritasi-hesaplama">' + AD + CEV + " kaçıncı evde? Haritana bak</a></p>";
    var s = $(".yk-sonuc"); s.innerHTML = h; s.hidden = false; if (!o.gecis && H.kart) { var gn = Math.floor(H.boylam("Sun", o.t) / 30); H.kart($(".ay-kart"), N, { i: i, g: gn, t: o.t, not: ["güneşim " + BN[gn]], ad: AD + " burcum " + BN[i] }); } var t2 = $(".nb-t2"); if (t2) t2.addEventListener("change", function () { esBak(t2.value); }); s.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  var F = $("form"), M = $(".yk-msg");
  function msg(x) { M.textContent = x || ""; M.hidden = !x; }
  F.addEventListener("submit", function (e) {
    e.preventDefault(); var T = $(".yk-tarih").value, S = $(".yk-saati").value; if (!T || +T.slice(0, 4) < 1900 || +T.slice(0, 4) > 2030) return msg("Doğum tarihini gün, ay ve yıl olarak yaz.");
    msg("Hesaplanıyor…"); H.astro().then(function () { msg(""); goster(bul(T, S), S); }).catch(function () { msg("Hesap yüklenemedi. Bağlantını kontrol edip yeniden dene."); });
  });
  $(".yk-sonuc").addEventListener("click", function (e) {
    var d = e.target.closest("[data-paylas]"); if (!d) return; var u = location.origin + location.pathname, x = AD + " burcum " + BN[ben.b] + " çıktı. Seninki ne?";
    if (navigator.share) navigator.share({ title: AD + " burcu hesaplama", text: x, url: u }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(x + " " + u).then(function () { d.textContent = "Kopyalandı"; });
  });
  F.addEventListener("focusin", function () { H.astro().catch(function () {}); }, { once: true });
})();
