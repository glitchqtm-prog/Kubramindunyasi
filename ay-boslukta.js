/* ay-boslukta.js — Astro Yuvam: "Ay boşlukta takvimi"
   Dönemler Swiss Ephemeris ile hesaplanıp gömüldü (Güneş, Merkür, Venüs, Mars, Jüpiter, Satürn, Uranüs, Neptün, Plüton; kavuşum, altmışlık, kare, üçgen, karşıt).
   Biçim: başlangıcın bir öncekinin bitişine uzaklığı (dk), süre (dk). Doğum anı tarayıcıda hesaplanır, hiçbir yere gönderilmez. */
(function () {
  "use strict";
  var K = document.querySelector("[data-bosluk]"); if (!K) return;
  var DK = 6e4, GUN = 864e5, TR3 = 108e5, V0 = 29973159, S0 = 4, HAM = [0,334,2165,969,2940,409,3077,444,3146,474,2634,1020,3108,517,2696,822,2841,489,2894,215,2428,500,924,1920,2328,552,1991,1036,2674,575,3315,158,3471,148,1280,2376,2718,885,681,2816,2580,775,2715,480,2811,228,1631,1302,2671,237,2155,830,3015,145,3131,258,3206,377,1621,2035,3028,565,2044,1414,2643,670,2717,477,2842,259,2741,289,2196,800,237,2788,2877,259,2326,999,2456,1074,2020,1627,2529,1076,2757,686,2313,949,2232,899,2209,862,2425,633,2662,407,2897,206,2417,762,2572,744,2778,717,2427,1205,3067,561,1735,1736,2906,344,2815,259,2808,184,2566,436,3031,34,2562,586,2421,818,3266,88,2672,824,2807,815,3559,91,2108,1416,2663,631,2450,620,2402,534,2836,78,2469,518,2096,1021,2737,523,2549,847,3231,291,3122,503,3182,479,3547,27,3233,138,2636,494,2709,233,2558,304,2671,226,2852,175,3146,65,3314,84,3308,238,3327,310,3542,116,3034,561,3274,165,2100,1122,2799,216,2729,151,2646,206,889,2049,2890,228,1801,1542,3283,255,3384,262,3389,263,1160,2422,3382,77,1330,1964,2874,240,2725,237,2758,123,2685,218,2759,278,2122,1135,3147,344,3271,367,3270,379,2725,832,3044,385,3068,233,2789,387,2882,176,2575,393,1761,1182,2574,440,2217,974,3125,298,3022,589,3233,419,3362,186,2788,599,1919,1330,2823,336,3004,94,2433,618,2299,728,2399,663,3037,144,2596,781,2763,809,3237,419,2603,966,2558,822,2409,787,2367,718,2659,390,2900,157,2882,206,3132,5,2892,339,2761,616,2939,609,2601,1053,3080,530,2447,979,2782,417,2649,380,2598,359,2956,20,2874,182,2208,960,2951,338,3084,337,3218,335,2558,1091,3330,312,2492,1009,3006,264,2802,247,2670,238,2052,825,2699,252,2915,189,2996,293,3143,315,3246,336,2688,962,3282,366];
  var BN = ["Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak", "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"];
  var DE = ["Koç'ta", "Boğa'da", "İkizler'de", "Yengeç'te", "Aslan'da", "Başak'ta", "Terazi'de", "Akrep'te", "Yay'da", "Oğlak'ta", "Kova'da", "Balık'ta"];
  var YE = ["Koç'a", "Boğa'ya", "İkizler'e", "Yengeç'e", "Aslan'a", "Başak'a", "Terazi'ye", "Akrep'e", "Yay'a", "Oğlak'a", "Kova'ya", "Balık'a"];
  var AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  var GA = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"], GK = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
  var L = [], t = V0, i; for (i = 0; i < HAM.length; i += 2) { t += HAM[i]; L.push({ a: t * DK, b: (t + HAM[i + 1]) * DK, s: (S0 + i / 2) % 12 }); t += HAM[i + 1]; }
  function d(x) { return new Date(x + TR3); }
  function p2(n) { return (n < 10 ? "0" : "") + n; }
  function saat(x) { var y = d(x); return p2(y.getUTCHours()) + "." + p2(y.getUTCMinutes()); }
  function gunAd(x) { var y = d(x); return y.getUTCDate() + " " + AY[y.getUTCMonth()] + " " + GA[y.getUTCDay()]; }
  function gunNo(x) { return Math.floor((x + TR3) / GUN); }
  function yak(x, n) { var f = gunNo(x) - gunNo(n); return f === 0 ? "bugün" : f === 1 ? "yarın" : f === -1 ? "dün" : gunAd(x); }
  function sure(ms) { var m = Math.max(1, Math.round(ms / DK)), g = Math.floor(m / 1440), s = Math.floor(m % 1440 / 60), k = m % 60; return [g ? g + " gün" : "", s ? s + " saat" : "", k && !g ? k + " dakika" : ""].filter(Boolean).join(" "); }
  function bul(x) { for (var j = 0; j < L.length; j++) if (L[j].b > x) return j; return -1; }
  function $(s) { return K.querySelector(s); }
  function olay(a) { if (window.gtag) window.gtag("event", a); }

  /* canlı durum */
  function canli() {
    var n = Date.now(), j = bul(n), C = $(".ab-canli"); if (j < 0) { C.innerHTML = "<b>Takvim 31 Ocak 2028'e kadar.</b>"; return; }
    var o = L[j], ic = n >= o.a, son = L[j + 1];
    C.className = "ab-canli" + (ic ? " bos" : "");
    C.innerHTML = '<i>Şu an Ay ' + DE[o.s] + '</i><b>' + (ic ? "Evet, Ay boşlukta" : "Hayır, Ay boşlukta değil") + "</b><span>" +
      (ic ? yak(o.b, n) + " saat " + saat(o.b) + " itibarıyla bitiyor, Ay " + YE[(o.s + 1) % 12] + " geçiyor. <em>" + sure(o.b - n) + " kaldı.</em>" + (son ? "<br>Sonraki boşluk: " + yak(son.a, n) + " " + saat(son.a) : "")
        : "Sıradaki boşluk " + yak(o.a, n) + " saat " + saat(o.a) + " itibarıyla başlıyor. <em>" + sure(o.a - n) + " var.</em><br>Bitişi: " + yak(o.b, n) + " " + saat(o.b) + " (" + sure(o.b - o.a) + ")") + "</span>";
  }
  function serit() {
    var n = Date.now(), g0 = gunNo(n), h = "", g, s;
    for (g = 0; g < 7; g++) {
      var a = (g0 + g) * GUN - TR3, b = a + GUN, y = d(a), ic = "", yz = [];
      L.forEach(function (o) { if (o.b <= a || o.a >= b) return; var x0 = Math.max(a, o.a), x1 = Math.min(b, o.b); ic += '<u style="left:' + ((x0 - a) / GUN * 100).toFixed(2) + "%;width:" + ((x1 - x0) / GUN * 100).toFixed(2) + '%"></u>'; yz.push((x0 === a ? "00.00" : saat(x0)) + "–" + (x1 === b ? "24.00" : saat(x1))); });
      if (!g) ic += '<s style="left:' + ((n - a) / GUN * 100).toFixed(2) + '%"></s>';
      h += '<li><b>' + (g ? GK[y.getUTCDay()] + " " + y.getUTCDate() : "Bugün") + "</b><span>" + ic + "</span><em>" + (yz.join(", ") || "boşluk yok") + "</em></li>";
    }
    $(".ab-hafta").innerHTML = h;
  }
  canli(); serit(); setInterval(function () { canli(); serit(); }, 3e4);

  /* tarih ve saat sorma */
  var F = $(".ab-sor"), R = $(".ab-yanit");
  F.addEventListener("submit", function (e) {
    e.preventDefault(); var T = F.querySelector(".ab-gun").value, s = F.querySelector(".ab-saat").value.slice(0, 5);
    if (!/^\d{4}-\d\d-\d\d$/.test(T) || !/^\d\d:\d\d$/.test(s)) { R.innerHTML = "<p>Günü ve saati birlikte yaz.</p>"; return; }
    var p = T.split("-").map(Number), x = Date.UTC(p[0], p[1] - 1, p[2], +s.slice(0, 2), +s.slice(3)) - TR3;
    if (x < L[0].a || x > L[L.length - 1].b) { R.innerHTML = "<p>Takvim 28 Aralık 2026 ile 31 Ocak 2028 arasını kapsıyor.</p>"; return; }
    var j = bul(x), o = L[j], ic = x >= o.a, h;
    if (ic) {
      h = "<b>O saatte Ay boşlukta.</b><p>Boşluk " + gunAd(o.a) + " " + saat(o.a) + " ile " + gunAd(o.b) + " " + saat(o.b) + " arasında.";
      var on = o.a - DK, son = o.b; var g1 = gunNo(on) === gunNo(x), g2 = gunNo(son) === gunNo(x); h += (g1 || g2 ? " Aynı gün değiştirebiliyorsan " + (g1 ? saat(o.a) + " öncesi" : "") + (g1 && g2 ? " ya da " : "") + (g2 ? saat(son) + " sonrası" : "") + " uygun." : " O gün baştan sona boşlukta, ilk uygun saat " + gunAd(son) + " " + saat(son) + ".") + "</p>";
    } else h = "<b>O saatte Ay boşlukta değil.</b><p>Ay " + DE[o.s] + ". Sıradaki boşluk " + gunAd(o.a) + " " + saat(o.a) + " itibarıyla başlıyor, yani " + sure(o.a - x) + " payın var.</p>";
    R.innerHTML = '<div class="ab-y' + (ic ? " bos" : "") + '">' + h + "</div>"; olay("bosluk_sor");
  });

  /* takvime ekle */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-ab-ay]"); if (!b) return; e.preventDefault();
    var y = +b.getAttribute("data-ab-ay").slice(0, 4), m = +b.getAttribute("data-ab-ay").slice(5) - 1, O = L.filter(function (o) { var z = d(o.a); return z.getUTCFullYear() === y && z.getUTCMonth() === m; }).map(function (o) {
      var z = d(o.a); return [y + "-" + p2(m + 1) + "-" + p2(z.getUTCDate()), "Ay boşlukta " + saat(o.a) + " → " + (gunNo(o.b) === gunNo(o.a) ? "" : d(o.b).getUTCDate() + " " + AY[d(o.b).getUTCMonth()] + " ") + saat(o.b), "Ay " + DE[o.s] + ", süre " + sure(o.b - o.a) + ". Türkiye saati."];
    });
    function ac() { window.AYTakvim.ac({ ad: "Ay boşlukta: " + AY[m] + " " + y, olaylar: O, dosya: "ay-boslukta-" + y + "-" + p2(m + 1) + ".ics", url: "https://astroyuvam.com/ay-boslukta-takvimi" }); }
    olay("bosluk_takvim"); if (window.AYTakvim) return ac();
    var s = document.createElement("script"); s.src = "/takvim-ekle.js"; s.onload = ac; document.head.appendChild(s);
  });

  /* ay boşluktayken doğanlar */
  var D = document.querySelector("[data-bosdogum]"), H = window.AyHesap; if (!D || !H) return;
  var PL = ["Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"], AC = [0, 60, 90, 120, 180, 240, 270, 300];
  function nk(x) { x = H.norm(x); return x > 180 ? x - 360 : x; }
  function dogum(t) {
    var m0 = H.boylam("Moon", t), s = Math.floor(m0 / 30), a = t, b, k, ilk = null;
    do { a += 36e5; } while (Math.floor(H.boylam("Moon", a) / 30) === s);
    b = a; a -= 36e5; for (k = 0; k < 22; k++) { var o = (a + b) / 2; if (Math.floor(H.boylam("Moon", o) / 30) === s) a = o; else b = o; }
    PL.forEach(function (p) { AC.forEach(function (ac) {
      function f(x) { return nk(H.boylam("Moon", x) - H.boylam(p, x) - ac); }
      var u = f(t), v = f(b); if (!(u < 0 && v >= 0 && u > -40)) return;
      var x0 = t, x1 = b; for (var q = 0; q < 18; q++) { var z = (x0 + x1) / 2; if (f(z) < 0) x0 = z; else x1 = z; }
      if (!ilk || x1 < ilk.t) ilk = { t: x1, p: p, a: ac > 180 ? 360 - ac : ac };
    }); });
    return { s: s, cikis: b, ilk: ilk };
  }
  window.AyBosluk = { L: L, dogum: dogum };
  var BOS = ["Bir işe birden girersin, kimseye haber vermeden de çıkarsın. Neden bıraktığını soranlara verecek uzun bir cevabın yoktur.", "Evin, yatağın, kahven yerindeyse gerisi sana dokunmaz. Herkes telaşlanırken sen önce yemeğini bitirirsin.", "Konuşurken cümleyi yarıda bırakır, başka konuya geçersin. Yakınların gerisini tamamlamayı öğrenmiştir.", "Üzüldüğünü herkesten sonra fark edersin. O gün iyi görünür, üç gün sonra mutfakta ağlarsın.", "Beğenilmeyi beklemediğin günlerde daha çok parlarsın. Alkış için yaptığında ise nedense kimse bakmaz.", "Listeler yaparsın, sonra listeye bakmadan işi bitirirsin. Ayrıntı takıntın bir günde gelir, bir günde gider.", "Karar vermeyi son ana bırakırsın, çoğu zaman da karar kendiliğinden verilir. Sonuçtan şikâyet ettiğin pek görülmez.", "İçinden geçeni söylemezsin, sorulunca \"bir şey yok\" dersin. Sonra gece yarısı uzun bir mesaj yazıp silersin.", "Plan yapılmadan çıkılan yolculuklar en güzel anıların olur. Planlananlara ise son dakikada gelmeyebilirsin.", "Çok çalışırsın ama kime çalıştığını bazen unutursun. Tatile çıktığın gün telefonun kapalıysa bu senin için büyük olaydır.", "Kalabalığın içinde bir an kendi dünyana dalarsın, seslenseler duymazsın. Döndüğünde de konuya en iyi yorumu yaparsın.", "Zamanı saatle ölçmezsin. \"Beş dakikaya geliyorum\" dediğinde kimse kapıda beklemez."];
  var PN = { Sun: ["Güneş", "Duyguların ne istediğini bilmek ister. İçin rahat etmeden evet dediğin işler yarım kalır."], Mercury: ["Merkür", "Duygunu önce konuşarak çözersin. Bir arkadaşına anlatmadan ne hissettiğinden emin olamazsın."], Venus: ["Venüs", "Kırgınlığın uzun sürmez, güzel bir söz yeter. Gönlünü almak kolaydır, bunu bilen bilir."], Mars: ["Mars", "Duygun hemen harekete dönüşür. Kızınca ev temizler, üzülünce yürüyüşe çıkarsın."], Jupiter: ["Jüpiter", "Kötü günde bile iyi bir taraf bulursun. Çevrendekiler moral için seni arar."], Saturn: ["Satürn", "Duygunu göstermeden önce tartarsın. Ağladığını gören az, güvendiğini gören ise şanslıdır."], Uranus: ["Uranüs", "Ruh halin haber vermeden değişir. Sabah istemediğin şeyi akşam ilk sen önerirsin."], Neptune: ["Neptün", "Başkasının derdini kendi derdin gibi taşırsın. Bazen o ağırlığın sana ait olmadığını geç anlarsın."], Pluto: ["Plüton", "Yüzeysel ilgi seni doyurmaz. Birine bağlandıysan sonuna kadar bağlanırsın."] };
  function kartBetik() { return window.AYKART ? Promise.resolve() : kartBetik.p || (kartBetik.p = new Promise(function (ok, no) { var e = document.createElement("script"); e.src = "/nadir-kart/kart.js?v=6"; e.onload = ok; e.onerror = function () { kartBetik.p = null; no(); }; document.head.appendChild(e); })); }
  var KSOZ = { Sun: "içim rahat etmeden evet demem", Mercury: "birine anlatmadan ne hissettiğimi bilemem", Venus: "bir güzel söz duydum mu kırgınlığım biter", Mars: "kızınca oturmam, bütün evi temizlerim", Jupiter: "morali bozulan önce beni arar", Saturn: "ağladığımı gören çok az", Uranus: "sabah istemediğimi akşam ilk ben öneririm", Neptune: "başkasının derdiyle uykum kaçar", Pluto: "bağlandım mı sonuna kadar bağlanırım" };
  function kartGoster(r, u) {
    kartBetik().then(function () {
      var C = window.AYKART, A = window.Astronomy, dt = new Date(u), g = Math.floor(A.SunPosition(dt).elon / 30) % 12, der = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"].map(function (b) { return b === "Sun" ? A.SunPosition(dt).elon : b === "Moon" ? A.EclipticGeoMoon(dt).lon : A.Ecliptic(A.GeoVector(b, dt, true)).elon; }), d = DE[r.s].split("'");
      return C.yerlestir(S.querySelector(".ay-kart"), C.kart({ gorsel: ["ay"], renk: [C.R[r.s][0], C.R[r.s][1], C.R[g][2], C.R[r.s][3], C.R[g][2]], kuc: "Ben doğarken Ay", buyuk: r.ilk ? d[0] + "’" + d[1] : "Boşlukta", soz: r.ilk ? KSOZ[r.ilk.p] : "birden başlar, birden bırakırım, sebebini ben de bilmem", not: r.ilk ? ["boşlukta değilmiş, sıradaki durağı " + PN[r.ilk.p][0] + " olmuş"] : ["Ay " + d[0] + "’" + d[1] + ", her 6 kişiden birinde oluyormuş"], soru: "sen boşlukta mı doğdun?", der: der }, "/nadir-kart/"), "Ben doğarken Ay " + DE[r.s], "ben-dogarken-ay.jpg", "bosluk_kart");
    }).catch(function () {});
  }
  var AN = { 0: "kavuşum", 60: "altmışlık", 90: "kare", 120: "üçgen", 180: "karşıt" };
  var F2 = D.querySelector("form"), M = D.querySelector(".yk-msg"), S = D.querySelector(".yk-sonuc"), pay = "";
  function msg(x) { M.textContent = x || ""; M.hidden = !x; }
  try { var e0 = JSON.parse(sessionStorage.getItem("ay_dogum") || "null"); if (e0) { D.querySelector(".yk-tarih").value = e0.tarih || ""; D.querySelector(".yk-saati").value = e0.saat || ""; D.querySelector(".yk-yer").value = e0.yer || ""; } } catch (x) {}
  F2.addEventListener("submit", function (e) {
    e.preventDefault(); msg(""); var T = D.querySelector(".yk-tarih").value, s = D.querySelector(".yk-saati").value.slice(0, 5), Y = D.querySelector(".yk-yer").value.trim();
    if (!/^\d{4}-\d\d-\d\d$/.test(T)) return msg("Doğum tarihini gün, ay, yıl olarak yaz.");
    if (!/^\d\d:\d\d$/.test(s)) return msg("Doğum saatini yaz. Tam bilmiyorsan sabah, öğle, akşam için birer kez dene, sonuç aynı çıkıyorsa sorun yok.");
    if (!Y) return msg("Doğduğun şehri yaz.");
    var p = T.split("-").map(Number), b = F2.querySelector("button"), es = b.textContent; b.disabled = true; b.textContent = "Bakılıyor…";
    Promise.all([H.yerBul(Y), H.astro()]).then(function (v) {
      var yer = v[0]; if (!yer) return msg("Bu yeri bulamadık. Yazımını kontrol et ya da bağlı olduğu ili yaz."); if (yer.hata) return msg("Şehir listesine ulaşılamadı. İnternetini kontrol edip bir daha dene."); if (yer.belirsiz) return msg(yer.belirsiz);
      var u = H.yerelUTC(p[0], p[1], p[2], +s.slice(0, 2), +s.slice(3), yer.tz), r = dogum(u), q = r.ilk && PN[r.ilk.p];
      pay = r.ilk ? "Ben doğduğumda Ay " + DE[r.s] + (/a$/.test(DE[r.s]) ? "ymış" : "ymiş") + ", boşlukta değilmiş. Sen boşlukta mı doğdun? astroyuvam.com/ay-boslukta-takvimi" : "Ay boşluktayken doğmuşum 🌙 Her 6 kişiden birinde oluyormuş. Sen? astroyuvam.com/ay-boslukta-takvimi";
      S.innerHTML = '<div class="ab-canli' + (r.ilk ? "" : " bos") + '"><i>Ay ' + DE[r.s] + "</i><b>" + (r.ilk ? "Hayır, boşlukta doğmamışsın" : "Evet, Ay boşluktayken doğmuşsun") + "</b><span>" + (r.ilk ? "Doğduktan " + sure(r.ilk.t - u) + " sonra Ay, " + q[0] + " ile " + AN[r.ilk.a] + " açısı yapmış." : "Doğduğunda Ay o burçtaki bütün işlerini bitirmiş. " + sure(r.cikis - u) + " sonra " + YE[(r.s + 1) % 12] + " geçmiş.") + "</span></div><p>" + (r.ilk ? "Ay'ın sıradaki durağı " + q[0] + ". " + q[1] : BOS[r.s] + " Bu, her 6 kişiden birinde görülen bir yerleşim.") + '</p><div class="ay-kart" hidden></div><p style="text-align:center"><button type="button" class="ev-btn" data-ab-pay>Arkadaşına sor: sen boşlukta mı doğdun?</button></p>';
      S.hidden = false; kartGoster(r, u); olay("bosluk_dogum"); try { var g = JSON.parse(sessionStorage.getItem("ay_dogum") || "{}") || {}; g.tarih = T; g.saat = s; g.yer = Y; sessionStorage.setItem("ay_dogum", JSON.stringify(g)); } catch (x) {}
    }).catch(function () { msg("Hesap yapılamadı. Sayfayı yenileyip bir daha dener misin?"); }).then(function () { b.disabled = false; b.textContent = es; });
  });
  S.addEventListener("click", function (e) { var b = e.target.closest("[data-ab-pay]"); if (!b) return; olay("bosluk_paylas"); if (navigator.share) navigator.share({ text: pay }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(pay).then(function () { b.textContent = "Kopyalandı"; }); });
  F2.addEventListener("focusin", function () { H.trYukle(); H.astro().catch(function () {}); }, { once: true });
})();
