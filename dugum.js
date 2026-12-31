/* dugum.js — Astro Yuvam "Kuzey Ay Düğümü hesaplama"
   Burç değişim anları (dakika, 1970'ten beri UTC) Swiss Ephemeris gerçek düğümünden; derece Meeus formülüyle (en çok 0,3° sapma).
   Doğum bilgisi hiçbir yere gönderilmez. Metinler sayfadan okunur (#kuzey-<burç>, [data-ev="1-12"]). */
(function () {
  "use strict";
  var K = document.querySelector("[data-dugum]"), H = window.AyHesap; if (!K || !H) return;
  var GEC = [[-36819360,8],[-36262142,7],[-35475455,6],[-34693162,5],[-33812373,4],[-33008777,3],[-32221197,2],[-31439924,1],[-30540502,0],[-29754447,11],[-28969226,10],[-28184004,9],[-27286917,8],[-26498352,7],[-25717617,6],[-24909172,5],[-24902608,6],[-24897246,5],[-24032127,4],[-23237712,3],[-22464236,2],[-21569109,1],[-20768130,0],[-19992638,11],[-19208635,10],[-18312924,9],[-17512926,8],[-16741523,7],[-15939471,6],[-15046085,5],[-14259945,4],[-13486083,3],[-12664986,2],[-12622441,3],[-12619406,2],[-11790071,1],[-11008805,0],[-10221305,11],[-9342105,10],[-8536075,9],[-7757397,8],[-6964757,7],[-6071802,6],[-5283743,5],[-4501652,4],[-3694756,3],[-2814538,2],[-2032257,1],[-1245981,0],[-369660,11],[439675,10],[1220141,9],[2008875,8],[2903066,7],[3691785,6],[4474719,5],[5265678,4],[5267492,5],[5275872,4],[6169528,3],[6943837,2],[7729534,1],[8552602,0],[8595053,1],[8599471,0],[9423681,11],[10197339,10],[10982569,9],[11878363,8],[12668120,7],[13453184,6],[14235883,5],[15147737,4],[15920734,3],[16715701,2],[17504697,1],[18400787,0],[19182788,11],[19961305,10],[19963019,11],[19965963,10],[20847947,9],[21652560,8],[22438266,7],[23212251,6],[24121503,5],[24905908,4],[25692129,3],[26477629,2],[27375530,1],[28160400,0],[28943942,11],[29751886,10],[30628323,9],[31414308,8],[32196930,7]];
  var VS = "\uFE0E", TR = "Europe/Istanbul", R = Math.PI / 180, GUN = 864e5;
  var BN = ["Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak", "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"];
  var SL = ["koc", "boga", "ikizler", "yengec", "aslan", "basak", "terazi", "akrep", "yay", "oglak", "kova", "balik"];
  var GL = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
  var AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  function $(s) { return K.querySelector(s); }
  function msg(x) { var M = $(".yk-msg"); M.textContent = x || ""; M.hidden = !x; }
  function oku(s, n) { var e = document.querySelectorAll(s)[n || 0]; return e ? e.textContent.trim() : ""; }
  function boylam(t) { // [ortalama, gerçek]
    var c = (t / GUN + 2440587.5 - 2451545) / 36525, o = 125.0445479 - 1934.1362891 * c + 0.0020754 * c * c, D = 297.8501921 + 445267.1114034 * c, S = 357.5291092 + 35999.0502909 * c, A = 134.9633964 + 477198.8675055 * c, F = 93.272095 + 483202.0175233 * c;
    function s(x) { return Math.sin(x * R); }
    return [H.norm(o), H.norm(o - 1.4979 * s(2 * (D - F)) - 0.15 * s(S) - 0.1226 * s(2 * D) + 0.1176 * s(2 * F) - 0.0801 * s(2 * (A - F)))];
  }
  function burc(t) { var m = t / 6e4, i = GEC.length - 1; while (i > 0 && GEC[i][0] > m) i--; return i; } // dönem sırası
  // Düğüm dönüşleri: ortalama düğümün doğumdaki yerine geldiği aylar
  function donusler(t) { var P = 360 / (1934.1362891 / 36525), l = []; for (var k = 1; k <= 5; k++) { var x = new Date(t + k * P * GUN); l.push([x.getTime(), AY[x.getUTCMonth()] + " " + x.getUTCFullYear(), Math.round(k * P / 365.2425)]); } return l; }
  var son = "";
  function goster(p, s, yer) {
    var tz = yer ? yer.tz : TR, t = H.yerelUTC(p[0], p[1], p[2], s ? +s.slice(0, 2) : 12, s ? +s.slice(3) : 0, tz), d = burc(t), n = GEC[d][1], g = (n + 6) % 12, b = boylam(t), not = "", o;
    var bas = t - GEC[d][0] * 6e4, sonra = d + 1 < GEC.length ? GEC[d + 1][0] * 6e4 - t : 9e12, ort = Math.floor(b[0] / 30);
    var der = b[1]; if (Math.floor(der / 30) !== n) der = sonra < bas ? n * 30 + 0.2 : n * 30 + 29.8;
    if (!s && (bas < GUN / 2 || sonra < GUN / 2)) not = "Düğüm tam o gün burç değiştirdi. Doğum saatini yazarsan kesin sonucu verelim.";
    else if (ort !== n) not = "Sınıra yakın doğmuşsun. Gerçek düğüme göre kuzeyin " + BN[n] + ", ortalama düğümü kullanan sitelerde ise " + BN[ort] + " çıkar. İkisini de oku, hangisi seni zorluyorsa kuzeyin odur.";
    o = '<div class="kd-eks"><a href="#kuzey-' + SL[n] + '"><i>Kuzey Ay Düğümü</i><span aria-hidden="true">' + GL[n] + VS + "</span><b>" + BN[n] + "</b><small>büyüdüğün yer<br>" + (Math.floor(der % 30)) + '°</small></a><div class="kd-ok" aria-hidden="true"></div><a href="#kuzey-' + SL[n] + '"><i>Güney Ay Düğümü</i><span aria-hidden="true">' + GL[g] + VS + "</span><b>" + BN[g] + "</b><small>bildiğin yer<br>" + (Math.floor(der % 30)) + '°</small></a></div>' +
      '<p class="yk-kisa"><b>Bildiğin:</b> ' + H.esc(oku("#kuzey-" + SL[n] + " p", 0)) + '</p><p class="yk-kisa"><b>Seni büyüten:</b> ' + H.esc(oku("#kuzey-" + SL[n] + " p", 1)) + "</p>" +
      '<div class="yy-kutu"><b>Küçük bir adım</b><p>' + H.esc(oku("#kuzey-" + SL[n] + " .kd-adim")) + "</p></div>" + (not ? '<div class="yy-kutu"><b>Sınır notu</b><p>' + not + "</p></div>" : "");
    if (s && yer) { var c = H.evUclari(t, yer.lat, yer.lon); if (c) { var e = H.evBul(der, c); o += '<div class="yy-kutu"><b>Kuzey düğümün ' + e + ". evde, güney düğümün " + ((e + 5) % 12 + 1) + ". evde</b><p>" + H.esc(oku('[data-ev="' + e + '"]')) + "</p></div>"; } }
    else o += '<p class="yk-saat">Doğum saatini ve şehrini yazarsan düğümlerinin hangi evde olduğunu da gösteririz.</p>';
    var simdi = Date.now(), dl = donusler(t), sira = dl.filter(function (x) { return x[0] > simdi; })[0];
    o += '<div class="yy-kutu"><b>Düğüm dönüşlerin</b><ul class="kd-don">' + dl.slice(0, 4).map(function (x) { return "<li" + (x === sira ? ' class="sira"' : x[0] < simdi ? ' class="gecti"' : "") + "><span>" + x[1] + "</span><small>" + x[2] + " yaş" + (x === sira ? " · sıradaki" : "") + "</small></li>"; }).join("") + "</ul><p>Geçmişteki dönüşünü hatırla: o yıl neyi bıraktın, neye başladın? Sıradakinde benzer bir kapı açılır.</p></div>" +
      '<div class="ay-kart" hidden></div><div class="yk-dug"><a class="yk-btn2" href="/dogum-haritasi-hesaplama">Bütün haritamı ücretsiz çıkar</a><button type="button" class="yk-btn3" data-paylas>Arkadaşına gönder</button></div>' +
      '<p class="yk-rap">Düğümlerini Satürn ve 12. evinle birlikte sana özel okumak istersen: <a href="/karmik-harita-analizi">Karmik Harita raporu</a>, 13 sayfadan uzun PDF, 300 TL, tek seferlik.</p>';
    $(".yk-sonuc").innerHTML = o; son = BN[n];
    if (H.kart) H.kart($(".ay-kart"), "dugum", { i: n, g: g, t: t, not: ["geldiğim yer: " + BN[g] + ", gittiğim yer: " + BN[n]], ad: "Kuzey Ay Düğümüm " + BN[n] });
  }
  var F = $("form");
  F.addEventListener("submit", function (e) {
    e.preventDefault(); msg("");
    var T = $(".yk-tarih").value, s = $(".yk-saati").value, Y = $(".yk-yer").value.trim();
    if (!/^\d{4}-\d\d-\d\d$/.test(T)) return msg("Doğum tarihini gün, ay, yıl olarak yaz.");
    s = /^\d\d:\d\d$/.test(s) ? s : "";
    var b = $("button[type=submit]"), eski = b.textContent; b.disabled = true; b.textContent = "Hesaplanıyor…";
    Promise.all([Y ? H.yerBul(Y) : 0, H.astro()]).then(function (v) {
      var yer = v[0];
      if (Y && !yer) return msg("Bu yeri bulamadık. Yazımını kontrol et ya da boş bırak; düğümlerin yine çıkar.");
      if (yer && yer.hata) return msg("Şehir listesine ulaşılamadı. Şehri boş bırakıp deneyebilirsin.");
      if (yer && yer.belirsiz) return msg(yer.belirsiz);
      goster(T.split("-").map(Number), s, yer || null);
      var S = $(".yk-sonuc"); S.hidden = false; S.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      if (window.gtag) window.gtag("event", "dugum_hesap", { saat: s ? "var" : "yok" });
    }).catch(function () { msg("Hesap yapılamadı. Sayfayı yenileyip bir daha dener misin?"); }).then(function () { b.disabled = false; b.textContent = eski; });
  });
  $(".yk-sonuc").addEventListener("click", function (e) {
    var b = e.target.closest("[data-paylas]"); if (!b) return;
    var u = "https://astroyuvam.com/kuzey-ay-dugumu-hesaplama", x = "Kuzey Ay Düğümüm " + son + " çıktı. Seninki ne?";
    if (navigator.share) navigator.share({ title: "Kuzey Ay Düğümü hesaplama", text: x, url: u }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(x + " " + u).then(function () { b.textContent = "Kopyalandı"; });
  });
  F.addEventListener("focusin", function () { H.trYukle(); }, { once: true });
})();
