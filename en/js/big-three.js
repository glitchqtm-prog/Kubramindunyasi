/* big-three.js — Astro Yuvam (English): Sun, Moon and rising sign calculator. Harita tarayıcıda hesaplanır (/yukselen.js), burç metinleri sayfadan okunur. */
(function () {
  "use strict";
  var K = document.querySelector("[data-b3]"), H = window.AyHesap; if (!K || !H) return;
  var GUN = 864e5, API = "https://astro-rapor.onrender.com/api/", VS = "\uFE0E", BN = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"], GL = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"], EL = ["fire", "earth", "air", "water"];
  function $(s) { return K.querySelector(s); }
  function msg(x) { var M = $(".yk-msg"); M.textContent = x || ""; M.hidden = !x; }
  function yazi(o, i) { var e = document.querySelector("#" + o + "-" + BN[i].toLowerCase() + " p"); return e ? e.textContent.trim() : ""; }
  function bk(l) { return Math.floor(H.norm(l) / 30) % 12; }
  /* ---------- birthplace ---------- */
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


  /* how Sun (who you are) and Moon (what you need) get along, by element */
  var IK = {
    "fire-fire": "Your Sun and Moon are both in fire. What you want and what you feel point the same way, so you act on it right away. Rest is the part you have to learn.",
    "earth-earth": "Your Sun and Moon are both in earth. You know what you need and you go about it steadily. The hard part is letting anything change.",
    "air-air": "Your Sun and Moon are both in air. You understand your feelings by talking about them. Every so often, stop explaining and just feel it.",
    "water-water": "Your Sun and Moon are both in water. You feel first, second and third. You need more time alone than people think.",
    "air-fire": "Fire and air feed each other. You have ideas and the nerve to try them, and you get bored in rooms where nothing happens.",
    "earth-water": "Earth and water suit each other. You care about people in practical ways: a lift, a meal, a bill paid on time.",
    "earth-fire": "One side of you wants to go now and the other wants to see the numbers. When they take turns, you get a lot done. When they don’t, you’re annoyed with yourself.",
    "fire-water": "You feel deeply and react quickly, so people get steam. Give it an hour before you send the message.",
    "air-earth": "Your head loves options and your feet want solid ground. You think in every direction and then pick the sensible one.",
    "air-water": "You feel something, then step outside it to analyze it. Friends come to you because you can do both."
  };
  function kutu(b, p) { return '<div class="yy-kutu"><b>' + b + "</b><p>" + p + "</p></div>"; }
  function an(i) { return (/^A/.test(BN[i]) ? "an " : "a ") + BN[i]; }
  function goster(g, a2, y, yer) {
    var a = a2[0], tek = a2.length === 1, k = [EL[g % 4], EL[a % 4]].sort().join("-"), o = '<div class="b3-k">';
    function kart(ust, on, i, alt) { return "<div><i>" + ust + '</i><b><span aria-hidden="true">' + GL[i] + VS + "</span> " + BN[i] + "</b><p>" + H.esc(yazi(on, i)) + "</p>" + (alt ? "<small>" + alt + "</small>" : "") + "</div>"; }
    o += kart("Sun sign, who you are", "sun", g);
    o += tek ? kart("Moon sign, what you feel", "moon", a) : "<div><i>Moon sign, what you feel</i><b>" + BN[a] + " or " + BN[a2[1]] + "</b><p>The Moon changed signs on your birthday. Add your birth time and we’ll tell you which one is yours.</p></div>";
    o += y === null ? "<div><i>Rising sign, how you come across</i><b>Needs your birth time</b><p>It changes about every two hours, so the date alone isn’t enough. Your birth certificate or a parent is the best place to ask.</p></div>" : kart("Rising sign, how you come across", "rising", y);
    o += "</div>";
    if (tek) o += kutu("How your Sun and Moon get along", g === a ? "Both are in " + BN[g] + ". You were born around a new moon, so what you want and what you need are the same thing. About 8 in 100 people have this." : IK[k]);
    if (tek && y !== null) {
      var R = y === g && y === a ? "All three of your signs are " + BN[y] + ". That happens to about 1 person in 140. What people see is what they get." :
        y === g ? "Your rising sign is the same as your Sun, so people meet the real you straight away. Your " + BN[a] + " Moon is the part they don’t see coming." :
        y === a ? "Your rising sign is the same as your Moon, so your feelings show on your face. Your " + BN[g] + " Sun takes them longer to find." :
        y % 4 === g % 4 ? "Your rising sign and your Sun are both in " + EL[y % 4] + ", so first impressions of you are mostly right. The " + BN[a] + " Moon is for the people you let in." :
        y % 4 === a % 4 ? "Your rising sign and your Moon are both in " + EL[y % 4] + ". People pick up on your feelings before they learn what you want." :
        "People meet " + an(y) + " first. After a while they notice the " + BN[g] + " Sun, and only the ones close to you know the " + BN[a] + " Moon.";
      o += kutu("What people notice first", R);
    }
    o += '<div class="ay-kart" hidden></div><div class="yk-dug"><button type="button" class="yk-btn3" data-paylas>Send as text</button><a class="yk-btn3" href="/en/birth-chart-calculator">See my full chart</a></div>';
    if (yer) o += '<p class="yk-saat">Calculated for ' + H.esc(yer) + ".</p>";
    o += '<div class="yy-kutu es-zam"><b>Want all of it, written out?</b><p>The Birth Chart Report starts with your big three and goes on for more than 30 pages: love, work, money and your next twelve months with dates.</p><p class="yk-dug"><a class="yk-btn2" href="/en/birth-chart-report">See what’s inside</a></p><p class="yk-saat">$9.99, paid once.</p></div>';
    son = "my big three ✨\n☀️ " + BN[g] + "\n🌙 " + a2.map(function (x) { return BN[x]; }).join(" or ") + (y === null ? "" : "\n⬆️ " + BN[y] + " rising") + "\n\nwhat’s yours? 👉 https://astroyuvam.com/en/sun-moon-rising";
    return o;
  }
  function kartEN() { function yukle(u) { return new Promise(function (ok, no) { var e = document.createElement("script"); e.src = u; e.onload = ok; e.onerror = function () { kartEN.p = null; no(); }; document.head.appendChild(e); }); } return kartEN.p || (kartEN.p = (window.AYKART ? Promise.resolve() : yukle("/nadir-kart/kart.js?v=8")).then(function () { return window.AYKARTEN || yukle("/nadir-kart/en.js?v=1"); }).then(function () { return window.AYKARTEN; })); }
  function kartGoster(g, a, y, t, as) {
    kartEN().then(function (E) { var R = window.AYKART.R, m = a[0], u = y === null ? m : y;
      E.kart($(".ay-kart"), { fig: [g], renk: [R[g][0], R[g][1], R[m][2], R[u][3], R[u][2]], der: ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"].map(function (k) { return H.boylam(k, t); }), as: as, kuc: "My big three", buyuk: BN[g], satir: ["Moon: " + a.map(function (x) { return BN[x]; }).join(" or ")].concat(y === null ? [] : ["Rising: " + BN[y]]), not: [y === null ? "" : "you meet the " + BN[y] + " first"].filter(Boolean), soru: "what’s yours?" }, "My big three", "my-big-three.jpg", "en_big_three_kart"); }).catch(function () {});
  }
  var son = "", F = $("form"), sk = $(".es-saatyok");
  sk.addEventListener("change", function () { $(".yk-saati").disabled = sk.checked; if (sk.checked) $(".yk-saati").value = ""; });
  try { var e0 = JSON.parse(sessionStorage.getItem("ay_dogum_en") || "null"); if (e0) { if (e0.tarih) $(".yk-tarih").value = e0.tarih; if (e0.saat) $(".yk-saati").value = e0.saat; if (e0.yer) $(".yk-yer").value = e0.yer; } } catch (x) { e0 = null; }
  F.addEventListener("submit", function (e) {
    e.preventDefault(); msg("");
    var T = $(".yk-tarih").value, s = $(".yk-saati").value.slice(0, 5), Y = $(".yk-yer").value.trim(), yok = sk.checked;
    if (!/^\d{4}-\d\d-\d\d$/.test(T)) return msg("Please enter your full birth date.");
    if (!yok && !/^\d\d:\d\d$/.test(s)) return msg("Enter your birth time, or tick “I don’t know my birth time”.");
    if (!yok && !Y) return msg("Please enter the city you were born in.");
    var b = $("button[type=submit]"), eski = b.textContent; b.disabled = true; b.textContent = "Reading the sky…";
    Promise.all([Y ? yerBul(Y) : { ad: "", tz: bizimTz() }, H.astro()]).then(function (v) {
      var yer = v[0], p = T.split("-").map(Number), t, g, a, y = null;
      if (!yer) return msg("We couldn’t find that place. Check the spelling, or add the state or country.");
      if (yer.hata) return msg("We couldn’t reach the city list. Check your connection and try again.");
      if (yer.belirsiz) return msg("There’s more than one place with that name. Please pick yours from the list.");
      if (yok) {
        var t0 = H.yerelUTC(p[0], p[1], p[2], 0, 0, yer.tz), t1 = t0 + GUN - 6e4, g0 = bk(H.boylam("Sun", t0)), g1 = bk(H.boylam("Sun", t1));
        if (g0 !== g1) return msg("The Sun moved from " + BN[g0] + " to " + BN[g1] + " on that day, so your Sun sign depends on your birth time. A rough time is enough.");
        g = g0; a = [bk(H.boylam("Moon", t0))]; if (bk(H.boylam("Moon", t1)) !== a[0]) a.push(bk(H.boylam("Moon", t1)));
      } else {
        if (Math.abs(yer.lat) > 66) return msg("The rising sign can’t be calculated this way beyond the polar circle. Tick “I don’t know my birth time” to see your Sun and Moon.");
        t = H.yerelUTC(p[0], p[1], p[2], +s.slice(0, 2), +s.slice(3), yer.tz); g = bk(H.boylam("Sun", t)); a = [bk(H.boylam("Moon", t))]; y = bk(H.evUclari(t, yer.lat, yer.lon)[1]);
      }
      var S = $(".yk-sonuc"); S.innerHTML = goster(g, a, y, yer.ad); S.hidden = false; kartGoster(g, a, y, yok ? H.yerelUTC(p[0], p[1], p[2], 12, 0, yer.tz) : t, yok ? null : H.evUclari(t, yer.lat, yer.lon)[1]);
      try { sessionStorage.setItem("ay_dogum_en", JSON.stringify({ ad: (e0 && e0.ad) || "", cins: (e0 && e0.cins) || "", tarih: T, saat: yok ? "" : s, yer: Y })); } catch (x) {}
      S.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      if (window.gtag) window.gtag("event", "en_big_three_hesap");
    }).catch(function () { msg("Something went wrong. Please check your connection and try again."); }).then(function () { b.disabled = false; b.textContent = eski; });
  });
  $(".yk-sonuc").addEventListener("click", function (e) {
    var b = e.target.closest("[data-paylas]"); if (!b) return; if (window.gtag) window.gtag("event", "en_big_three_paylas");
    if (navigator.share) navigator.share({ text: son }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(son).then(function () { b.textContent = "Copied"; });
  });
  F.addEventListener("focusin", function () { H.astro().catch(function () {}); }, { once: true });
})();
