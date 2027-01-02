/* es-bul.js — Astro Yuvam: "Evleneceğin kişinin burcu" ve "Eşinin mesleği"
   Hesap tarayıcıda yapılır (yukselen.js'teki ortak hesap, Placidus evler; Juno gömülü tablodan). Doğum bilgisi hiçbir yere gönderilmez.
   Burç ve ev metinleri sayfadan okunur (#es-<burç>). */
(function () {
  "use strict";
  var K = document.querySelector("[data-es]"), H = window.AyHesap; if (!H) return;
  var TUR = K ? K.getAttribute("data-es") : "", VS = "\uFE0E", TR = "Europe/Istanbul", GUN = 864e5;
  var BN = ["Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak", "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"];
  var DE = ["Koç'ta", "Boğa'da", "İkizler'de", "Yengeç'te", "Aslan'da", "Başak'ta", "Terazi'de", "Akrep'te", "Yay'da", "Oğlak'ta", "Kova'da", "Balık'ta"];
  var IN = ["Koç'u", "Boğa'yı", "İkizler'i", "Yengeç'i", "Aslan'ı", "Başak'ı", "Terazi'yi", "Akrep'i", "Yay'ı", "Oğlak'ı", "Kova'yı", "Balık'ı"];
  var SL = ["koc", "boga", "ikizler", "yengec", "aslan", "basak", "terazi", "akrep", "yay", "oglak", "kova", "balik"];
  var GL = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
  var G = { Sun: "Güneş", Moon: "Ay", Mercury: "Merkür", Venus: "Venüs", Mars: "Mars", Jupiter: "Jüpiter", Saturn: "Satürn", Uranus: "Uranüs", Neptune: "Neptün", Pluto: "Plüton" };
  var YON = ["Mars", "Venus", "Mercury", "Moon", "Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Saturn", "Jupiter"];
  /* 12 iş alanı: ad, örnek meslekler */
  var AL = [
    ["Yönetim ve kamu", "müdür, memur, kendi işinin sahibi, belediye ya da bakanlık çalışanı"],
    ["Sağlık ve bakım", "hemşire, doktor, eczacı, diyetisyen, çocuk gelişimci, veteriner"],
    ["Eğitim ve hukuk", "öğretmen, akademisyen, avukat, danışman, yayıncı"],
    ["Ticaret ve satış", "esnaf, mağaza sahibi, satış temsilcisi, dış ticaret, e-ticaret"],
    ["Finans ve muhasebe", "bankacı, muhasebeci, sigortacı, denetçi, kredi ya da vergi uzmanı"],
    ["Mühendislik ve teknik işler", "makine ya da elektrik mühendisi, teknisyen, usta, oto işleri"],
    ["Güvenlik, spor ve saha", "asker, polis, itfaiyeci, sporcu, antrenör, cerrah"],
    ["Sanat, tasarım ve güzellik", "tasarımcı, kuaför, mimar, müzisyen, fotoğrafçı, moda"],
    ["Yazılım ve teknoloji", "yazılımcı, veri uzmanı, elektronik, havacılık, uzaktan çalışan biri"],
    ["Medya, iletişim ve yazı", "gazeteci, reklamcı, sosyal medya, çevirmen, çağrı merkezi, lojistik"],
    ["Gıda, konaklama ve turizm", "aşçı, kafe ya da restoran, otel, tur rehberi, denizcilik"],
    ["İnşaat, emlak ve üretim", "müteahhit, emlakçı, çiftçi, fabrika, tapu ve arazi işleri"]
  ];
  var PA = { Sun: { 0: 3, 7: 1 }, Moon: { 10: 3, 1: 3, 11: 1 }, Mercury: { 9: 3, 3: 3, 4: 1 }, Venus: { 7: 3, 3: 2, 10: 1 }, Mars: { 6: 3, 5: 3 }, Jupiter: { 2: 4, 10: 1, 3: 1 }, Saturn: { 11: 3, 0: 2, 5: 1 }, Uranus: { 8: 4 }, Neptune: { 1: 3, 7: 1, 10: 1 }, Pluto: { 4: 3, 1: 1 } };
  var BA = [{ 6: 2, 5: 1 }, { 4: 1, 11: 2, 7: 1 }, { 9: 2, 3: 2 }, { 10: 2, 1: 1 }, { 0: 2, 7: 1 }, { 1: 2, 4: 1, 9: 1 }, { 7: 1, 2: 1, 3: 1 }, { 4: 1, 1: 1, 6: 1 }, { 2: 2, 10: 1 }, { 0: 1, 11: 1, 5: 1 }, { 8: 3 }, { 1: 1, 7: 1, 10: 1 }];
  /* hiçbir alan ötekileri bastırmasın: 6.000 haritada sınanan denge katsayıları */
  var DN = [.99, 1.04, .66, .95, 1.61, 1.09, 1.05, .9, 1.32, 1.05, .9, 1.1];
  function $(s) { return K.querySelector(s); }
  function msg(x) { var M = $(".yk-msg"); M.textContent = x || ""; M.hidden = !x; }
  function oku(s) { var e = document.querySelector(s); return e ? e.textContent.trim() : ""; }
  function bk(l) { return Math.floor(H.norm(l) / 30) % 12; }
  var TB = null;
  function juno(t) {
    var J = window.AY_JUNO; if (!J) return null; if (!TB) TB = atob(J.v);
    function v(i) { return (TB.charCodeAt(2 * i) | (TB.charCodeAt(2 * i + 1) << 8)) / 100; }
    var x = (t / GUN + 2440587.5 - J.j0) / J.adim, i = Math.floor(x), u = x - i, p = [v(i - 1), v(i), v(i + 1), v(i + 2)];
    for (var k = 1; k < 4; k++) { while (p[k] - p[k - 1] > 180) p[k] -= 360; while (p[k] - p[k - 1] < -180) p[k] += 360; }
    return H.norm(-u * (u - 1) * (u - 2) / 6 * p[0] + (u + 1) * (u - 1) * (u - 2) / 2 * p[1] - (u + 1) * u * (u - 2) / 2 * p[2] + (u + 1) * u * (u - 1) / 6 * p[3]);
  }
  /* harita: gezegenlerin burcu ve evi, 7. ve 4. ev ucu */
  function harita(t, yer) {
    var c = yer ? H.evUclari(t, yer.lat, yer.lon) : null, p = {}, o;
    for (var n in G) { o = H.boylam(n, t); p[n] = { l: o, b: bk(o), ev: c ? H.evBul(o, c) : 0 }; }
    o = juno(t); if (o !== null) p.Juno = { l: o, b: bk(o), ev: c ? H.evBul(o, c) : 0 };
    var h = { p: p, saat: !!c };
    if (c) { h.b7 = bk(c[7]); h.y7 = YON[h.b7]; h.b4 = bk(c[4]); h.y4 = YON[h.b4]; h.i7 = []; h.i4 = []; for (n in G) { if (p[n].ev === 7) h.i7.push(n); if (p[n].ev === 4) h.i4.push(n); } }
    return h;
  }
  /* Evleneceğin kişinin burcu: gösterge listesi [burç, ağırlık, açıklama] */
  function burcIsaret(h) {
    var L = [], p = h.p;
    if (h.saat) {
      L.push([h.b7, 3, "Evlilik evin (7. ev) " + BN[h.b7] + " burcuyla başlıyor"]);
      L.push([p[h.y7].b, 3, "7. evin yöneticisi " + G[h.y7] + " " + DE[p[h.y7].b]]);
      h.i7.forEach(function (n) { L.push([p[n].b, 2, "7. evinde " + G[n] + " var, " + DE[p[n].b]]); });
    }
    if (!(h.saat && h.y7 === "Venus")) L.push([p.Venus.b, h.saat ? 1 : 2, "Kimi sevdiğini gösteren Venüs " + DE[p.Venus.b]]);
    if (!(h.saat && h.y7 === "Mars")) L.push([p.Mars.b, 1, "Çekimi gösteren Mars " + DE[p.Mars.b]]);
    if (p.Juno) L.push([p.Juno.b, h.saat ? 2 : 3, "Evlilik asteroidi Juno " + DE[p.Juno.b]]);
    return L;
  }
  function burcSirala(h) {
    var L = burcIsaret(h), P = [], i; for (i = 0; i < 12; i++) P.push({ b: i, p: 0, n: [] });
    L.forEach(function (x) { P[x[0]].p += x[1]; P[x[0]].n.push(x[2]); });
    return P.filter(function (x) { return x.p; }).sort(function (a, b) { return b.p - a.p || b.n.length - a.n.length || (h.saat ? (b.b === h.b7) - (a.b === h.b7) : 0) || a.b - b.b; });
  }
  /* Eşinin mesleği: eşin evi 7. ev, onun işi oradan sayınca 10. ev, yani senin 4. evin */
  function isSirala(h) {
    var P = AL.map(function (x, i) { return { a: i, p: 0, n: [] }; }), p = h.p;
    function kat(T, w, ne) { for (var a in T) { var s = P[a], q = T[a] * w; s.p += q; s.n.push([q, ne]); } }
    kat(PA[h.y4], 1.2, "4. evin yöneticisi " + G[h.y4]);
    kat(BA[p[h.y4].b], .8, G[h.y4] + " " + DE[p[h.y4].b]);
    kat(BA[h.b4], 1.2, "4. evin " + BN[h.b4] + " burcunda");
    h.i4.forEach(function (n) { kat(PA[n], 1.4, "4. evinde " + G[n]); });
    kat(PA[h.y7], 1, "eşini anlatan " + G[h.y7]);
    kat(BA[p[h.y7].b], .7, G[h.y7] + " " + DE[p[h.y7].b]);
    h.i7.forEach(function (n) { kat(PA[n], .7, "7. evinde " + G[n]); });
    P.forEach(function (x) { x.p *= DN[x.a]; x.n.sort(function (a, b) { return b[0] - a[0]; }); var g = {}; x.n = x.n.map(function (y) { return y[1]; }).filter(function (y) { return g[y] ? 0 : (g[y] = 1); }); });
    return P.sort(function (a, b) { return b.p - a.p || a.a - b.a; });
  }
  var son = null;
  function bas(gl, et, ad, dr) { return '<div class="yk-bas"><span class="yk-gl" aria-hidden="true">' + gl + '</span><div><div class="yk-et">' + et + '</div><div class="yk-ad">' + ad + '</div><div class="yk-dr">' + dr + "</div></div></div>"; }
  function sor(q) { return '<div class="yy-kutu es-tut"><b>' + q + '</b><p class="yk-dug"><button type="button" class="yk-btn3" data-tut="1">Evet, tuttu</button><button type="button" class="yk-btn3" data-tut="0">Hayır, tutmadı</button></p></div>'; }
  function liste(L) { return "<ul class=\"es-l\">" + L.map(function (x) { return "<li>" + H.esc(x) + "</li>"; }).join("") + "</ul>"; }
  function kartBetik() { return window.AYKART ? Promise.resolve() : kartBetik.p || (kartBetik.p = new Promise(function (ok, no) { var e = document.createElement("script"); e.src = "/nadir-kart/kart.js?v=9"; e.onload = ok; e.onerror = function () { kartBetik.p = null; no(); }; document.head.appendChild(e); })); }
  var BSOZ = ["üçüncü buluşmada yüzüğe bakmaya başlar", "kalbime giden yolu önce mutfakta bulur", "hiç susmaz, ben de bundan şikâyet etmem", "ilk ay beni annesiyle tanıştırır", "beni herkese göstere göstere sever", "“seni seviyorum” demez, bütün işimi halleder", "kavga ederken bile kibar kalır", "az konuşur ama bir bakışından anlarım", "düğünden önce balayı biletini alır", "evlenmeden beş yıllık planı yapar", "arkadaşlarımın “nerden buldun bunu” diyeceği biri", "filmde benden önce ağlar"];
  var ISOZ = ["evde de toplantı yaparsa şaşırmam", "hapşırdığım an üç soru soracak", "tartışmayı kazanma şansım yok", "pazarlığı o yapar, poşetleri ben taşırım", "hesabı kafadan bölecek", "evde bozuk hiçbir şey bir günden fazla kalmaz", "gece yürürken içim rahat olacak", "evin rengine o karar verecek", "“bi dakka” dediyse iki saat sürecek", "arkadaşlarım beni bırakıp onunla konuşacak", "mutfağa ben girmem, o girer", "ev bakmaya gidince önce duvarlara vuracak"];
  function kartGoster(tur) {
    var h = son.h, S = son.S; kartBetik().then(function () {
      var C = window.AYKART, der = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"].filter(function (k) { return h.p[k]; }).map(function (k) { return h.p[k].l; }), v;
      if (tur === "is") { var ad = AL[S[0].a][0].replace(",", "").split(" "); v = C.arac("is", { i: h.b4, g: h.b7, a: S[0].a, der: der, kuc: "Haritama göre eşimin işi", buyuk: ad[0], buyuk2: ad.slice(1).join(" "), soz: ISOZ[S[0].a], not: ["ikinci ihtimal: " + AL[S[1].a][0].toLocaleLowerCase("tr")], soru: "seninkinin işi ne?" }, "/nadir-kart/"); }
      else v = C.arac("esburc", { i: S[0].b, g: S[1] ? S[1].b : S[0].b, a: S[1] ? S[1].b : S[0].b, der: der, kuc: "Evleneceğim kişinin burcu", soz: BSOZ[S[0].b], not: S[1] ? ["ikinci ihtimal: " + BN[S[1].b]] : [], soru: "seninki hangi burç?" }, "/nadir-kart/");
      return C.yerlestir($(".ay-kart"), v, tur === "is" ? "Eşimin işi" : "Evleneceğim kişinin burcu", tur === "is" ? "esimin-isi.jpg" : "evlenecegim-kisinin-burcu.jpg", "es_" + tur + "_kart");
    }).catch(function () {});
  }
  var DUG = '<div class="yk-dug"><button type="button" class="yk-btn2" data-paylas>Arkadaşına gönder</button>';
  function gosterBurc(h, yer) {
    var S = burcSirala(h), a = S[0], b = S[1], c = S[2], top = S.reduce(function (x, y) { return x + y.n.length; }, 0), o;
    o = bas(GL[a.b] + VS, "En güçlü işaret", BN[a.b], (a.n.length === 1 ? "en ağır gösterge burada" : top + " göstergenin " + a.n.length + " tanesi burada") + (yer ? " · " + H.esc(yer.ad) : ""));
    o += '<p class="yk-kisa">' + H.esc(oku("#es-" + SL[a.b] + " p")) + ' <a href="#es-' + SL[a.b] + '">Devamını oku</a></p><div class="ay-kart" hidden></div>' + liste(a.n);
    if (b) o += '<div class="yk-ucler es-iki">' + [b, c].filter(Boolean).map(function (x, i) { return '<a class="yk-uc" href="#es-' + SL[x.b] + '"><i>' + (i ? "Üçüncü" : "İkinci") + " işaret</i><b><span aria-hidden=\"true\">" + GL[x.b] + VS + "</span>" + BN[x.b] + "</b><small>" + H.esc(x.n[0]) + "</small></a>"; }).join("") + "</div>";
    o += '<div class="yy-kutu nb-es"><b>Aklında biri mi var?</b><p>Doğum tarihini yaz, haritandaki işaretlerle karşılaştıralım.</p><label>Onun doğum tarihi<input type="date" class="es-t2" data-dg min="1900-01-01" max="2030-12-31" aria-label="Onun doğum tarihi (gün.ay.yıl)"></label><div class="nb-r2 es-r2" aria-live="polite"></div></div>';
    if (!h.saat) o += '<p class="ev-uyari">Doğum saatin olmadan yalnız Venüs, Mars ve Juno’ya bakıldı. Saatini ve şehrini eklersen evlilik evin de hesaba girer. <a href="/dogum-saati-nasil-ogrenilir">Doğum saatini nasıl öğrenirsin?</a></p>';
    o += sor("Evli misin? Eşinin burcu bu üçünden biri mi?") + DUG + '<a class="yk-btn3" href="/esinin-meslegi-hesaplama">Peki mesleği ne?</a></div>' +
      '<p class="yk-rap">Onunla ne zaman karşılaşacağını da görmek istersen: <a href="/ask-haritasi-analizi">Aşk Haritası raporu</a> partnerini, tanışma ortamını ve önündeki 24 ayın aşk dönemlerini tarihleriyle anlatır. 350 TL, tek seferlik.</p>';
    son = { h: h, S: S, m: "haritama göre evleneceğim kişinin burcu: " + BN[a.b] + (b ? "\nikinci ihtimal: " + BN[b.b] : "") + "\n\nseninki ne çıkacak? 👉 " };
    return o;
  }
  function gosterIs(h, yer) {
    var S = isSirala(h), a = S[0], y = AL[a.a], n = h.i4.map(function (x) { return G[x]; }), o;
    o = '<div class="es-is"><div class="yk-et">Eşinin en güçlü iş alanı</div><div class="yk-ad">' + y[0] + '</div><p>Örneğin ' + y[1] + ".</p></div>" +
      '<p class="yk-kisa">' + H.esc(oku("#es-" + SL[h.b4] + " p")) + ' <a href="#es-' + SL[h.b4] + '">Devamını oku</a></p><div class="ay-kart" hidden></div>' +
      '<div class="yk-ucler es-iki">' + [S[1], S[2]].map(function (x, i) { return '<div class="yk-uc"><i>' + (i ? "Üçüncü" : "İkinci") + " ihtimal</i><b>" + AL[x.a][0] + "</b><small>" + AL[x.a][1] + "</small></div>"; }).join("") + "</div>" +
      '<div class="yy-kutu"><b>Haritan bunu nereden söylüyor?</b><p>4. evin ' + BN[h.b4] + " burcunda, yöneticisi " + G[h.y4] + " " + DE[h.p[h.y4].b] + " ve " + h.p[h.y4].ev + ". evde. " + (n.length ? "4. evinde " + n.join(", ") + " var, eşinin işinde " + (n.length > 1 ? "bu gezegenlerin" : "bu gezegenin") + " konusu öne çıkar." : "4. evin boş, bu yüzden söz yöneticisinde.") + " Eşini anlatan gezegen " + G[h.y7] + ", o da " + DE[h.p[h.y7].b] + ".</p>" + (yer ? '<p class="yk-saat">' + H.esc(yer.ad) + " için hesaplandı.</p>" : "") + "</div>" +
      sor("Evli misin? Eşinin işi bu alanlardan birinde mi?") + DUG + '<a class="yk-btn3" href="/evlenecegin-kisinin-burcu">Peki burcu ne?</a></div>' +
      '<p class="yk-rap">Partnerinin mesleği, karakteri ve onunla nerede tanışabileceğin <a href="/dogum-haritasi-analizi">Doğum Haritası Analizi</a>’nin aşk bölümünde kendi haritana göre yazılır. 20 sayfadan uzun PDF, 400 TL, tek seferlik.</p>';
    son = { h: h, S: S, m: "haritama göre eşimin mesleği: " + y[0].toLocaleLowerCase("tr") + "\nikinci ihtimal: " + AL[S[1].a][0].toLocaleLowerCase("tr") + "\n\nseninkinin işi ne? 👉 " };
    return o;
  }
  function gosterFoto(h, yer, kadin, yas, ad) {
    var S = burcSirala(h), I = h.saat ? AL[isSirala(h)[0].a] : null, d = window.AyKart.satirlar(h, S, I), b = S[0].b, K = window.AyFoto.hatirla(window.AyFoto.kart(h, kadin, yas, ad));
    son = { h: h, S: S, K: K, m: K.yazi + " 😳\n\nseninki kim? 👉 " };
    return '<div class="ef-cer"><canvas class="es-kart" width="1080" height="1920" role="img" aria-label="Haritana göre oluşturulan fotoğraf"></canvas><div class="ef-bek" role="status"><b>Haritan okundu</b><span>Fotoğraf geliyor, birkaç saniye sürer</span></div></div>' +
      '<div class="ef-alt" hidden><div class="yk-dug"><button type="button" class="yk-btn2" data-resim>Hikâyende paylaş</button><button type="button" class="yk-btn3" data-indir>İndir</button></div><div class="yk-dug"><button type="button" class="yk-btn3" data-paylas>Arkadaşına gönder, onunki kim?</button></div>' +
      '<p class="ef-not">Fotoğraf haritandaki işaretlerden yapay zekâ ile oluşturuldu, gerçek bir kişi değil. Sembolik bir yorumdur, kesin kehanet değildir.</p><button type="button" class="ef-yeni" data-yeni' + (K.n ? " hidden" : "") + '>Fotoğrafta tuhaf bir şey mi var? Yeniden çek</button></div>' +
      '<div class="yy-kutu es-zam"><b>Peki ne zaman karşılaşacaksınız?</b><p>Aşk Haritası raporu önündeki 24 ayın en güçlü üç aşk dönemini tarihleriyle yazar, onu ve tanışma ortamınızı uzun uzun anlatır.</p><p class="yk-dug"><a class="yk-btn2" href="/ask-haritasi-analizi">Örneğine ve içeriğine bak</a></p><p class="yk-saat">350 TL, tek seferlik.</p></div>' +
      '<div class="yy-kutu"><b>Yüzünü haritan nereden söylüyor?</b><dl class="ef-sat ef-ned">' + K.neden.map(function (x) { return "<dt>" + H.esc(x[0]) + "</dt><dd>" + H.esc(x[1].charAt(0).toLocaleUpperCase("tr") + x[1].slice(1)) + "<small>" + H.esc(x[2]) + "</small></dd>"; }).join("") + "</dl></div>" +
      '<div class="yy-kutu"><b>Nasıl biri?</b><dl class="ef-sat"><dt>Burcu</dt><dd>' + BN[b] + " güçlü</dd>" + d.L.filter(function (x) { return x[0] !== "GÖRÜNÜŞÜ" && x[0] !== "NEREDE TANIŞACAKSINIZ"; }).map(function (x) { return "<dt>" + ({ "HUYU": "Huyu", "İŞİ": "İşi", "NEREDEN GELİYOR": "Nereden" }[x[0]] || x[0]) + "</dt><dd>" + H.esc(x[1] + (x[2] || "")) + "</dd>"; }).join("") + "</dl></div>" +
      (h.saat ? "" : '<p class="ev-uyari">Doğum saatin olmadan evler Güneş burcundan sayıldı. Saatini eklersen yüzü ve karşılaşma yeri kendi evlerine göre çıkar. <a href="/dogum-saati-nasil-ogrenilir">Saatini nasıl öğrenirsin?</a></p>') +
      sor("Evli misin? Eşine benziyor mu?");
  }
  /* Hak bittiğinde geri sayım. Fotoğraf hakkı 00.00 UTC'de, kişi hakkı cihazın gece yarısında yenilenir. */
  var sayac = 0;
  function geriSay(B, tur) {
    if (tur === "site") { /* Sağlayıcının hakkı ilan ettiği saatte açılmadığı görüldü (2.01.2027): saat sözü verilmez. */
      clearInterval(sayac); B.innerHTML = '<b>Fotoğraf sırası şu an dolu</b><span>Bilgilerini sakla, biraz sonra geldiğinde baştan yazma. Haritandaki kişiyi aşağıda şimdiden okuyabilirsin.</span><button type="button" class="yk-btn2" style="flex:none" data-sakla>Bilgilerimi sakla</button>'; return;
    }
    var s = new Date(), hedef = tur === "site" ? Date.UTC(s.getUTCFullYear(), s.getUTCMonth(), s.getUTCDate() + 1) : new Date(s.getFullYear(), s.getMonth(), s.getDate() + 1).getTime(), z = new Date(hedef), iki = function (n) { return (n < 10 ? "0" : "") + n; }, an = iki(z.getHours()) + "." + iki(z.getMinutes());
    B.classList.add("ef-dol"); B.innerHTML = '<div class="ef-hal" aria-hidden="true"><i>Kalan süre</i><strong></strong></div><b>' + (tur === "site" ? "Bugünün fotoğrafları bitti" : "Bugün 3 kişiye baktın") + "</b><span>" + (tur === "site" ? "Yeni fotoğraflar saat " + an + " olunca açılıyor. Haritandaki kişiyi aşağıda şimdiden okuyabilirsin." : "Yeni hakkın saat " + an + " olunca açılıyor. Önceki fotoğrafların aynı bilgilerle yine açılır.") + '</span><button type="button" class="yk-btn2" data-sakla>Bilgilerimi sakla</button>';
    var D = B.querySelector("strong"), O = B.querySelector(".ef-hal");
    function yaz1() {
      var k = Math.max(0, Math.ceil((hedef - Date.now()) / 1e3)); if (!B.isConnected || !B.contains(D)) return clearInterval(sayac);
      D.textContent = iki(Math.floor(k / 3600)) + ":" + iki(Math.floor(k / 60) % 60) + ":" + iki(k % 60); O.style.setProperty("--o", (1 - k / 86400).toFixed(4));
      if (!k) { clearInterval(sayac); B.innerHTML = '<b>Yeni fotoğraflar açıldı</b><button type="button" class="yk-btn2" data-tekrar>Fotoğrafımı göster</button>'; }
    }
    clearInterval(sayac); yaz1(); sayac = setInterval(yaz1, 1e3);
  }
  function fotoGetir() {
    var K = son.K, B = $(".ef-bek"), A = $(".ef-alt"), C = $(".es-kart"); B.style.display = ""; B.classList.remove("ef-dol"); clearInterval(sayac); A.hidden = true;
    B.innerHTML = "<b>Haritan okundu</b><span>Fotoğraf geliyor, birkaç saniye sürer</span>";
    window.AyFoto.iste(K).then(function (im) {
      if (son.K !== K) return; window.AyFoto.ciz(C, im, K.yazi); C.setAttribute("aria-label", "Haritana göre oluşturulan fotoğraf. Üzerinde yazan: " + K.yazi); B.style.display = "none"; A.hidden = false; try { localStorage.removeItem("ay_es_sonra"); } catch (x) {}
      if (window.gtag) window.gtag("event", "es_foto_cikti");
    }).catch(function (e) {
      if (son.K !== K) return; var m = e.message;
      if (m === "kisi" || m === "site") geriSay(B, m); else B.innerHTML = '<b>Fotoğraf gelmedi</b><span>Bağlantı kopmuş olabilir.</span><button type="button" class="yk-btn2" style="flex:none" data-tekrar>Tekrar dene</button>';
      if (window.gtag) window.gtag("event", "es_foto_hata", { sebep: m });
    });
  }
  function resim(b, indir) {
    if (window.gtag) window.gtag("event", indir ? "es_foto_indir" : "es_foto_paylas");
    $(".es-kart").toBlob(function (B) { if (!B) return; var d = new File([B], "ilk-karsilasma.jpg", { type: "image/jpeg" });
      if (!indir && navigator.canShare && navigator.canShare({ files: [d] })) navigator.share({ files: [d] }).catch(function () {});
      else { var a = document.createElement("a"); a.href = URL.createObjectURL(B); a.download = d.name; document.body.appendChild(a); a.click(); a.remove(); b.textContent = "Kaydedildi"; } }, "image/jpeg", .93);
  }
  function onaBak(T) {
    var R = $(".es-r2"), p = T.split("-").map(Number); if (!R || !p[0] || p[0] < 1900) return;
    var t0 = H.yerelUTC(p[0], p[1], p[2], 0, 0, TR), t = t0 + GUN / 2, M = burcIsaret(son.h), isr = {}, say = 0;
    M.forEach(function (x) { (isr[x[0]] = isr[x[0]] || []).push(x[2]); });
    R.innerHTML = "<ul>" + [["Güneş'i ", "Sun"], ["Ay'ı ", "Moon"], ["Venüs'ü ", "Venus"], ["Mars'ı ", "Mars"]].map(function (g) {
      var s = bk(H.boylam(g[1], t)), b = [s];
      if (g[1] === "Moon" || g[1] === "Sun") [t0, t0 + GUN - 1e3].forEach(function (z) { var q = bk(H.boylam(g[1], z)); if (b.indexOf(q) < 0) b.push(q); });
      var v = b.filter(function (q) { return isr[q]; }); if (v.length) say++;
      return "<li><b>" + g[0] + b.map(function (q) { return BN[q]; }).join(" ya da ") + ":</b> " + (v.length ? "senin haritan da " + IN[v[0]] + " gösteriyor." : "haritanda bu burca işaret yok.") + "</li>";
    }).join("") + "</ul><p><b>" + (say >= 3 ? "Haritan onu çok güçlü gösteriyor." : say === 2 ? "Haritandaki kişiye benziyor." : say === 1 ? "Tek bir ortak işaretiniz var." : "Haritan başka birini tarif ediyor.") + "</b> " + (say ? "Yükselenini de öğrenirsen resim tamamlanır." : "Bu, olmaz demek değil. Yükseleni bu burçlardan biri olabilir.") + ' İkinizin uyumu için <a href="/uyum-testi">uyum testine</a> bakabilirsin.</p>';
    if (window.gtag) window.gtag("event", "es_burc_kisi");
  }
  window.AyEsBul = { harita: harita, isSirala: isSirala, burcSirala: burcSirala, AL: AL };
  if (!K) return;   // Kozmik Panelim yalnız hesabı kullanır
  var F = $("form"), sk = $(".es-saatyok");
  if (sk) sk.addEventListener("change", function () { $(".yk-saati").disabled = sk.checked; if (sk.checked) $(".yk-saati").value = ""; });
  try { var e0 = JSON.parse(sessionStorage.getItem("ay_dogum") || (TUR === "kart" && localStorage.getItem("ay_es_sonra")) || "null"); if (e0) { if (e0.ad && $(".ef-ad") && !$(".ef-ad").value) $(".ef-ad").value = e0.ad; if (e0.cins && $("[name=kim][value=" + e0.cins + "]")) $("[name=kim][value=" + e0.cins + "]").checked = true; if (e0.tarih && !$(".yk-tarih").value) $(".yk-tarih").value = e0.tarih; if (e0.saat && !$(".yk-saati").value) $(".yk-saati").value = String(e0.saat).slice(0, 5); if (e0.yer && !$(".yk-yer").value) $(".yk-yer").value = e0.yer; } } catch (x) {}
  F.addEventListener("submit", function (e) {
    e.preventDefault(); msg("");
    var T = $(".yk-tarih").value, s = $(".yk-saati").value.slice(0, 5), Y = $(".yk-yer").value.trim(), yok = sk && sk.checked;
    if (!/^\d{4}-\d\d-\d\d$/.test(T)) return msg("Doğum tarihini gün, ay, yıl olarak yaz.");
    if (!yok && !/^\d\d:\d\d$/.test(s)) return msg(sk ? "Doğum saatini yaz ya da “Saatimi bilmiyorum” kutusunu işaretle." : "Eşinin işi evlerden okunur, evler de doğum saatine bağlıdır. Saatini bilmiyorsan önce “Doğum saatimi nasıl öğrenirim?” yazısına bak.");
    if (!yok && !Y) return msg("Doğduğun şehri yaz.");
    var kim = $("[name=kim]:checked"), q = T.split("-").map(Number), bg = new Date(), yas = bg.getFullYear() - q[0] - (bg.getMonth() + 1 < q[1] || (bg.getMonth() + 1 === q[1] && bg.getDate() < q[2]) ? 1 : 0);
    if (TUR === "kart") {
      if (!$(".ef-ad").value.trim()) return msg("Adını yaz.");
      if (!kim) return msg("Cinsiyetini seç.");
      if (yas < 18) return msg("Bu araç 18 yaş ve üzeri için.");
      if (!$(".ef-onay").checked) return msg("Devam etmek için alttaki onay kutusunu işaretle.");
    }
    var b = $("button[type=submit]"), eski = b.textContent; b.disabled = true; b.textContent = "Haritana bakılıyor…";
    Promise.all([yok ? { ad: "", tz: TR } : H.yerBul(Y), H.astro()]).then(function (v) {
      var yer = v[0], p = T.split("-").map(Number);
      if (!yer) return msg("Bu yeri bulamadık. Yazımını kontrol et ya da bağlı olduğu ili yaz.");
      if (yer.hata) return msg("Şehir listesine ulaşılamadı. İnternetini kontrol edip bir daha dene.");
      if (yer.belirsiz) return msg(yer.belirsiz);
      if (!yok && Math.abs(yer.lat) > 66) return msg("Kutup dairesinin ötesinde evler bu yöntemle hesaplanamıyor.");
      var h = harita(H.yerelUTC(p[0], p[1], p[2], yok ? 12 : +s.slice(0, 2), yok ? 0 : +s.slice(3), yer.tz), yok ? null : yer), S = $(".yk-sonuc");
      S.innerHTML = TUR === "kart" ? gosterFoto(h, yer, kim.value === "erkek", yas, $(".ef-ad").value) : TUR === "is" ? gosterIs(h, yer) : gosterBurc(h, yok ? null : yer);
      if (TUR === "kart") fotoGetir(); else kartGoster(TUR === "is" ? "is" : "burc");
      try { sessionStorage.setItem("ay_dogum", JSON.stringify({ ad: $(".ef-ad") ? $(".ef-ad").value.trim() : (e0 && e0.ad) || "", cins: kim ? kim.value : (e0 && e0.cins) || "", tarih: T, saat: yok ? "" : s, yer: Y })); } catch (x) {}
      S.hidden = false; S.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      if (window.gtag) window.gtag("event", "es_" + ({ is: "meslek", kart: "kart" }[TUR] || "burc") + "_hesap");
    }).catch(function () { msg("Hesap yapılamadı. Sayfayı yenileyip bir daha dener misin?"); }).then(function () { b.disabled = false; b.textContent = eski; });
  });
  $(".yk-sonuc").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-tut")) { var k = b.closest(".es-tut"); if (window.gtag) window.gtag("event", "es_" + ({ is: "meslek", kart: "kart" }[TUR] || "burc") + "_" + (b.getAttribute("data-tut") === "1" ? "tuttu" : "tutmadi")); k.innerHTML = "<b>Teşekkürler, cevabını saydık.</b>"; return; }
    if (b.hasAttribute("data-resim")) return resim(b); if (b.hasAttribute("data-indir")) return resim(b, true);
    if (b.hasAttribute("data-tekrar")) return fotoGetir();
    if (b.hasAttribute("data-sakla")) { try { localStorage.setItem("ay_es_sonra", sessionStorage.getItem("ay_dogum")); b.textContent = "Bu cihazda saklandı"; b.disabled = true; if (window.gtag) window.gtag("event", "es_foto_sakla"); } catch (x) { b.textContent = "Bu cihazda saklanamadı"; } return; }
    if (b.hasAttribute("data-yeni")) { var y = son.K, z = {}, k; for (k in y) z[k] = y[k]; z.n = 1; son.K = z; fotoGetir(); b.hidden = true; if (window.gtag) window.gtag("event", "es_foto_yeni"); return; }
    if (!b.hasAttribute("data-paylas")) return;
    var x = son.m + "https://astroyuvam.com/" + ({ is: "esinin-meslegi-hesaplama", kart: "evlenecegin-kisi-hesaplama" }[TUR] || "evlenecegin-kisinin-burcu");
    if (window.gtag) window.gtag("event", "es_paylas");
    if (navigator.share) navigator.share({ text: x }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(x).then(function () { b.textContent = "Kopyalandı"; });
  });
  ["change", "input"].forEach(function (o) { $(".yk-sonuc").addEventListener(o, function (e) { if (e.target.classList.contains("es-t2") && /^\d{4}-\d\d-\d\d$/.test(e.target.value)) onaBak(e.target.value); }); });
  F.addEventListener("focusin", function () { H.trYukle(); H.astro().catch(function () {}); }, { once: true });
  window.AyEs = { harita: harita, burcSirala: burcSirala, isSirala: isSirala, juno: juno };
})();
