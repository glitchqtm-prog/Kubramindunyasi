/* ay-burcu.js — Astro Yuvam "Ay burcu hesaplama"
   Hesap tarayıcıda yapılır (yukselen.js'teki ortak hesap: astronomy-engine + IANA saat dilimleri). Doğum bilgisi hiçbir yere gönderilmez.
   Metinler sayfadan okunur (#ay-<burç>, #uyum-<0-6>, #evre-<0-7>); iki yerde tutulmaz. */
(function () {
  "use strict";
  var K = document.querySelector("[data-ayburcu]"), H = window.AyHesap; if (!K || !H) return;
  var VS = "\uFE0E", TR = "Europe/Istanbul", SA = 36e5, GUN = 864e5;
  var BN = ["Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak", "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"];
  var DE = ["Koç'ta", "Boğa'da", "İkizler'de", "Yengeç'te", "Aslan'da", "Başak'ta", "Terazi'de", "Akrep'te", "Yay'da", "Oğlak'ta", "Kova'da", "Balık'ta"];
  var DAN = ["Koç'tan", "Boğa'dan", "İkizler'den", "Yengeç'ten", "Aslan'dan", "Başak'tan", "Terazi'den", "Akrep'ten", "Yay'dan", "Oğlak'tan", "Kova'dan", "Balık'tan"];
  var YE = ["Koç'a", "Boğa'ya", "İkizler'e", "Yengeç'e", "Aslan'a", "Başak'a", "Terazi'ye", "Akrep'e", "Yay'a", "Oğlak'a", "Kova'ya", "Balık'a"];
  var SL = ["koc", "boga", "ikizler", "yengec", "aslan", "basak", "terazi", "akrep", "yay", "oglak", "kova", "balik"];
  var GL = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
  var AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"], GN = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  var EV = ["Yeni Ay", "Büyüyen Hilal", "İlk Dördün", "Şişkin Ay", "Dolunay", "Şişkin Ay (küçülen)", "Son Dördün", "Küçülen Hilal"];
  function $(s) { return K.querySelector(s); }
  function burc(ad, t) { return Math.floor(H.boylam(ad, t) / 30); }
  // Ay'ın burç değiştirdiği an (yon 1 ileri, -1 geri)
  function sinir(t, yon) {
    var s0 = burc("Moon", t), a = t, b = t;
    do { a = b; b += yon * 3 * SA; } while (burc("Moon", b) === s0);
    while (Math.abs(b - a) > 1000) { var m = (a + b) / 2; if (burc("Moon", m) === s0) a = m; else b = m; }
    return b;
  }
  function yerel(t, tz) { return new Date(t + H.ofset(tz, t) * 6e4); }
  function gunAy(t, tz) { var x = yerel(t, tz); return x.getUTCDate() + " " + AY[x.getUTCMonth()]; }
  function tamAn(t, tz) { return gunAy(t, tz) + " " + H.saatYaz(t, tz); }
  function dkYaz(ms) { var dk = Math.max(1, Math.round(ms / 6e4)), s = Math.floor(dk / 60); return s ? s + " saat" + (dk % 60 ? " " + (dk % 60) + " dakika" : "") : dk + " dakika"; }
  function oku(id) { var e = document.getElementById(id); e = e && e.querySelector("p"); return e ? e.textContent : ""; }
  // Bir doğum bilgisinin Ay'ı: [{b, a?, z?}] — saat yoksa gün içindeki bütün adaylar
  function bul(T, S, tz) {
    var p = T.split("-").map(Number), o = { p: p, tz: tz };
    if (S) { o.t = H.yerelUTC(p[0], p[1], p[2], +S.slice(0, 2), +S.slice(3), tz); o.b = [burc("Moon", o.t)]; return o; }
    var n = new Date(Date.UTC(p[0], p[1] - 1, p[2] + 1)), t0 = H.yerelUTC(p[0], p[1], p[2], 0, 0, tz), t1 = H.yerelUTC(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate(), 0, 0, tz);
    o.t = (t0 + t1) / 2; o.b = [burc("Moon", t0)]; var son = burc("Moon", t1 - 1000);
    if (son !== o.b[0]) { o.b.push(son); o.gecis = sinir(t0, 1); }
    return o;
  }
  /* Ay'ın o günkü görünüşü: dokunun üstüne karanlık kısım çizilir */
  function yuz(t, boy) {
    var f = H.norm(H.boylam("Moon", t) - H.boylam("Sun", t)), ayd = Math.round((1 - Math.cos(f * Math.PI / 180)) * 50), k = f > 180, g = k ? 360 - f : f, rx = Math.abs(Math.cos(g * Math.PI / 180)) * 50;
    var yol = "M50,0A50,50 0 0 0 50,100A" + rx.toFixed(2) + ",50 0 0 " + (g < 90 ? 0 : 1) + " 50,0Z", ev = Math.floor(H.norm(f + 22.5) / 45);
    return { ev: ev, ayd: ayd, svg: '<svg class="ab-ay" viewBox="0 0 100 100" width="' + boy + '" height="' + boy + '" role="img" aria-label="' + EV[ev] + ", yüzde " + ayd + ' aydınlık"><defs><clipPath id="abk"><circle cx="50" cy="50" r="49.6"/></clipPath><filter id="abb"><feGaussianBlur stdDeviation="1.1"/></filter></defs><g clip-path="url(#abk)"><image href="/ay-yuz.webp" width="100" height="100"/><path d="' + yol + '" fill="#05070f" fill-opacity=".93" filter="url(#abb)"' + (k ? ' transform="translate(100 0) scale(-1 1)"' : "") + '/></g><circle cx="50" cy="50" r="49.6" fill="none" stroke="#e7cf95" stroke-opacity=".28" stroke-width=".8"/></svg>' };
  }
  function kart(ust, i, alt, href) { return '<a class="yk-uc" href="' + href + '"><i>' + ust + '</i><b><span aria-hidden="true">' + GL[i] + VS + "</span>" + BN[i] + "</b><small>" + alt + "</small></a>"; }
  /* Ay'ın aynı burca gelecek ilk üç gelişi */
  function gelis(i, tz) {
    var t = Date.now(), l = [], a = burc("Moon", t) === i ? t : null, ilk = a !== null;
    if (ilk) { var z = sinir(t, 1); l.push({ simdi: 1, z: z }); t = z + 1e4; }
    for (var n = 0; l.length < 3 && n < 40; n++) { var x = sinir(t, 1); if (burc("Moon", x + 1e3) === i) { var y = sinir(x + 1e4, 1); l.push({ a: x, z: y }); t = y + 1e4; } else t = x + 1e4; }
    return l.map(function (o) {
      if (o.simdi) return "<li><b>Şu an</b> Ay senin burcunda, " + tamAn(o.z, tz) + " saatine kadar.</li>";
      var g = yerel(o.a, tz); return "<li><b>" + gunAy(o.a, tz) + " " + GN[g.getUTCDay()] + "</b> " + H.saatYaz(o.a, tz) + " <span>ile</span> <b>" + gunAy(o.z, tz) + " " + GN[yerel(o.z, tz).getUTCDay()] + "</b> " + H.saatYaz(o.z, tz) + "</li>";
    }).join("");
  }
  var F = $("form"), S = $(".yk-sonuc"), M = $(".yk-msg"), ben = null;
  function msg(x) { M.textContent = x || ""; M.hidden = !x; }
  function goster(o, saat, yerAd) {
    var i = o.b[0], iki = o.b.length > 1, y = yuz(o.t, 116), h = "", g0 = burc("Sun", o.t), tz = o.tz, btz = TR;
    try { btz = Intl.DateTimeFormat().resolvedOptions().timeZone || TR; } catch (e) {}
    ben = o;
    if (iki) {
      h = '<div class="yk-bas ab-bas">' + y.svg + '<div><div class="yk-et">O gün Ay burç değiştirdi</div><div class="yk-ad ab-ad2">' + BN[o.b[0]] + " ya da " + BN[o.b[1]] + '</div><div class="yk-dr">Geçiş saati ' + H.saatYaz(o.gecis, tz) + "</div></div></div>" +
        '<div class="ab-iki">' + o.b.map(function (b, n) { return '<div><div class="ab-iki-b"><span aria-hidden="true">' + GL[b] + VS + "</span><b>" + "Saat " + H.saatYaz(o.gecis, tz) + (n ? " sonrasında" : " öncesinde") + " doğduysan " + BN[b] + "</b></div><p>" + H.esc(oku("ay-" + SL[b])) + ' <a href="#ay-' + SL[b] + '">Devamı</a></p></div>'; }).join("") + "</div>" +
        '<p class="yk-saat">Saatini tam bilmene gerek yok, bu saatten önce mi sonra mı doğduğunu öğrenmen yeter. Annene “öğle yemeği yenmiş miydi, hava karanlık mıydı” diye sor. Bulamazsan ikisini de oku, birinde kendini tanırsın.</p>';
    } else {
      var once = sinir(o.t, -1), sonra = sinir(o.t, 1), bas = o.t - once, son = sonra - o.t, yk = Math.min(bas, son), not;
      if (!saat) not = "Saatine gerek yok: o gün Ay sabahtan geceye kadar " + DE[i] + (/a$/.test(DE[i]) ? "ydı." : "ydi.");
      else if (yk < 36e5) not = "Sınıra yakınsın. Ay senden " + dkYaz(yk) + (bas < son ? " önce " + DAN[(i + 11) % 12] + " çıkmıştı" : " sonra " + YE[(i + 1) % 12] + " geçti") + ". Doğum saatin yuvarlandıysa <a href=\"#ay-" + SL[bas < son ? (i + 11) % 12 : (i + 1) % 12] + "\">" + BN[bas < son ? (i + 11) % 12 : (i + 1) % 12] + " Ay'ını</a> da oku.";
      else not = "Rahat ol: saatin " + Math.floor(yk / 36e5) + " saat bile şaşsa Ay burcun " + BN[i] + " kalır.";
      h = '<div class="yk-bas ab-bas">' + y.svg + '<div><div class="yk-et">Ay burcun</div><div class="yk-ad">' + BN[i] + '</div><div class="yk-dr">' + (saat ? "Ay " + BN[i] + " " + H.derece(H.boylam("Moon", o.t)) + (yerAd ? " · " + H.esc(yerAd) : "") : "Doğum tarihin yetti") + "</div></div></div>" +
        '<p class="yk-kisa">' + H.esc(oku("ay-" + SL[i])) + ' <a href="#ay-' + SL[i] + '">Devamını oku</a></p>' +
        '<div class="yk-serit"><div class="yk-serit-b">Sonuç ne kadar emin?</div><p style="margin-top:4px">' + not + " Ay " + BN[i] + " burcuna " + tamAn(once, tz) + " saatinde girmiş, " + tamAn(sonra, tz) + " saatinde çıkmıştı.</p></div>";
    }
    var gun = new Date(Date.UTC(o.p[0], o.p[1] - 1, o.p[2])), gs = burc("Sun", saat ? o.t : H.yerelUTC(o.p[0], o.p[1], o.p[2], 0, 0, tz)), gz = saat ? gs : burc("Sun", H.yerelUTC(o.p[0], o.p[1], o.p[2], 23, 59, tz));
    h += '<div class="ab-evre"><b>Doğduğun gün Ay: ' + EV[y.ev] + "</b><span>Yüzde " + y.ayd + " aydınlıktı, günlerden " + GN[gun.getUTCDay()] + ".</span><p>" + H.esc(oku("evre-" + y.ev)) + "</p></div>" +
      '<div class="yk-ucler ab-uc">' + kart("Güneş", gz, gs === gz ? "olmak istediğin" : "o gün " + BN[gs] + " bitti", "/" + SL[gz] + "-burcu") + kart("Ay", i, iki ? "ya da " + BN[o.b[1]] : "ihtiyaç duyduğun", "#ay-" + SL[i]) + '<a class="yk-uc" href="/yukselen-burc-hesaplama"><i>Yükselen</i><b>?</b><small>onu da hesapla</small></a></div>';
    if (!iki) h += '<div class="ab-gel"><b>Ay senin burcuna ne zaman geliyor?</b><p>Yaklaşık 27 günde bir gökyüzündeki Ay, doğduğun günkü burcuna döner. Bu iki günde hislerin yüzeye yakındır; dinlenmek ve içini dökmek için iyi zamandır.</p><ul>' + gelis(i, btz) + '</ul><small>Saatler bulunduğun yerin saatine göredir.</small></div>';
    h += '<div class="ab-o"><b>Bir de onun Ay burcuna bak</b><p>Eşinin, annenin ya da arkadaşının doğum tarihini yaz, ikinizin Ay\'ını yan yana koyalım.</p><div class="ab-of"><label>Onun doğum tarihi<input type="date" class="ab-ot" data-dg min="1900-01-01" max="2030-12-31"></label><label>Saati (varsa)<input type="time" class="ab-os" data-dg></label><button type="button" class="yk-btn2 ab-ob">Yan yana koy</button></div><div class="ab-or" aria-live="polite" hidden></div></div>' +
      '<div class="ay-kart" hidden></div><div class="yk-dug"><a class="yk-btn2" href="/dogum-haritasi-hesaplama">Bütün haritamı ücretsiz çıkar</a><button type="button" class="yk-btn3" data-paylas>Arkadaşına gönder</button></div>' +
      '<p class="yk-rap">Bu ayın duygusal gidişatını sana özel okumak istersen: <a href="/lunar-return-analizi">Lunar Return raporu</a>, 12 sayfadan uzun PDF, 120 TL, tek seferlik.</p>';
    S.innerHTML = h;
    if (!iki && H.kart) H.kart($(".ay-kart"), "ay", { i: i, g: gz, t: o.t, not: ["güneşim " + BN[gz], "doğduğum gün Ay yüzde " + y.ayd + " aydınlıktı"], ad: "Ay burcum " + BN[i] });
  }
  function yanYana() {
    var T = $(".ab-ot").value, s = $(".ab-os").value, R = $(".ab-or"); R.hidden = false;
    if (!/^\d{4}-\d\d-\d\d$/.test(T)) { R.innerHTML = "<p>Onun doğum tarihini gün, ay, yıl olarak yaz.</p>"; return; }
    var o = bul(T, /^\d\d:\d\d$/.test(s) ? s : "", TR), son = [], g = {};
    ben.b.forEach(function (a) { o.b.forEach(function (c) { var u = Math.abs(a - c); u = u > 6 ? 12 - u : u; var k = a + "-" + c; if (!g[k]) { g[k] = 1; son.push('<div class="ab-es"><div class="ab-es-b"><span aria-hidden="true">' + GL[a] + VS + "</span>Senin Ay'ın " + BN[a] + " <i>·</i> <span aria-hidden=\"true\">" + GL[c] + VS + "</span>Onunki " + BN[c] + "</div><p>" + H.esc(oku("uyum-" + u)) + "</p></div>"); } }); });
    R.innerHTML = (o.b.length > 1 ? "<p>O gün Ay saat " + H.saatYaz(o.gecis, TR) + " civarında " + DAN[o.b[0]] + " " + YE[o.b[1]] + " geçmiş. Doğum saatini yazarsan tek sonuç çıkar.</p>" : "") + son.join("");
  }
  F.addEventListener("submit", function (e) {
    e.preventDefault(); msg("");
    var T = $(".yk-tarih").value, s = $(".yk-saati").value, Y = $(".yk-yer").value.trim();
    if (!/^\d{4}-\d\d-\d\d$/.test(T)) return msg("Doğum tarihini gün, ay, yıl olarak yaz.");
    s = /^\d\d:\d\d$/.test(s) ? s : "";
    var b = $("button[type=submit]"), eski = b.textContent; b.disabled = true; b.textContent = "Hesaplanıyor…";
    Promise.all([Y ? H.yerBul(Y) : { tz: TR, ad: "" }, H.astro()]).then(function (v) {
      var yer = v[0];
      if (!yer) return msg("Bu yeri bulamadık. Türkiye'de doğduysan boş bırak, yurt dışındaysa “Berlin, Almanya” gibi yaz.");
      if (yer.hata) return msg("Şehir listesine ulaşılamadı. İnternetini kontrol edip bir daha dene.");
      if (yer.belirsiz) yer = { tz: TR, ad: "" };
      goster(bul(T, s, yer.tz), !!s, yer.ad);
      S.hidden = false; S.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      if (window.gtag) window.gtag("event", "ay_burcu_hesap", { saat: s ? "var" : "yok" });
    }).catch(function () { msg("Hesap yapılamadı. Sayfayı yenileyip bir daha dener misin?"); }).then(function () { b.disabled = false; b.textContent = eski; });
  });
  S.addEventListener("click", function (e) {
    if (e.target.closest(".ab-ob")) return yanYana();
    var b = e.target.closest("[data-paylas]"); if (!b) return;
    var u = "https://astroyuvam.com/ay-burcu-hesaplama", x = "Ay burcum " + ben.b.map(function (i) { return BN[i]; }).join(" ya da ") + " çıktı. Seninki ne?";
    if (navigator.share) navigator.share({ title: "Ay burcu hesaplama", text: x, url: u }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(x + " " + u).then(function () { b.textContent = "Kopyalandı"; });
  });
  F.addEventListener("focusin", function () { H.astro().catch(function () {}); }, { once: true });
  /* ---------- aylık tablo ---------- */
  var TB = document.querySelector("[data-ay-tablo]");
  if (TB) {
    var yS = TB.querySelector(".ab-yil"), aS = TB.querySelector(".ab-ayi"), g = TB.querySelector("tbody"), bs = TB.querySelector("caption");
    var doldur = function () {
      H.astro().then(function () {
        var y = +yS.value, m = +aS.value, t0 = H.yerelUTC(y, m, 1, 0, 0, TR), t1 = H.yerelUTC(m === 12 ? y + 1 : y, m === 12 ? 1 : m + 1, 1, 0, 0, TR), t = t0, r = "", b = burc("Moon", t0 + 1000);
        r = "<tr><td>Ayın ilk günü</td><td>00:00</td><td>" + GL[b] + VS + " " + BN[b] + "</td></tr>";
        while ((t = sinir(t + 2000, 1)) < t1) { b = burc("Moon", t + 1000); r += "<tr><td>" + gunAy(t, TR) + " " + GN[yerel(t, TR).getUTCDay()] + "</td><td>" + H.saatYaz(t, TR) + "</td><td>" + GL[b] + VS + " " + BN[b] + "</td></tr>"; }
        g.innerHTML = r; bs.textContent = AY[m - 1] + " " + y + ": Ay hangi gün, saat kaçta, hangi burca geçiyor";
      }).catch(function () {});
    };
    yS.addEventListener("change", doldur); aS.addEventListener("change", doldur);
  }
  window.__abTest = { burc: burc, sinir: sinir, bul: bul, yuz: yuz };
})();
