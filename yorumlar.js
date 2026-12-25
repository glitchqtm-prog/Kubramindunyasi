/* yorumlar.js — Astro Yuvam müşteri yorumları (gösterim).
   • Analiz sayfalarında örnek sayfaların hemen altına, ana sayfada raporların altına bir bölüm ekler.
     Bölüm, toplam 5 yorum birikene kadar HİÇ görünmez (sunucu "acik" der); "0 yorum" kutusu çıkmaz.
   • /yorumlar sayfasında hepsini listeler (analize göre süzme, tarihe ya da puana göre sıralama).
   Yorumlar yalnızca satın alanlardan, imzalı e-posta bağlantısıyla gelir; olumlu / olumsuz ayrımı yapılmaz.
   menu.js bu dosyayı yalnızca ilgili sayfalarda, sayfa yüklendikten sonra çağırır. Kaynak: GET /api/yorumlar */
(function () {
  "use strict";
  if (window.__ayYorum) return; window.__ayYorum = true;
  var API = "https://astro-rapor.onrender.com/api/yorumlar";
  var SAYFA = {
    ask: "ask-haritasi-analizi", astrokartografi: "astrokartografi-analizi", cocuk: "cocugunu-tani-analizi", natal: "dogum-haritasi-analizi",
    iliski_haritasi: "iliski-haritasi-analizi", matrix: "kader-matrisi-analizi", matrix_uyum: "kader-matrisi-uyum-analizi", kariyer: "kariyer-haritasi-analizi",
    karmik: "karmik-harita-analizi", lunar_return: "lunar-return-analizi", numeroloji: "numeroloji-analizi", progresyon: "progresyon-analizi",
    secim: "secim-astrolojisi-analizi", sinastri: "sinastri-uyum-analizi", solar_return: "solar-return-analizi", horary: "soru-astrolojisi-analizi",
    transit: "transit-analizi", vedik: "vedik-harita-analizi", pusula_is: "pusula-serisi", pusula_ask: "pusula-serisi", pusula_para: "pusula-serisi",
    pusula_beceri: "pusula-serisi", pusula_yasam: "pusula-serisi", pusula_butun: "pusula-serisi"
  };
  var AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  var simdi = (location.pathname.split("/").pop() || "index").replace(/\.html$/, "");

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function tarih(t) { var p = String(t).split("-"); return +p[2] + " " + AY[+p[1] - 1] + " " + p[0]; }
  function puan(n) { return String(n).replace(".", ","); }
  var YOL = "M12 2.6l2.85 5.9 6.45.9-4.68 4.5 1.13 6.45L12 17.25 6.25 20.35l1.13-6.45L2.7 9.4l6.45-.9z";
  function yildizlar(n, buyuk) {
    var h = "";
    for (var i = 0; i < 5; i++) {   // ortalama 4,5 ise beşinci yıldız yarım dolar; yukarı yuvarlanmaz
      var o = Math.max(0, Math.min(1, n - i));
      h += '<svg viewBox="0 0 24 24" aria-hidden="true">' + (o < 1 ? '<path class="b" d="' + YOL + '"/>' : "") + (o > 0 ? '<path class="d"' + (o < 1 ? ' style="clip-path:inset(0 ' + Math.round((1 - o) * 100) + '% 0 0)"' : "") + ' d="' + YOL + '"/>' : "") + "</svg>";
    }
    return '<span class="yr-y' + (buyuk ? " yr-yb" : "") + '" role="img" aria-label="5 üzerinden ' + puan(n) + ' yıldız">' + h + "</span>";
  }
  function kart(y, adli) {
    var uzun = y.metin.length > 320, s = SAYFA[y.tip];
    return '<li class="yr-k">' + yildizlar(y.yildiz)
      + (y.metin ? '<p class="yr-m' + (uzun ? " yr-kisa" : "") + '">' + esc(y.metin) + "</p>" + (uzun ? '<button type="button" class="yr-dv">Devamını oku</button>' : "")
        : '<p class="yr-m yr-bos">Yazı eklemedi, yalnızca puan verdi.</p>')
      + (y.cevap ? '<div class="yr-c"><b>Astro Yuvam’ın cevabı</b>' + esc(y.cevap) + "</div>" : "")
      + '<div class="yr-a"><b>' + esc(y.ad) + '</b><span class="yr-ok">✓ Satın aldı</span>'
      + (adli ? '<span class="yr-r">' + (s && s !== simdi ? '<a href="/' + s + '">' + esc(y.rapor) + "</a>" : esc(y.rapor)) + "</span>" : "")
      + '<time datetime="' + esc(y.tarih) + '">' + tarih(y.tarih) + "</time></div></li>";
  }
  function ozet(L) {
    var ort = Math.round(L.reduce(function (t, y) { return t + y.yildiz; }, 0) / L.length * 10) / 10;
    return '<p class="yr-o">' + yildizlar(ort) + "<b>" + puan(ort) + "</b><span>" + L.length + " yorum</span></p>";
  }

  var CSS = '.yr{--yi:#f0e6d2;--ym:#aaa3bb;--yg:#d9b96a;--yg2:#e7cf95;--yp:rgba(240,230,210,.045);--yl:rgba(240,230,210,.13);--yb:rgba(240,230,210,.42);--yo:#9ccfa4;color:var(--yi);font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}'
    + 'html[data-tema="acik"] .yr{--yi:#1d1a33;--ym:#57516b;--yg:#a8792a;--yg2:#74541b;--yp:#fffbf3;--yl:#e2d4b6;--yb:rgba(29,26,51,.38);--yo:#2f7a3d}'
    + '.yr-bolum{max-width:960px;margin:76px auto 0;padding:0 22px}.yr-bolum h2{font-family:var(--serif,Georgia,serif);font-weight:500;color:var(--yg2);font-size:clamp(24px,3.6vw,32px);line-height:1.2;text-align:center;margin:0 0 10px}'
    + '.yr h3{font:600 15px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ym);margin:30px 0 12px}'
    + '.yr-o{display:flex;align-items:center;justify-content:center;gap:10px;margin:0 0 26px;font-size:16px;color:var(--ym)}.yr-o b{color:var(--yi);font-size:18px}.yr-ana .yr-o{justify-content:flex-start;margin-top:20px}'
    + '.yr-l{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr));gap:14px;align-items:start}.yr-l.tek{grid-template-columns:minmax(0,620px);justify-content:center}'
    + '.yr-k{background:var(--yp);border:1px solid var(--yl);border-radius:18px;padding:18px 18px 16px;margin:0;display:block}.yr-k::before,.yr-k::after{content:none!important}'
    + '.yr-y{display:inline-flex;gap:2px;vertical-align:middle}.yr-y svg{width:18px;height:18px;display:block}.yr-yb svg{width:26px;height:26px}.yr-y .d{fill:var(--yg)}.yr-y .b{fill:none;stroke:var(--yb);stroke-width:1.5}'
    + '.yr-m{margin:12px 0 0;font-size:16px;line-height:1.62;color:var(--yi);white-space:pre-line;overflow-wrap:anywhere}.yr-kisa{display:-webkit-box;-webkit-line-clamp:7;-webkit-box-orient:vertical;overflow:hidden}.yr-bos{color:var(--ym)}'
    + '.yr-dv{background:none;border:0;padding:8px 0 0;font:600 14.5px system-ui,sans-serif;color:var(--yg2);cursor:pointer;text-decoration:underline;text-underline-offset:3px}'
    + '.yr-c{margin:14px 0 0;padding:12px 14px;border-radius:12px;background:rgba(217,185,106,.09);font-size:15px;line-height:1.55;color:var(--yi);white-space:pre-line}.yr-c b{display:block;font-size:13.5px;color:var(--yg2);margin-bottom:3px}'
    + '.yr-a{display:flex;flex-wrap:wrap;gap:3px 10px;align-items:baseline;margin-top:14px;font-size:14px;line-height:1.5;color:var(--ym)}.yr-a b{color:var(--yi);font-size:15px}.yr-ok{color:var(--yo)}.yr-r{flex-basis:100%}.yr-r a{color:var(--yg2);text-decoration:underline;text-underline-offset:3px}'
    + '.yr-alt{display:flex;flex-wrap:wrap;gap:10px 22px;justify-content:center;margin:24px 0 0;font-size:15px}.yr-ana .yr-alt{justify-content:flex-start}.yr-alt a{color:var(--yg2);text-decoration:underline;text-underline-offset:4px}'
    + '.yr button:focus-visible,.yr a:focus-visible,.yr select:focus-visible{outline:2px solid var(--yg2);outline-offset:3px;border-radius:6px}';
  function stil() { if (document.getElementById("yr-css")) return; var s = document.createElement("style"); s.id = "yr-css"; s.textContent = CSS; document.head.appendChild(s); }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".yr-dv"); if (!b) return;
    b.previousElementSibling.classList.remove("yr-kisa"); b.parentNode.removeChild(b);
  });
  // Yazı kutuya zaten sığıyorsa (geniş ekran) "Devamını oku" gösterilmez.
  function kirp(kok) { [].forEach.call(kok.querySelectorAll(".yr-kisa"), function (m) { var b = m.nextElementSibling; if (b && m.scrollHeight <= m.clientHeight + 4) b.parentNode.removeChild(b); }); }
  var ALT = '<div class="yr-alt"><a href="/yorumlar">Bütün yorumları gör</a><a href="/yorumlar#kurallar">Yorumlar nasıl yayınlanıyor?</a></div>';

  // ——— Analiz sayfası: önce bu analizin yorumları, altında diğer analizlere yazılanlar ———
  function analizBolumu(V) {
    var h2 = [].filter.call(document.querySelectorAll("h2"), function (h) { return /Satın almadan önce gör|Önce içine bak/.test(h.textContent); })[0];
    var yer = h2 && h2.closest("section"); if (!yer) return;
    var kendi = V.yorumlar.filter(function (y) { return SAYFA[y.tip] === simdi; }), diger = V.yorumlar.filter(function (y) { return SAYFA[y.tip] !== simdi; });
    var cok = simdi === "pusula-serisi", k = kendi.slice(0, 4), d = diger.slice(0, kendi.length ? 3 : 4), h = "";
    if (k.length) h += ozet(kendi) + '<ul class="yr-l' + (k.length === 1 ? " tek" : "") + '">' + k.map(function (y) { return kart(y, cok); }).join("") + "</ul>";
    if (d.length) h += (k.length ? "<h3>Diğer analizlerimize gelen yorumlar</h3>" : "") + '<ul class="yr-l">' + d.map(function (y) { return kart(y, true); }).join("") + "</ul>";
    var s = document.createElement("section"); s.className = "yr yr-bolum"; s.id = "yorumlar";
    s.innerHTML = "<h2>" + (k.length ? "Bu analizi alanlar ne dedi?" : "Analizlerimizi alanlar ne dedi?") + "</h2>" + (k.length ? "" : ozet(V.yorumlar)) + h + ALT;
    yer.parentNode.insertBefore(s, yer.nextSibling); kirp(s);
    if (k.length && !cok) aramaVerisi(kendi, k);
  }
  // Google'ın ürün yıldızı için: yalnızca BU analize yazılmış ve sayfada görünen yorumlar eklenir.
  function aramaVerisi(hepsi, gorunen) {
    [].some.call(document.querySelectorAll('script[type="application/ld+json"]'), function (sc) {
      var o; try { o = JSON.parse(sc.textContent); } catch (e) { return false; }
      if (o["@type"] !== "Product") return false;
      o.aggregateRating = { "@type": "AggregateRating", ratingValue: Math.round(hepsi.reduce(function (t, y) { return t + y.yildiz; }, 0) / hepsi.length * 10) / 10, reviewCount: hepsi.length, bestRating: 5, worstRating: 1 };
      o.review = gorunen.map(function (y) { return { "@type": "Review", author: { "@type": "Person", name: y.ad }, datePublished: y.tarih, reviewBody: y.metin, reviewRating: { "@type": "Rating", ratingValue: y.yildiz, bestRating: 5, worstRating: 1 } }; });
      sc.textContent = JSON.stringify(o); return true;
    });
  }
  // ——— Ana sayfa: seçmece değil, en yeni yorumlar ———
  function anaBolum(V) {
    var yer = document.getElementById("cards"); if (!yer) return;
    var s = document.createElement("section"); s.className = "sec yr yr-ana"; s.id = "yorumlar";
    s.innerHTML = '<div class="w"><p class="eyb">Yorumlar</p><h2 class="h2">Raporunu alanlar <em>ne dedi?</em></h2>' + ozet(V.yorumlar)
      + '<ul class="yr-l">' + V.yorumlar.slice(0, 3).map(function (y) { return kart(y, true); }).join("") + "</ul>" + ALT + "</div>";
    yer.parentNode.insertBefore(s, yer.nextSibling); kirp(s);
  }
  // ——— /yorumlar sayfası ———
  function tamSayfa(V) {
    var yer = document.getElementById("yr-tam"), L = V.yorumlar; yer.className = "yr";
    if (!L.length) { yer.innerHTML = '<p class="yr-m yr-bos" style="text-align:center">İlk yorumlar yolda. Raporunu alanlar yazdıkça burada görünecek.</p>'; return; }
    var say = [0, 0, 0, 0, 0, 0], tipler = {}; L.forEach(function (y) { say[y.yildiz]++; tipler[y.rapor] = (tipler[y.rapor] || 0) + 1; });
    var cubuk = [5, 4, 3, 2, 1].map(function (n) { var o = Math.round(say[n] / L.length * 100); return '<div class="yr-cb"><span>' + n + ' yıldız</span><i><u style="width:' + o + '%"></u></i><span>' + say[n] + "</span></div>"; }).join("");
    yer.innerHTML = '<div class="yr-ust"><div class="yr-ort"><b>' + puan(V.ortalama) + "</b>" + yildizlar(V.ortalama, true) + "<span>" + L.length + ' yorumun ortalaması</span></div><div class="yr-dag">' + cubuk + "</div></div>"
      + '<div class="yr-sz"><label>Analiz<select id="yr-t"><option value="">Hepsi (' + L.length + ")</option>" + Object.keys(tipler).sort(function (a, b) { return a.localeCompare(b, "tr"); }).map(function (t) { return '<option value="' + esc(t) + '">' + esc(t) + " (" + tipler[t] + ")</option>"; }).join("")
      + '</select></label><label>Sırala<select id="yr-s"><option value="y">En yeni</option><option value="e">En eski</option><option value="a">En yüksek puan</option><option value="d">En düşük puan</option></select></label></div>'
      + '<ul class="yr-l yr-tek" id="yr-liste"></ul><p style="text-align:center"><button type="button" class="yr-dv" id="yr-fazla">Daha fazla yorum</button></p>';
    var t = document.getElementById("yr-t"), s = document.getElementById("yr-s"), liste = document.getElementById("yr-liste"), fazla = document.getElementById("yr-fazla"), n = 20;
    fazla.classList.remove("yr-dv"); fazla.className = "yr-fz";
    function ciz() {
      var x = L.filter(function (y) { return !t.value || y.rapor === t.value; });
      x.sort(function (a, b) { return (s.value === "a" ? b.yildiz - a.yildiz : s.value === "d" ? a.yildiz - b.yildiz : 0) || (s.value === "e" ? a.tarih.localeCompare(b.tarih) : b.tarih.localeCompare(a.tarih)); });
      liste.innerHTML = x.slice(0, n).map(function (y) { return kart(y, true); }).join(""); fazla.style.display = x.length > n ? "" : "none"; kirp(liste);
    }
    t.onchange = s.onchange = function () { n = 20; ciz(); }; fazla.onclick = function () { n += 20; ciz(); }; ciz();
  }

  function kullan(V) {
    var tam = document.getElementById("yr-tam");
    if (!V || !V.ok) { if (tam) tam.innerHTML = '<p style="text-align:center">Yorumlar şu an açılamadı. Sayfayı birazdan yeniler misin?</p>'; return; }
    if (tam) { stil(); tamSayfa(V); return; }
    if (!V.acik) return;
    stil(); if (simdi === "index") anaBolum(V); else analizBolumu(V);
  }
  // Aynı oturumda her sayfada yeniden sorulmaz (10 dk)
  var K = "ay_yorumlar_1", tamMi = !!document.getElementById("yr-tam"), eski = null;
  try { var h = JSON.parse(sessionStorage.getItem(K) || "null"); if (h && Date.now() - h.t < 6e5) eski = h.v; } catch (e) {}
  if (eski && !tamMi) { kullan(eski); return; }
  fetch(API).then(function (r) { return r.json(); }).then(function (v) { try { if (v.ok) sessionStorage.setItem(K, JSON.stringify({ t: Date.now(), v: v })); } catch (e) {} kullan(v); }).catch(function () { kullan(null); });
})();
