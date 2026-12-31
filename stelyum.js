/* stelyum.js — Astro Yuvam "Stelyum hesaplama"
   Hesap tarayıcıda yapılır (yukselen.js'teki ortak hesap; evler Placidus). Doğum bilgisi hiçbir yere gönderilmez.
   Metinler sayfadan okunur (#stelyum-<burç>, [data-ev="1-12"]). */
(function () {
  "use strict";
  var K = document.querySelector("[data-stelyum]"), H = window.AyHesap; if (!K || !H) return;
  var VS = "\uFE0E", TR = "Europe/Istanbul";
  var BN = ["Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak", "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"];
  var SL = ["koc", "boga", "ikizler", "yengec", "aslan", "basak", "terazi", "akrep", "yay", "oglak", "kova", "balik"];
  var GL = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
  var G = [["Sun", "Güneş", "☉"], ["Moon", "Ay", "☽"], ["Mercury", "Merkür", "☿"], ["Venus", "Venüs", "♀"], ["Mars", "Mars", "♂"], ["Jupiter", "Jüpiter", "♃"], ["Saturn", "Satürn", "♄"], ["Uranus", "Uranüs", "♅"], ["Neptune", "Neptün", "♆"], ["Pluto", "Plüton", "♇"]];
  var ORAN = { 3: "Bu kalabalık yaygındır: günlerin yaklaşık yarısında en dolu burçta üç gezegen bulunur.", 4: "Dört ya da daha fazla gezegen beş haritadan birinde görülür.", 5: "Beş gezegen nadirdir, yaklaşık her otuz haritadan birinde çıkar.", 6: "Altı gezegen çok nadirdir, yaklaşık iki yüz haritadan birinde çıkar.", 7: "Yedi gezegen 1950'den bugüne yalnızca beş kez, birer iki günlüğüne yaşandı. Onlardan birinde doğmuşsun." };
  function $(s) { return K.querySelector(s); }
  function msg(x) { var M = $(".yk-msg"); M.textContent = x || ""; M.hidden = !x; }
  function oku(s) { var e = document.querySelector(s); return e ? e.textContent.trim() : ""; }
  function say(l, n) { var c = {}; l.forEach(function (x, i) { (c[x] = c[x] || []).push(i); }); return Object.keys(c).filter(function (k) { return c[k].length >= n; }).map(function (k) { return [+k, c[k]]; }).sort(function (a, b) { return b[1].length - a[1].length; }); }
  function adlar(l) { var a = l.map(function (i) { return G[i][1]; }); return a.length > 1 ? a.slice(0, -1).join(", ") + " ve " + a[a.length - 1] : a[0]; }
  var son = "";
  function goster(p, s, yer) {
    var tz = yer ? yer.tz : TR, n = new Date(Date.UTC(p[0], p[1] - 1, p[2] + 1)), t0 = H.yerelUTC(p[0], p[1], p[2], 0, 0, tz), t1 = H.yerelUTC(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate(), 0, 0, tz) - 1000;
    var t = s ? H.yerelUTC(p[0], p[1], p[2], +s.slice(0, 2), +s.slice(3), tz) : (t0 + t1) / 2;
    var L = G.map(function (g) { return H.boylam(g[0], t); }), B = L.map(function (x) { return Math.floor(x / 30); }), st = say(B, 3), o = "", not = "";
    if (!s) { // saat yoksa gün içinde burç değiştirenler
      var d = G.map(function (g, i) { var a = Math.floor(H.boylam(g[0], t0) / 30), z = Math.floor(H.boylam(g[0], t1) / 30); return a !== z ? g[1] + " o gün " + BN[a] + " burcundan " + BN[z] + " burcuna geçti" : ""; }).filter(Boolean);
      if (d.length) not = '<div class="yy-kutu"><b>Saatini yazarsan kesinleşir</b><p>' + d.join(", ") + ". Buradaki sayım günün ortasına göredir.</p></div>";
    }
    if (st.length) {
      var a = st[0]; son = BN[a[0]] + " stelyumum var, " + a[1].length + " gezegen";
      o = '<div class="yk-bas"><span class="yk-gl" aria-hidden="true">' + GL[a[0]] + VS + '</span><div><div class="yk-et">Stelyumun</div><div class="yk-ad">' + BN[a[0]] + '</div><div class="yk-dr">' + a[1].length + " gezegen: " + adlar(a[1]) + "</div></div></div>" +
        '<p class="yk-kisa">' + H.esc(oku("#stelyum-" + SL[a[0]] + " p")) + ' <a href="#stelyum-' + SL[a[0]] + '">Devamını oku</a></p><p class="yk-saat">' + (ORAN[a[1].length] || "") + (a[1].length === 3 ? " Bazı astrologlar stelyum için dört gezegen arar." : "") + "</p>";
      st.slice(1).forEach(function (x) { o += '<div class="yy-kutu"><b>' + GL[x[0]] + VS + " İkinci stelyumun " + BN[x[0]] + ": " + adlar(x[1]) + "</b><p>" + H.esc(oku("#stelyum-" + SL[x[0]] + " p")) + ' <a href="#stelyum-' + SL[x[0]] + '">Devamı</a></p></div>'; });
      if (B[0] !== a[0]) o += '<div class="yy-kutu"><b>Güneş burcun ' + BN[B[0]] + ", kalabalık " + BN[a[0]] + " tarafında</b><p>Kendi burcunun yorumlarında kendini tam bulamıyorsan sebebi bu olabilir. " + BN[a[0]] + " yorumunu da oku, tanıdık gelecek.</p></div>";
    } else {
      var en = Math.max.apply(null, BN.map(function (_, i) { return B.filter(function (x) { return x === i; }).length; })); son = "Haritamda stelyum yok, gezegenlerim dağılmış";
      o = '<div class="yk-bas"><span class="yk-gl" aria-hidden="true">✦</span><div><div class="yk-et">Burç stelyumun yok</div><div class="yk-ad yk-ad2">Gezegenlerin dağılmış</div><div class="yk-dr">Bir burçta en çok ' + en + " gezegenin var</div></div></div>" +
        '<p class="yk-kisa">Hayatın tek bir konunun etrafında dönmez. Farklı insanlarla, farklı işlerle rahat edersin; seni tek kelimeyle anlatmak zordur. 1950 ile 2026 arasında her üç günden birinde gökyüzü böyle dağınıktı.</p>';
    }
    // dağılım şeridi
    o += '<div class="st-ser" role="img" aria-label="Gezegenlerinin burçlara dağılımı">' + BN.map(function (b, i) { var x = B.map(function (v, k) { return v === i ? k : -1; }).filter(function (k) { return k >= 0; }); return '<div class="' + (x.length > 2 ? "dolu" : x.length ? "" : "bos") + '"><b aria-hidden="true">' + GL[i] + VS + "</b><small>" + b + '</small><span>' + x.map(function (k) { return '<i>' + G[k][1] + "</i>"; }).join("") + "</span></div>"; }).join("") + "</div>";
    if (s && yer) {
      var c = H.evUclari(t, yer.lat, yer.lon);
      if (c) {
        var E = L.map(function (l) { return H.evBul(l, c); }), se = say(E, 3);
        o += '<div class="yy-kutu"><b>' + (se.length ? "Ev stelyumun: " + se.map(function (x) { return x[0] + ". ev"; }).join(" ve ") : "Ev stelyumun yok") + "</b><p>" + (se.length ? se.map(function (x) { return x[0] + ". evde " + adlar(x[1]) + ". " + H.esc(oku('[data-ev="' + x[0] + '"]')); }).join(" ") : "Gezegenlerin evlere dağılmış; hayatının tek bir alanı ötekileri ezmez.") + "</p></div>";
      }
    } else o += '<p class="yk-saat">Doğum saatini ve şehrini de yazarsan gezegenlerin hangi evde toplandığını da gösteririz.</p>';
    o += not + '<details class="st-liste"><summary>On gezegenin tek tek yeri</summary><ul>' + G.map(function (g, i) { return "<li>" + g[2] + VS + " " + g[1] + "<span>" + BN[B[i]] + (i === 1 && !s ? "" : " " + H.derece(L[i])) + "</span></li>"; }).join("") + "</ul></details>" +
      '<div class="ay-kart" hidden></div><div class="yk-dug"><a class="yk-btn2" href="/dogum-haritasi-hesaplama">Bütün haritamı ücretsiz çıkar</a><button type="button" class="yk-btn3" data-paylas>Arkadaşına gönder</button></div>' +
      '<p class="yk-rap">Bu kalabalığın ilişkine, işine ve önündeki 12 aya etkisini sana özel okumak istersen: <a href="/dogum-haritasi-analizi">Doğum Haritası Analizi</a>, 20 sayfadan uzun PDF, 400 TL, tek seferlik.</p>';
    $(".yk-sonuc").innerHTML = o; var sb = st[0], NAD = { 4: "beş", 5: "25", 6: "160", 7: "2.600" };
    if (H.kart) H.kart($(".ay-kart"), "stelyum", sb ? { i: sb[0], g: B[0], a: B[1], t: t, kuc: sb[1].length + " gezegenim aynı burçta", soz: adlar(sb[1]) + ", hepsi bir arada", not: NAD[sb[1].length] ? ["bu, " + NAD[sb[1].length] + " haritadan birinde var"] : ["güneşim " + BN[B[0]]], soru: "sende stelyum var mı?", ad: son }
      : { i: B[0], g: B[1], t: t, kuc: "Gezegenlerim", buyuk: "dağılmış", soz: "beni tek kelimeyle anlatmak zor", not: ["güneşim " + BN[B[0]] + ", ayım " + BN[B[1]]], soru: "sende stelyum var mı?", ad: son });
  }
  var F = $("form");
  F.addEventListener("submit", function (e) {
    e.preventDefault(); msg("");
    var T = $(".yk-tarih").value, s = $(".yk-saati").value, Y = $(".yk-yer").value.trim();
    if (!/^\d{4}-\d\d-\d\d$/.test(T)) return msg("Doğum tarihini gün, ay, yıl olarak yaz.");
    s = /^\d\d:\d\d$/.test(s) ? s : "";
    var b = $("button[type=submit]"), eski = b.textContent; b.disabled = true; b.textContent = "Hesaplanıyor…";
    Promise.all([Y ? H.yerBul(Y) : 0, H.astro()]).then(function (v) {
      var yer = v[0];
      if (Y && !yer) return msg("Bu yeri bulamadık. Yazımını kontrol et ya da boş bırak; burç stelyumun yine çıkar.");
      if (yer && yer.hata) return msg("Şehir listesine ulaşılamadı. Şehri boş bırakıp deneyebilirsin.");
      if (yer && yer.belirsiz) return msg(yer.belirsiz);
      goster(T.split("-").map(Number), s, yer || null);
      var S = $(".yk-sonuc"); S.hidden = false; S.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      if (window.gtag) window.gtag("event", "stelyum_hesap", { saat: s ? "var" : "yok" });
    }).catch(function () { msg("Hesap yapılamadı. Sayfayı yenileyip bir daha dener misin?"); }).then(function () { b.disabled = false; b.textContent = eski; });
  });
  $(".yk-sonuc").addEventListener("click", function (e) {
    var b = e.target.closest("[data-paylas]"); if (!b) return;
    var u = "https://astroyuvam.com/stelyum-hesaplama", x = son + ". Seninki nerede?";
    if (navigator.share) navigator.share({ title: "Stelyum hesaplama", text: x, url: u }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(x + " " + u).then(function () { b.textContent = "Kopyalandı"; });
  });
  F.addEventListener("focusin", function () { H.trYukle(); H.astro().catch(function () {}); }, { once: true });
})();
