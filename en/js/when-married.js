/* en/js/when-married.js: "When will I get married?" (English). The chart is calculated in the browser with yukselen.js; birth details aren't stored.
   Six kinds of signals are counted for every age from 18 to 60. Same method as evlilik-yasi.js. */
(function () {
  "use strict";
  var K = document.querySelector("[data-evyas]"), H = window.AyHesap; if (!K || !H) return;
  var GUN = 864e5, YIL = 365.2422 * GUN, API = "https://astro-rapor.onrender.com/api/", ILK = 18, SON = 60;
  var BN = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
  var AY = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var YON = ["Mars", "Venus", "Mercury", "Moon", "Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Saturn", "Jupiter"];
  var G = { Sun: "the Sun", Moon: "the Moon", Mercury: "Mercury", Venus: "Venus", Mars: "Mars", Jupiter: "Jupiter", Saturn: "Saturn" };
  /* [ağırlık, cümle] */
  var A = {
    JD: [3, "Jupiter crosses into your house of marriage"], JV: [1.5, "Jupiter passes over your natal Venus"], JR: [1.5, "Jupiter passes over {y}, the planet that describes your spouse"], JA: [1, "Jupiter reaches your rising sign and your circle gets bigger"],
    SD: [2, "Saturn enters your house of marriage and relationships turn serious"], SV: [1, "Saturn touches your natal Venus and you look for something that lasts"], SR: [1, "Saturn touches {y}, the planet that describes your spouse"],
    P7: [1.5, "It’s your 7th house year, when relationships get their turn once every 12 years"], PR: [1.5, "The planet that rules this year of your life also describes your spouse"], PV: [.75, "Venus rules this year of your life"],
    YV: [2.5, "Progressed Venus meets your marriage axis, once in a lifetime"], YR: [2.5, "{y}, the planet that describes your spouse, progresses to your marriage axis, once in a lifetime"], YD: [2.5, "Your marriage axis progresses to your Venus, once in a lifetime"], YM: [2, "The progressed Moon enters your house of marriage, once in 27 years"],
    /* no birth time */
    ZV: [3, "Jupiter passes over your natal Venus"], ZS: [1.5, "Jupiter passes over your Sun"], ZK: [2, "Jupiter stands directly across from your Sun"], ZT: [1.5, "Saturn touches your natal Venus"], ZI: [2, "Progressed Venus meets your Sun"]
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
    return x.n.map(function (n) { var c = A[n[0]][1].replace("{y}", r.yn ? G[r.yn] : ""); c = c.charAt(0).toUpperCase() + c.slice(1); return "<li>" + H.esc(c) + (n[1] ? " <small>" + ayYil(n[1]) + "</small>" : "") + "</li>"; }).join("");
  }
  function aralik(t, a) { return ayYil(dg(t, a)) + " – " + ayYil(dg(t, a + 1)); }
  function cubuk(r, t, yas, isr) {
    var mx = Math.max.apply(null, r.L.map(function (x) { return x.p; }));
    return '<figure class="ey-g" aria-label="Strength of marriage signals by age"><div class="ey-c">' + r.L.map(function (x) {
      return '<button type="button" class="ey-b' + (x.a < yas ? " gec" : "") + (x.a === yas ? " simdi" : "") + (isr.indexOf(x.a) > -1 ? " guc" : "") + '" data-yas="' + x.a + '" aria-label="Age ' + x.a + ", " + x.n.length + (x.n.length === 1 ? " signal" : " signals") + '"><i style="height:' + Math.max(3, Math.round(x.p / mx * 100)) + '%"></i></button>';
    }).join("") + '</div><div class="ey-e" aria-hidden="true"><span>18</span><span>25</span><span>32</span><span>39</span><span>46</span><span>53</span><span>60</span></div><figcaption>Tap a bar to see what happens at that age. The faded ones are behind you.</figcaption><div class="ey-d" aria-live="polite"></div></figure>';
  }
  function kart(x, r, t, ust) { return '<div class="ey-k"><i>' + ust + "</i><b>Age " + x.a + "</b><span>" + aralik(t, x.a) + '</span><ul class="es-l">' + neden(x, r) + "</ul></div>"; }
  var son = null;
  function kartEN() { function yukle(u) { return new Promise(function (ok, no) { var e = document.createElement("script"); e.src = u; e.onload = ok; e.onerror = function () { kartEN.p = null; no(); }; document.head.appendChild(e); }); } return kartEN.p || (kartEN.p = (window.AYKART ? Promise.resolve() : yukle("/nadir-kart/kart.js?v=9")).then(function () { return window.AYKARTEN || yukle("/nadir-kart/en.js?v=2"); }).then(function () { return window.AYKARTEN; })); }
  // the beads on the ring show how strong the years around that age are
  function kartGoster() {
    var k = son.k; if (!k) return;
    kartEN().then(function () {
      var C = window.AYKART, n = k.a, L = son.r.L.filter(function (x) { return Math.abs(x.a - n) <= 5; }), mx = L.reduce(function (m, x) { return Math.max(m, x.p); }, 1e-6), P = [0, 6, 4, 8][n % 4];
      return C.yerlestir($(".ay-kart"), C.kart({ gorsel: C.hane(n), renk: [C.R[P][0], C.R[P][1], C.R[(P + 6) % 12][2], "#ffd9ea", C.R[P][2]], kuc: "According to my chart", buyuk: k.evli ? "My best" : "I’ll marry", buyuk2: k.evli ? "marriage age" : "at", soz: k.evli ? "if you know, you know" : "finally, an answer for “so when’s the wedding?”", not: k.iki ? ["my second strongest age: " + k.iki] : [], soru: "what’s yours?", der: L.map(function (x) { return (90 + (x.a - n) * 32 + 720) % 360; }), boy: L.map(function (x) { return x.a === n ? 38 : 9 + 16 * x.p / mx; }) }, "/nadir-kart/"), "My marriage age: " + n, "my-marriage-age.jpg", "en_marriage_age_kart");
    }).catch(function () {});
  }
  function goster(r, t, yas, evli, yer) {
    var bas = Math.max(yas, 20), o, top, ge = r.L.filter(function (x) { return x.a < yas; }), gl = r.L.filter(function (x) { return x.a >= bas && x.a <= bas + 11; });
    var gs = sec(ge, 2), gz = sec(gl, 3);
    if (evli && ge.length) top = sec(ge, 3); else { evli = false; top = gz; }
    son = null; if (!top.length) return '<p class="ev-uyari">This tool looks at ages 18 to 60. To see the ages behind you, choose “I’m married or have been.”</p>';
    var a = top[0];
    o = '<div class="ey-bas"><div class="yk-et">' + (evli ? "The age your chart points to most" : "Your strongest age in the next 12 years") + '</div><div class="ey-sayi">' + a.a + '</div><div class="yk-dr">' + aralik(t, a.a) + " · " + a.n.length + (a.n.length === 1 ? " signal" : " signals at once") + (yer ? " · " + H.esc(yer.ad) : "") + "</div></div><div class=\"ay-kart\" hidden></div>";
    o += '<ul class="es-l">' + neden(a, r) + "</ul>" + cubuk(r, t, yas, top.map(function (x) { return x.a; }));
    if (top[1]) o += '<div class="ey-iki">' + kart(top[1], r, t, "Second strongest") + (top[2] ? kart(top[2], r, t, "Third strongest") : "") + "</div>";
    if (evli) o += '<div class="yy-kutu ey-sina"><b>How old were you when you got married?</b><p>Type it in and we’ll tell you where your chart ranks it.</p><p class="yk-dug"><input type="number" inputmode="numeric" class="ey-kac" min="18" max="60" aria-label="Age when you married"><button type="button" class="yk-btn2" data-sina>Check the rank</button></p><div class="ey-sr" aria-live="polite"></div></div>';
    else if (gs.length) o += '<div class="yy-kutu es-tut"><b>Test your chart: what happened at ' + gs.map(function (x) { return x.a; }).sort(function (m, n) { return m - n; }).join(" and ") + "?</b><p>" + (gs.length > 1 ? "These were your strongest ages so far" : "This was your strongest age so far") + ". Did someone important come into your life, or did you make a serious decision around then?</p><p class=\"yk-dug\"><button type=\"button\" class=\"yk-btn3\" data-tut=\"1\">Yes, it fits</button><button type=\"button\" class=\"yk-btn3\" data-tut=\"0\">No, it doesn’t</button></p></div>";
    if (!r.saat) o += '<p class="ev-uyari">Your house of marriage can’t be found without a birth time. This result uses only Venus and the Sun, so it’s rougher. Your birth certificate usually shows the time.</p>';
    o += '<div class="yk-dug"><button type="button" class="yk-btn2" data-paylas>Send to a friend</button><a class="yk-btn3" href="/en/future-spouse-calculator">And who? See their photo</a></div>';
    if (!evli) o += '<p class="yk-rap">Want the whole chart read for you, with the next twelve months? See the <a href="/en/birth-chart-report">Birth Chart Report</a>.</p>';
    o += '<p class="y-kucuk">This is a symbolic reading, not a fixed prediction. You decide, not the chart.</p>';
    son = { r: r, t: t, k: { a: a.a, iki: top[1] && top[1].a, evli: evli }, m: (evli ? "the age my chart points to most for marriage: " : "my chart says my strongest age for marriage is ") + a.a + (top[1] ? "\nsecond: " + top[1].a : "") + "\n\nwhat’s yours? 👉 https://astroyuvam.com/en/when-will-i-get-married" };
    return o;
  }
  function sade2(x) { return String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i").replace(/[^a-z0-9]+/g, " ").trim(); }
  var KIS = { usa: "united states", us: "united states", america: "united states", uk: "united kingdom", england: "united kingdom", scotland: "united kingdom", wales: "united kingdom", uae: "united arab emirates", holland: "netherlands" }, onb = {};
  function yerBul(txt) {
    var p = String(txt || "").split(/[,;\/]+/).map(function (x) { return x.trim(); }).filter(Boolean), k = p.map(sade2); if (!p.length) return Promise.resolve(null);
    var key = k.join("|"); if (onb[key]) return onb[key];
    function servis() {
      return fetch(API + "yer?name=" + encodeURIComponent(p[0]) + "&count=50&language=en&format=json").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
        var ek = k.slice(1), en = null, puan = 0;
        (j.results || []).forEach(function (r) {
          if (r.latitude == null || !r.timezone || (r.feature_code && !/^PPL/.test(r.feature_code))) return;
          var c = [r.country, r.admin1, r.admin2, r.country_code].map(sade2), e = ek.filter(function (x) { return c.indexOf(x) >= 0 || (KIS[x] && c.indexOf(KIS[x]) >= 0); }).length;
          if (ek.length && !e) return;
          var q = 1 + e * 3 + (sade2(r.name) === k[0] ? 1 : 0) + 0.06 * Math.log((r.population || 0) + 1);
          if (q > puan) { puan = q; en = r; }
        });
        return en && { ad: [en.name, en.admin1 !== en.name ? en.admin1 : "", en.country].filter(Boolean).join(", "), lat: en.latitude, lon: en.longitude, tz: en.timezone };
      }, function () { return { hata: 1 }; });
    }
    var tr = k.some(function (x) { return x === "turkey" || x === "turkiye"; });
    onb[key] = (tr ? H.yerBul(txt).then(function (y) { return y && y.tz ? y : servis(); }) : servis()).then(function (y) { if (!y || y.hata) delete onb[key]; return y; });
    return onb[key];
  }
  function bizimTz() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch (e) { return "UTC"; } }
  var F = $("form"), sk = $(".es-saatyok");
  sk.addEventListener("change", function () { $(".yk-saati").disabled = sk.checked; if (sk.checked) $(".yk-saati").value = ""; });
  var e0 = null; try { e0 = JSON.parse(sessionStorage.getItem("ay_dogum_en") || "null"); if (e0) { if (e0.tarih && !$(".yk-tarih").value) $(".yk-tarih").value = e0.tarih; if (e0.saat && !$(".yk-saati").value) $(".yk-saati").value = String(e0.saat).slice(0, 5); if (e0.yer && !$(".yk-yer").value) $(".yk-yer").value = e0.yer; } } catch (x) {}
  F.addEventListener("submit", function (e) {
    e.preventDefault(); msg("");
    var T = $(".yk-tarih").value, s = $(".yk-saati").value.slice(0, 5), Y = $(".yk-yer").value.trim(), yok = sk.checked, evli = !!$("[name=durum][value=evli]:checked");
    if (!/^\d{4}-\d\d-\d\d$/.test(T)) return msg("Please enter your full birth date.");
    if (!yok && !/^\d\d:\d\d$/.test(s)) return msg("Enter your birth time, or tick “I don’t know my birth time.”");
    if (!yok && !Y) return msg("Please enter the city where you were born.");
    var p = T.split("-").map(Number), bg = new Date(), yas = bg.getFullYear() - p[0] - (bg.getMonth() + 1 < p[1] || (bg.getMonth() + 1 === p[1] && bg.getDate() < p[2]) ? 1 : 0);
    if (yas < 0) return msg("That date is in the future. Could you check it?");
    if (yas < 18) return msg("This tool is for people aged 18 and over.");
    var b = $("button[type=submit]"), eski = b.textContent; b.disabled = true; b.textContent = "Scanning your years…";
    Promise.all([yok ? { ad: "", tz: bizimTz() } : yerBul(Y), H.astro()]).then(function (v) { return new Promise(function (ok) { setTimeout(function () { ok(v); }, 30); }); }).then(function (v) {
      var yer = v[0];
      if (!yer) return msg("We couldn’t find that place. Check the spelling, or add the state or country.");
      if (yer.hata) return msg("We couldn’t reach the city list. Check your connection and try again.");
      if (yer.belirsiz) return msg("There’s more than one place with that name. Please pick yours from the list.");
      if (!yok && Math.abs(yer.lat) > 66) return msg("Houses can’t be calculated this way beyond the polar circle. Tick “I don’t know my birth time” to go on without them.");
      var t = H.yerelUTC(p[0], p[1], p[2], yok ? 12 : +s.slice(0, 2), yok ? 0 : +s.slice(3), yer.tz), S = $(".yk-sonuc");
      S.innerHTML = goster(hesap(t, yok ? null : yer), t, yas, evli, yok ? null : yer);
      try { sessionStorage.setItem("ay_dogum_en", JSON.stringify({ ad: (e0 && e0.ad) || "", cins: (e0 && e0.cins) || "", tarih: T, saat: yok ? "" : s, yer: Y })); } catch (x) {}
      if (son) kartGoster(); S.hidden = false; S.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      if (window.gtag) window.gtag("event", "en_marriage_age_hesap");
    }).catch(function () { msg("Something went wrong. Please refresh the page and try again."); }).then(function () { b.disabled = false; b.textContent = eski; });
  });
  $(".yk-sonuc").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || !son) return;
    if (b.hasAttribute("data-yas")) {
      var x = son.r.L[+b.getAttribute("data-yas") - ILK]; K.querySelectorAll(".ey-b.sec").forEach(function (z) { z.classList.remove("sec"); }); b.classList.add("sec");
      $(".ey-d").innerHTML = "<b>Age " + x.a + "</b> <span>" + aralik(son.t, x.a) + "</span>" + (x.n.length ? '<ul class="es-l">' + neden(x, son.r) + "</ul>" : "<p>No clear marriage signal at this age. A quiet year.</p>"); return;
    }
    if (b.hasAttribute("data-sina")) {
      var k = +$(".ey-kac").value, R = $(".ey-sr"); if (!(k >= ILK && k <= SON)) { R.innerHTML = "<p>Enter an age between 18 and 60.</p>"; return; }
      var y = son.r.L[k - ILK], yakin = [k - 1, k, k + 1].map(function (q) { return son.r.L[q - ILK]; }).filter(Boolean), en = sirala(yakin)[0], sr = function (z) { return son.r.L.filter(function (q) { return q.p > z.p + 1e-9; }).length + 1; }, s1 = sr(y);
var ord = function (n) { var m = n % 100; return n + (m > 10 && m < 14 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th"); };
      R.innerHTML = "<p><b>Age " + k + " ranks " + ord(s1) + " out of 43.</b> " + (s1 <= 8 ? "Your chart sees that year as a strong one." : en !== y && sr(en) <= 8 ? "But age " + en.a + ", right next to it, ranks " + ord(sr(en)) + ". You may have met or gotten engaged that year." : "Your chart was quiet that year, so the decision was all yours.") + "</p>" + (y.n.length ? '<ul class="es-l">' + neden(y, son.r) + "</ul>" : "");
      if (window.gtag) window.gtag("event", "en_marriage_age_sina", { sira: s1 <= 8 ? "top8" : s1 <= 20 ? "9-20" : "21+" }); return;
    }
    if (b.hasAttribute("data-tut")) { var kt = b.closest(".es-tut"); if (window.gtag) window.gtag("event", "en_marriage_age_" + (b.getAttribute("data-tut") === "1" ? "tuttu" : "tutmadi")); kt.innerHTML = "<b>Thank you, we counted your answer.</b>"; return; }
    if (b.hasAttribute("data-paylas")) {
      if (window.gtag) window.gtag("event", "en_marriage_age_paylas");
      if (navigator.share) navigator.share({ text: son.m }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(son.m).then(function () { b.textContent = "Copied"; });
    }
  });
  F.addEventListener("focusin", function () { H.astro().catch(function () {}); }, { once: true });
  window.AyEvYas = { hesap: hesap, sec: sec, sirala: sirala };
})();
