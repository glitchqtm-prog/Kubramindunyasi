/* groom-briede.js: Groom ve Briede hesaplama aracının ekranı. Konumları sunucu hesaplar (NASA/JPL yörüngesi), yorum metinleri buradadır. */
(function () {
  "use strict";
  if (window.__GB) return; window.__GB = 1;
  var API = "https://astro-rapor.onrender.com/api/groom-briede", ADRES = "https://astroyuvam.com/groom-briede-hesaplama";
  var BR = ["Koç","Boğa","İkizler","Yengeç","Aslan","Başak","Terazi","Akrep","Yay","Oğlak","Kova","Balık"], SM = ["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"], SL = ["koc","boga","ikizler","yengec","aslan","basak","terazi","akrep","yay","oglak","kova","balik"];
  var AY = ["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
  var G = ["Atak, cesur, kararını hızlı veren biri. Seni korumaya hazır, sabrı kısa ama sevgisi açık.","Sakin, sadık, keyfini bilen biri. Güzel bir sofrayı ve huzurlu bir evi sever, acele etmez.","Konuşkan, meraklı, esprili biri. Aklını çalan önce sohbeti olur.","Şefkatli, ailesine düşkün, korumacı biri. Yanında kendini evinde hissedersin.","Dikkat çeken, cömert, gururlu biri. Seninle görünmekten ve seni şımartmaktan hoşlanır.","Çalışkan, düzenli, yardımsever biri. Sevgisini sözden çok yaptıklarıyla gösterir.","Kibar, zarif, uzlaşmacı biri. Güzel giyinir, kavgadan kaçar, birlikte olmayı sever.","Derin, tutkulu, zor açılan biri. Güvendiğinde her şeyini verir, sadakat bekler.","Özgür ruhlu, neşeli, gezmeyi seven biri. Farklı bir şehirden ya da kültürden gelebilir.","Ciddi, hedefli, sorumluluk sahibi biri. Yaşından olgun ya da senden büyük olabilir.","Kendine özgü, bağımsız, arkadaş canlısı biri. Önce dostun, sonra sevgilin olur.","Duygulu, romantik, hayalperest biri. Sen söylemeden ne hissettiğini anlar."];
  var B = ["Evlilikte girişken, dürüst ve hareketli bir eşsin; bağımsızlığını korumak istersin.","Güven veren, sadık, konforu önemseyen bir eşsin; evi güzelleştirirsin.","Konuşan, paylaşan, evliliği arkadaşlık gibi yaşayan bir eşsin.","Yuva kuran, besleyen, koruyan bir eşsin; aile bağların evliliğin merkezinde.","Sıcak, gururlu, kutlamayı seven bir eşsin; takdir gördükçe açarsın.","Düzen kuran, ince düşünen, yük alan bir eşsin; yardım istemeyi öğrenmen gerekir.","Uyumlu, zarif, ortak karar isteyen bir eşsin; eşitlik senin için şart.","Tutkulu, sahiplenen, derin bağlanan bir eşsin; yarım ilişki sana göre değil.","Özgürlüğünü paylaşan, birlikte keşfetmek isteyen bir eşsin; rutin seni sıkar.","Sorumluluk alan, birlikte gelecek kuran bir eşsin; sözün senettir.","Kalıplara uymayan, alan tanıyan bir eşsin; evliliği kendi kurallarınla yaşarsın.","Şefkatli, affeden, romantik bir eşsin; sınır koymayı öğrenmek sana iyi gelir."];
  var GE = ["","Doğrudan sana gelir; kimliğini ve tarzını etkileyen, hayatına girdiği gün fark edilen biri.","Para, iş ya da alışverişle ilgili bir ortamda. Sana güven ve maddi düzen getirir.","Yakın çevrende: okul, mahalle, kardeş, mesajlaşma. Sohbetle başlayan bir bağ.","Ailenle, evinle ya da memleketinle bağlantılı biri. Yuva kurmayı önemser.","Eğlence, hobi, flört ortamında. Evlilikte de sevgili gibi kalmak ister.","İşte ya da günlük rutininde. Hayatını kolaylaştıran, yardım eden biri.","Tanıştırılmayla ya da bir ortaklıkla. Evlilik fikrine baştan yakın biri.","Hayatının değiştiği bir dönemde. Derin, yoğun, birbirini dönüştüren bir bağ.","Yolculukta, eğitimde, uzakta. Farklı bir kültürden ya da şehirden olabilir.","Kariyerinle bağlantılı. Toplumda bir yeri olan, hedefli biri.","Arkadaş çevresinden ya da bir topluluktan. Önce dost olursunuz.","Beklenmedik, gözden uzak bir yoldan. Başta gizli kalan ya da sezgiyle kurulan bir bağ."];
  var PA = ["hızlı, enerjik, sportif","sakin, sağlam, güzel sesli","genç görünen, hareketli, konuşkan","yumuşak bakışlı, sıcak, tanıdık","dikkat çeken, özgüvenli, saçıyla akılda kalan","temiz, düzenli, mütevazı","şık, gülümseyen, dengeli","derin bakışlı, gizemli, güçlü","uzun boylu ya da iri hareketli, neşeli, açık sözlü","ciddi, olgun, resmî","sıra dışı, zeki, biraz mesafeli","nazik, dalgın, romantik bakışlı"];
  var PY = ["hemen parlar ama çabuk unutur","sakinlikle ve dokunuşla rahatlar","konuşarak rahatlar, anlatılmayı sever","ailesine düşkün, duygusu yüzünden okunur","övülmek ister, cömert davranır","endişesini işe vererek gizler","huzur arar, kırmamak için susar","derin hisseder, güvenmeden açılmaz","neşeyle toparlanır, bunalınca uzaklaşır","duygusunu geç gösterir ama sağlamdır","duygusunu akılla açıklar, alan ister","çok hassastır, kolay etkilenir"];
  function $(i) { return document.getElementById(i); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function der(k) { return BR[k.i] + " " + k.g + "°" + (k.dk < 10 ? "0" : "") + k.dk + "′"; }
  function tarih(iso) { var t = new Date(iso); try { return t.toLocaleString("tr-TR", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: DILIM || "Europe/Istanbul" }); } catch (e) { return t.getUTCDate() + " " + AY[t.getUTCMonth()] + " " + t.getUTCFullYear(); } }
  var DILIM = null, VERI = null, CINS = "k";
  function aci(x, ad) {
    if (!x.acilar || !x.acilar.length) return "";
    return '<p class="ev-kucuk"><b>' + ad + " açıları:</b> " + x.acilar.map(function (a) { return a.gezegen + " ile " + a.aci; }).join(" · ") + "</p>";
  }
  function per(p, kim) {
    var s = p.yukselen ? '<li><b>Yükselen ' + BR[p.yukselen.i] + ":</b> ilk bakışta " + PA[p.yukselen.i] + " biri.</li>" : "";
    s += "<li><b>Güneş " + BR[p.gunes.i] + ":</b> özünde " + BR[p.gunes.i] + " enerjisi taşır.</li>";
    if (p.ay) s += "<li><b>Ay " + BR[p.ay.i] + ":</b> duyguda " + PY[p.ay.i] + ".</li>";
    s += "<li><b>Venüs " + BR[p.venus.i] + ", Mars " + BR[p.mars.i] + ":</b> sevgiyi " + BR[p.venus.i] + " gibi gösterir, " + BR[p.mars.i] + " gibi harekete geçer.</li>";
    return '<div class="ev-kart"><div class="ev-kb">' + kim + ' persona haritası</div><p class="ev-kucuk">Kurulduğu an: ' + esc(tarih(p.an)) + '</p><ul class="gb-l">' + s + "</ul></div>";
  }
  function ciz(j) {
    var erkek = CINS === "e", es = erkek ? j.briede : j.groom, ben = erkek ? j.groom : j.briede, ea = erkek ? "Briede" : "Groom", ba = erkek ? "Groom" : "Briede", ei = erkek ? "👰" : "🤵", bi = erkek ? "🤵" : "👰";
    return '<div class="ev-kartlar ev-iki"><div class="ev-kart"><div class="ev-kb">' + ei + " " + ea + " · evleneceğin kişi</div><div class=\"ev-deg\">" + SM[es.i] + "\uFE0E " + der(es) + (es.ev ? " · " + es.ev + ". ev" : "") + (es.retro ? " · geri" : "") + "</div><p>" + G[es.i] + "</p>" + (es.ev ? "<p><b>Nereden gelir?</b> " + GE[es.ev] + "</p>" : "") + aci(es, ea) + '<p><a href="#' + (erkek ? "briede-tablo" : "groom-" + SL[es.i]) + '">' + ea + " " + BR[es.i] + " yorumunu oku ↓</a></p></div>" +
      '<div class="ev-kart"><div class="ev-kb">' + bi + " " + ba + " · evlilikteki sen</div><div class=\"ev-deg\">" + SM[ben.i] + "\uFE0E " + der(ben) + (ben.ev ? " · " + ben.ev + ". ev" : "") + (ben.retro ? " · geri" : "") + "</div><p>" + B[ben.i] + "</p>" + aci(ben, ba) + '<p><a href="#briede-tablo">Briede burçlarını oku ↓</a></p></div></div>' +
      '<div class="ay-kart" id="gb-kart" hidden></div><div class="ev-zaman-b">Persona haritaları</div><div class="ev-kartlar ev-iki">' + per(es.persona, ea) + per(ben.persona, ba) + "</div>" +
      (j.saatVar ? "" : '<p class="ev-uyari" style="margin-top:12px">Doğum saati olmadan burçlar doğru çıkar; ev, persona yükseleni ve persona Ay\'ı için saat gerekir. <a href="/dogum-saati-nasil-ogrenilir">Doğum saatimi nasıl öğrenirim?</a></p>') +
      '<div class="y-btns" style="justify-content:center"><button type="button" class="y-btn" id="gb-pay">Arkadaşına gönder</button><a class="y-btn y-ghost" href="/evlenecegin-kisiyle-nerede-tanisirsin">Onunla nerede tanışırım?</a></div>';
  }
  function kartBetik() { return window.AYKART ? Promise.resolve() : kartBetik.p || (kartBetik.p = new Promise(function (ok, no) { var e = document.createElement("script"); e.src = "/nadir-kart/kart.js?v=7"; e.onload = ok; e.onerror = function () { kartBetik.p = null; no(); }; document.head.appendChild(e); })); }
  var SOZ = ["üçüncü buluşmada yüzüğe bakmaya başlar", "kalbime giden yolu önce mutfakta bulur", "hiç susmaz, ben de bundan şikâyet etmem", "ilk ay beni annesiyle tanıştırır", "beni herkese göstere göstere sever", "“seni seviyorum” demez, bütün işimi halleder", "kavga ederken bile kibar kalır", "az konuşur ama bir bakışından anlarım", "düğünden önce balayı biletini alır", "evlenmeden beş yıllık planı yapar", "arkadaşlarımın “nerden buldun bunu” diyeceği biri", "filmde benden önce ağlar"];
  function kartGoster(j) {
    kartBetik().then(function () {
      var e = CINS === "e", es = e ? j.briede : j.groom, ben = e ? j.groom : j.briede, p = es.persona, C = window.AYKART;
      return C.yerlestir($("gb-kart"), C.arac("groom", { i: es.i, g: ben.i, a: ben.i, der: [p.gunes, p.ay, p.venus, p.mars].filter(Boolean).map(function (k) { return k.i * 30 + (k.g || 15); }), kuc: e ? "Briede’im, evleneceğim kişi" : "Groom’um, evleneceğim kişi", soz: SOZ[es.i], not: ["evlilikteki ben: " + (e ? "Groom " : "Briede ") + BR[ben.i], es.ev ? es.ev + ". evimden geliyor" : ""].filter(Boolean), soru: "seninki hangi burç?" }, "/nadir-kart/"), "Evleneceğim kişi " + BR[es.i], "evlenecegim-kisi-burcu.jpg", "groom_briede_kart");
    }).catch(function () {});
  }
  function gonder() {
    var e = CINS === "e", g = e ? VERI.briede : VERI.groom, t = (e ? "briede burcum " + BR[g.i] + " çıktı 👰\n" : "groom burcum " + BR[g.i] + " çıktı 🤵\n") + "evleneceğim kişi: " + G[g.i].charAt(0).toLocaleLowerCase("tr") + G[g.i].slice(1) + "\n\nseninki ne? 👉 " + ADRES;
    if (navigator.share) { navigator.share({ text: t }).catch(function () {}); return; }
    window.open("https://wa.me/?text=" + encodeURIComponent(t), "_blank", "noopener");
  }
  function bas() {
    var f = $("gb-form"); if (!f) return;
    $("gb-saatyok").addEventListener("change", function () { f.saat.disabled = this.checked; if (this.checked) f.saat.value = ""; });
    try { var c = JSON.parse((localStorage.getItem("ay_natal_v2")||localStorage.getItem("ay_natal_v1")) || "null"); if (c && c.k) { var p = String(c.k).split("|"); if (!f.tarih.value && p[0]) f.tarih.value = p[0]; if (!f.saat.value && p[1]) f.saat.value = p[1].slice(0, 5); if (!f.yer.value && p[2]) f.yer.value = p[2]; } } catch (e) {}
    f.addEventListener("submit", function (e) {
      e.preventDefault(); var m = $("gb-msg"), a = { birthDate: f.tarih.value, birthPlace: f.yer.value.trim() }, s = (f.saat.value || "").slice(0, 5), d = f.querySelector("button[type=submit]");
      if (!/^\d{4}-\d\d-\d\d$/.test(a.birthDate)) { m.textContent = "Doğum tarihini gir."; return; }
      if (!a.birthPlace) { m.textContent = "Doğduğun şehri yaz."; return; }
      if (s && !$("gb-saatyok").checked) a.birthTime = s;
      m.textContent = "Groom ve Briede hesaplanıyor…"; d.disabled = true;
      fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(a) }).then(function (r) { return r.json(); }).then(function (j) {
        d.disabled = false; if (!j || !j.ok) { m.textContent = (j && j.errors && j.errors.join(" ")) || (j && j.mesaj) || "Şu an hesaplanamadı, birazdan tekrar dene."; return; }
        m.textContent = ""; VERI = j; CINS = f.cins.value; DILIM = j.dilim; var o = $("gb-sonuc"); o.innerHTML = ciz(j); o.hidden = false; kartGoster(j); $("gb-pay").addEventListener("click", gonder); o.scrollIntoView({ behavior: "smooth", block: "start" });
        if (window.gtag) window.gtag("event", "groom_briede_hesapla");
      }).catch(function () { d.disabled = false; m.textContent = "Bağlantı kurulamadı. İnternetini kontrol edip tekrar dener misin?"; });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bas); else bas();
})();
