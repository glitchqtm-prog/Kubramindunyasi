/* tutulma-2027.js: 2027 tutulmalarının doğum haritasına dokunuşları. Harita sunucuda hesaplanır, karşılaştırma tarayıcıda yapılır; bilgi kaydedilmez. */
(function () {
  "use strict";
  if (window.__TT27) return; window.__TT27 = 1;
  var API = "https://astro-rapor.onrender.com/api/harita";
  var BR = ["Koç","Boğa","İkizler","Yengeç","Aslan","Başak","Terazi","Akrep","Yay","Oğlak","Kova","Balık"], SL = ["koc","boga","ikizler","yengec","aslan","basak","terazi","akrep","yay","oglak","kova","balik"];
  var T = [
    { g: "6 Şubat", t: "20270206", ad: "Güneş tutulması", l: 317.63, d: "Kova 17°38′", o: 5, e: "7 Şubat 2008" },
    { g: "21 Şubat", t: "20270221", ad: "Ay tutulması", l: 152.09, d: "Başak 2°06′", o: 3, e: "21 Şubat 2008" },
    { g: "18 Temmuz", t: "20270718", ad: "Ay tutulması", l: 295.81, d: "Oğlak 25°49′", o: 3, e: null },
    { g: "2 Ağustos", t: "20270802", ad: "Güneş tutulması", l: 129.92, d: "Aslan 9°55′", o: 5, e: "1 Ağustos 2008" },
    { g: "17 Ağustos", t: "20270817", ad: "Ay tutulması", l: 324.2, d: "Kova 24°12′", o: 3, e: "17 Ağustos 2008" }
  ];
  var EV = ["","kendin, görünüşün ve başlangıçların","paran, emeğinin karşılığı ve özgüvenin","kardeşlerin, yakın çevren, sınavların ve yolların","evin, ailen ve köklerin","aşk, çocuklar ve yaratıcılığın","işin, günlük düzenin ve bedenin","ilişkin, eşin ve ortaklıkların","ortak para, borç ve derin değişimler","eğitimin, yolculukların ve inançların","kariyerin ve toplum içindeki yerin","arkadaşların, ekibin ve hayallerin","iç dünyan, dinlenme ve kapanışlar"];
  var K = { "Güneş": ["kimliğine", "Kim olduğun ve nereye gittiğinle ilgili büyük bir karar. Kendini yeni bir rolde görebilirsin."], "Ay": ["duygularına ve yuvana", "Aile, ev ya da duygusal bağlarda bir dönüm noktası. Neye ihtiyacın olduğu açıkça ortaya çıkar."], "Merkür": ["düşüncelerine", "Bir haber, bir konuşma ya da bir belge yönünü değiştirebilir."], "Venüs": ["kalbine ve parana", "İlişkide ciddi bir adım ya da ayıklama; para tarafında yeni bir değer anlayışı."], "Mars": ["enerjine", "Uzun süredir ertelediğin mücadele başlar ya da biter. Harekete geçme isteği yükselir."], "Jüpiter": ["fırsatlarına", "Büyüme, eğitim, yurt dışı ya da destek veren bir kişi. Kapı açılırken seçici ol."], "Satürn": ["sorumluluklarına", "Omzundaki yük yeniden düzenlenir. Kalıcı olanla süresi dolanı ayırırsın."], "Yükselen": ["görünüşüne ve hayata duruşuna", "Çevrenin seni yeniden tanıdığı bir dönem. Tarz, şehir ya da rol değişebilir."], "MC": ["kariyerine", "İş hayatında görünür bir değişim: yeni görev, yeni yön ya da bir dönemin kapanışı."], "Kuzey Ay Düğümü": ["hayat yönüne", "Tesadüf gibi görünen bir karşılaşma ya da karar yolunu değiştirebilir."] };
  var GN = { "Güneş": ["Güneş'inin", "Güneş'ine"], "Ay": ["Ay'ının", "Ay'ına"], "Merkür": ["Merkür'ünün", "Merkür'üne"], "Venüs": ["Venüs'ünün", "Venüs'üne"], "Mars": ["Mars'ının", "Mars'ına"], "Jüpiter": ["Jüpiter'inin", "Jüpiter'ine"], "Satürn": ["Satürn'ünün", "Satürn'üne"], "Yükselen": ["yükseleninin", "yükselenine"], "MC": ["kariyer noktanın (MC)", "kariyer noktana (MC)"], "Kuzey Ay Düğümü": ["Kuzey Ay Düğümü'nün", "Kuzey Ay Düğümü'ne"] };
  function n180(x) { return ((x % 360) + 540) % 360 - 180; }
  function kur(kok) {
    kok.innerHTML = '<form class="ev-form" novalidate><label>Doğum tarihin<input type="date" name="t" data-dg min="1930-01-01" max="2027-12-31" required></label><label>Doğum saatin<input type="time" name="s" data-dg><span class="ev-cb"><input type="checkbox" name="y"> Saatimi bilmiyorum</span></label><label class="tam">Doğduğun şehir<input type="text" name="p" data-yer placeholder="Şehir, Ülke" autocomplete="off" required></label><button class="ev-btn tam" type="submit">Tutulmalar bana dokunuyor mu?</button><div class="ev-msg tam" role="status"></div></form><div class="ev-sonuc" hidden></div>';
    var f = kok.querySelector("form"), msg = kok.querySelector(".ev-msg"), cik = kok.querySelector(".ev-sonuc"), btn = kok.querySelector(".ev-btn");
    f.y.addEventListener("change", function () { f.s.disabled = this.checked; if (this.checked) f.s.value = ""; });
    try { var c = JSON.parse((localStorage.getItem("ay_natal_v2")||localStorage.getItem("ay_natal_v1")) || "null"); if (c && c.k) { var q = String(c.k).split("|"); if (q[0]) f.t.value = q[0]; if (q[1]) f.s.value = q[1].slice(0, 5); if (q[2]) f.p.value = q[2]; } } catch (e) {}
    f.addEventListener("submit", function (e) {
      e.preventDefault(); var a = { birthDate: f.t.value, birthPlace: f.p.value.trim() }, s = (f.s.value || "").slice(0, 5);
      if (!/^\d{4}-\d\d-\d\d$/.test(a.birthDate)) { msg.textContent = "Doğum tarihini gir."; return; } if (!a.birthPlace) { msg.textContent = "Doğduğun şehri yaz."; return; } if (s && !f.y.checked) a.birthTime = s;
      msg.textContent = "Haritan tutulma dereceleriyle karşılaştırılıyor…"; btn.disabled = true;
      fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(a) }).then(function (r) { return r.json(); }).then(function (j) {
        btn.disabled = false; if (!j || !j.ok) { msg.textContent = (j && j.errors && j.errors.join(" ")) || (j && j.mesaj) || "Şu an hesaplanamadı, birazdan tekrar dene."; return; } msg.textContent = ""; ciz(j, a.birthDate, cik);
        if (window.gtag) window.gtag("event", "tutulma_2027_hesapla");
      }).catch(function () { btn.disabled = false; msg.textContent = "Bağlantı kurulamadı. İnternetini kontrol edip tekrar dener misin?"; });
    });
  }
  function ciz(j, dogum, cik) {
    var N = [], saat = !!j.yukselen, dy = +dogum.slice(0, 4), dag = +dogum.slice(5, 7) * 100 + +dogum.slice(8, 10);
    function yas08(e) { var p = e.split(" "), ag = (p[1] === "Şubat" ? 200 : 800) + +p[0]; return 2008 - dy - (dag > ag ? 1 : 0); }
    j.gezegenler.forEach(function (p) { var ad = p.ad.replace(" (yaklaşık)", ""); if (!K[ad] || (ad === "Ay" && !saat)) return; N.push([ad, BR.indexOf(p.burc) * 30 + p.derece]); });
    if (saat) { N.push(["Yükselen", BR.indexOf(j.yukselen.burc) * 30 + j.yukselen.derece]); N.push(["MC", BR.indexOf(j.mc.burc) * 30 + j.mc.derece]); }
    var uc = saat ? j.evler.map(function (c) { return BR.indexOf(c.burc) * 30 + c.derece; }) : null;
    function ev(l) { for (var h = 0; h < 12; h++) if (((l - uc[h]) % 360 + 360) % 360 < ((uc[(h + 1) % 12] - uc[h]) % 360 + 360) % 360) return h + 1; return 12; }
    var toplam = 0, h = T.map(function (t) {
      var d = []; N.forEach(function (p) { var x = Math.abs(n180(p[1] - t.l)); if (x <= t.o) d.push([x, p[0], 0]); else if (180 - x <= t.o) d.push([180 - x + .5, p[0], 1]); else if (Math.abs(x - 90) <= t.o - 2) d.push([Math.abs(x - 90) + 2, p[0], 2]); });
      d.sort(function (a, b) { return a[0] - b[0]; }); toplam += d.length;
      return '<div class="ev-kart tt-k' + (d.length ? " var" : "") + '"><div class="ev-kb">' + t.g + " 2027 · " + t.ad + '</div><div class="ev-deg">' + t.d + (uc ? " · " + ev(t.l) + ". evin" : "") + "</div>" + (uc ? "<p><b>Hayat alanı:</b> " + EV[ev(t.l)] + ".</p>" : "") +
        (d.length ? d.slice(0, 3).map(function (x) { return '<p class="tt-d"><b>Tutulma ' + (x[2] === 0 ? GN[x[1]][0] + " üstünde" : x[2] === 1 ? GN[x[1]][0] + " tam karşısında" : GN[x[1]][1] + " kare açı yapıyor") + ".</b> " + K[x[1]][0].charAt(0).toLocaleUpperCase("tr") + K[x[1]][0].slice(1) + " dokunuyor: " + K[x[1]][1].charAt(0).toLocaleLowerCase("tr") + K[x[1]][1].slice(1) + "</p>"; }).join("") : '<p class="ev-kucuk">Gezegenlerine yakın bir dokunuş yok; bu tutulmayı daha çok çevrende izlersin.</p>') +
        (t.e && yas08(t.e) >= 5 && d.length ? '<p class="ev-kucuk">Aynı derecede bir önceki tutulma ' + t.e + "'deydi; o gün " + yas08(t.e) + " yaşındaydın.</p>" : "") + "</div>";
    }).join("");
    var gb = BR.indexOf((j.gezegenler.filter(function (p) { return p.ad.indexOf("Güneş") === 0; })[0] || {}).burc), yb = saat ? BR.indexOf(j.yukselen.burc) : gb;
    cik.innerHTML = '<div class="tt-oz"><b>' + (toplam >= 5 ? "2027 tutulmaları seni güçlü biçimde ilgilendiriyor" : toplam >= 2 ? "2027'de tutulmaların dokunduğu noktaların var" : toplam ? "Tek ama net bir dokunuş var" : "Tutulmalar haritana doğrudan dokunmuyor") + "</b><span>" + (toplam ? toplam + " yakın temas bulundu." : "Yılın bu yönünü daha sakin geçirebilirsin.") + (yas08("17 Ağustos 2008") >= 5 ? " 2008'i hatırlıyorsan ipucu orada: beş tutulmanın dördü o yıl da aynı derecelerdeydi." : "") + '</span></div><div class="ev-kartlar">' + h + '</div><div class="y-btns" style="justify-content:center"><a class="y-btn" href="#' + SL[yb] + '">' + BR[yb] + (saat ? " yükseleni" : " burcu") + ' için oku ↓</a><a class="y-btn y-ghost" href="/transit-analizi">12 ayımı ayrıntılı gör</a></div>' + (saat ? "" : '<p class="ev-uyari" style="margin-top:12px">Doğum saatini yazarsan tutulmanın hangi evine düştüğünü de görürsün. <a href="/dogum-saati-nasil-ogrenilir">Saatimi nasıl öğrenirim?</a></p>');
    cik.hidden = false; cik.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function bas() { document.querySelectorAll("[data-tutulma]").forEach(kur); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bas); else bas();
})();
