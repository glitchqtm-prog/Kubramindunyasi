/* yukselen.js — Astro Yuvam "Yükselen burç hesaplama"
   Hesap tarayıcıda yapılır (astronomy-engine + küresel trigonometri); doğum bilgisi hiçbir yere gönderilmez.
   Saat dilimi: tarayıcının IANA verisi (Türkiye'nin eski yaz saatleri dahil). Swiss Ephemeris ile karşılaştırıldı. */
(function () {
  "use strict";
  if (window.__yuk) return; window.__yuk = 1;
  var K = document.querySelector("[data-yukselen]");
  var VS = "\uFE0E", R = Math.PI / 180;
  var BN = ["Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak", "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"];
  var DE = ["Koç'ta", "Boğa'da", "İkizler'de", "Yengeç'te", "Aslan'da", "Başak'ta", "Terazi'de", "Akrep'te", "Yay'da", "Oğlak'ta", "Kova'da", "Balık'ta"];
  var SL = ["koc", "boga", "ikizler", "yengec", "aslan", "basak", "terazi", "akrep", "yay", "oglak", "kova", "balik"];
  var GL = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
  var YON = [["Mars", "Mars"], ["Venüs", "Venus"], ["Merkür", "Mercury"], ["Ay", "Moon"], ["Güneş", "Sun"], ["Merkür", "Mercury"], ["Venüs", "Venus"], ["Mars", "Mars"], ["Jüpiter", "Jupiter"], ["Satürn", "Saturn"], ["Satürn", "Saturn"], ["Jüpiter", "Jupiter"]];
  var YONEK = { "Mars": "Mars'ın", "Venüs": "Venüs'ün", "Merkür": "Merkür'ün", "Ay": "Ay'ın", "Güneş": "Güneş'in", "Jüpiter": "Jüpiter'in", "Satürn": "Satürn'ün" };
  function norm(x) { return ((x % 360) + 360) % 360; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function sade(x) { return String(x || "").toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim(); }
  function $(s, k) { return (k || K).querySelector(s); }
  function derece(l) { var x = norm(l) % 30, d = Math.floor(x), m = Math.floor((x - d) * 60); return d + "°" + pad(m) + "′"; }

  /* ---------- saat dilimi ---------- */
  /* Tarayıcıların saat verisi bu yerlerin 1970 öncesini komşu ülkeyle birleştiriyor; gerçek geçişler burada (dakika, 36 tabanında fark _ UTC farkı; kaynak: IANA tzdb). Son madde tablonun bittiği an. */
  var ESKI = {"Europe/Oslo":"-a0qo0_60 teso_120 p3h0_60 4jc0_120 5u00_60 5m80_120 5m80_60 5m80_120 5m80_60 47mw0_120 5u00_60 5m80_120 5m80_60 5m80_120 5m80_60 5m80_120 5m80_60 5m80_120 5m80_60 5m80_120 5u00_60 6p40_120 4jc0_60 17ac_0","Europe/Stockholm":"-a0qo0_60 3po80_0","Europe/Copenhagen":"-a0qo0_60 qp2c_120 rt7c_60 4jc0_120 5u00_60 5m80_120 5m80_60 5m80_120 4600_60 7zs0_120 3so0_60 7k80_120 30w0_60 8fc0_120 2t40_60 e5yc_0","Europe/Amsterdam":"-a0qo0_20 44ys_80 4bk0_20 6y00_80 4i80_20 6tgo_120 rs28_60 4jc0_120 5u00_60 5m80_120 5m80_60 5m80_120 55k0_60 d32c_0","Atlantic/Reykjavik":"-a0qo0_-60 exs0_0 5mbc_-60 3o9o_0 7ryc_-60 3o80_0 7k80_-60 3w00_0 74o0_-60 43s0_0 74o0_-60 43s0_0 74o0_-60 43s0_0 7cg0_-60 3w00_0 7cg0_-60 4yw0_0 69k0_-60 4yw0_0 69k0_-60 4yw0_0 6hc0_-60 4r40_0 69k0_-60 4yw0_0 6hc0_-60 4yw0_0 69k0_-60 4yw0_0 69k0_-60 4yw0_0 69k0_-60 4yw0_0 69k0_-60 4yw0_0 6hc0_-60 4yw0_0 69k0_-60 4yw0_0 69k0_-60 4yw0_0 69k0_-60 4yw0_0 69k0_-60 4yw0_0 69k0_-60 4yw0_0 6hc0_-60 4yw0_0 69k0_-60 4yw0_0 69k0_-60 4yw0_0 69k0_-60 4yw0_0 69k0_-60 4yw0_0 6hc0_-60 4yw0_0 178o_0","America/Nassau":"-a0qo0_-300 1cu0c_-240 u3ac_-300 yho_-240 7zqc_-300 5odlc_0"};
  function eskiOfset(tz, t) {
    var l = ESKI[tz], m = t / 6e4, a = 0, o = null, i, p; if (!l || t > 0) return null;
    if (typeof l === "string") l = ESKI[tz] = l.split(" ").map(function (x) { p = x.split("_"); a += parseInt(p[0], 36); return [a, +p[1]]; });
    if (m < l[0][0] || m >= l[l.length - 1][0]) return null;
    for (i = 0; i < l.length && l[i][0] <= m; i++) o = l[i][1];
    return o;
  }
  function ofset(tz, t) {
    var e = eskiOfset(tz, t); if (e !== null) return e;
    var f = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }), p = {};
    f.formatToParts(new Date(t)).forEach(function (x) { p[x.type] = x.value; });
    return Math.round((Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second) - t) / 6e4);
  }
  function yerelUTC(y, m, d, h, mi, tz) {
    var g = Date.UTC(y, m - 1, d, h, mi), o = ofset(tz, g), t = g - o * 6e4, o2 = ofset(tz, t);
    if (o2 !== o) t = g - o2 * 6e4;
    return t;
  }
  function saatYaz(t, tz) { var x = new Date(t + ofset(tz, t) * 6e4); return pad(x.getUTCHours()) + ":" + pad(x.getUTCMinutes()); }
  function gunFark(t, tz, y, m, d) { var x = new Date(t + ofset(tz, t) * 6e4); return Math.round((Date.UTC(x.getUTCFullYear(), x.getUTCMonth(), x.getUTCDate()) - Date.UTC(y, m - 1, d)) / 864e5); }

  /* ---------- konum: Türkiye elde hazır, yurt dışı arama servisinden ---------- */
  var trYer = null, onb = {};
  function trYukle() {
    if (!trYer) trYer = fetch("/tr-yerler.json").then(function (r) { return r.json(); }).then(function (j) {
      var il = {}, ilce = {};
      Object.keys(j).forEach(function (a) { il[sade(a)] = a; Object.keys(j[a]).forEach(function (c) { if (c) (ilce[sade(c)] = ilce[sade(c)] || []).push([a, c]); }); });
      var tk = { urfa: "Şanlıurfa", antep: "Gaziantep", maras: "Kahramanmaraş", afyon: "Afyonkarahisar", icel: "Mersin", istambul: "İstanbul" }; Object.keys(tk).forEach(function (k) { il[k] = tk[k]; });
      return { j: j, il: il, ilce: ilce };
    }).catch(function () { trYer = null; return null; });
    return trYer;
  }
  function trBul(T, p) {
    var tr = function (x) { return x === "turkiye" || x === "turkey" || x === "tr"; }, yazdi = p.some(tr), k = p.filter(function (x) { return !tr(x); }), i, c;
    function ver(a, c) { var y = T.j[a][c || ""]; return { ad: (c ? c + ", " : "") + a, lat: y[0], lon: y[1], tz: "Europe/Istanbul" }; }
    if (!k.length) return null;
    for (i = 0; i < k.length && !T.il[k[i]]; i++);
    if (i < k.length) {
      var a = T.il[k[i]];
      for (var n = 0; n < k.length; n++) if (n !== i) { c = (T.ilce[k[n]] || []).filter(function (x) { return x[0] === a; })[0]; if (c) return ver(a, c[1]); }
      return k.length === 1 || yazdi || i > 0 ? ver(a) : null;
    }
    c = T.ilce[k[0]]; if (!c || (k.length > 1 && !yazdi)) return null;
    if (c.length === 1) return ver(c[0][0], c[0][1]);
    return { belirsiz: "“" + c[0][1] + "” birden fazla ilde var (" + c.map(function (x) { return x[0]; }).join(", ") + "). İlini de yaz: “" + c[0][1] + ", " + c[0][0] + "” gibi." };
  }
  function yerBul(txt) {
    var parca = String(txt || "").replace(/[\/|;·•()]+|\s+[-–—]\s+/g, ",").split(",").map(function (x) { return x.trim().replace(/\s+(merkez|merkezi|ili|ilçesi)$/i, ""); }).filter(function (x) { return x && !/^merkez$/i.test(x); });
    if (!parca.length) return Promise.resolve(null);
    var key = parca.join("|").toLocaleLowerCase("tr"), p = parca.map(sade);
    if (onb[key]) return onb[key];
    function servis() {
      return fetch("https://astro-rapor.onrender.com/api/yer?name=" + encodeURIComponent(parca[0]) + "&count=30&language=tr&format=json").then(function (r) { return r.json(); }).then(function (j) {
        var KIS = { abd: "amerika birlesik devletleri", usa: "amerika birlesik devletleri", us: "amerika birlesik devletleri", amerika: "amerika birlesik devletleri", ingiltere: "birlesik krallik", england: "birlesik krallik", uk: "birlesik krallik", iskocya: "birlesik krallik", kktc: "kibris" }, ek = p.slice(1).map(function (x) { return KIS[x] || x; }), en = null, puan = 0, ing = null; try { ing = new Intl.DisplayNames(["en"], { type: "region" }); } catch (e) {}
        (j && j.results || []).forEach(function (r) {
          if (r.latitude == null || !r.timezone || (r.feature_code && !/^PPL/.test(r.feature_code))) return;
          var ad = sade(r.name), u = ad === p[0] || ad.indexOf(p[0] + " ") === 0, c = [r.country, r.admin1, r.admin2, r.country_code, ing && r.country_code ? ing.of(r.country_code) : ""].map(sade), e = ek.filter(function (x) { return c.indexOf(x) >= 0; }).length;
          if ((!u && (r.population || 0) < 50000) || (!u && !e && ek.length) || (ek.length && !e)) return;
          var q = e * 3 + (u ? 1 : 0) + 0.04 * Math.log((r.population || 0) + 1);
          if (q > puan) { puan = q; en = r; }
        });
        return en && { ad: [en.name, en.country || ""].filter(Boolean).join(", "), lat: en.latitude, lon: en.longitude, tz: en.timezone };
      }).catch(function () { return { hata: 1 }; });
    }
    onb[key] = trYukle().then(function (T) { return (T && (trBul(T, p) || (p.length === 1 && p[0].indexOf(" ") > 0 ? trBul(T, p[0].split(" ")) : null))) || servis(); }).then(function (y) { if (!y || y.hata) delete onb[key]; return y; });
    return onb[key];
  }

  /* ---------- gökyüzü ---------- */
  var astroP = null;
  function astro() {
    if (window.Astronomy) return Promise.resolve();
    if (!astroP) astroP = new Promise(function (ok, no) { var s = document.createElement("script"); s.src = "/astronomy.browser.min.js"; s.async = true; s.onload = ok; s.onerror = function () { astroP = null; no(new Error("yukleme")); }; document.head.appendChild(s); });
    return astroP;
  }
  function egim(t) { var T = (t / 864e5 + 2440587.5 - 2451545) / 36525, O = (125.04452 - 1934.136261 * T) * R, L = (280.4665 + 36000.7698 * T) * R; return 23.4392911 - 0.0130042 * T + (9.2 * Math.cos(O) + 0.57 * Math.cos(2 * L)) / 3600; }
  function yukselen(t, lat, lon) {
    var r = (window.Astronomy.SiderealTime(new Date(t)) * 15 + lon) * R, e = egim(t) * R;
    return norm(Math.atan2(Math.cos(r), -(Math.sin(r) * Math.cos(e) + Math.tan(lat * R) * Math.sin(e))) / R);
  }
  function boylam(ad, t) {
    var A = window.Astronomy, d = new Date(t);
    if (ad === "Sun") return norm(A.SunPosition(d).elon);
    if (ad === "Moon") return norm(A.EclipticGeoMoon(d).lon);
    var v = A.RotateVector(A.Rotation_EQJ_ECT(d), A.GeoVector(A.Body[ad], d, true));
    return norm(Math.atan2(v.y, v.x) / R);
  }
  // Yükselenin burç değiştirdiği an: t'den ileri (yon=1) ya da geri (yon=-1), saniye hassasiyetinde
  function sinir(t, lat, lon, yon) {
    var s0 = Math.floor(yukselen(t, lat, lon) / 30), a = t, b = t, n = 0;
    do { a = b; b += yon * 3e5; } while (Math.floor(yukselen(b, lat, lon) / 30) === s0 && ++n < 200);
    if (n >= 200) return null;
    while (Math.abs(b - a) > 1000) { var m = (a + b) / 2; if (Math.floor(yukselen(m, lat, lon) / 30) === s0) a = m; else b = m; }
    return b;
  }
  function gunListesi(y, m, d, yer) {
    var t0 = yerelUTC(y, m, d, 0, 0, yer.tz), n = new Date(Date.UTC(y, m - 1, d + 1)), t1 = yerelUTC(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate(), 0, 0, yer.tz), l = [], t = t0;
    while (t < t1 && l.length < 16) { var b = Math.floor(yukselen(t + 1500, yer.lat, yer.lon) / 30), s = sinir(t + 1500, yer.lat, yer.lon, 1); if (!s) break; l.push({ b: b, a: t, z: Math.min(s, t1) }); t = s; }
    return l;
  }

  // Placidus ev uçları [1..12] (derece). Kutup dairesi ötesinde null.
  function evUclari(t, lat, lon) {
    var ra = norm(window.Astronomy.SiderealTime(new Date(t)) * 15 + lon), e = egim(t) * R, f = lat * R, asc = yukselen(t, lat, lon), mc = norm(Math.atan2(Math.sin(ra * R), Math.cos(ra * R) * Math.cos(e)) / R), c = [];
    if (Math.abs(lat) > 66) return null;
    function lonRA(a) { return norm(Math.atan2(Math.sin(a * R), Math.cos(a * R) * Math.cos(e)) / R); }
    function ara(ofs, oran, gece) { // yarım gün yayının oranına göre yineleme
      var a = norm(ra + ofs), l, d, ad, k;
      for (k = 0; k < 40; k++) {
        l = lonRA(a); d = Math.asin(Math.sin(e) * Math.sin(l * R)); ad = Math.asin(Math.max(-1, Math.min(1, Math.tan(f) * Math.tan(d)))) / R;
        var y = gece ? norm(ra + 180 - oran * (90 - ad)) : norm(ra + oran * (90 + ad)), fark = Math.abs(((y - a + 540) % 360) - 180); a = y; if (fark < 1e-6) break;
      }
      return lonRA(a);
    }
    c[1] = asc; c[10] = mc; c[11] = ara(30, 1 / 3); c[12] = ara(60, 2 / 3); c[2] = ara(120, 2 / 3, 1); c[3] = ara(150, 1 / 3, 1);
    [[4, 10], [5, 11], [6, 12], [7, 1], [8, 2], [9, 3]].forEach(function (x) { c[x[0]] = norm(c[x[1]] + 180); });
    return c;
  }
  function evBul(l, c) { for (var i = 1; i <= 12; i++) { var a = c[i], b = c[i % 12 + 1]; if (norm(l - a) < norm(b - a)) return i; } return 12; }

  /* Paylaşım kartı (/nadir-kart/kart.js): kap = boş kutu, tur = araç adı, v = kart bilgisi; v.t verilirse halkaya o andaki on gezegen konur */
  var GZ = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"];
  function kartBetik() { return window.AYKART ? Promise.resolve() : kartBetik.p || (kartBetik.p = new Promise(function (ok, no) { var e = document.createElement("script"); e.src = "/nadir-kart/kart.js?v=7"; e.onload = ok; e.onerror = function () { kartBetik.p = null; no(); }; document.head.appendChild(e); })); }
  function kartKoy(kap, tur, v) {
    if (!kap) return; if (v.t != null) try { v.der = GZ.map(function (g) { return boylam(g, v.t); }); } catch (e) {}
    kartBetik().then(function () { return window.AYKART.yerlestir(kap, window.AYKART.arac(tur, v, "/nadir-kart/"), v.ad || "Paylaşım kartı", "astroyuvam-" + tur + ".jpg", tur + "_kart"); }).catch(function () {});
  }

  // Aynı hesabı kullanan öteki sayfalar için (ör. Ay burcu hesaplama)
  window.AyHesap = { yukselen: yukselen, sinir: sinir, gunListesi: gunListesi, evUclari: evUclari, evBul: evBul, norm: norm, pad: pad, esc: esc, ofset: ofset, yerelUTC: yerelUTC, saatYaz: saatYaz, astro: astro, boylam: boylam, yerBul: yerBul, trYukle: trYukle, derece: derece, kart: kartKoy, kartBetik: kartBetik };
  if (!K) return;

  /* ---------- görünüm ---------- */
  var F = $("form"), S = $(".yk-sonuc"), M = $(".yk-msg"), sonSonuc = null;
  function metin(i) { var e = document.getElementById("yukselen-" + SL[i]); return e ? e.querySelector("p").textContent : ""; }
  function dkYaz(ms) { var dk = Math.max(0, Math.round(ms / 6e4)), s = Math.floor(dk / 60); return s ? s + " saat" + (dk % 60 ? " " + (dk % 60) + " dakika" : "") : dk < 1 ? "1 dakikadan az" : dk + " dakika"; }
  function kart(ust, gl, ad, alt, href) { return '<a class="yk-uc" href="' + href + '"><i>' + ust + '</i><b><span aria-hidden="true">' + gl + VS + "</span>" + ad + "</b><small>" + alt + "</small></a>"; }
  function goster(y, m, d, h, mi, yer) {
    var t = yerelUTC(y, m, d, h, mi, yer.tz), a = yukselen(t, yer.lat, yer.lon), i = Math.floor(a / 30), once = sinir(t, yer.lat, yer.lon, -1), sonra = sinir(t, yer.lat, yer.lon, 1);
    var g = boylam("Sun", t), ay = boylam("Moon", t), yn = YON[i], yl = boylam(yn[1], t), of = ofset(yer.tz, t), h2 = "";
    var bas = once ? t - once : 9e9, son = sonra ? sonra - t : 9e9, yakin = Math.min(bas, son), io = (i + 11) % 12, is = (i + 1) % 12;
    if (once && sonra) { // yüksek enlemlerde burç atlanabilir: komşuyu hesapla
      io = Math.floor(yukselen(once - 3e4, yer.lat, yer.lon) / 30); is = Math.floor(yukselen(sonra + 3e4, yer.lat, yer.lon) / 30);
      var yz = 100 * bas / (sonra - once);
      h2 = '<div class="yk-serit"><div class="yk-serit-b">Doğum saatin ne kadar emin?</div><div class="yk-yol" role="img" aria-label="' + BN[i] + " " + saatYaz(once, yer.tz) + " ile " + saatYaz(sonra, yer.tz) + ' arasında yükseliyordu"><span class="yk-nk" style="left:' + yz.toFixed(1) + '%"></span></div>' +
        '<div class="yk-uclar"><span>' + saatYaz(once, yer.tz) + "<br><small>" + BN[io] + " bitti</small></span><span>" + saatYaz(sonra, yer.tz) + "<br><small>" + BN[is] + " başladı</small></span></div><p>" +
        (yakin < 6e5 ? "Sınıra çok yakınsın. Saatin " + dkYaz(yakin) + (bas < son ? " daha erken olsaydı yükselenin <a href=\"#yukselen-" + SL[io] + '">' + BN[io] : " daha geç olsaydı yükselenin <a href=\"#yukselen-" + SL[is] + '">' + BN[is]) + "</a> çıkardı. Hastane kayıtlarında saat çoğu zaman yuvarlanır; ikisini de oku, hangisi sana benziyor bak."
          : yakin < 18e5 ? "Sınıra " + dkYaz(yakin) + " var. Saatin yarım saat oynasa <a href=\"#yukselen-" + SL[bas < son ? io : is] + '">' + BN[bas < son ? io : is] + "</a> çıkardı, ona da göz at."
          : "Rahat ol: saatin " + dkYaz(yakin) + " bile şaşsa yükselenin " + BN[i] + " kalır.") + "</p></div>";
    }
    S.innerHTML = '<div class="yk-bas"><span class="yk-gl" aria-hidden="true">' + GL[i] + VS + '</span><div><div class="yk-et">Yükselen burcun</div><div class="yk-ad">' + BN[i] + '</div><div class="yk-dr">' + BN[i] + " " + derece(a) + " · " + esc(yer.ad) + "</div></div></div>" +
      '<p class="yk-kisa">' + esc(metin(i)) + ' <a href="#yukselen-' + SL[i] + '">Devamını oku</a></p>' + h2 +
      '<div class="yk-ucler">' + kart("Güneş", GL[Math.floor(g / 30)], BN[Math.floor(g / 30)], "özün, kimliğin", "/" + SL[Math.floor(g / 30)] + "-burcu") + kart("Ay", GL[Math.floor(ay / 30)], BN[Math.floor(ay / 30)], "iç dünyan", "/ay-burcu-hesaplama") + kart("Yükselen", GL[i], BN[i], "dışarıdan görünen yanın", "#yukselen-" + SL[i]) + "</div>" +
      '<p class="yk-yon"><b>Haritanın yöneticisi ' + yn[0] + ", " + DE[Math.floor(yl / 30)] + ".</b> " + BN[i] + " yükselenlerin haritasını " + yn[0] + " yönetir; " + YONEK[yn[0]] + " bulunduğu burç, bu yanını nasıl yaşadığını renklendirir.</p>" +
      '<p class="yk-saat">Hesapta kullanılan saat: ' + pad(h) + ":" + pad(mi) + ", UTC" + (of < 0 ? "−" : "+") + Math.floor(Math.abs(of) / 60) + (of % 60 ? ":" + pad(Math.abs(of) % 60) : "") + (yer.tz === "Europe/Istanbul" ? (of === 180 ? (t >= Date.UTC(2016, 2, 27, 1) ? " (Türkiye'nin bugünkü saati)" : t >= Date.UTC(1978, 3, 2) && t < Date.UTC(1984, 10, 1) && (m > 10 || m < 4) ? " (o yıllarda Türkiye kışın da bir saat ileriydi)" : " (o gün Türkiye'de yaz saati vardı)") : of === 240 ? " (1983 yazındaki çift yaz saati)" : " (kış saati)") : "") + ".</p>" +
      '<div class="ay-kart" hidden></div><div class="yk-dug"><a class="yk-btn2" href="/dogum-haritasi-hesaplama">Bütün haritamı ücretsiz çıkar</a><button type="button" class="yk-btn3" data-paylas>Arkadaşına gönder</button></div>' +
      '<p class="yk-rap">Evlerin, ilişkilerin ve önündeki 12 ay da sana özel yazılsın istersen: <a href="/dogum-haritasi-analizi">Doğum Haritası Analizi</a>, 20 sayfadan uzun, tek seferlik.</p>';
    sonSonuc = i; var gi = Math.floor(g / 30), ai = Math.floor(ay / 30);
    kartKoy($(".ay-kart"), "yukselen", { i: i, g: gi, a: ai, t: t, as: a, not: ["güneşim " + BN[gi] + ", ayım " + BN[ai]], ad: "Yükselenim " + BN[i] });
  }
  var DILIM = [["Gece yarısından sabaha karşı", 0, 6], ["Sabah", 6, 12], ["Öğleden sonra", 12, 18], ["Akşam ve gece", 18, 24]];
  function listele(y, m, d, yer) {
    var l = gunListesi(y, m, d, yer), g = Math.floor(boylam("Sun", yerelUTC(y, m, d, 12, 0, yer.tz)) / 30);
    S.innerHTML = '<div class="yk-et">Saatini bilmiyorsan</div><div class="yk-ad yk-ad2">O gün ' + esc(yer.ad) + ' üzerinde yükselen burçlar</div><p class="yk-kisa">Annene ya da bir büyüğüne “sabah mıydı, akşam mıydı” diye sorman bile listeyi üçe dörde indirir. Aralığını bul, adaylarını oku, hangisi sana benziyor bak.</p>' +
      DILIM.map(function (D) {
        var x = l.filter(function (o) { if (o.z - o.a < 18e4) return false; var s = saatYaz(o.a, yer.tz), a = +s.slice(0, 2) + s.slice(3) / 60, z = a + (o.z - o.a) / 36e5; return a < D[2] - 0.02 && z > D[1] + 0.02; });
        return '<div class="yk-dl"><b>' + D[0] + "</b>" + x.map(function (o) { return '<a href="#yukselen-' + SL[o.b] + '"><span aria-hidden="true">' + GL[o.b] + VS + "</span>" + BN[o.b] + "<small>" + saatYaz(o.a, yer.tz) + "–" + (gunFark(o.z, yer.tz, y, m, d) ? "24:00" : saatYaz(o.z, yer.tz)) + "</small></a>"; }).join("") + "</div>";
      }).join("") + '<p class="yk-saat">Güneş burcun ' + BN[g] + '. Saatini öğrenmek için: <a href="/dogum-saati-nasil-ogrenilir">doğum saatimi nasıl öğrenirim?</a></p>';
    sonSonuc = null;
  }
  function msg(x) { M.textContent = x || ""; M.hidden = !x; }
  F.addEventListener("submit", function (e) {
    e.preventDefault(); msg("");
    var T = $(".yk-tarih").value, H = $(".yk-saati").value, yok = $(".yk-yok").checked, Y = $(".yk-yer").value.trim();
    if (!/^\d{4}-\d\d-\d\d$/.test(T)) return msg("Doğum tarihini gün, ay, yıl olarak yaz.");
    if (!yok && !/^\d\d:\d\d$/.test(H)) return msg("Doğum saatini yaz ya da “Saatimi bilmiyorum”u işaretle.");
    if (!Y) return msg("Doğduğun şehri yaz.");
    var b = $("button[type=submit]"), eski = b.textContent; b.disabled = true; b.textContent = "Hesaplanıyor…";
    Promise.all([yerBul(Y), astro()]).then(function (v) {
      var yer = v[0], p = T.split("-").map(Number);
      if (!yer) return msg("Bu yeri bulamadık. Yazımını kontrol et ya da bağlı olduğu ili yaz.");
      if (yer.hata) return msg("Şehir listesine ulaşılamadı. İnternetini kontrol edip bir daha dene.");
      if (yer.belirsiz) return msg(yer.belirsiz);
      if (Math.abs(yer.lat) > 66) return msg("Kutup dairesinin ötesinde yükselen bu yöntemle hesaplanamıyor.");
      if (yok) listele(p[0], p[1], p[2], yer); else goster(p[0], p[1], p[2], +H.slice(0, 2), +H.slice(3), yer);
      S.hidden = false; S.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      if (window.gtag) window.gtag("event", "yukselen_hesap", { saat: yok ? "yok" : "var" });
    }).catch(function () { msg("Hesap yapılamadı. Sayfayı yenileyip bir daha dener misin?"); }).then(function () { b.disabled = false; b.textContent = eski; });
  });
  $(".yk-yok").addEventListener("change", function () { $(".yk-saati").disabled = this.checked; });
  S.addEventListener("click", function (e) {
    var b = e.target.closest("[data-paylas]"); if (!b) return;
    var u = "https://astroyuvam.com/yukselen-burc-hesaplama", x = "Yükselenim " + BN[sonSonuc] + " çıktı. Seninki ne?";
    if (navigator.share) navigator.share({ title: "Yükselen burç hesaplama", text: x, url: u }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(x + " " + u).then(function () { b.textContent = "Kopyalandı"; });
  });
  F.addEventListener("focusin", function () { trYukle(); astro().catch(function () {}); }, { once: true });
  window.__yukTest = { yukselen: yukselen, yerelUTC: yerelUTC, sinir: sinir, gunListesi: gunListesi, boylam: boylam, astro: astro, yerBul: yerBul };
})();
