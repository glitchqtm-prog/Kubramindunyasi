/* ocak-2027.js: seçilen burç için ocak ayının gökyüzü olaylarını hangi evde olduğuyla listeler. */
(function () {
  "use strict";
  if (window.__OC) return; window.__OC = 1;
  var EV = ["sen, görünüşün, yeni başlangıçların", "para, gelir, kendine verdiğin değer", "konuşmalar, kardeşler, yakın çevre", "ev, aile, yuvan", "aşk, keyif, çocuklar", "iş düzeni, sağlık, günlük hayat", "ilişkin, eşin, ortağın", "ortak para, güven, derin konular", "uzak yollar, eğitim, inandıkların", "kariyer, hedefler, görünürlük", "arkadaşlar, çevre, hayaller", "dinlenme, gizli kalanlar, iç dünyan"], OL = [["1 Ocak Cuma", "Güneş ile Merkür buluşuyor", 9, "Yılın ilk günü kafan açık. Aklına gelen ilk hedefi yaz."], ["3 Ocak Pazar", "Venüs, Jüpiter'le sert açıda", 7, "Abartma günü: harcama, yemek, söz. Yarısı yeter."], ["7 Ocak Perşembe", "Oğlak burcunda yeniay, 23:25", 9, "Ayın başlangıç günü. Tek bir niyet seç."], ["7 Ocak Perşembe", "Venüs Yay burcuna geçiyor", 8, "Sevgi ve keyif bu alana taşınıyor, 3 Şubat'a kadar."], ["10 Ocak Pazar", "Mars, Başak burcunda geri dönüyor", 5, "Bu alanda acele iş geri gelebilir. 1 Nisan'a kadar sabır."], ["13 Ocak Çarşamba", "Merkür Kova burcuna geçiyor", 10, "Haberler, mesajlar ve fikirler bu alandan geliyor."], ["20 Ocak Çarşamba", "Güneş Kova burcuna geçiyor, 10:30", 10, "Ayın ağırlık merkezi bu alana kayıyor."], ["22 Ocak Cuma", "Aslan burcunda dolunay, 15:17", 4, "Duygular doruğa çıkıyor, bir konu görünür oluyor."], ["29 Ocak Cuma", "Venüs, Jüpiter'le uyumlu açıda", 8, "Ayın en keyifli günü. Güzel bir plan yap."]];
  function bas() {
    var s = document.getElementById("oc-burc"), l = document.getElementById("oc-liste"); if (!s || !l) return;
    function yaz() {
      var b = +s.value;
      l.innerHTML = OL.map(function (o) { var h = ((o[2] - b) % 12 + 12) % 12, p = o[0].split(" "); return '<li><span class="oc-g">' + p[0] + " " + p[1] + "<i>" + p[2] + "</i></span><div><b>" + o[1] + '</b><span class="oc-e">' + (h + 1) + ". evin: " + EV[h] + "</span><p>" + o[3] + "</p></div></li>"; }).join("");
      try { localStorage.setItem("ay_oc", b); } catch (e) {}
    }
    try { var k = localStorage.getItem("ay_oc"); if (k !== null && k >= 0 && k < 12) { s.value = k; yaz(); } } catch (e) {}
    s.addEventListener("change", yaz);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bas); else bas();
})();
