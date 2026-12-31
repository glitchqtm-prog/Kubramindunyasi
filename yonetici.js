/* yonetici.js — Astro Yuvam "Yükselen yöneticisi hesaplama"
   Hesap tarayıcıda yapılır (yukselen.js'teki ortak hesap; evler Placidus). Doğum bilgisi hiçbir yere gönderilmez.
   Metinler sayfadan okunur (#ev-<1-12>, [data-burc="0-11"]). */
(function () {
  "use strict";
  var K = document.querySelector("[data-yonetici]"), H = window.AyHesap; if (!K || !H) return;
  var VS = "\uFE0E";
  var BN = ["Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak", "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"];
  var DE = ["Koç'ta", "Boğa'da", "İkizler'de", "Yengeç'te", "Aslan'da", "Başak'ta", "Terazi'de", "Akrep'te", "Yay'da", "Oğlak'ta", "Kova'da", "Balık'ta"];
  var SL = ["koc", "boga", "ikizler", "yengec", "aslan", "basak", "terazi", "akrep", "yay", "oglak", "kova", "balik"];
  var GL = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
  var G = { Sun: ["Güneş", "☉"], Moon: ["Ay", "☽"], Mercury: ["Merkür", "☿"], Venus: ["Venüs", "♀"], Mars: ["Mars", "♂"], Jupiter: ["Jüpiter", "♃"], Saturn: ["Satürn", "♄"], Uranus: ["Uranüs", "♅"], Neptune: ["Neptün", "♆"], Pluto: ["Plüton", "♇"] };
  var YON = ["Mars", "Venus", "Mercury", "Moon", "Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Saturn", "Jupiter"], MOD = { 7: "Pluto", 10: "Uranus", 11: "Neptune" };
  var RAHAT = { Sun: [4, 0], Moon: [3, 1], Mercury: [2, 5], Venus: [1, 6, 11], Mars: [0, 7, 9], Jupiter: [8, 11, 3], Saturn: [9, 10, 6] };
  var ZOR = { Sun: [10, 6], Moon: [9, 7], Mercury: [8, 11], Venus: [7, 0, 5], Mars: [6, 1, 3], Jupiter: [2, 5, 9], Saturn: [3, 4, 0] };
  var ACI = [[0, "yan yana", 6], [60, "altmışlık açıda", 3], [90, "karede", 5], [120, "üçgende", 5], [180, "karşı karşıya", 6]];
  function $(s) { return K.querySelector(s); }
  function msg(x) { var M = $(".yk-msg"); M.textContent = x || ""; M.hidden = !x; }
  function oku(s) { var e = document.querySelector(s); return e ? e.textContent.trim() : ""; }
  function retro(g, t) { if (g === "Sun" || g === "Moon") return false; var f = H.boylam(g, t + 36e5 * 12) - H.boylam(g, t - 36e5 * 12); f = ((f + 540) % 360) - 180; return f < 0; }
  function harita(t, yer) { var c = H.evUclari(t, yer.lat, yer.lon), a = c[1], i = Math.floor(a / 30), y = YON[i], l = H.boylam(y, t); return { c: c, i: i, y: y, l: l, b: Math.floor(l / 30), ev: H.evBul(l, c) }; }
  var son = null;
  function goster(t, yer) {
    var h = harita(t, yer), g = G[h.y], S = $(".yk-sonuc"), r = retro(h.y, t), o = "", acilar = [], n;
    // saatin oynaması ne değiştirir
    var degis = [];
    [-15, 15].forEach(function (d) { var x = harita(t + d * 6e4, yer); if (x.i !== h.i) degis.push((d < 0 ? "15 dakika erken" : "15 dakika geç") + " doğmuş olsaydın yükselenin " + BN[x.i] + ", yöneticin " + G[x.y][0] + " olurdu"); else if (x.ev !== h.ev) degis.push((d < 0 ? "15 dakika erken" : "15 dakika geç") + " doğmuş olsaydın yöneticin " + x.ev + ". evde çıkardı"); });
    for (n in G) if (n !== h.y) { var u = Math.abs(H.boylam(n, t) - h.l); u = u > 180 ? 360 - u : u; ACI.forEach(function (A) { var k = Math.abs(u - A[0]); if (k <= A[2]) acilar.push([k, G[n][0] + " ile " + A[1]]); }); }
    acilar.sort(function (a, b) { return a[0] - b[0]; });
    var tam = ((h.b - h.i + 12) % 12) + 1, guc = RAHAT[h.y].indexOf(h.b) >= 0 ? g[0] + " " + BN[h.b] + " burcunda rahattır; işlerin daha az dirençle yürür." : ZOR[h.y].indexOf(h.b) >= 0 ? g[0] + " " + BN[h.b] + " burcunda zorlanır; aynı sonuca daha çok emekle varır, vardığında bırakmazsın." : "";
    o = '<div class="yk-bas"><span class="yk-gl" aria-hidden="true">' + g[1] + VS + '</span><div><div class="yk-et">Haritanın yöneticisi</div><div class="yk-ad">' + g[0] + ", " + h.ev + '. evde</div><div class="yk-dr">' + g[0] + " " + BN[h.b] + " " + H.derece(h.l) + (r ? " · retro" : "") + " · " + H.esc(yer.ad) + "</div></div></div>" +
      '<p class="yk-kisa">' + H.esc(oku("#ev-" + h.ev + " p")) + ' <a href="#ev-' + h.ev + '">Devamını oku</a></p>' +
      '<div class="yk-ucler">' + '<a class="yk-uc" href="/yukselen-burc-hesaplama#yukselen-' + SL[h.i] + '"><i>Yükselen</i><b><span aria-hidden="true">' + GL[h.i] + VS + "</span>" + BN[h.i] + "</b><small>haritanın kapısı</small></a>" +
      '<a class="yk-uc" href="#tablo"><i>Yönetici</i><b><span aria-hidden="true">' + g[1] + VS + "</span>" + g[0] + "</b><small>" + DE[h.b] + '</small></a><a class="yk-uc" href="#ev-' + h.ev + '"><i>Bulunduğu ev</i><b><span aria-hidden="true">' + h.ev + "</span>" + h.ev + ". ev</b><small>" + H.esc(oku("#ev-" + h.ev + " .yy-konu").toLocaleLowerCase("tr")) + "</small></a></div>" +
      '<div class="yy-kutu"><b>Nasıl yürütürsün?</b><p>' + H.esc(oku('[data-burc="' + h.b + '"]')) + (guc ? " " + guc : "") + (r ? " Doğduğunda " + g[0] + " retroydu: kararını önce içinde verir, çoğu zaman ikinci denemede oturtursun." : "") + "</p>" +
      (acilar.length ? "<p>Yöneticin haritanda " + acilar.slice(0, 2).map(function (x) { return x[1]; }).join(", ") + ". Bu gezegenlerin konusu da hayatının ana işine karışır.</p>" : "") + "</div>";
    if (MOD[h.i]) { var m = MOD[h.i], ml = H.boylam(m, t), me = H.evBul(ml, h.c); o += '<div class="yy-kutu"><b>Modern yöneticin ' + G[m][0] + ": " + DE[Math.floor(ml / 30)] + ", " + me + '. evde</b><p>' + BN[h.i] + " yükselenin iki yöneticisi vardır. Önce " + g[0] + "'ı oku; ".replace("'ı", h.y === "Mars" ? "'ı" : h.y === "Saturn" ? "'ü" : "'i") + G[m][0] + " yaşıtlarınla paylaştığın daha derin temayı, " + '<a href="#ev-' + me + '">' + me + ". evin</a> konusunda gösterir.</p></div>"; }
    o += '<div class="yy-kutu"><b>Saatin biraz şaşsa ne değişir?</b><p>' + (degis.length ? H.esc(degis.join(". ")) + ". Kayıtlardaki saat çoğu zaman yuvarlanır, komşu anlatımı da oku." : "15 dakika erken ya da geç doğmuş olsan da yöneticin aynı evde kalırdı.") + (tam !== h.ev ? " Tam Burç ev sistemini kullananlar için yöneticin " + tam + ". evdedir." : "") + "</p></div>" +
      '<div class="ay-kart" hidden></div><div class="yk-dug"><a class="yk-btn2" href="/dogum-haritasi-hesaplama">Bütün haritamı ücretsiz çıkar</a><button type="button" class="yk-btn3" data-paylas>Arkadaşına gönder</button></div>' +
      '<p class="yk-rap">Yöneticini açıları ve önündeki 12 ayla birlikte sana özel okumak istersen: <a href="/dogum-haritasi-analizi">Doğum Haritası Analizi</a>, 20 sayfadan uzun PDF, 400 TL, tek seferlik.</p>';
    S.innerHTML = o; son = g[0] + " " + h.ev + ". evde";
    if (H.kart) H.kart($(".ay-kart"), "yonetici", { i: h.i, g: h.b, n: h.ev - 1, t: t, as: h.c[1], kuc: "Haritamı yöneten", buyuk: g[0], not: [BN[h.i] + " yükselenim, yöneticim " + DE[h.b] + ", " + h.ev + ". evde"], soru: "seninkini kim yönetiyor?", ad: "Haritamın yöneticisi " + son });
  }
  var F = $("form");
  F.addEventListener("submit", function (e) {
    e.preventDefault(); msg("");
    var T = $(".yk-tarih").value, s = $(".yk-saati").value, Y = $(".yk-yer").value.trim();
    if (!/^\d{4}-\d\d-\d\d$/.test(T)) return msg("Doğum tarihini gün, ay, yıl olarak yaz.");
    if (!/^\d\d:\d\d$/.test(s)) return msg("Yönetici yükselene bağlı olduğu için doğum saati gerekir. Bilmiyorsan önce yükselen burç hesaplama sayfasındaki saat listesine bak.");
    if (!Y) return msg("Doğduğun şehri yaz.");
    var b = $("button[type=submit]"), eski = b.textContent; b.disabled = true; b.textContent = "Hesaplanıyor…";
    Promise.all([H.yerBul(Y), H.astro()]).then(function (v) {
      var yer = v[0], p = T.split("-").map(Number);
      if (!yer) return msg("Bu yeri bulamadık. Yazımını kontrol et ya da bağlı olduğu ili yaz.");
      if (yer.hata) return msg("Şehir listesine ulaşılamadı. İnternetini kontrol edip bir daha dene.");
      if (yer.belirsiz) return msg(yer.belirsiz);
      if (Math.abs(yer.lat) > 66) return msg("Kutup dairesinin ötesinde evler bu yöntemle hesaplanamıyor.");
      goster(H.yerelUTC(p[0], p[1], p[2], +s.slice(0, 2), +s.slice(3), yer.tz), yer);
      var S = $(".yk-sonuc"); S.hidden = false; S.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      if (window.gtag) window.gtag("event", "yonetici_hesap");
    }).catch(function () { msg("Hesap yapılamadı. Sayfayı yenileyip bir daha dener misin?"); }).then(function () { b.disabled = false; b.textContent = eski; });
  });
  $(".yk-sonuc").addEventListener("click", function (e) {
    var b = e.target.closest("[data-paylas]"); if (!b) return;
    var u = "https://astroyuvam.com/yukselen-yoneticisi-hesaplama", x = "Haritamın yöneticisi " + son + ". Seninki nerede?";
    if (navigator.share) navigator.share({ title: "Yükselen yöneticisi hesaplama", text: x, url: u }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(x + " " + u).then(function () { b.textContent = "Kopyalandı"; });
  });
  F.addEventListener("focusin", function () { H.trYukle(); H.astro().catch(function () {}); }, { once: true });
})();
