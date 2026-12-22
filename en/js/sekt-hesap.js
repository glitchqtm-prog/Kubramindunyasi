/* Astro Yuvam — Sekt (gündüz/gece haritası) hesaplama + gökyüzü simülatörü
   • [data-sekt]      → doğum bilgisiyle haritanın gündüz mü gece mi olduğunu, sektin ışığını,
                        yardımcı ve zorlayıcı gezegenleri ve evlerini gösterir.
                        Doğum haritası Astro Yuvam sunucusunda (Placidus) hesaplanır.
   • [data-sekt-sim]  → seçilen şehir, ay ve saatte Güneş'in ufkun üstünde mi altında mı
                        olduğunu tarayıcıda astronomy-engine ile hesaplar (sunucu yok). */
(function () {
  "use strict";
  if (window.__sektHesap) return; window.__sektHesap = 1;
  var API = "https://astro-rapor.onrender.com/api/harita";
  var VS = "︎";
  var BN = ["Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak", "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"];
  var GL = { "Güneş": "☉", "Ay": "☽", "Merkür": "☿", "Venüs": "♀", "Mars": "♂", "Jüpiter": "♃", "Satürn": "♄" };
  var BGL = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
  function $(s, k) { return (k || document).querySelector(s); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function norm(x) { x %= 360; return x < 0 ? x + 360 : x; }
  function g(ad) { return (GL[ad] || "") + VS; }

  /* ---------- evlerin anlattığı alanlar ---------- */
  var ALAN = ["you, your body and the first impression you make", "money, income and your sense of self-worth", "talking, messaging, siblings and the people around you",
    "home, family, parents and your inner peace", "love, children, fun and your creativity", "your work routine, daily rhythm and health habits",
    "your partner, marriage and one-to-one relationships", "shared money, debt, inheritance and deep bonds", "study, travel, beliefs and your outlook on life",
    "your career, status and place in the world", "your friends, social circle and plans for the future", "your inner world, your need for time alone and the loads no one sees"];
  var IPUCU = [
    "Before you push yourself harder, put rest in your calendar like any other task, and stop the moment your body sends its first warning.",
    "Sleep on big money decisions, keep your budget in writing, and don't measure your worth only by what you earn.",
    "Have important conversations face to face, not by text, and reread every message before you send it.",
    "Talk through who does what at home and share it out; putting off old family hurts only makes them heavier.",
    "Don't save fun for 'when the work is done'; in love and with children, say clearly what you expect.",
    "Build a daily routine you can actually keep, protect your sleep and mealtimes, and don't take on everything at work by yourself.",
    "Agree with your partner, in life or business, on who does what from the start, and talk before resentment piles up.",
    "Put shared money and debts in writing; when trust is shaken, talk once you've calmed down, not straight away.",
    "Ask questions instead of pushing your views, and give long trips and study plans a realistic amount of time.",
    "Draw your line at work early, and plan breaks before ambition wears you out.",
    "Don't try to be there for everyone; spend time with the few people who give you energy.",
    "Get what you've bottled up out of your system, by writing it down or talking to someone you trust, and meet your need for time alone without guilt."];
  var DOGA = {
    "Mars": "Things can heat up fast in this area; haste, arguments or impatience may be the test you meet most often.",
    "Satürn": "Things may run late here or feel like an extra weight on you; this is where the “why is it always me?” feeling is most likely to show up."
  };
  var YARDIM = {
    "Jüpiter": "The helpful planet of a day chart. Opportunity, support and things falling into place are most likely to come from this area.",
    "Venüs": "The helpful planet of a night chart. Love, harmony and the chance to recover are most likely to come from this area."
  };
  var YAPICI = {
    "Satürn": "In a day chart Saturn works more gently: even when it's hard, the effort you put in brings solid, lasting results.",
    "Mars": "In a night chart Mars works more gently: your anger and courage turn into getting things done, and setting boundaries comes easier."
  };

  /* ---------- harita ---------- */
  function haritaGetir(v) {
    var anahtar = [v.birthDate, v.birthTime, v.birthPlace].join("|");
    try { var c = JSON.parse(localStorage.getItem("ay_natal_v1") || "null"); if (c && c.k === anahtar && c.v && c.v.ok) return Promise.resolve(c.v); } catch (e) {}
    var b = { name: v.name || "", birthDate: v.birthDate, birthPlace: v.birthPlace }; if (v.birthTime) b.birthTime = v.birthTime;
    return fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) })
      .then(function (r) { return r.json().then(function (j) { if (r.status === 429) throw new Error(j.mesaj || "You've used up today's calculations. Please try again tomorrow."); return j; }); })
      .then(function (j) { if (j && j.ok) { delete j.cark; try { localStorage.setItem("ay_natal_v1", JSON.stringify({ k: anahtar, v: j })); } catch (e) {} } return j; });
  }
  function hazirla(j) {
    var N = { p: {}, asc: null, saat: !(j.dogumBilgi && j.dogumBilgi.saatBilinmiyor) };
    (j.gezegenler || []).forEach(function (x) { var i = BN.indexOf(x.burc); if (i >= 0) N.p[x.ad] = { lon: i * 30 + (+x.derece || 0), burc: x.burc, der: +x.derece || 0, ev: x.ev }; });
    if (j.yukselen) N.asc = BN.indexOf(j.yukselen.burc) * 30 + (+j.yukselen.derece || 0);
    if (j.evler && j.evler.length === 12) N.cusp = j.evler.slice().sort(function (a, b) { return a.ev - b.ev; }).map(function (e) { return BN.indexOf(e.burc) * 30 + (+e.derece || 0); });
    return N;
  }
  function konum(p) { return p ? esc(p.burc) + " " + Math.floor(p.der) + "°" + (p.ev ? " · " + p.ev + "H" : "") : "—"; }

  /* ---------- mini çark: ufuk yatay, üst yarı gündüz, alt yarı gece ---------- */
  function cark(N, gunduz) {
    var S = 300, C = 150, R0 = 142, R1 = 118, R2 = 62;
    function P(l, r) { var a = Math.PI + (l - N.asc) * Math.PI / 180; return [+(C + r * Math.cos(a)).toFixed(1), +(C - r * Math.sin(a)).toFixed(1)]; }
    var h = '<svg viewBox="0 0 ' + S + " " + S + '" role="img" aria-label="Your chart\'s horizon line and planets">' +
      '<defs><clipPath id="sk-ust"><rect x="0" y="0" width="300" height="150"/></clipPath><clipPath id="sk-alt"><rect x="0" y="150" width="300" height="150"/></clipPath></defs>' +
      '<circle cx="150" cy="150" r="' + R0 + '" fill="rgba(246,194,154,.20)" clip-path="url(#sk-ust)"/>' +
      '<circle cx="150" cy="150" r="' + R0 + '" fill="rgba(35,52,106,.55)" clip-path="url(#sk-alt)"/>' +
      '<circle cx="150" cy="150" r="' + R0 + '" fill="none" stroke="rgba(217,185,106,.55)"/>' +
      '<circle cx="150" cy="150" r="' + R2 + '" fill="rgba(4,6,13,.55)" stroke="rgba(217,185,106,.3)"/>';
    if (N.cusp) N.cusp.forEach(function (c, i) {
      var a = P(c, R0), b = P(c, R2), n = P(c + norm(N.cusp[(i + 1) % 12] - c) / 2, R2 + 12);
      if (i !== 0 && i !== 6) h += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="rgba(143,155,184,.28)"/>';
      h += '<text x="' + n[0] + '" y="' + n[1] + '" fill="#a39db6" font-size="9" font-family="Segoe UI,sans-serif">' + (i + 1) + "</text>";
    });
    h += '<line x1="4" y1="150" x2="296" y2="150" stroke="#f3dca0" stroke-width="2.2"/>' +
      '<text x="20" y="140" fill="#e7cf95" font-size="10" font-family="Segoe UI,sans-serif" text-anchor="start">ASC</text>' +
      '<text x="280" y="140" fill="#e7cf95" font-size="10" font-family="Segoe UI,sans-serif" text-anchor="end">DSC</text>' +
      '<text x="150" y="30" fill="#7a5a22" font-size="10" font-family="Segoe UI,sans-serif" letter-spacing="2">DAY</text>' +
      '<text x="150" y="276" fill="#aebbe6" font-size="10" font-family="Segoe UI,sans-serif" letter-spacing="2">NIGHT</text>';
    var sira = ["Güneş", "Ay", "Merkür", "Venüs", "Mars", "Jüpiter", "Satürn"], kul = [];
    sira.forEach(function (ad) {
      var p = N.p[ad]; if (!p) return; var l = p.lon, r = 96;
      kul.forEach(function (u) { if (Math.abs(norm(l - u.l + 180) - 180) < 9 && Math.abs(r - u.r) < 1) r -= 20; });
      kul.push({ l: l, r: r }); var q = P(l, r);
      var ana = ad === "Güneş" || ad === (gunduz ? "Mars" : "Satürn");
      h += '<g><circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + (ana ? 13 : 11) + '" fill="' + (ad === "Güneş" ? "#3a2d10" : "#121827") + '" stroke="' + (ad === "Güneş" ? "#f3d27a" : ana ? "#e5624e" : "rgba(217,185,106,.55)") + '" stroke-width="' + (ana ? 1.8 : 1) + '"/>' +
        '<text x="' + q[0] + '" y="' + q[1] + '" fill="' + (ad === "Güneş" ? "#f7dc8c" : "#f0e6d2") + '" font-size="' + (ana ? 15 : 13) + '" text-anchor="middle" dominant-baseline="central" font-family="Segoe UI Symbol,Noto Sans Symbols 2,DejaVu Sans,sans-serif">' + (GL[ad] + VS) + "</text></g>";
    });
    return h + "</svg>";
  }

  function kart(b, deg, metin, alt, cls) { return '<div class="ev-kart' + (cls ? " " + cls : "") + '"><div class="ev-kb">' + esc(b) + '</div><div class="ev-deg">' + deg + "</div><p>" + esc(metin) + "</p>" + (alt ? '<p class="ev-kucuk">' + esc(alt) + "</p>" : "") + "</div>"; }

  function sonuc(k, j, v) {
    var N = hazirla(j), out = $(".ev-sonuc", k), gs = N.p["Güneş"];
    if (!N.saat || !gs || !gs.ev || N.asc == null) {
      out.innerHTML = '<div class="ev-uyari">To tell whether your chart is a day or night chart, you need your birth time: someone born in the morning and someone born in the evening of the same day have a different sect. If you don\'t know your time, use the sky simulator below to see when the Sun set in the month you were born, and read our <a href="/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/how-to-find-your-birth-time.html">guide to finding your birth time</a>.</div>';
      out.hidden = false; out.scrollIntoView({ behavior: "smooth", block: "start" }); return;
    }
    var gunduz = gs.ev >= 7;
    var isik = gunduz ? "Güneş" : "Ay", yard = gunduz ? "Jüpiter" : "Venüs", yap = gunduz ? "Satürn" : "Mars", zor = gunduz ? "Mars" : "Satürn";
    var dsc = norm(N.asc + 180), yakin = Math.min(Math.abs(norm(gs.lon - N.asc + 180) - 180), Math.abs(norm(gs.lon - dsc + 180) - 180));
    var me = N.p["Merkür"], meSabah = me ? norm(gs.lon - me.lon) < 180 && norm(gs.lon - me.lon) > 0 : null;
    var ad = v.name ? esc(v.name) + ", " : "";
    var h = '<div class="sk-hukum ' + (gunduz ? "gun" : "gece") + '"><span class="sk-ikon">' + (gunduz ? "☉" : "☽") + VS + '</span><div><div class="sk-hk">' + ad + "your chart</div>" +
      '<div class="sk-ht">' + (gunduz ? "Day chart" : "Night chart") + "</div>" +
      '<div class="sk-ha">Sun ' + konum(gs) + " · " + (gunduz ? "above the horizon" : "below the horizon") + "</div></div></div>";
    if (yakin < 5) h += '<div class="ev-uyari">The Sun is very close to the horizon (about ' + Math.max(1, Math.round(yakin)) + '°). If your birth time is off by a few minutes, the result could change; if you\'re not sure of your time, also run the <a href="/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/daylight-saving-time-and-birth-time.html">daylight saving time check</a>.</div>';
    h += '<div class="ev-ust"><div class="ev-cark">' + cark(N, gunduz) + '<div class="ev-lej"><span style="color:#f3d27a">☉' + VS + ' Sun</span><span style="color:#e5624e">◯ toughest planet</span></div></div><div class="ev-kartlar">' +
      kart("Your sect light", g(isik) + " " + isik + " · " + konum(N.p[isik]), gunduz ? "You were born during the day, so the Sun is the main light of your chart. Your Sun sign describes you well, and your goals and the side of you others see come first." : "You were born at night, so the Moon is the main light of your chart. Your Moon sign and the Moon's house may describe you better than your Sun sign; your emotional needs set the tone.") +
      kart("Your helper", g(yard) + " " + yard + " · " + konum(N.p[yard]), YARDIM[yard], N.p[yard] && N.p[yard].ev ? "This area: " + ALAN[N.p[yard].ev - 1] + "." : "") +
      "</div></div>" +
      '<div class="ev-kartlar ev-iki">' +
      kart("The planet that challenges you most", g(zor) + " " + zor + " · " + konum(N.p[zor]), DOGA[zor], N.p[zor] && N.p[zor].ev ? "This area: " + ALAN[N.p[zor].ev - 1] + ". " + IPUCU[N.p[zor].ev - 1] : "", "sk-zor") +
      kart("Challenging but constructive", g(yap) + " " + yap + " · " + konum(N.p[yap]), YAPICI[yap], N.p[yap] && N.p[yap].ev ? "This area: " + ALAN[N.p[yap].ev - 1] + "." : "") +
      "</div>";
    if (meSabah !== null) h += '<p class="ev-kucuk" style="margin-top:12px">' + g("Merkür") + " Mercury is a " + (meSabah ? "morning star: it rises before the Sun, so it counts as part of the day team." : "evening star: it sets after the Sun, so it counts as part of the night team.") + "</p>";
    h += '<div class="ev-zaman-b">Three small tips for you</div><ul class="y-l iyi">' + (gunduz ?
      "<li><b>Sleep on quick decisions.</b> Mars's speed causes the most trouble in snap reactions.</li><li><b>Put your day in order.</b> Lists and plans bring out Saturn's good side.</li><li><b>Ask for advice when you're unsure.</b> Input from someone you trust opens Jupiter's door.</li>" :
      "<li><b>Don't hesitate to ask for help.</b> Saturn's load gets lighter when it's shared.</li><li><b>Don't wait for perfect.</b> Good enough is usually exactly that.</li><li><b>Spend time with someone you love.</b> Venus restores you most through conversation and closeness.</li>") + "</ul>";
    h += '<div class="ev-btns"><button type="button" class="ev-btn ev-ghost sk-paylas">Share my result</button><a class="ev-btn" href="/glitchqtm-prog/Kubramindunyasi/onizleme-en/en/birth-chart-reading.html">Read your full chart →</a></div>';
    out.innerHTML = h; out.hidden = false;
    $(".sk-paylas", out).onclick = function () {
      var m = "My chart is a " + (gunduz ? "day chart ☉" : "night chart ☽") + ", and the planet that challenges me most is " + zor + ". Which one is yours? astroyuvam.com/en/sect-day-and-night-charts.html";
      var b = this; if (navigator.share) navigator.share({ text: m }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(m).then(function () { b.textContent = "Copied ✓"; });
    };
    out.scrollIntoView({ behavior: "smooth", block: "start" });
    if (window.gtag) gtag("event", "sekt_hesap", { sonuc: gunduz ? "gunduz" : "gece" });
  }

  function kur(k) {
    k.innerHTML = '<form class="ev-form" novalidate>' +
      '<label>Your name (optional)<input type="text" class="ev-ad" autocomplete="given-name"></label>' +
      '<label>Date of birth<input type="date" data-dg class="ev-tarih" min="1930-01-01" max="2030-12-31" required></label>' +
      '<label>Time of birth<input type="time" data-dg class="ev-saat" required></label>' +
      '<label>Place of birth<input type="text" data-yer class="ev-yer" placeholder="e.g. London" required></label>' +
      '<button class="ev-btn tam" type="submit">✦ Is my chart a day or night chart?</button><div class="ev-msg tam" aria-live="polite"></div></form><div class="ev-sonuc" hidden></div>';
    var f = $(".ev-form", k), msg = $(".ev-msg", k);
    try { for (var i = 0; i < localStorage.length; i++) { var kk = localStorage.key(i); if (/^sb-.*-auth-token$/.test(kk)) { var o = JSON.parse(localStorage.getItem(kk) || "{}"), u = o.user || (o.currentSession && o.currentSession.user), m = u && u.user_metadata; if (m && m.birth_date) { $(".ev-ad", k).value = (m.full_name || "").split(" ")[0]; $(".ev-tarih", k).value = m.birth_date; $(".ev-saat", k).value = (m.birth_time || "").slice(0, 5); $(".ev-yer", k).value = m.birth_place || ""; msg.textContent = "Filled in from your member profile ✦"; } } } } catch (e) {}
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = { name: $(".ev-ad", k).value.trim(), birthDate: $(".ev-tarih", k).value, birthTime: ($(".ev-saat", k).value || "").slice(0, 5), birthPlace: $(".ev-yer", k).value.trim() };
      if (!/^\d{4}-\d{2}-\d{2}$/.test(v.birthDate)) { msg.textContent = "Please enter your date of birth."; return; }
      if (!/^\d{2}:\d{2}$/.test(v.birthTime)) { msg.textContent = "You need your birth time to tell whether your chart is a day or night chart."; return; }
      if (!v.birthPlace) { msg.textContent = "Please enter your place of birth."; return; }
      var btn = $(".ev-btn", f); btn.disabled = true; msg.textContent = "Calculating your chart…";
      haritaGetir(v).then(function (j) {
        btn.disabled = false;
        if (!j || !j.ok) { msg.textContent = (j && (j.mesaj || (j.errors && j.errors.join(" ")))) || "We couldn't calculate your chart just now. Could you try again in a moment?"; return; }
        msg.textContent = ""; sonuc(k, j, v);
      }).catch(function (er) { btn.disabled = false; msg.textContent = (er && er.message && er.message.length < 120 ? er.message : "We couldn't connect. Could you try again in a moment?"); });
    });
  }

  /* ---------- gökyüzü simülatörü (tarayıcıda, sunucusuz) ---------- */
  var SEHIR = [["Istanbul", 41.01, 28.98], ["Ankara", 39.93, 32.86], ["Izmir", 38.42, 27.14], ["Bursa", 40.19, 29.06], ["Antalya", 36.90, 30.70],
    ["Adana", 37.00, 35.32], ["Konya", 37.87, 32.48], ["Gaziantep", 37.07, 37.38], ["Kayseri", 38.73, 35.49], ["Samsun", 41.29, 36.33],
    ["Trabzon", 41.00, 39.72], ["Erzurum", 39.90, 41.27], ["Diyarbakır", 37.91, 40.24], ["Van", 38.50, 43.38], ["Edirne", 41.68, 26.56]];
  var AY = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function yukle(src) { return new Promise(function (ok, no) { if (window.Astronomy) return ok(); var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function sat(t) { return String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0"); }
  function simKur(k) {
    k.innerHTML = '<div class="sk-sim-f"><label>City (Turkey)<select class="sk-sehir">' + SEHIR.map(function (s, i) { return '<option value="' + i + '">' + s[0] + "</option>"; }).join("") + "</select></label>" +
      '<label>Month<select class="sk-ay">' + AY.map(function (a, i) { return '<option value="' + i + '"' + (i === 6 ? " selected" : "") + ">" + a + "</option>"; }).join("") + "</select></label></div>" +
      '<label class="sk-saat-l">Birth time: <b class="sk-saat-y">20:00</b><input type="range" class="sk-saat" min="0" max="1439" step="5" value="1200" aria-label="Birth time"></label>' +
      '<div class="sk-bar" aria-hidden="true"><div class="sk-gun"></div><div class="sk-imlec"></div></div><div class="sk-bar-e"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>' +
      '<div class="sk-sim-s" aria-live="polite">Pick a time to calculate.</div>';
    var hazir = false, cache = {};
    function gunHesap(si, ay) {
      var key = si + "-" + ay; if (cache[key]) return cache[key];
      var A = window.Astronomy, s = SEHIR[si], o = new A.Observer(s[1], s[2], 0), yil = new Date().getFullYear();
      var bas = new Date(Date.UTC(yil, ay, 15, 0, 0) - 3 * 3600e3);
      var r = A.SearchRiseSet(A.Body.Sun, o, +1, bas, 1), b = A.SearchRiseSet(A.Body.Sun, o, -1, bas, 1);
      function dk(t) { var d = new Date(t.date.getTime() + 3 * 3600e3); return d.getUTCHours() * 60 + d.getUTCMinutes(); }
      return (cache[key] = { o: o, bas: bas, dog: dk(r), bat: dk(b) });
    }
    function ciz() {
      var si = +$(".sk-sehir", k).value, ay = +$(".sk-ay", k).value, dk = +$(".sk-saat", k).value;
      $(".sk-saat-y", k).textContent = sat(dk);
      $(".sk-imlec", k).style.left = (dk / 1440 * 100) + "%";
      if (!hazir) return;
      var G = gunHesap(si, ay), A = window.Astronomy;
      $(".sk-gun", k).style.left = (G.dog / 1440 * 100) + "%"; $(".sk-gun", k).style.width = ((G.bat - G.dog) / 1440 * 100) + "%";
      var t = new Date(G.bas.getTime() + dk * 6e4), eq = A.Equator(A.Body.Sun, t, G.o, true, true), hz = A.Horizon(t, G.o, eq.ra, eq.dec, "normal"), alt = hz.altitude;
      var gun = alt > 0;
      $(".sk-sim-s", k).innerHTML = '<span class="sk-r ' + (gun ? "gun" : "gece") + '">' + (gun ? "☉" + VS + " Day chart" : "☽" + VS + " Night chart") + "</span> " +
        SEHIR[si][0] + ", " + AY[ay] + " (mid-month), " + sat(dk) + " Turkey time: the Sun is " + Math.abs(alt).toFixed(1).replace(".", ",") + "° " + (gun ? "above the horizon" : "below the horizon") +
        ". That day the Sun rises at " + sat(G.dog) + " and sets at " + sat(G.bat) + ".";
    }
    ["change", "input"].forEach(function (ev) { k.addEventListener(ev, ciz); });
    function basla() { yukle("/glitchqtm-prog/Kubramindunyasi/onizleme-en/astronomy.browser.min.js").then(function () { hazir = true; ciz(); }).catch(function () { $(".sk-sim-s", k).textContent = "The simulator couldn't load just now."; }); }
    ciz();
    if ("IntersectionObserver" in window) { var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); basla(); } }, { rootMargin: "300px" }); io.observe(k); } else basla();
  }

  function calistir() { document.querySelectorAll("[data-sekt]").forEach(kur); document.querySelectorAll("[data-sekt-sim]").forEach(simKur); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", calistir); else calistir();
})();
