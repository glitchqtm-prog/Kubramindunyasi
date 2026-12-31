/* venus.js — Astro Yuvam "Venüs burcu hesaplama" (Venüs + Mars + iki kişi)
   Hesap tarayıcıda yapılır (yukselen.js'teki ortak hesap). Doğum bilgisi hiçbir yere gönderilmez. Metinler sayfadan okunur. */
(function () {
  "use strict";
  var K = document.querySelector("[data-venus]"), H = window.AyHesap; if (!K || !H) return;
  var VS = "\uFE0E", TR = "Europe/Istanbul", GUN = 864e5;
  var BN = ["Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak", "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"];
  var DE = ["Koç'ta", "Boğa'da", "İkizler'de", "Yengeç'te", "Aslan'da", "Başak'ta", "Terazi'de", "Akrep'te", "Yay'da", "Oğlak'ta", "Kova'da", "Balık'ta"];
  var SL = ["koc", "boga", "ikizler", "yengec", "aslan", "basak", "terazi", "akrep", "yay", "oglak", "kova", "balik"];
  var GL = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
  function $(s) { return K.querySelector(s); }
  function oku(s, n) { var e = document.querySelectorAll(s)[n || 0]; return e ? e.textContent.trim() : ""; }
  function b(ad, t) { return Math.floor(H.boylam(ad, t) / 30); }
  function uz(x, y) { var u = Math.abs(x - y); return u > 6 ? 12 - u : u; }
  function retro(ad, t) { var f = H.boylam(ad, t + GUN / 2) - H.boylam(ad, t - GUN / 2); return ((f + 540) % 360) - 180 < 0; }
  function bul(T, S) {
    var p = T.split("-").map(Number), n = new Date(Date.UTC(p[0], p[1] - 1, p[2] + 1)), t0 = H.yerelUTC(p[0], p[1], p[2], 0, 0, TR), t1 = H.yerelUTC(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate(), 0, 0, TR) - 1000;
    var t = S ? H.yerelUTC(p[0], p[1], p[2], +S.slice(0, 2), +S.slice(3), TR) : (t0 + t1) / 2, o = { t: t, v: b("Venus", t), m: b("Mars", t), g: b("Sun", t) };
    if (!S && b("Venus", t0) !== b("Venus", t1)) { var x = t0, y = t1, s0 = b("Venus", t0); while (y - x > 3e4) { var k = (x + y) / 2; if (b("Venus", k) === s0) x = k; else y = k; } o.gecis = y; o.once = s0; o.sonra = b("Venus", t1); }
    return o;
  }
  var ben = null;
  function kart(ust, i, alt, href) { return '<a class="yk-uc" href="' + href + '"><i>' + ust + '</i><b><span aria-hidden="true">' + GL[i] + VS + "</span>" + BN[i] + "</b><small>" + alt + "</small></a>"; }
  function goster(o, saat) {
    var i = o.v, u = uz(o.v, o.g), h = ""; ben = o;
    h = '<div class="yk-bas"><span class="yk-gl" aria-hidden="true">' + GL[i] + VS + '</span><div><div class="yk-et">Venüs burcun</div><div class="yk-ad">' + BN[i] + '</div><div class="yk-dr">♀' + VS + " " + BN[i] + " " + (saat ? H.derece(H.boylam("Venus", o.t)) : Math.floor(H.boylam("Venus", o.t) % 30) + "°") + (retro("Venus", o.t) ? " · retro" : "") + (o.gecis ? "" : saat ? "" : " · doğum tarihin yetti") + "</div></div></div>";
    if (o.gecis) h += '<div class="yy-kutu"><b>O gün Venüs burç değiştirdi</b><p>Saat ' + H.saatYaz(o.gecis, TR) + " öncesinde doğduysan " + BN[o.once] + ", sonrasında doğduysan " + BN[o.sonra] + ". Saatini yazarsan kesinleşir; bilmiyorsan <a href=\"#venus-" + SL[o.once] + '">' + BN[o.once] + '</a> ve <a href="#venus-' + SL[o.sonra] + '">' + BN[o.sonra] + "</a> anlatımlarını oku.</p></div>";
    h += '<p class="yk-kisa">' + H.esc(oku("#venus-" + SL[i] + " p")) + ' <a href="#venus-' + SL[i] + '">Devamını oku</a></p>' +
      '<div class="vn-iki"><div><b>Seni ısıtan</b><p>' + H.esc(oku("#venus-" + SL[i] + " .vn-hos")) + "</p></div><div><b>Seni soğutan</b><p>" + H.esc(oku("#venus-" + SL[i] + " .vn-sog")) + "</p></div></div>" +
      '<div class="yk-ucler">' + kart("Güneş", o.g, "kim olduğun", "/" + SL[o.g] + "-burcu") + kart("Venüs", i, "nasıl sevdiğin", "#venus-" + SL[i]) + kart("Mars", o.m, "nasıl istediğin", "#mars") + "</div>" +
      '<div class="yy-kutu"><b>Mars\'ın ' + DE[o.m] + "</b><p>" + H.esc(oku('[data-mars="' + o.m + '"]')) + "</p></div>" +
      '<div class="yy-kutu"><b>' + (u === 0 ? "Venüs'ün Güneş burcunla aynı" : "Aşktaki burcun Güneş burcundan farklı") + "</b><p>" + (u === 0 ? "Dört kişiden birinde böyledir. Aşkta da günlük hayatta da aynı kişisin, seni tanıyan şaşırmaz." : "Günlük hayatta " + BN[o.g] + ", aşkta " + BN[i] + " gibisin. Aşk yorumlarını okurken " + BN[i] + " burcuna da bak.") + (retro("Venus", o.t) ? " Doğduğunda Venüs retroydu: sevgini önce içinde yaşar, beğendiğini söylemekte gecikirsin." : "") + "</p></div>" +
      '<div class="ab-o"><b>Onun Venüs\'ü seninkiyle nasıl?</b><p>Sevdiğin kişinin doğum tarihini yaz.</p><div class="ab-of"><label>Onun doğum tarihi<input type="date" class="ab-ot" data-dg min="1900-01-01" max="2030-12-31"></label><button type="button" class="yk-btn2 ab-ob">Yan yana koy</button></div><div class="ab-or" aria-live="polite" hidden></div></div>' +
      '<div class="ay-kart" hidden></div><div class="yk-dug"><a class="yk-btn2" href="/ay-burcu-hesaplama">Ay burcuma da bak</a><button type="button" class="yk-btn3" data-paylas>Arkadaşına gönder</button></div>' +
      '<p class="yk-rap">Sana uygun kişi, tanışma ortamların ve önündeki 24 ay: <a href="/ask-haritasi-analizi">Aşk Haritası raporu</a>, 11 sayfadan uzun PDF, 350 TL, tek seferlik.</p>';
    $(".yk-sonuc").innerHTML = h;
    if (!o.gecis && H.kart) H.kart($(".ay-kart"), "venus", { i: i, g: o.g, a: o.m, t: o.t, not: ["güneşim " + BN[o.g] + ", Mars’ım " + BN[o.m]], ad: "Venüs burcum " + BN[i] });
  }
  function yanYana() {
    var T = $(".ab-ot").value, R = $(".ab-or"); R.hidden = false;
    if (!/^\d{4}-\d\d-\d\d$/.test(T)) { R.innerHTML = "<p>Onun doğum tarihini gün, ay, yıl olarak yaz.</p>"; return; }
    var o = bul(T, ""), c1 = uz(ben.v, o.m), c2 = uz(ben.m, o.v), cek = function (u) { return [0, 6].indexOf(u) >= 0 ? "çok güçlü" : [4, 2].indexOf(u) >= 0 ? "rahat ve sıcak" : u === 3 ? "gerilimli, kolay unutulmayan" : "yavaş açılan"; };
    R.innerHTML = '<div class="ab-es"><div class="ab-es-b"><span aria-hidden="true">' + GL[ben.v] + VS + "</span>Senin Venüs'ün " + BN[ben.v] + ' <i>·</i> <span aria-hidden="true">' + GL[o.v] + VS + "</span>Onunki " + BN[o.v] + "</div><p>" + H.esc(oku("#uyum-" + uz(ben.v, o.v) + " p")) + "</p></div>" +
      '<div class="ab-es"><div class="ab-es-b">Aranızdaki ilk çekim</div><p>Senin Venüs\'ün (' + BN[ben.v] + ") ile onun Mars'ı (" + BN[o.m] + ") arasında " + cek(c1) + " bir çekim var. Onun Venüs'ü (" + BN[o.v] + ") ile senin Mars'ın (" + BN[ben.m] + ") arasındaki ise " + cek(c2) + ".</p></div>" + (o.gecis ? "<p>O gün Venüs burç değiştirmiş; saatini bilirsen sonuç değişebilir.</p>" : "");
  }
  function msg(x) { var M = $(".yk-msg"); M.textContent = x || ""; M.hidden = !x; }
  var F = $("form");
  F.addEventListener("submit", function (e) {
    e.preventDefault(); msg("");
    var T = $(".yk-tarih").value, s = $(".yk-saati").value; if (!/^\d{4}-\d\d-\d\d$/.test(T)) return msg("Doğum tarihini gün, ay, yıl olarak yaz.");
    s = /^\d\d:\d\d$/.test(s) ? s : ""; var d = $("button[type=submit]"), eski = d.textContent; d.disabled = true; d.textContent = "Hesaplanıyor…";
    H.astro().then(function () {
      goster(bul(T, s), !!s); var S = $(".yk-sonuc"); S.hidden = false; S.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      if (window.gtag) window.gtag("event", "venus_hesap");
    }).catch(function () { msg("Hesap yapılamadı. Sayfayı yenileyip bir daha dener misin?"); }).then(function () { d.disabled = false; d.textContent = eski; });
  });
  $(".yk-sonuc").addEventListener("click", function (e) {
    if (e.target.closest(".ab-ob")) return yanYana();
    var d = e.target.closest("[data-paylas]"); if (!d) return;
    var u = "https://astroyuvam.com/venus-burcu-hesaplama", x = "Venüs burcum " + BN[ben.v] + " çıktı. Seninki ne?";
    if (navigator.share) navigator.share({ title: "Venüs burcu hesaplama", text: x, url: u }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(x + " " + u).then(function () { d.textContent = "Kopyalandı"; });
  });
  F.addEventListener("focusin", function () { H.astro().catch(function () {}); }, { once: true });
})();
