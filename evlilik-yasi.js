/* evlilik-yasi.js — Astro Yuvam: "Kaç yaşında evleneceğim?"
   Hesap tarayıcıda yapılır (yukselen.js'teki ortak hesap). Doğum bilgisi hiçbir yere gönderilmez.
   Her yaş için şu işaretler toplanır: Jüpiter ve Satürn geçişleri, yıllık ev yöntemi (profeksiyon), ikincil ilerletme ve Güneş yayı. */
(function () {
  "use strict";
  var K = document.querySelector("[data-evyas]"), H = window.AyHesap; if (!H) return;
  var GUN = 864e5, YIL = 365.2422 * GUN, TR = "Europe/Istanbul", ILK = 18, SON = 60;
  var BN = ["Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak", "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"];
  var DE = ["Koç'ta", "Boğa'da", "İkizler'de", "Yengeç'te", "Aslan'da", "Başak'ta", "Terazi'de", "Akrep'te", "Yay'da", "Oğlak'ta", "Kova'da", "Balık'ta"];
  var AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  var YON = ["Mars", "Venus", "Mercury", "Moon", "Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Saturn", "Jupiter"];
  var G = { Sun: "Güneş", Moon: "Ay", Mercury: "Merkür", Venus: "Venüs", Mars: "Mars", Jupiter: "Jüpiter", Saturn: "Satürn" };
  var GI = { Sun: "Güneş'in", Moon: "Ay'ın", Mercury: "Merkür'ün", Venus: "Venüs'ün", Mars: "Mars'ın", Jupiter: "Jüpiter'in", Saturn: "Satürn'ün" };
  /* [ağırlık, cümle] */
  var A = {
    JD: [3, "Jüpiter evlilik evinin kapısından geçiyor"], JV: [1.5, "Jüpiter, haritandaki Venüs'ün üstünden geçiyor"], JR: [1.5, "Jüpiter, eşini anlatan gezegenin üstünden geçiyor"], JA: [1, "Jüpiter yükselenine geliyor, çevren genişliyor"],
    SD: [2, "Satürn evlilik evine giriyor, ilişkiler ciddileşiyor"], SV: [1, "Satürn, haritandaki Venüs'e dokunuyor, kalıcı olan aranıyor"], SR: [1, "Satürn, eşini anlatan gezegene dokunuyor"],
    P7: [1.5, "7. ev yılın: ilişkiler 12 yılda bir gelen sırasını alıyor"], PR: [1.5, "Bu yaşın yöneticisi, eşini anlatan gezegenle aynı"], PV: [.75, "Bu yaşın yöneticisi Venüs"],
    YV: [2.5, "İlerletilmiş Venüs evlilik çizgine değiyor, ömürde bir kez olur"], YR: [2.5, "Eşini anlatan gezegen ilerleyip evlilik çizgine değiyor, ömürde bir kez olur"], YD: [2.5, "Evlilik çizgin ilerleyip Venüs'üne değiyor, ömürde bir kez olur"], YM: [2, "İlerletilmiş Ay evlilik evine giriyor, 27 yılda bir olur"],
    /* doğum saati yoksa */
    ZV: [3, "Jüpiter, haritandaki Venüs'ün üstünden geçiyor"], ZS: [1.5, "Jüpiter, Güneş'inin üstünden geçiyor"], ZK: [2, "Jüpiter, Güneş burcunun tam karşısına geliyor"], ZT: [1.5, "Satürn, haritandaki Venüs'e dokunuyor"], ZI: [2, "İlerletilmiş Venüs, Güneş'ine değiyor"]
  };
  function $(s) { return K.querySelector(s); }
  function fk(a, b) { var d = H.norm(a - b); return d > 180 ? d - 360 : d; }
  function bk(l) { return Math.floor(H.norm(l) / 30) % 12; }
  function msg(x) { var M = $(".yk-msg"); M.textContent = x || ""; M.hidden = !x; }
  function dg(t, a) { var d = new Date(t); d.setUTCFullYear(d.getUTCFullYear() + a); return d.getTime(); }
  function ayYil(t) { var d = new Date(t); return AY[d.getUTCMonth()] + " " + d.getUTCFullYear(); }
  /* t: doğum anı; yer yoksa saat bilinmiyor. Dönen: yaş -> {p, n:[[kod, an]]} */
  function hesap(t, yer) {
    var c = yer ? H.evUclari(t, yer.lat, yer.lon) : null, V = H.boylam("Venus", t), S0 = H.boylam("Sun", t), L = [], a, i, r = { saat: !!c, V: V, S: S0 };
    for (a = ILK; a <= SON; a++) L.push({ a: a, p: 0, n: [], v: {} });
    function ekle(k, yas, an) { var x = L[yas - ILK]; if (!x || x.v[k]) return; x.v[k] = 1; x.p += A[k][0]; x.n.push([k, an || 0]); }
    var hed = [];
    if (c) {
      var asc = c[1], dsc = c[7], yn = YON[bk(dsc)], R = H.boylam(yn, t); r.asc = asc; r.dsc = dsc; r.yn = yn; r.R = R;
      hed = [["Jupiter", dsc, "JD"], ["Jupiter", V, "JV"], ["Jupiter", asc, "JA"], ["Saturn", dsc, "SD"], ["Saturn", V, "SV"]];
      if (yn !== "Venus") hed.push(["Jupiter", R, "JR"], ["Saturn", R, "SR"]);
      for (a = ILK; a <= SON; a++) {
        var b = (bk(asc) + a) % 12, y = YON[b];
        if (a % 12 === 6) ekle("P7", a); else if (y === yn) ekle("PR", a); else if (y === "Venus") ekle("PV", a);
      }
    } else hed = [["Jupiter", V, "ZV"], ["Jupiter", S0, "ZS"], ["Jupiter", H.norm(S0 + 180), "ZK"], ["Saturn", V, "ZT"]];
    /* geçişler: sekiz günde bir konum, hedefin iki yanına geçtiği an */
    ["Jupiter", "Saturn"].forEach(function (g) {
      var hd = hed.filter(function (x) { return x[0] === g; }), o = null, z, q, son = dg(t, SON + 1);
      for (z = dg(t, ILK); z < son; z += 8 * GUN) {
        q = H.boylam(g, z);
        if (o !== null) hd.forEach(function (x) {
          var d0 = fk(o, x[1]), d1 = fk(q, x[1]); if (Math.abs(d0) > 20 || d0 * d1 > 0 || d0 === d1) return;
          var an = z - 8 * GUN + 8 * GUN * d0 / (d0 - d1), yas = ILK; while (yas < SON && dg(t, yas + 1) <= an) yas++;
          ekle(x[2], yas, an);
        });
        o = q;
      }
    });
    /* ilerletme: doğumdan sonraki her gün bir yaş */
    for (a = ILK; a <= SON; a++) {
      var u0 = t + a * GUN, u1 = u0 + GUN, y0 = fk(H.boylam("Sun", u0), S0), y1 = fk(H.boylam("Sun", u1), S0);
      if (y0 < 0) y0 += 360; if (y1 < 0) y1 += 360;
      var gec = function (p, q0, q1) { var d0 = fk(q0, p), d1 = fk(q1, p); return Math.abs(d0) < 25 && d0 <= 0 && d1 > 0; };
      if (c) {
        if (gec(dsc, V + y0, V + y1) || gec(asc, V + y0, V + y1)) ekle("YV", a);
        if (yn !== "Venus" && yn !== "Moon" && (gec(dsc, R + y0, R + y1) || gec(asc, R + y0, R + y1))) ekle("YR", a);
        if (gec(V, dsc + y0, dsc + y1) || gec(V, asc + y0, asc + y1)) ekle("YD", a);
        if (gec(dsc, H.boylam("Moon", u0), H.boylam("Moon", u1))) ekle("YM", a);
      } else { var v0 = H.boylam("Venus", u0), v1 = H.boylam("Venus", u1), d0 = fk(v0, S0), d1 = fk(v1, S0); if (Math.abs(d0) < 10 && d0 * d1 <= 0) ekle("ZI", a); }
    }
    L.forEach(function (x) { x.n.sort(function (m, n) { return A[n[0]][0] - A[m[0]][0]; }); });
    r.L = L; return r;
  }
  function sirala(L) { return L.slice().sort(function (a, b) { return b.p - a.p || b.n.length - a.n.length || a.a - b.a; }); }
  /* bitişik yaşlar aynı kapının iki yanı sayılır, listeye tek tek girmez */
  function sec(L, n) { var o = []; sirala(L).forEach(function (x) { if (o.length < n && x.p > 0 && o.every(function (y) { return Math.abs(y.a - x.a) > 1; })) o.push(x); }); return o; }
  function neden(x, r) {
    return x.n.map(function (n) {
      var s = A[n[0]][1]; if (n[0] === "JR" || n[0] === "SR" || n[0] === "YR") s = s.replace("eşini anlatan gezegen", "eşini anlatan " + G[r.yn]).replace("Eşini anlatan gezegen", "Eşini anlatan " + G[r.yn]);
      s = s.replace(/anlatan Güneşin/, "anlatan Güneş'in").replace(/anlatan (Ay|Merkür|Mars|Satürn|Jüpiter|Güneş)(in|e)\b/, function (m, g, e) { var k = Object.keys(G).filter(function (z) { return G[z] === g; })[0]; return "anlatan " + (e === "in" ? GI[k] : { Sun: "Güneş'e", Moon: "Ay'a", Mercury: "Merkür'e", Mars: "Mars'a", Jupiter: "Jüpiter'e", Saturn: "Satürn'e" }[k]); });
      return "<li>" + H.esc(s) + (n[1] ? " <small>" + ayYil(n[1]) + "</small>" : "") + "</li>";
    }).join("");
  }
  function aralik(t, a) { return ayYil(dg(t, a)) + " – " + ayYil(dg(t, a + 1)); }
  function cubuk(r, t, yas, isr) {
    var mx = Math.max.apply(null, r.L.map(function (x) { return x.p; }));
    return '<figure class="ey-g" aria-label="Yaşa göre evlilik işaretlerinin gücü"><div class="ey-c">' + r.L.map(function (x) {
      return '<button type="button" class="ey-b' + (x.a < yas ? " gec" : "") + (x.a === yas ? " simdi" : "") + (isr.indexOf(x.a) > -1 ? " guc" : "") + '" data-yas="' + x.a + '" aria-label="' + x.a + " yaş, " + x.n.length + ' işaret"><i style="height:' + Math.max(3, Math.round(x.p / mx * 100)) + '%"></i></button>';
    }).join("") + '</div><div class="ey-e" aria-hidden="true"><span>18</span><span>25</span><span>32</span><span>39</span><span>46</span><span>53</span><span>60</span></div><figcaption>Çubuğa dokun, o yaşta ne olduğunu gör. Soluk olanlar geride kalan yaşların.</figcaption><div class="ey-d" aria-live="polite"></div></figure>';
  }
  function kart(x, r, t, ust) { return '<div class="ey-k"><i>' + ust + "</i><b>" + x.a + " yaş</b><span>" + aralik(t, x.a) + '</span><ul class="es-l">' + neden(x, r) + "</ul></div>"; }
  var son = null;
  function kartBetik() { return window.AYKART ? Promise.resolve() : kartBetik.p || (kartBetik.p = new Promise(function (ok, no) { var e = document.createElement("script"); e.src = "/nadir-kart/kart.js?v=9"; e.onload = ok; e.onerror = function () { kartBetik.p = null; no(); }; document.head.appendChild(e); })); }
  // halkadaki küreler o yaştan önceki ve sonraki yılların gücü
  function kartGoster() {
    var k = son.k; if (!k) return;
    kartBetik().then(function () {
      var C = window.AYKART, n = k.a, L = son.r.L.filter(function (x) { return Math.abs(x.a - n) <= 5; }), mx = L.reduce(function (m, x) { return Math.max(m, x.p); }, 1e-6), P = [0, 6, 4, 8][n % 4];
      return C.yerlestir($(".ay-kart"), C.kart({ gorsel: C.hane(n), renk: [C.R[P][0], C.R[P][1], C.R[(P + 6) % 12][2], "#ffd9ea", C.R[P][2]], kuc: "Haritama göre", buyuk: k.evli ? "En açık" : "Evlilik", buyuk2: k.evli ? "evlilik yaşım" : "yaşım", soz: k.evli ? "kaç yaşında evlendiğimi bilen biliyor" : "“ne zaman evleniyosun” diyen teyzelere cevabım hazır", not: k.iki ? ["ikinci güçlü yaşım: " + k.iki] : [], soru: "seninki kaç?", der: L.map(function (x) { return (90 + (x.a - n) * 32 + 720) % 360; }), boy: L.map(function (x) { return x.a === n ? 38 : 9 + 16 * x.p / mx; }) }, "/nadir-kart/"), "Haritama göre evlilik yaşım " + n, "evlilik-yasim.jpg", "evlilik_yasi_kart");
    }).catch(function () {});
  }
  function goster(r, t, yas, evli, yer) {
    var bas = Math.max(yas, 20), o, top, ge = r.L.filter(function (x) { return x.a < yas; }), gl = r.L.filter(function (x) { return x.a >= bas && x.a <= bas + 11; });
    var gs = sec(ge, 2), gz = sec(gl, 3);
    if (evli && ge.length) top = sec(ge, 3); else { evli = false; top = gz; }
    son = null; if (!top.length) return '<p class="ev-uyari">Bu araç 18 ile 60 yaş arasına bakıyor. Senin için geride kalan yaşları görmek istersen “Evliyim ya da evlendim” seçeneğini işaretle.</p>';
    var a = top[0];
    o = '<div class="ey-bas"><div class="yk-et">' + (evli ? "Evlilik kapının en açık olduğu yaş" : "Önündeki 12 yılın en güçlü evlilik yaşı") + '</div><div class="ey-sayi">' + a.a + '</div><div class="yk-dr">' + aralik(t, a.a) + " · " + a.n.length + " işaret birden" + (yer ? " · " + H.esc(yer.ad) : "") + "</div></div><div class=\"ay-kart\" hidden></div>";
    o += '<ul class="es-l">' + neden(a, r) + "</ul>" + cubuk(r, t, yas, top.map(function (x) { return x.a; }));
    if (top[1]) o += '<div class="ey-iki">' + kart(top[1], r, t, "İkinci güçlü yaş") + (top[2] ? kart(top[2], r, t, "Üçüncü güçlü yaş") : "") + "</div>";
    if (evli) o += '<div class="yy-kutu ey-sina"><b>Kaç yaşında evlendin?</b><p>Yaz, haritandaki sırasını söyleyelim.</p><p class="yk-dug"><input type="number" inputmode="numeric" class="ey-kac" min="18" max="60" aria-label="Evlendiğin yaş"><button type="button" class="yk-btn2" data-sina>Sırasına bak</button></p><div class="ey-sr" aria-live="polite"></div></div>';
    else if (gs.length) o += '<div class="yy-kutu es-tut"><b>Haritanı sına: ' + gs.map(function (x) { return x.a; }).sort(function (m, n) { return m - n; }).join(" ve ") + " yaşında ne oldu?</b><p>Geride kalan yılların içinde kapının en çok aralandığı " + (gs.length > 1 ? "yaşlar bunlar" : "yaş bu") + ". O sıralarda hayatına ciddi biri girdi mi ya da ciddi bir karar verdin mi?</p><p class=\"yk-dug\"><button type=\"button\" class=\"yk-btn3\" data-tut=\"1\">Evet, tuttu</button><button type=\"button\" class=\"yk-btn3\" data-tut=\"0\">Hayır, tutmadı</button></p></div>";
    if (!r.saat) o += '<p class="ev-uyari">Doğum saatin olmadan evlilik evin bulunamaz. Burada yalnız Venüs ve Güneş’e bakıldı, sonuç daha kaba. <a href="/dogum-saati-nasil-ogrenilir">Doğum saatini nasıl öğrenirsin?</a></p>';
    o += '<div class="yk-dug"><button type="button" class="yk-btn2" data-paylas>Arkadaşına gönder</button><a class="yk-btn3" href="/evlenecegin-kisi-hesaplama">Peki kim? Fotoğrafını gör</a></div>';
    if (!evli) o += '<p class="yk-rap">Yaşı gördün. Önündeki 24 ayın en güçlü üç aşk dönemini tarihleriyle istersen: <a href="/ask-haritasi-analizi">Aşk Haritası raporu</a>. 350 TL, tek seferlik.</p>';
    o += '<p class="y-kucuk">Sembolik bir yorumdur, kesin kehanet değildir. Kararı harita değil, sen verirsin.</p>';
    son = { r: r, t: t, k: { a: a.a, iki: top[1] && top[1].a, evli: evli }, m: (evli ? "haritama göre evlilik kapımın en açık olduğu yaş: " : "haritama göre en güçlü evlilik yaşım: ") + a.a + (top[1] ? "\nikinci: " + top[1].a : "") + "\n\nseninki kaç çıkacak? 👉 https://astroyuvam.com/evlilik-yasi-hesaplama" };
    return o;
  }
  window.AyEvYas = { hesap: hesap, sec: sec, sirala: sirala };
  if (!K) return;   // Kozmik Panelim yalnız hesabı kullanır
  var F = $("form"), sk = $(".es-saatyok");
  sk.addEventListener("change", function () { $(".yk-saati").disabled = sk.checked; if (sk.checked) $(".yk-saati").value = ""; });
  var e0 = null; try { e0 = JSON.parse(sessionStorage.getItem("ay_dogum") || "null"); if (e0) { if (e0.tarih && !$(".yk-tarih").value) $(".yk-tarih").value = e0.tarih; if (e0.saat && !$(".yk-saati").value) $(".yk-saati").value = String(e0.saat).slice(0, 5); if (e0.yer && !$(".yk-yer").value) $(".yk-yer").value = e0.yer; } } catch (x) {}
  F.addEventListener("submit", function (e) {
    e.preventDefault(); msg("");
    var T = $(".yk-tarih").value, s = $(".yk-saati").value.slice(0, 5), Y = $(".yk-yer").value.trim(), yok = sk.checked, evli = !!$("[name=durum][value=evli]:checked");
    if (!/^\d{4}-\d\d-\d\d$/.test(T)) return msg("Doğum tarihini gün, ay, yıl olarak yaz.");
    if (!yok && !/^\d\d:\d\d$/.test(s)) return msg("Doğum saatini yaz ya da “Saatimi bilmiyorum” kutusunu işaretle.");
    if (!yok && !Y) return msg("Doğduğun şehri yaz.");
    var p = T.split("-").map(Number), bg = new Date(), yas = bg.getFullYear() - p[0] - (bg.getMonth() + 1 < p[1] || (bg.getMonth() + 1 === p[1] && bg.getDate() < p[2]) ? 1 : 0);
    if (yas < 0) return msg("Doğum tarihi ileride görünüyor, bir daha bakar mısın?");
    if (yas < 18) return msg("Bu araç 18 yaş ve üzeri için.");
    var b = $("button[type=submit]"), eski = b.textContent; b.disabled = true; b.textContent = "Yılların taranıyor…";
    Promise.all([yok ? { ad: "", tz: TR } : H.yerBul(Y), H.astro()]).then(function (v) { return new Promise(function (ok) { setTimeout(function () { ok(v); }, 30); }); }).then(function (v) {
      var yer = v[0];
      if (!yer) return msg("Bu yeri bulamadık. Yazımını kontrol et ya da bağlı olduğu ili yaz.");
      if (yer.hata) return msg("Şehir listesine ulaşılamadı. İnternetini kontrol edip bir daha dene.");
      if (yer.belirsiz) return msg(yer.belirsiz);
      if (!yok && Math.abs(yer.lat) > 66) return msg("Kutup dairesinin ötesinde evler bu yöntemle hesaplanamıyor.");
      var t = H.yerelUTC(p[0], p[1], p[2], yok ? 12 : +s.slice(0, 2), yok ? 0 : +s.slice(3), yer.tz), S = $(".yk-sonuc");
      S.innerHTML = goster(hesap(t, yok ? null : yer), t, yas, evli, yok ? null : yer);
      try { sessionStorage.setItem("ay_dogum", JSON.stringify({ ad: (e0 && e0.ad) || "", cins: (e0 && e0.cins) || "", tarih: T, saat: yok ? "" : s, yer: Y })); } catch (x) {}
      if (son) kartGoster(); S.hidden = false; S.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      if (window.gtag) window.gtag("event", "evlilik_yasi_hesap");
    }).catch(function () { msg("Hesap yapılamadı. Sayfayı yenileyip bir daha dener misin?"); }).then(function () { b.disabled = false; b.textContent = eski; });
  });
  $(".yk-sonuc").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || !son) return;
    if (b.hasAttribute("data-yas")) {
      var x = son.r.L[+b.getAttribute("data-yas") - ILK]; K.querySelectorAll(".ey-b.sec").forEach(function (z) { z.classList.remove("sec"); }); b.classList.add("sec");
      $(".ey-d").innerHTML = "<b>" + x.a + " yaş</b> <span>" + aralik(son.t, x.a) + "</span>" + (x.n.length ? '<ul class="es-l">' + neden(x, son.r) + "</ul>" : "<p>Bu yaşta evlilikle ilgili belirgin bir işaret yok, sakin bir yıl.</p>"); return;
    }
    if (b.hasAttribute("data-sina")) {
      var k = +$(".ey-kac").value, R = $(".ey-sr"); if (!(k >= ILK && k <= SON)) { R.innerHTML = "<p>18 ile 60 arasında bir yaş yaz.</p>"; return; }
      var y = son.r.L[k - ILK], yakin = [k - 1, k, k + 1].map(function (q) { return son.r.L[q - ILK]; }).filter(Boolean), en = sirala(yakin)[0], sr = function (z) { return son.r.L.filter(function (q) { return q.p > z.p + 1e-9; }).length + 1; }, s1 = sr(y);
      R.innerHTML = "<p><b>" + k + " yaşın, 43 yaş içinde " + s1 + ". sırada.</b> " + (s1 <= 8 ? "Haritan o yılı güçlü görüyor." : en !== y && sr(en) <= 8 ? "Ama hemen yanındaki " + en.a + " yaş " + sr(en) + ". sırada. Tanışma, söz ya da nişan o yıla denk geliyor olabilir." : "Haritan o yılı sessiz geçiyor, demek ki kararı sen vermişsin.") + "</p>" + (y.n.length ? '<ul class="es-l">' + neden(y, son.r) + "</ul>" : "");
      if (window.gtag) window.gtag("event", "evlilik_yasi_sina", { sira: s1 <= 8 ? "ilk8" : s1 <= 20 ? "9-20" : "21+" }); return;
    }
    if (b.hasAttribute("data-tut")) { var kt = b.closest(".es-tut"); if (window.gtag) window.gtag("event", "evlilik_yasi_" + (b.getAttribute("data-tut") === "1" ? "tuttu" : "tutmadi")); kt.innerHTML = "<b>Teşekkürler, cevabını saydık.</b>"; return; }
    if (b.hasAttribute("data-paylas")) {
      if (window.gtag) window.gtag("event", "evlilik_yasi_paylas");
      if (navigator.share) navigator.share({ text: son.m }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(son.m).then(function () { b.textContent = "Kopyalandı"; });
    }
  });
  F.addEventListener("focusin", function () { H.trYukle(); H.astro().catch(function () {}); }, { once: true });
})();
