/* ay-2027.js: 2027 dolunay ve yeni ay takviminin araçları (geri sayım, kişisel takvim, telefona ekleme).
 * Tarihler Swiss Ephemeris ile hesaplanıp gömülmüştür. Kullanıcı bilgisi hiçbir yere gönderilmez. */
(function () {
  "use strict";
  if (window.__AY27) return; window.__AY27 = 1;
  var D = [[1798075680000,1,92.233,"Süper ay"],[1799353440000,0,287.304,""],[1800620220000,1,122.238,"Süper ay"],[1801929360000,0,317.627,"Halkalı Güneş tutulması"],[1803165840000,1,152.093,"Ay tutulması"],[1804498140000,0,347.58,""],[1805712240000,1,181.585,""],[1807055460000,0,16.952,"Güçlü başlangıç"],[1808260020000,1,210.617,""],[1809601140000,0,45.709,""],[1810810740000,1,239.226,"Mavi Ay"],[1812138000000,0,73.972,""],[1813365840000,1,267.557,""],[1814670120000,0,101.956,""],[1815925500000,1,295.813,"Ay tutulması"],[1817201100000,0,129.917,"Tam Güneş tutulması"],[1818487740000,1,324.197,"Ay tutulması"],[1819734060000,0,158.104,"Yılın en şanslısı"],[1821049440000,1,352.883,"Hasat Ayı"],[1822271760000,0,186.724,""],[1823608020000,1,21.983,""],[1824817020000,0,215.904,""],[1826162760000,1,51.521,"Bolluk dolunayı"],[1827372240000,0,245.653,""],[1828714140000,1,81.413,""],[1829938320000,0,275.838,""]];
  var BR = ["Koç","Boğa","İkizler","Yengeç","Aslan","Başak","Terazi","Akrep","Yay","Oğlak","Kova","Balık"];
  var AY = ["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
  var GN = ["Pazar","Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi"];
  var DE = ["","Kendinle ilgili bir konu görünür oluyor; ne istediğini açıkça söyle.","Emeğinin karşılığı ya da bir harcama netleşiyor.","Beklenen haber, önemli bir konuşma ya da imza.","Ev, aile ya da taşınma konusu sonuca bağlanıyor.","Aşk, çocuklar ya da yaratıcı bir işte doruk noktası.","İş yükünü ve alışkanlıklarını sadeleştirme zamanı.","Bir ilişkide gerçek ortaya çıkıyor; ortak karar günü.","Borç, güven ya da derin bir bağ konusu kapanıyor.","Eğitim, yolculuk ya da hukuki bir işin sonucu.","Kariyerde görünürlük; emeğin fark ediliyor.","Arkadaş çevren ve gelecek planın netleşiyor.","Bir dönemi içinde kapatıyorsun; dinlen ve bırak."];
  var YE = ["","Yeni bir sen: görünüş, tavır, hedef.","Yeni gelir kapısı, bütçe düzeni.","Kurs, yazı, başvuru, önemli bir görüşme.","Evde yenilik, taşınma, aileyle yeni bir sayfa.","Yeni bir aşk ya da yaratıcı proje.","Yeni düzen, sağlık alışkanlığı, iş başlangıcı.","İlişkide yeni bir söz, ortaklık.","Borç planı, güveni yeniden kurma.","Yolculuk, eğitim, yeni bir bakış.","Kariyerde yeni hedef.","Yeni çevre, ortak bir hayal.","İçe dönüş, eski bir yükü bırakma niyeti."];
  function tr(ms) { return new Date(ms + 108e5); }
  function iki(n) { return (n < 10 ? "0" : "") + n; }
  function tar(ms, y) { var t = tr(ms); return t.getUTCDate() + " " + AY[t.getUTCMonth()] + (y ? " " + t.getUTCFullYear() : ""); }
  function saat(ms) { var t = tr(ms); return iki(t.getUTCHours()) + ":" + iki(t.getUTCMinutes()); }
  function ad(e) { return BR[Math.floor(e[2] / 30)] + (e[1] ? " Dolunayı" : " Yeni Ayı"); }
  function der(l) { var x = l % 30, g = Math.floor(x), m = Math.floor((x - g) * 60); return g + "°" + iki(m) + "′"; }
  function gunes(y, a, g) {
    var n = Date.UTC(y, a - 1, g, 9) / 864e5 + 2440587.5 - 2451545, r = Math.PI / 180, L = 280.46646 + 0.98564736 * n, M = (357.52911 + 0.98560028 * n) * r, T = n / 36525;
    var C = (1.914602 - 0.004817 * T) * Math.sin(M) + 0.019993 * Math.sin(2 * M) + 0.00029 * Math.sin(3 * M), O = (125.04 - 1934.136 * T) * r;
    return (((L + C - 0.00569 - 0.00478 * Math.sin(O)) % 360) + 360) % 360;
  }
  function aySvg(f, b) { /* f: 0 yeni, .5 dolunay */
    var R = 46, k = Math.cos(2 * Math.PI * f), sag = f < .5, d = "M50 4A" + R + " " + R + " 0 0 " + (sag ? 1 : 0) + " 50 96A" + Math.abs(k * R).toFixed(2) + " " + R + " 0 0 " + ((k > 0) === sag ? 0 : 1) + " 50 4Z";
    return '<svg viewBox="0 0 100 100" width="' + b + '" height="' + b + '" aria-hidden="true"><defs><radialGradient id="ayg" cx=".4" cy=".36"><stop offset="0" stop-color="#fffdf4"/><stop offset=".6" stop-color="#f1e6c8"/><stop offset="1" stop-color="#cdbb8f"/></radialGradient></defs><circle cx="50" cy="50" r="46" fill="#121a33" stroke="#33406b"/><path d="' + d + '" fill="url(#ayg)"/></svg>';
  }
  function geri(kok) {
    function ciz() {
      var s = Date.now(), i = 0; while (i < D.length && D[i][0] < s) i++;
      if (i >= D.length) { kok.innerHTML = '<p class="y-kucuk" style="text-align:center">Güncel takvim için <a href="/ay-takvimi.html">Ay Takvimi</a> aracına bak.</p>'; return; }
      var once = i ? D[i - 1] : [Date.UTC(2026, 11, 9, 0, 52), 0], f = 0; { f = (s - once[0]) / (D[i][0] - once[0]) * .5 + (once[1] ? .5 : 0); }
      var dl = D.filter(function (e) { return e[0] >= s && e[1]; })[0], yn = D.filter(function (e) { return e[0] >= s && !e[1]; })[0];
      function k(e, b) {
        if (!e) return ""; var t = e[0] - s, g = Math.floor(t / 864e5), h = Math.floor(t % 864e5 / 36e5), m = Math.floor(t % 36e5 / 6e4);
        return '<div class="dl-s"><div class="ev-kb">' + b + '</div><div class="ev-deg">' + ad(e) + "</div><p>" + tar(e[0], 1) + " " + GN[tr(e[0]).getUTCDay()] + ", " + saat(e[0]) + '</p><div class="dl-sy"><span><b>' + g + "</b>gün</span><span><b>" + h + "</b>saat</span><span><b>" + m + "</b>dakika</span></div></div>";
      }
      kok.innerHTML = '<div class="dl-ust"><div class="dl-ay">' + aySvg(f, 104) + "<small>Şu anki Ay</small></div>" + k(dl, "Sıradaki dolunay") + k(yn, "Sıradaki yeni ay") + "</div>";
    }
    ciz(); setInterval(ciz, 3e4);
  }
  function kur(kok) {
    kok.innerHTML = '<form class="ev-form" novalidate><label>Yükselen burcun<select name="y"><option value="">Bilmiyorum</option>' + BR.map(function (b, i) { return '<option value="' + i + '">' + b + "</option>"; }).join("") + '</select></label><label>Doğum tarihin<input type="date" name="t" min="1930-01-01" max="2026-12-31"></label><button class="ev-btn tam" type="submit">Dolunay takvimimi çıkar</button><div class="ev-msg tam" role="status"></div></form><div class="ev-sonuc" hidden></div>';
    var f = kok.querySelector("form"), msg = kok.querySelector(".ev-msg"), cik = kok.querySelector(".ev-sonuc");
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(f.t.value), s = m && +m[1] >= 1930 ? gunes(+m[1], +m[2], +m[3]) : null;
      if (f.y.value === "" && s === null) { msg.textContent = "Yükselen burcunu seç ya da doğum tarihini gir."; return; }
      msg.textContent = "";
      var r = f.y.value !== "" ? +f.y.value : Math.floor(s / 30);
      var L = D.map(function (e) {
        var ev = (Math.floor(e[2] / 30) - r + 12) % 12 + 1, p = [1, 4, 7, 10].indexOf(ev) >= 0 ? 1 : 0, d = null, n = "";
        if (e[3]) p += 1;
        if (s !== null) { d = Math.abs(((e[2] - s) % 360 + 540) % 360 - 180); if (d <= 5) { p += 5 - d / 3; n = e[1] ? "Dolunay tam Güneş'inin üstünde" : "Yeni ay tam doğum derecende: kişisel yeni yılın"; } else if (d >= 175) { p += 5 - (180 - d) / 3; n = "Güneş'inin tam karşısında: ilişki ve denge"; } else if (Math.abs(d - 90) <= 4) { p += 3 - Math.abs(d - 90) / 3; n = "Güneş'ine kare açıda: harekete zorlar"; } }
        return { e: e, ev: ev, p: p, n: n };
      });
      function sat(x, uz) { var e = x.e; return '<li class="' + (e[1] ? "dl-d" : "dl-y") + '"><div><b>' + tar(e[0], new Date(e[0]).getUTCFullYear() !== 2027) + "</b><small>" + saat(e[0]) + "</small></div><div><b>" + ad(e) + "</b>" + (e[3] ? ' <span class="cip tut">' + e[3] + "</span>" : "") + "<span>" + x.ev + ". evin: " + (e[1] ? DE : YE)[x.ev] + "</span>" + (x.n ? '<em>' + x.n + "</em>" : "") + "</div></li>"; }
      var top = L.filter(function (x) { return x.e[0] > Date.UTC(2026, 11, 31); }).sort(function (a, b) { return b.p - a.p; }).slice(0, 5).sort(function (a, b) { return a.e[0] - b.e[0]; });
      cik.innerHTML = '<div class="ev-kb" style="text-align:center">' + (f.y.value !== "" ? "Yükselen " : "") + BR[r] + ' için</div><h3 class="dl-h">2027\'de sana en çok dokunan 5 gün</h3><ul class="dl-l">' + top.map(sat).join("") + '</ul><details class="y-det"><summary>Bütün dolunay ve yeni aylar, senin evlerine göre</summary><ul class="dl-l">' + L.map(sat).join("") + '</ul></details><div class="y-btns" style="justify-content:center"><button type="button" class="y-btn" data-ics>Takvimimi telefonuma ekle</button><a class="y-btn y-ghost" href="/lunar-return-analizi.html">Bu ayın duygusal haritası</a></div>' + (f.y.value === "" ? '<p class="ev-kucuk" style="text-align:center">Yükselenini de seçersen evler sana daha yakından uyar. <a href="/yukselen-burc-nedir.html">Yükselenimi bul</a></p>' : "");
      cik.hidden = false; cik.querySelector("[data-ics]").addEventListener("click", function () { ics(L); });
      cik.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.gtag) window.gtag("event", "dolunay_takvim");
    });
  }
  function ics(L) {
    function z(ms) { return new Date(ms).toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z"; }
    var s = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Astro Yuvam//Dolunay Takvimi 2027//TR\r\nX-WR-CALNAME:Dolunay ve Yeni Ay 2027\r\n" + L.map(function (x) { var e = x.e; return "BEGIN:VEVENT\r\nUID:ay-" + e[0] + "@astroyuvam.com\r\nDTSTAMP:20261223T120000Z\r\nDTSTART:" + z(e[0]) + "\r\nDTEND:" + z(e[0] + 18e5) + "\r\nSUMMARY:" + (e[1] ? "🌕 " : "🌑 ") + ad(e) + (e[3] ? " (" + e[3] + ")" : "") + (x.ev ? "\r\nDESCRIPTION:" + x.ev + ". ev: " + (e[1] ? DE : YE)[x.ev].replace(/[,;]/g, "\\$&") : "") + "\r\nURL:https://astroyuvam.com/dolunay-takvimi.html\r\nEND:VEVENT\r\n"; }).join("") + "END:VCALENDAR\r\n";
    var u = URL.createObjectURL(new Blob([s], { type: "text/calendar;charset=utf-8" })), a = document.createElement("a"); a.href = u; a.download = "dolunay-takvimi-2027.ics"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4e3);
  }
  function bas() {
    document.querySelectorAll("[data-ay-geri]").forEach(geri); document.querySelectorAll("[data-ay-kisisel]").forEach(kur);
    document.querySelectorAll("[data-ay-ics]").forEach(function (b) { b.hidden = false; b.addEventListener("click", function () { ics(D.map(function (e) { return { e: e }; })); }); });
    var s = Date.now(), n = D.filter(function (e) { return e[0] >= s; })[0]; if (n) { var t = document.querySelector('tr[data-ay="' + n[0] + '"]'); if (t) t.classList.add("dl-sirada"); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bas); else bas();
})();
