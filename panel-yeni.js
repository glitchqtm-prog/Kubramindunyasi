/* panel-yeni.js — Kozmik Panelim'in 2027 görünümü: günün sahnesi, günün kartları ve "Cevapların".
   panelim.html paneli açınca AYPanelYeni.baslat(ctx) çağırır. Yapay zekâ kullanılmaz; cevaplar üyenin kendi haritasından
   hesaplanır ve yalnız bu cihazda saklanır. Görseller /panel-img/ (nadirlik kartı ailesinden). */
(function () {
  "use strict";
  var VS = "\uFE0E", C = null, GUN = 864e5;
  var SL = ["koc","boga","ikizler","yengec","aslan","basak","terazi","akrep","yay","oglak","kova","balik"];
  var BN = ["Koç","Boğa","İkizler","Yengeç","Aslan","Başak","Terazi","Akrep","Yay","Oğlak","Kova","Balık"];
  var AYL = ["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
  var GUNA = ["Pazar","Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi"];
  /* burç dünyaları: üst, orta, alt ışık */
  var R = [["#8f0d12","#f0360f","#ff9a4d"],["#04401c","#1b8f2c","#a6d84a"],["#9a3a00","#f08a00","#ffd34a"],["#07227f","#0a7fe0","#5fe0ff"],["#8a0b4e","#f2395c","#ffb04a"],["#04403d","#1f8a74","#9fe8c2"],["#7a1250","#e0468f","#ffb3cf"],["#3d0614","#b3123a","#ff6a5a"],["#3a0f86","#8a3ff0","#ff8ac8"],["#0a2a4a","#1c6f9a","#8fe3ea"],["#1b1480","#4a4df5","#6fe0ff"],["#1d1a72","#5b5be8","#d7a8ff"]];
  var SAYI = { 1:["#8f0d12","#ff6a2b"],2:["#9a3a00","#ffb52b"],3:["#a8430a","#ffcf3a"],4:["#04401c","#4fbf3a"],5:["#045a68","#3fd6b0"],6:["#0a2385","#5a86ff"],7:["#37088a","#b45cf5"],8:["#8a0648","#ff6a9a"],9:["#7a4a00","#f0b92e"] };
  /* Ay'ın bulunduğu eve göre günün cümlesi; üç seçenek, art arda günlerde aynısı gelmez */
  var BAS = [null,
    ["Bugün sıra sende.","Bugün aynaya biraz daha uzun bak.","Bugün kimseye benzemek zorunda değilsin."],
    ["Bugün cüzdanına bir bak.","Bugün kendine küçük bir şey al.","Bugün elindekinin değerini gör."],
    ["Bugün telefonun susmayacak.","O mesajı bugün at.","Bugün ağzından bir şey kaçacak."],
    ["Bugün eve erken dön.","Anneni bugün ara.","Bugün en güzel yer evin."],
    ["Kalbin bugün hızlı.","Bugün gülmek için bir sebep bul.","Biraz flört bugün iyi gelir."],
    ["Ertelediğin o işi bugün bitir.","Bugün yarım kalan bir şeyi kapat.","Bugün küçük işler seni rahatlatır."],
    ["Bugün oturup konuşun.","Bugün tek başına karar verme.","Bugün karşındaki kendini belli eder."],
    ["Bugün içindekini birine anlat.","Bugün gözünden bir şey kaçmaz.","Bugün yüzeysel sohbet seni yorar."],
    ["Bugün her zamanki yoldan gitme.","Bugün uzaktaki birini ara.","Bugün yeni bir şey öğreneceksin."],
    ["Bugün gözler sende.","Bugün emeğini görecekler.","Bugün söz değil, iş konuşur."],
    ["Bugün arkadaşlarına evet de.","Bugün hayalini birine söyle.","Grubu bugün sen topla."],
    ["Bugün kimseye açıklama yapma.","Bugün erken yat.","Bugün biraz ortadan kaybol."]];
  function $(i) { return document.getElementById(i); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function al(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
  function koy(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function olc(a, b) { try { window.gtag && window.gtag("event", a, b || {}); } catch (e) {} }
  function anahtar() { return [C.prof.birthDate, C.prof.birthTime, C.prof.birthPlace].join("|"); }
  function burc(ad) { var n = C.N.noktalar[ad]; return n ? Math.floor((((n.lon % 360) + 360) % 360) / 30) : null; }
  function betik(u) { return betik[u] || (betik[u] = new Promise(function (ok, no) { var s = document.createElement("script"); s.src = u; s.onload = ok; s.onerror = function () { betik[u] = null; no(new Error("yuklenemedi")); }; document.head.appendChild(s); })); }
  function renk(a) { return "--a:" + a[0] + ";--b:" + a[1] + ";--c:" + (a[2] || a[1]); }

  /* ---------- Ay: gerçek yüzey, gerçek evre ---------- */
  function ay(faz, kimlik) {
    var r = 100, k = Math.cos(faz * Math.PI / 180), buyur = faz <= 180, sag = [], sol = [], i;
    for (i = 0; i <= 60; i++) { var y = -r + 2 * r * i / 60, w = Math.sqrt(Math.max(0, r * r - y * y)); sag.push((100 + (buyur ? w : -k * w)).toFixed(1) + "," + (100 + y).toFixed(1)); sol.unshift((100 + (buyur ? k * w : -w)).toFixed(1) + "," + (100 + y).toFixed(1)); }
    return '<svg class="pk-ay" viewBox="-12 -12 224 224" aria-hidden="true"><defs><clipPath id="' + kimlik + 'k"><polygon points="' + sag.concat(sol).join(" ") + '"/></clipPath><clipPath id="' + kimlik + 'd"><circle cx="100" cy="100" r="99"/></clipPath><radialGradient id="' + kimlik + 'h"><stop offset=".86" stop-color="#fff6d8" stop-opacity=".34"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient><filter id="' + kimlik + 'b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter></defs><circle cx="100" cy="100" r="112" fill="url(#' + kimlik + 'h)"/><circle cx="100" cy="100" r="99" fill="#060b1c" opacity=".72"/><g clip-path="url(#' + kimlik + 'd)"><image href="/ay-yuz.webp" width="200" height="200" opacity=".13"/><g filter="url(#' + kimlik + 'b)"><g clip-path="url(#' + kimlik + 'k)"><image href="/ay-yuz.webp" width="200" height="200"/></g></g></g></svg>';
  }

  /* ================= BUGÜN ================= */
  function bugun() {
    var B = C.bugun, g = burc("Güneş"), a = burc("Ay"), y = C.N.saat ? burc("Yükselen") : null, d = new Date(), saat = d.getHours();
    if (g == null) g = 0;
    var ad = (C.prof.name || "").split(" ")[0], sec = BAS[B.ev][d.getDate() % 3], alt = C.AY_EV[B.ev].replace(/^[^.;]*[.;]\s*/, ""); alt = alt.charAt(0).toLocaleUpperCase("tr") + alt.slice(1);
    var sel = (saat < 5 ? "İyi geceler" : saat < 12 ? "Günaydın" : saat < 18 ? "İyi günler" : "İyi akşamlar") + (ad ? ", " + ad : "");
    var h = $("pkHero"); h.style.cssText = renk(R[g]);
    h.innerHTML = '<img class="pk-fig" src="/panel-img/' + SL[g] + '.webp" alt="" fetchpriority="high" decoding="async">' +
      '<div class="pk-h-ust"><span>' + d.getDate() + " " + AYL[d.getMonth()] + " " + GUNA[d.getDay()] + '</span>' + (B.seri > 1 ? '<span class="pk-seri"><b>' + B.seri + '</b> gündür buradasın</span>' : "") + "</div>" +
      '<div class="pk-h-alt"><p class="pk-selam">' + esc(sel) + '</p><h1>' + sec + "</h1><p>" + esc(alt) + "</p>" +
      '<div class="pk-uc">' + [["Güneş", g], ["Ay", a], ["Yükselen", y]].filter(function (x) { return x[1] != null; }).map(function (x) { return "<span><small>" + x[0] + "</small>" + BN[x[1]] + "</span>"; }).join("") + "</div>" +
      '<button type="button" class="pk-pay" id="pkPay">Bugünü hikâyende paylaş</button></div>';
    $("pkPay").onclick = function () { gunKarti(sec, g, a, y); };

    var K = [], iyi = null, zor = null;
    (C.acilar() || []).forEach(function (x) {
      var t = x.a[3]; if (t === "kav") t = ["Güneş", "Merkür", "Venüs", "Jüpiter"].indexOf(x.tp[0]) >= 0 ? "uyum" : "zor";
      if (t === "uyum" && !iyi) iyi = x; if (t === "zor" && !zor) zor = x;
    });
    K.push('<article class="pk-k" style="' + renk(["#081430", "#16305e", "#3d6aa8"]) + '">' + ay(B.faz, "pa") + '<div><small>Ay bugün</small><h3>' + B.burc + " burcunda</h3><p>Senin " + B.ev + ". evinde: " + esc(C.EVS[B.ev]) + ". " + esc(B.evre) + ", %" + B.yuzde + " aydınlık.</p></div></article>");
    K.push('<article class="pk-k" style="' + renk(SAYI[B.gun]) + '"><img src="/panel-img/r' + B.gun + '.webp" alt="' + B.gun + '" loading="lazy"><div><small>Günün sayısı</small><h3>' + esc(C.GS[B.gun][0]) + "</h3><p>" + esc(C.GS[B.gun][1]) + "</p></div></article>");
    if (iyi) K.push('<article class="pk-k" style="' + renk(["#033a35", "#0f7f63", "#7fe0ab"]) + '"><span class="pk-gez">' + iyi.tp[2] + VS + '</span><div><small>Bugün seninle olan</small><h3>' + iyi.tp[0] + "</h3><p>" + esc(C.IPUCU.uyum[iyi.tp[0]]) + "</p></div></article>");
    if (zor) K.push('<article class="pk-k" style="' + renk(["#3f0a2c", "#a81f58", "#ff8f9c"]) + '"><span class="pk-gez">' + zor.tp[2] + VS + '</span><div><small>Bugün ağırdan al</small><h3>' + zor.tp[0] + "</h3><p>" + esc(C.IPUCU.zor[zor.tp[0]]) + "</p></div></article>");
    $("pkSerit").innerHTML = K.join("");
  }
  function kartBetik() { return betik("/nadir-kart/kart.js?v=9"); }
  function gunKarti(soz, g, a, y) {
    var kap = $("pkPayKart"); olc("panel_gun_kart"); kap.hidden = false; kap.scrollIntoView({ behavior: "smooth", block: "nearest" });
    kartBetik().then(function () {
      var K = window.AYKART, np = C.N.noktalar, der = ["Güneş","Ay","Merkür","Venüs","Mars","Jüpiter","Satürn","Uranüs","Neptün","Plüton"].filter(function (k) { return np[k]; }).map(function (k) { return ((np[k].lon % 360) + 360) % 360; });
      if (a == null) a = g; if (y == null) y = a;
      return K.yerlestir(kap, K.kart({ fig: [g], renk: [K.R[g][0], K.R[g][1], K.R[a][2], K.R[y][3], K.R[y][2]], der: der, as: np["Yükselen"] && C.N.saat ? np["Yükselen"].lon : null, kuc: "Haritama göre", buyuk: "Bugün", soz: soz.replace(/^Bugün /, "").replace(/^./, function (c) { return c.toLocaleLowerCase("tr"); }), soru: "seninki ne diyor?" }, "/nadir-kart/"), soz, "bugun-astroyuvam.jpg", "panel_gun_kart_yol");
    }).catch(function () { kap.hidden = true; });
  }

  /* ================= CEVAPLARIN ================= */
  var H = null, ana = null, yer = null, evli = null;
  function hazir() {   // hesap dosyaları yalnız ilk cevap istendiğinde iner
    return hazir.p || (hazir.p = betik("/yukselen.js").then(function () { return Promise.all([betik("/evlilik-yasi.js?v=3"), betik("/es-bul.js?v=7"), betik("/juno-veri.js"), betik("/nadirlik.js?v=11")]); }).then(function () {
      H = window.AyHesap; return Promise.all([C.N.saat ? H.yerBul(C.prof.birthPlace) : null, H.astro()]);
    }).then(function (v) {
      var p = C.prof.birthDate.split("-").map(Number), s = String(C.prof.birthTime || "").slice(0, 5);
      yer = v[0] && !v[0].hata && !v[0].belirsiz ? v[0] : null; if (C.N.saat && !yer) throw new Error("yer");
      ana = H.yerelUTC(p[0], p[1], p[2], s ? +s.slice(0, 2) : 12, s ? +s.slice(3) : 0, yer ? yer.tz : "Europe/Istanbul");
    }).catch(function (e) { hazir.p = null; throw e; }));
  }
  function yas() { var p = C.prof.birthDate.split("-").map(Number), b = new Date(); return b.getFullYear() - p[0] - (b.getMonth() + 1 < p[1] || (b.getMonth() + 1 === p[1] && b.getDate() < p[2]) ? 1 : 0); }
  function gonder(u) { var b = { name: C.prof.name || "", birthDate: C.prof.birthDate, birthPlace: C.prof.birthPlace }; if (C.prof.birthTime) b.birthTime = C.prof.birthTime.slice(0, 5); return fetch(C.api + u, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) }).then(function (r) { return r.json(); }); }
  var SORU = [
    { id: "yas", img: "yuzuk", r: ["#5a0a4a", "#c22b86", "#ffa0c8"], q: "Kaç yaşında evleneceğim?", ben: "evlilik yaşım", et: "Evlilik yaşın", git: "/evlilik-yasi-hesaplama", b18: 1, sor: 1, f: function () {
      var r = window.AyEvYas.hesap(ana, yer), y = yas(), t = evli ? window.AyEvYas.sec(r.L.filter(function (x) { return x.a < y; }), 2) : window.AyEvYas.sec(r.L.filter(function (x) { return x.a >= Math.max(y, 20) && x.a <= Math.max(y, 20) + 11; }), 2);
      if (!t.length) return null; return { sayi: t[0].a, b: t[0].a + " yaş", a: (evli ? "Evlilik kapının en açık olduğu yaş." : "Önündeki on iki yılın en güçlü yaşı.") + (t[1] ? " İkincisi " + t[1].a + "." : "") }; } },
    { id: "yer", img: "konum", r: ["#06304f", "#0f7fae", "#7fe6e0"], q: "Onunla nerede tanışacağım?", ben: "tanışacağımız yer", et: "Tanışma yeriniz", git: "/evlenecegin-kisiyle-nerede-tanisirsin", b18: 1, f: function () { return gonder("/api/nerede-tanisirsin").then(function (j) { var k = j && j.ok && (j.kartlar || []).filter(function (x) { return x.yer; })[0]; return k ? { b: k.yer, a: "Haritandaki evlilik gezegeni bu yeri gösteriyor." } : null; }); } },
    { id: "zaman", img: "kumsaati", r: ["#4a1d00", "#c8660c", "#ffd27a"], q: "En güçlü aşk dönemim ne zaman?", ben: "aşkın geleceği zaman", et: "Aşkın zamanı", git: "/ask-haritasi-analizi", gitAd: "Gününü gününe öğren", b18: 1, saat: 1, f: function () { return gonder("/api/ask-donem").then(function (j) { if (!j || !j.ok || !j.mevsim) return null; return { b: j.mevsim.charAt(0).toLocaleUpperCase("tr") + j.mevsim.slice(1), a: "Önündeki 24 ayın en güçlü aşk dönemi bu mevsimde." }; }); } },
    { id: "burc", img: "kalp", r: ["#4b0a1c", "#d12a4e", "#ff9f86"], q: "Evleneceğim kişinin burcu ne?", ben: "onun burcu", et: "Onun burcu", git: "/evlenecegin-kisinin-burcu", b18: 1, f: function () { var s = window.AyEsBul.burcSirala(window.AyEsBul.harita(ana, yer)); return s.length ? { img: SL[s[0].b], b: BN[s[0].b], a: "En çok işaret bu burçta." + (s[1] ? " İkincisi " + BN[s[1].b] + "." : "") } : null; } },
    { id: "is", img: "tac", r: ["#2b2405", "#8a741a", "#f2dc86"], q: "Eşimin mesleği ne olacak?", ben: "eşimin işi", et: "Eşinin işi", git: "/esinin-meslegi-hesaplama", b18: 1, saat: 1, f: function () { var E = window.AyEsBul, s = E.isSirala(E.harita(ana, yer)), a = E.AL[s[0].a]; return { b: a[0], a: a[1].charAt(0).toLocaleUpperCase("tr") + a[1].slice(1) + "." }; } },
    { id: "nadir", img: "yildiz", r: ["#12104f", "#4a48d8", "#a9d8ff"], q: "Haritam ne kadar nadir?", ben: "haritam", et: "Nadirliğin", git: "/dogum-haritasi-hesaplama", f: function () { var n = window.AYNADIR && window.AYNADIR.hesap(C.ham); if (!n) return null; var u = n.us.join(", "); return n.yuzde >= 50 ? { b: "100 haritanın " + n.yuzde + " tanesinden daha nadir", a: u + ". Türkiye’de yaklaşık " + n.kisi + " kişide var." } : { b: "Türkiye’de " + n.kisi + " kişiden birisin", a: u + (n.us.length > 2 ? " üçlüsünü" : " ikilisini") + " taşıyanların sayısı bu." }; } },
    { id: "donum", img: "kule", r: ["#1a0f3f", "#6a2fb8", "#e2a8ff"], q: "Hayatım ne zaman değişecek?", ben: "sıradaki dönüm yılım", et: "Sıradaki dönüm yılın", git: "#harita", gitAd: "Bütün dönüm yıllarım", f: function () { var c = al("ay_donum_v2"); return (c && c.k === anahtar() && c.v ? Promise.resolve(c.v) : gonder("/api/donum-yillari").then(function (j) { if (j && j.ok) koy("ay_donum_v2", { k: anahtar(), v: j }); return j; })).then(function (j) { var b = new Date().toISOString().slice(0, 10), o = j && (j.olaylar || []).filter(function (x) { return x.son >= b; })[0]; if (!o) return null; var d = new Date(o.ilk); return { b: o.ilk <= b ? "Şu an içindesin" : String(d.getFullYear()), a: o.baslik + (o.ilk <= b ? "." : ", " + AYL[d.getMonth()] + " " + d.getFullYear() + ".") }; }); } },
    { id: "foto", img: "gul", r: ["#3a0630", "#9a1f7a", "#ff9ed8"], q: "Yüzünü görmek ister misin?", et: "İlk karşılaşmanız", git: "/evlenecegin-kisi-hesaplama", b18: 1, link: 1, a: "Haritana göre fotoğrafını çizelim." },
    { id: "eski", img: "zincir", r: ["#1d2233", "#4d5a78", "#c3cee6"], q: "Eski sevgilim geri döner mi?", et: "Dönüşlerin şifresi", git: "/eski-sevgili-geri-doner-mi", b18: 1, link: 1, a: "Bir bilgi daha gerekiyor, sayfasında sor." }
  ];
  function liste() { var y = yas(); return SORU.filter(function (s) { return y >= 18 || !s.b18; }); }
  function kayit() { var c = al("ay_cevap_v1"); return c && c.k === anahtar() ? c : { k: anahtar(), c: {} }; }
  function acikSayi() { var c = kayit().c; return liste().filter(function (s) { return c[s.id]; }).length; }
  function rakam(n) { return '<span class="pk-rk" role="img" aria-label="' + n + '">' + String(n).split("").map(function (x) { return '<img src="/panel-img/r' + x + '.webp" alt="">'; }).join("") + "</span>"; }
  function kart(s) {
    var c = kayit().c[s.id], st = ' style="' + renk(s.r) + '"';
    if (c) return '<article class="pk-c acik" data-id="' + s.id + '"' + st + '>' + (c.sayi ? rakam(c.sayi) : '<img class="pk-c-i" src="/panel-img/' + (c.img || s.img) + '.webp" alt="" loading="lazy">') + '<div><small>' + s.et + "</small>" + (c.sayi ? "" : "<h3>" + esc(c.b) + "</h3>") + "<p>" + esc(c.a) + '</p><a href="' + s.git + '" data-git>' + (s.gitAd || "Nedenini oku") + "</a></div></article>";
    if (s.link) return '<a class="pk-c" data-git data-id="' + s.id + '" href="' + s.git + '"' + st + '><img class="pk-c-i" src="/panel-img/' + s.img + '.webp" alt="" loading="lazy"><div><h3>' + s.q + "</h3><p>" + s.a + "</p></div></a>";
    return '<button type="button" class="pk-c" data-id="' + s.id + '"' + st + '><img class="pk-c-i" src="/panel-img/' + s.img + '.webp" alt="" loading="lazy"><div><h3>' + s.q + '</h3><p class="pk-dok">Aç</p></div></button>';
  }
  function cevaplar() {
    var L = liste(), k = $("pkCevap"); k.innerHTML = L.map(kart).join(""); durum();
    k.onclick = function (e) {
      var g = e.target.closest("[data-git]"); if (g) return gitHazirla(g, e);
      var ev = e.target.closest("[data-evli]"); if (ev) { evli = ev.getAttribute("data-evli") === "1"; koy("ay_evli", evli); return ac(ev.closest(".pk-c"), SORU[0]); }
      var b = e.target.closest("button.pk-c"); if (!b) return;
      var s = SORU.filter(function (x) { return x.id === b.getAttribute("data-id"); })[0];
      if (s.saat && !C.N.saat) return yaz(b, 'Bu cevap için doğum saatin gerekiyor. <a href="/profil">Saatini ekle</a>');
      if (s.sor && evli === null) { evli = al("ay_evli"); if (evli === null) return sorEvli(b, s); }
      ac(b, s);
    };
  }
  function yerine(el, etiket) { var d = document.createElement("div"); d.className = el.className; d.setAttribute("data-id", el.getAttribute("data-id")); d.style.cssText = el.style.cssText; d.innerHTML = el.innerHTML; el.replaceWith(d); d.querySelector("p").outerHTML = etiket; return d; }
  function sorEvli(b) { yerine(b, '<p class="pk-ev"><button type="button" data-evli="0">Evli değilim</button><button type="button" data-evli="1">Evliyim</button></p>').querySelector("button").focus(); }
  function yaz(b, t) { yerine(b, "<p>" + t + "</p>"); }
  function ac(el, s) {
    el.classList.add("bekle"); olc("panel_cevap_ac", { soru: s.id }); var bas = Date.now();
    hazir().then(function () { return s.f(); }).then(function (c) {
      if (!c) throw new Error("bos");
      setTimeout(function () {
        var K = kayit(); K.c[s.id] = c; koy("ay_cevap_v1", K);
        var d = document.createElement("div"); d.innerHTML = kart(s); d = d.firstChild; d.classList.add("yeni"); el.replaceWith(d); durum();
      }, Math.max(0, 900 - (Date.now() - bas)));
    }).catch(function () { el.classList.remove("bekle"); var p = el.querySelector("p"); if (p) p.textContent = "Şu an açılamadı, birazdan yeniden dene."; });
  }
  function gitHazirla(a, e) {
    var h = a.getAttribute("href"), c = al("ay_cins"); if (h.charAt(0) === "#") { e.preventDefault(); C.sekme(h.slice(1)); return; }
    try { var o = JSON.parse(sessionStorage.getItem("ay_dogum") || "{}"); sessionStorage.setItem("ay_dogum", JSON.stringify({ ad: C.prof.name || o.ad || "", cins: o.cins || c || "", tarih: C.prof.birthDate, saat: String(C.prof.birthTime || "").slice(0, 5), yer: C.prof.birthPlace })); } catch (x) {}
    olc("panel_cevap_git", { sayfa: h });
  }
  function durum() {
    var L = liste().filter(function (s) { return !s.link; }), n = acikSayi(), d = $("pkDurum"); if (!d) return;
    d.innerHTML = '<span class="pk-nok">' + L.map(function (s, i) { return "<i" + (i < n ? ' class="on"' : "") + "></i>"; }).join("") + "</span><b>" + (n ? n + " / " + L.length + " cevabın açıldı" : L.length + " cevap seni bekliyor") + "</b>";
    $("pkTopla").hidden = n < 3; merak();
  }
  function topla() {
    var K0 = kayit().c, L = liste().filter(function (s) { return K0[s.id]; }).slice(0, 4), kap = $("pkToplaKart"); olc("panel_cevap_kart");
    kap.hidden = false; kap.scrollIntoView({ behavior: "smooth", block: "nearest" });
    kartBetik().then(function () {
      var K = window.AYKART, np = C.N.noktalar, g = burc("Güneş") || 0, a = burc("Ay"), y = C.N.saat ? burc("Yükselen") : null; if (a == null) a = g; if (y == null) y = a;
      var der = ["Güneş","Ay","Merkür","Venüs","Mars","Jüpiter","Satürn","Uranüs","Neptün","Plüton"].filter(function (k) { return np[k]; }).map(function (k) { return ((np[k].lon % 360) + 360) % 360; });
      return K.yerlestir(kap, K.kart({ fig: [g], renk: [K.R[g][0], K.R[g][1], K.R[a][2], K.R[y][3], K.R[y][2]], der: der, as: np["Yükselen"] && C.N.saat ? np["Yükselen"].lon : null, kuc: "Haritama göre", buyuk: "Cevaplarım", duzen: { cy: 830, bh: 440, y: 1160 }, liste: L.map(function (s) { return { ust: s.ben, metin: s.id === "nadir" ? K0[s.id].b.replace("birisin", "biriyim") : K0[s.id].b }; }), soru: "seninkiler ne?" }, "/nadir-kart/"), "Haritama göre cevaplarım", "cevaplarim-astroyuvam.jpg", "panel_cevap_kart_yol");
    }).catch(function () { kap.hidden = true; });
  }
  /* Bugün sekmesindeki küçük davet: henüz açılmamış iki soru */
  function merak() {
    var k = $("pkMerak"); if (!k) return; var c = kayit().c, L = liste().filter(function (s) { return !c[s.id]; }).slice(0, 3); if (!L.length) { k.hidden = true; return; }
    k.hidden = false; k.innerHTML = '<div class="pk-bas"><h2>Cevabı haritanda</h2></div><div class="pk-mer">' + L.map(function (s) { return '<button type="button" data-sor="' + s.id + '" style="' + renk(s.r) + '"><img src="/panel-img/' + s.img + '.webp" alt="" loading="lazy"><b>' + s.q + "</b></button>"; }).join("") + "</div>";
    k.onclick = function (e) { var b = e.target.closest("[data-sor]"); if (!b) return; C.sekme("cevap"); setTimeout(function () { var x = document.querySelector('#pkCevap [data-id="' + b.getAttribute("data-sor") + '"]'); if (!x) return; x.scrollIntoView({ behavior: "smooth", block: "center" }); if (x.tagName === "BUTTON") x.click(); }, 120); };
  }
  window.AYPanelYeni = { baslat: function (ctx) { C = ctx; try { bugun(); } catch (e) { if (window.console) console.warn("panel", e); } cevaplar(); $("pkTopla").onclick = topla; }, ay: ay };
})();
