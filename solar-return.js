/* solar-return.js — Astro Yuvam: "Solar Return Hesaplama"
   Hesap tarayıcıda yapılır (yukselen.js'teki ortak hesap). Doğum bilgisi hiçbir yere gönderilmez.
   Kapı = solar return haritasının yükselen burcu. Alan = o yükselenin doğum haritanda düştüğü ev. */
(function () {
  "use strict";
  var K = document.querySelector("[data-solar]"), H = window.AyHesap; if (!H) return;
  var GUN = 864e5, YIL = 365.24219 * GUN, SON_YAS = 90, VS = "\uFE0E";
  var BN = ["Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak", "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"];
  var DE = ["Koç'ta", "Boğa'da", "İkizler'de", "Yengeç'te", "Aslan'da", "Başak'ta", "Terazi'de", "Akrep'te", "Yay'da", "Oğlak'ta", "Kova'da", "Balık'ta"];
  var SL = ["koc", "boga", "ikizler", "yengec", "aslan", "basak", "terazi", "akrep", "yay", "oglak", "kova", "balik"];
  var GL = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
  var AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  var RK = ["#e0604c", "#7fb069", "#e9b93a", "#6fa8dc", "#f08a3c", "#b08a5e", "#e79ac0", "#9b6be0", "#d76fc4", "#8d96ad", "#4cc3d9", "#3fb8af"];
  var G = [["Sun", "Güneş"], ["Moon", "Ay"], ["Mercury", "Merkür"], ["Venus", "Venüs"], ["Mars", "Mars"], ["Jupiter", "Jüpiter"], ["Saturn", "Satürn"], ["Uranus", "Uranüs"], ["Neptune", "Neptün"], ["Pluto", "Plüton"]];
  /* yükselenin yıla verdiği hava */
  var HAVA = [
    "Kendi adına karar verdiğin bir yıl. Başkalarının hazır olmasını beklediğin bir iş varsa bu yıl beklemeden başlarsın. Başlamak kolay, sonunu getirmek için sabır gerekir.",
    "Yavaşlayıp yerine oturttuğun bir yıl. Ev, para, düzen ve rahatlık öne çıkar. Acele ettirenlere kulak asmadığında daha iyi sonuç alırsın.",
    "Telefonun susmadığı bir yıl. Yeni insanlar, kısa yollar, kurslar, yazışmalar çoğalır. Her şeye evet dersen dağılırsın, iki konu seçmen yeter.",
    "Evin ve ailenin ağır bastığı bir yıl. Taşınma, tadilat, aile büyükleri ya da çocuk konusu gündeme gelebilir. Kimin gerçekten yanında olduğunu bu yıl görürsün.",
    "Göz önünde olduğun bir yıl. Yaptığın iş fark edilir, beğenilmek hoşuna gider. Kendini geri çektiğin yerlerde bu yıl öne çıkabilirsin.",
    "Hayatını toparladığın bir yıl. Yarım kalan işler, sağlık kontrolleri, alışkanlıklar sıraya girer. Küçük düzeltmeler yıl sonunda büyük fark eder.",
    "İkili ilişkilerin yılı. Evlilik, ortaklık, barışma ya da adını koyma konuları öne çıkar. Kararları tek başına almak zor gelir, birine danışırsın.",
    "Derine indiğin bir yıl. Saklanan bir şey ortaya çıkar, yarım bir hesap kapanır. Yıl bittiğinde bazı şeyleri geri istemeyecek kadar geride bırakmış olursun.",
    "Ufkunun açıldığı bir yıl. Yolculuk, okul, yabancı biri ya da yepyeni bir fikir hayatına girer. Dar gelen yerlerde durmak istemezsin.",
    "Ciddi bir yıl. Sorumluluk artar, karşılığı da kalıcı olur. Yorulursun ama yıl sonunda elinde somut bir şey kalır: bir iş, bir ev, bir unvan.",
    "Alışılmışın dışına çıktığın bir yıl. Çevren değişir, yıllardır yaptığın bir şeyi bırakırsın. Son dakika haberlerine açık ol, çoğu işine yarar.",
    "Sezgilerinin güçlendiği, yavaş akan bir yıl. Yalnız kalmak iyi gelir, biten bir dönemi uğurlarsın. Evet ve hayırlarını net söylemeye dikkat et."
  ];
  /* kapının doğum haritasında açıldığı ev: yılın konusu */
  var ALAN = [0,
    ["sen", "Yılın konusu sensin. Görünüşün, sağlığın, tek başına verdiğin kararlar. Bu yıl başlattığın şey uzun süre seninle kalır."],
    ["para", "Yılın konusu para. Kazancın, harcaman, biriktirdiğin, emeğinin karşılığı. Ücretini konuşmak için uygun bir yıl."],
    ["yakın çevre", "Yılın konusu yakın çevren. Kardeşler, komşular, dersler, yazışmalar, kısa yollar. Söylediğin bir söz bir kapı açabilir."],
    ["ev ve aile", "Yılın konusu evin. Taşınma, tadilat, anne baba, kök saldığın yer. Yıl boyunca önemli konuşmalar evin içinde geçer."],
    ["aşk ve çocuk", "Yılın konusu kalbin. Aşk, çocuk, hobi, sahne, eğlence. Uzun süredir kendine ayırmadığın zamanı bu yıl ayırırsın."],
    ["iş ve sağlık", "Yılın konusu günlük hayatın. İş temposu, sağlık, beslenme, uyku. Vücudunun söylediğini ertelemezsen yıl rahat geçer."],
    ["eş ve ortak", "Yılın konusu karşındaki kişi. Eş, sevgili, ortak, danışman. Biriyle aranızın adı bu yıl konur."],
    ["ortak para", "Yılın konusu paylaştıkların. Miras, borç, kredi, eşin kazancı, sırlar. Kapanan bir hesap seni hafifletir."],
    ["yol ve okul", "Yılın konusu uzaklar. Yolculuk, okul, hukuk işleri, yabancı biri. Dünyaya baktığın yer değişir."],
    ["iş hayatı", "Yılın konusu kariyerin. Terfi, yeni görev, adının duyulması. İnsanlar seni bu yıl yaptığın işle hatırlar."],
    ["dostlar", "Yılın konusu çevren ve hayallerin. Dostlar, gruplar, uzun vadeli planlar. Destek beklemediğin birinden gelir."],
    ["iç dünyan", "Yılın konusu kapanışlar. Dinlenme, yalnızlık, geride bırakma. Dışarıdan sakin görünür, asıl değişim içeride olur."]
  ];
  /* solar return haritasında Güneş'in evi: gücünü nereye harcarsın */
  var GUNES = [0, "kendine", "para kazanmaya", "konuşmaya, öğrenmeye ve yakın çevrene", "evine ve ailene", "aşka, çocuklara ve keyif aldığın işlere", "işine ve sağlığına", "ilişkine ya da ortağına", "ortak para işlerine ve kapanması gereken konulara", "yola, okula ve yeni fikirlere", "kariyerine", "dostlarına ve uzun vadeli planlarına", "dinlenmeye ve içini toparlamaya"];
  var AYS = ["çabuk parlar, çabuk unutursun", "huzuru rutinde bulursun", "konuşarak rahatlarsın", "ailene daha düşkün olursun", "takdir görmek istersin", "her ayrıntıyı düşünürsün", "kavgadan kaçar, orta yolu ararsın", "duygunu saklar ama derin yaşarsın", "dar yerde duramazsın", "duygunu işe gömersin", "biraz mesafe istersin", "her şeyi fazla hissedersin"];
  /* köşeye oturan gezegen: yılın baş oyuncusu */
  var KOSE = { Sun: "Güneş köşede: bu yıl geri planda kalman zor, adın öne çıkar.", Moon: "Ay köşede: ev, anne, çocuk ve duygular yılın ortasında durur.", Mercury: "Merkür köşede: imza, sözleşme, sınav ve önemli konuşmalar çoğalır.", Venus: "Venüs köşede: aşk ve beğenilme yılın en belirgin haberi olur.", Mars: "Mars köşede: hızlı ve mücadeleli bir yıl, öfkeni işe yönlendirmen iyi olur.", Jupiter: "Jüpiter köşede: şans senden yana, kapılar beklediğinden kolay açılır.", Saturn: "Satürn köşede: yük artar, buna karşılık kazandığın kalıcı olur.", Uranus: "Uranüs köşede: beklemediğin bir değişiklik yılın yönünü çevirebilir.", Neptune: "Neptün köşede: hayal gücün açılır, verilen sözleri yazılı iste.", Pluto: "Plüton köşede: bir konu kökten değişir, eskisine dönmezsin." };
  var DUNYA = [["Berlin", 52.52, 13.405], ["Londra", 51.507, -.128], ["Amsterdam", 52.373, 4.89], ["Viyana", 48.208, 16.373], ["Paris", 48.857, 2.352], ["Roma", 41.89, 12.51], ["Atina", 37.98, 23.73], ["Bakü", 40.409, 49.867], ["Dubai", 25.205, 55.27], ["New York", 40.713, -74.006], ["Bangkok", 13.756, 100.502], ["Tokyo", 35.69, 139.69]];
  function $(s) { return K.querySelector(s); }
  function bk(l) { return Math.floor(H.norm(l) / 30) % 12; }
  function fk(a, b) { var d = H.norm(a - b); return d > 180 ? d - 360 : d; }
  function msg(x) { var M = $(".yk-msg"); M.textContent = x || ""; M.hidden = !x; }
  /* Güneş'in doğduğun andaki derecesine n yıl sonra döndüğü an */
  function donus(t0, n, S0) { var t = t0 + n * YIL, i, d; for (i = 0; i < 6; i++) { d = fk(S0, H.boylam("Sun", t)); t += d / .98565 * GUN; if (Math.abs(d) < 1e-7) break; } return t; }
  function hesap(t0, dogum, yer, sonYas) {
    var S0 = H.boylam("Sun", t0), c = H.evUclari(t0, dogum.lat, dogum.lon), L = [], n, t, a;
    for (n = 1; n <= sonYas; n++) { t = donus(t0, n, S0); a = H.yukselen(t, yer.lat, yer.lon); L.push({ n: n, t: t, a: a, b: bk(a), e: H.evBul(a, c) }); }
    return { S0: S0, c: c, L: L, asc: c[1] };
  }
  function ayrinti(x, yer) {
    var c = H.evUclari(x.t, yer.lat, yer.lon); if (!c) return null;
    var P = G.map(function (g) { return { k: g[0], ad: g[1], l: H.boylam(g[0], x.t) }; }), ko = [];
    P.forEach(function (p) { var en = Math.min(Math.abs(fk(p.l, c[1])), Math.abs(fk(p.l, c[7])), Math.abs(fk(p.l, c[10])), Math.abs(fk(p.l, c[4]))); if (en <= 7) ko.push({ k: p.k, u: en }); });
    ko.sort(function (a, b) { return a.u - b.u; });
    return { c: c, P: P, gEv: H.evBul(P[0].l, c), ay: bk(P[1].l), ayEv: H.evBul(P[1].l, c), ko: ko.slice(0, 2) };
  }
  window.AySolar = { hesap: hesap, ayrinti: ayrinti, donus: donus };
  if (!K) return;

  var D = null;
  function tarih(t, tz, kisa) { var x = new Date(t + H.ofset(tz, t) * 6e4); return x.getUTCDate() + " " + AY[x.getUTCMonth()] + " " + x.getUTCFullYear() + (kisa ? "" : ", " + H.saatYaz(t, tz)); }
  function yilOf(t, tz) { return new Date(t + H.ofset(tz, t) * 6e4).getUTCFullYear(); }
  function yasYaz(n) { return n + ". yaşın"; }
  function sek(n, ad) { var x = D.r.L[n - 1]; return x ? '<button type="button" role="tab" class="sr-sek" data-n="' + n + '" aria-selected="' + (D.n === n) + '"><b>' + n + " yaş</b><span>" + ad + "</span></button>" : ""; }
  function serit() {
    var x = D.r.L[D.n - 1], son = Math.max(D.simdi + 12, D.n);
    return '<div class="sr-yil" role="group" aria-label="Doğduğundan beri yılların kapıları">' + D.r.L.slice(0, Math.min(son, SON_YAS)).map(function (y) {
      return '<button type="button" class="sr-y' + (y.b === x.b ? " ayni" : "") + (y.n === D.simdi ? " simdi" : "") + (y.n > D.simdi ? " gelecek" : "") + '" data-y="' + y.n + '" style="--r:' + RK[y.b] + '" aria-label="' + y.n + " yaş, " + yilOf(y.t, D.yer.tz) + ", " + BN[y.b] + '"><i>' + GL[y.b] + VS + "</i><small>" + y.n + "</small></button>";
    }).join("") + "</div>";
  }
  function ayniYillar() {
    var x = D.r.L[D.n - 1], A = D.r.L.filter(function (y) { return y.b === x.b && y.n !== x.n && y.n <= D.simdi; }), once = A.filter(function (y) { return y.n < x.n; }), o, s = D.r.L.filter(function (y) { return y.b === x.b && y.n > Math.max(x.n, D.simdi); })[0];
    var bas = BN[x.b] + " kapısı daha önce ne zaman açıldı?";
    if (!once.length) return '<h3 class="sr-h">' + bas + "</h3><p>Hiç açılmamış. " + x.n + ". yaşın, hayatında " + BN[x.b] + " kapısının ilk kez açıldığı yıl." + (s ? " Sıradaki " + s.n + " yaşında, " + yilOf(s.t, D.yer.tz) + " yılında." : "") + "</p>";
    o = once[once.length - 1]; var esit = once.filter(function (y) { return y.e === x.e; }).pop();
    var h = '<h3 class="sr-h">' + bas + '</h3><div class="sr-son"><b>' + yilOf(o.t, D.yer.tz) + "</b><span>" + o.n + " yaşındaydın</span></div><p>" + (esit && esit.n !== o.n ? "En yakın benzeri ise " + yilOf(esit.t, D.yer.tz) + " yılı, " + esit.n + " yaşın: hem kapı aynı hem de yılın konusu, " + ALAN[x.e][0] + ". " : esit ? "O yılın konusu da aynıydı: " + ALAN[x.e][0] + ". " : "O yıl " + ALAN[o.e][0] + " öne çıkmıştı, bu kez konu " + (x.e === 1 ? "sensin" : ALAN[x.e][0]) + ". ") + "O yaşında ne yaşadığını düşün, aynı hava geri geliyor.</p>";
    if (once.length > 1) h += "<p>" + BN[x.b] + " kapısı bundan önce " + once.length + " kez açıldı: " + once.map(function (y) { return yilOf(y.t, D.yer.tz) + " (" + y.n + " yaş)"; }).join(", ") + "." + (s ? " Sıradaki " + yilOf(s.t, D.yer.tz) + "." : "") + "</p>";
    return h;
  }
  function yilAnlat(n) { var y = D.r.L[n - 1]; return "<b>" + yilOf(y.t, D.yer.tz) + ", " + y.n + " yaş: " + BN[y.b] + " kapısı</b><p>" + ALAN[y.e][1] + "</p><p>" + HAVA[y.b] + "</p>" + (y.n !== D.n ? '<p><button type="button" class="yk-btn3" data-n="' + y.n + '">Bu yılın tamamını aç</button></p>' : ""); }
  function goster() {
    var x = D.r.L[D.n - 1], s = D.r.L[D.n] || { t: donus(D.t0, D.n + 1, D.r.S0) }, A = ayrinti(x, D.yer), yr = yilOf(x.t, D.yer.tz), o;
    o = '<div class="sr-sekler" role="tablist">' + sek(D.simdi, "şu an içindesin") + sek(D.simdi + 1, yilOf(D.r.L[D.simdi].t, D.yer.tz) + " doğum günün") + (D.n !== D.simdi && D.n !== D.simdi + 1 ? sek(D.n, String(yr)) : "") + "</div>";
    o += '<div class="sr-bas"><img src="/panel-img/' + SL[x.b] + '.webp" width="230" height="230" alt="" decoding="async"><div><div class="yk-et">' + yasYaz(D.n) + "ın kapısı</div><div class=\"sr-ad\">" + BN[x.b] + '</div><div class="sr-alan">Yılın konusu: ' + ALAN[x.e][0] + "</div></div></div>";
    o += '<p class="sr-tarih">Güneş, doğduğun andaki derecesine <b>' + tarih(x.t, D.yer.tz) + "</b> anında dönüyor" + (x.t < Date.now() ? "dü" : "") + ". Yılın " + tarih(s.t, D.yer.tz, 1) + " tarihine kadar sürer.</p>";
    o = o.replace("dönüyordü", "döndü");
    o += "<p>" + ALAN[x.e][1] + "</p><p>" + HAVA[x.b] + '</p><div class="ay-kart" hidden></div>';
    if (A) {
      o += '<ul class="es-l"><li>Gücünü en çok <b>' + GUNES[A.gEv] + "</b> harcarsın. <small>Güneş " + A.gEv + ". evde</small></li><li>Bu yıl " + AYS[A.ay] + ". <small>Ay " + DE[A.ay] + ", " + A.ayEv + ". evde</small></li>" + A.ko.map(function (k) { return "<li>" + KOSE[k.k] + "</li>"; }).join("") + "</ul>";
    }
    o += ayniYillar() + '<p class="sr-ip">Her kare bir yaşın. Çerçeveli olanlar aynı kapının açıldığı yıllar. Dokun, o yıla bak.</p>' + serit() + '<div class="ey-d" aria-live="polite"></div>';
    o += '<div class="sr-har" data-har><h3 class="sr-h">' + yilOf(D.r.L[D.simdi].t, D.yer.tz) + " doğum gününü nerede geçireceksin?</h3><p>Solar return haritası, o an bulunduğun yere göre kurulur. Şehir değişince kapı da değişebilir.</p><div class=\"sr-svg\"></div></div>";
    o += '<div class="yk-dug"><button type="button" class="yk-btn2" data-paylas>Arkadaşına gönder</button><a class="yk-btn3" href="/solar-return-analizi">Yılımın raporunu incele</a></div>';
    o += '<p class="yk-rap">Kapıyı gördün. Yılın ay ay nasıl ilerlediğini, aşk, iş ve para dönemlerini tarihleriyle istersen: <a href="/solar-return-analizi">Solar Return Raporu</a>, 200 TL, tek seferlik.</p>';
    o += '<p class="y-kucuk">' + H.esc(D.yer.ad) + " için hesaplandı. Sembolik bir yorumdur, kararı sen verirsin.</p>";
    $(".yk-sonuc").innerHTML = o; kart(x, yr); harita();
  }
  function kart(x, yr) {
    if (!H.kartBetik) return;
    H.kartBetik().then(function () { var C = window.AYKART, d = []; for (var i = 0; i < 10; i++) d.push(H.boylam(G[i][0], x.t));
      return C.yerlestir($(".ay-kart"), C.kart({ fig: [x.b], renk: [C.R[x.b][0], C.R[x.b][1], C.R[(x.e + 3) % 12][2], C.R[x.b][3] || "#ffffff", C.R[(x.b + 4) % 12][2]], as: x.a, kuc: x.n + ". yaşımın kapısı", buyuk: BN[x.b], soz: "bu yılın konusu: " + (x.e === 1 ? "ben" : x.e === 12 ? "iç dünyam" : ALAN[x.e][0]), not: ayniNot(x), soru: "seninki hangisi?", der: d }, "/nadir-kart/"), x.n + ". yaşımın kapısı " + BN[x.b], "solar-return.jpg", "solar_return_kart"); }).catch(function (e) { if (window.console) console.warn("kart", e); });
  }
  function ayniNot(x) { var o = D.r.L.filter(function (y) { return y.b === x.b && y.n < x.n; }).pop(); return o ? ["en son " + yilOf(o.t, D.yer.tz) + " yılında, " + o.n + " yaşımda açılmış"] : ["hayatımda ilk kez açılıyor"]; }
  /* 81 il: bir sonraki doğum gününde yükselen hangi ilde ne olur */
  var sinirP = null;
  function harita() {
    var kap = $("[data-har]"), x = D.r.L[D.simdi];
    sinirP = sinirP || Promise.all([fetch("/veri/tr-il-sinir.json").then(function (r) { return r.json(); }), H.trYukle()]);
    sinirP.then(function (v) {
      if (!document.contains(kap)) return; var T = v[1].j, say = {}, yl = {}, h = "";
      Object.keys(v[0]).forEach(function (il) { var y = T[il] && T[il][""]; if (!y) return; var a = H.yukselen(x.t, y[0], y[1]), b = bk(a); yl[il] = a; (say[b] = say[b] || []).push(il); h += '<path data-il="' + il + '" fill="' + RK[b] + '" d="' + v[0][il] + '"><title>' + il + ": " + BN[b] + "</title></path>"; });
      D.il = yl; var B = Object.keys(say).sort(function (a, b) { return say[b].length - say[a].length; }), W = {};
      DUNYA.forEach(function (d) { var a = H.yukselen(x.t, d[1], d[2]), b = bk(a); (W[b] = W[b] || []).push(d[0]); });
      kap.querySelector(".sr-svg").innerHTML = "<p class=\"sr-oz\">" + (B.length === 1 ? "Türkiye'nin her yerinde kapın <b>" + BN[B[0]] + "</b>. Kapıyı değiştirmek istersen yurt dışına bakman gerek." : "Türkiye'de " + B.length + " ayrı kapı var: " + B.map(function (b) { return "<b>" + say[b].length + " ilde " + BN[b] + "</b>"; }).join(", ") + ".") + '</p><svg viewBox="16 138 1020 456" role="img" aria-label="' + yilOf(x.t, D.yer.tz) + ' doğum gününde 81 ilde solar yükselen">' + h + '</svg><div class="sr-lej">' + B.map(function (b) { return '<span><i style="background:' + RK[b] + '"></i>' + BN[b] + "</span>"; }).join("") + '</div><div class="sr-ild" aria-live="polite">Bir ile dokun, o ilde yılın konusunu gör.</div><p class="sr-dun"><b>Yurt dışında:</b> ' + Object.keys(W).map(function (b) { return W[b].join(", ") + " <b>" + BN[b] + "</b>"; }).join(" · ") + "</p>";
    }).catch(function () { sinirP = null; if (kap) kap.hidden = true; });
  }
  var F = $("form"), sk = $(".sr-ayni");
  sk.addEventListener("change", function () { $(".sr-yerk").hidden = sk.checked; });
  try { var e0 = JSON.parse(sessionStorage.getItem("ay_dogum") || "null"); if (e0) { if (e0.tarih && !$(".yk-tarih").value) $(".yk-tarih").value = e0.tarih; if (e0.saat && !$(".yk-saati").value) $(".yk-saati").value = String(e0.saat).slice(0, 5); if (e0.yer && !$(".yk-yer").value) $(".yk-yer").value = e0.yer; } } catch (x) {}
  F.addEventListener("submit", function (e) {
    e.preventDefault(); msg("");
    var T = $(".yk-tarih").value, s = $(".yk-saati").value.slice(0, 5), Y = $(".yk-yer").value.trim(), Y2 = sk.checked ? "" : $(".sr-yer2").value.trim();
    if (!/^\d{4}-\d\d-\d\d$/.test(T)) return msg("Doğum tarihini gün, ay, yıl olarak yaz.");
    if (!/^\d\d:\d\d$/.test(s)) return msg("Doğum saatini yaz. Yılın kapısı saat olmadan bulunamaz.");
    if (!Y) return msg("Doğduğun şehri yaz.");
    if (!sk.checked && !Y2) return msg("Doğum gününü geçirdiğin şehri yaz ya da kutuyu işaretle.");
    var p = T.split("-").map(Number), b = $("button[type=submit]"), eski = b.textContent; b.disabled = true; b.textContent = "Yılların hesaplanıyor…";
    Promise.all([H.yerBul(Y), Y2 ? H.yerBul(Y2) : null, H.astro()]).then(function (v) { return new Promise(function (ok) { setTimeout(function () { ok(v); }, 30); }); }).then(function (v) {
      var dg = v[0], yer = Y2 ? v[1] : dg, bad = !dg || !yer ? "Bu yeri bulamadık. Yazımını kontrol et ya da bağlı olduğu ili yaz." : dg.hata || yer.hata ? "Şehir listesine ulaşılamadı. İnternetini kontrol edip bir daha dene." : dg.belirsiz || yer.belirsiz; if (bad) return msg(bad);
      if (Math.abs(dg.lat) > 66 || Math.abs(yer.lat) > 66) return msg("Kutup dairesinin ötesinde evler bu yöntemle hesaplanamıyor.");
      var t0 = H.yerelUTC(p[0], p[1], p[2], +s.slice(0, 2), +s.slice(3), dg.tz), simdi = Date.now(); if (t0 > simdi) return msg("Doğum tarihi ileride görünüyor, bir daha bakar mısın?");
      var r = hesap(t0, dg, yer, SON_YAS + 13), n = r.L.filter(function (x) { return x.t <= simdi; }).length; if (n < 1 || n > SON_YAS) return msg("Bu araç 1 ile 90 yaş arası için.");
      D = { r: r, t0: t0, yer: yer, simdi: n, n: (r.L[n].t - simdi) / GUN <= 60 ? n + 1 : n };
      try { sessionStorage.setItem("ay_dogum", JSON.stringify({ ad: (e0 && e0.ad) || "", cins: (e0 && e0.cins) || "", tarih: T, saat: s, yer: Y })); } catch (x) {}
      goster(); var S = $(".yk-sonuc"); S.hidden = false; S.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      if (window.gtag) window.gtag("event", "solar_return_hesap");
    }).catch(function () { msg("Hesap yapılamadı. Sayfayı yenileyip bir daha dener misin?"); }).then(function () { b.disabled = false; b.textContent = eski; });
  });
  $(".yk-sonuc").addEventListener("click", function (e) {
    if (!D) return; var il = e.target.closest("[data-il]"), b = e.target.closest("button"), ad, a;
    if (il) { ad = il.getAttribute("data-il"); a = D.il[ad]; K.querySelectorAll(".sr-svg path.sec").forEach(function (z) { z.classList.remove("sec"); }); il.classList.add("sec"); il.parentNode.appendChild(il);
      $(".sr-ild").innerHTML = "<b>" + ad + ": " + BN[bk(a)] + " kapısı</b><span>Yılın konusu " + ALAN[H.evBul(a, D.r.c)][0] + ". Yükselen " + H.derece(a) + "</span>"; return; }
    if (!b) return;
    if (b.dataset.n) { D.n = +b.dataset.n; goster(); $(".yk-sonuc").scrollIntoView({ block: "start" }); return; }
    if (b.dataset.y) { K.querySelectorAll(".sr-y.sec").forEach(function (z) { z.classList.remove("sec"); }); b.classList.add("sec"); $(".ey-d").innerHTML = yilAnlat(+b.dataset.y); return; }
    if (b.hasAttribute("data-paylas")) {
      var x = D.r.L[D.n - 1], m = D.n + ". yaşımın kapısı " + BN[x.b] + " çıktı, yılın konusu " + (x.e === 1 ? "benim" : x.e === 12 ? "iç dünyam" : ALAN[x.e][0]) + ".\n\nseninki hangisi? 👉 https://astroyuvam.com/solar-return-hesaplama";
      if (navigator.share) navigator.share({ text: m }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(m).then(function () { b.textContent = "Kopyalandı"; });
    }
  });
})();
