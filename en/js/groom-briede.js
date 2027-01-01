/* en/js/groom-briede.js: Groom and Briede calculator (English). Positions come from the server (NASA/JPL orbits), the texts live here. */
(function () {
  "use strict";
  if (window.__GB) return; window.__GB = 1;
  var API = "https://astro-rapor.onrender.com/api/groom-briede", ADRES = "https://astroyuvam.com/en/groom-persona-chart-calculator";
  var BR = ["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"], SM = ["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"];
  var PL = { "Güneş": "the Sun", "Ay": "the Moon", "Merkür": "Mercury", "Venüs": "Venus", "Mars": "Mars", "Jüpiter": "Jupiter", "Satürn": "Saturn", "Uranüs": "Uranus", "Neptün": "Neptune", "Plüton": "Pluto", "Yükselen": "the Ascendant", "MC": "the Midheaven", "Tepe Noktası": "the Midheaven" };
  var AC = { "kavuşum": "conjunct", "karşıt": "opposite", "kare": "square", "üçgen": "trine", "altmışlık": "sextile" };
  var G = ["Bold and direct, decides fast. Ready to stand up for you, short on patience, open about love.","Calm, loyal, knows how to enjoy life. Loves a good meal and a peaceful home, and doesn’t rush.","Talkative, curious, funny. The conversation is what gets you first.","Caring, protective, close to family. You feel at home next to them.","Noticeable, generous, proud. Loves being seen with you and spoiling you.","Hardworking, organized, helpful. Shows love by doing things for you.","Kind, stylish, fair. Dresses well, avoids fights, likes doing things together.","Deep, intense, slow to open up. Gives everything once they trust you, and expects loyalty.","Free, cheerful, loves to travel. May come from another city or culture.","Serious, driven, responsible. Mature for their age, or older than you.","Original, independent, friendly. Your friend first, your partner later.","Emotional, romantic, a dreamer. Knows how you feel before you say it."];
  var B = ["You take the lead, you’re honest and always moving. You want to keep your independence.","You’re loyal and reassuring, comfort matters to you, and you make a home beautiful.","You talk, you share, and you live marriage like a friendship.","You build a nest and protect it. Family is at the center of your marriage.","You’re warm and proud and you love to celebrate. Appreciation makes you open up.","You keep life organized and carry a lot. Learning to ask for help does you good.","You’re graceful and easy to be with, and you want to decide together. Equality is a must.","You’re passionate and you bond deeply. A halfway relationship isn’t for you.","You share your freedom and want to discover things together. Routine bores you.","You take responsibility and build a future. Your word is a contract.","You give space and don’t fit a mold. You do marriage by your own rules.","You’re tender, forgiving and romantic. Boundaries do you good."];
  var GE = ["","They come straight to you. You notice them the day they walk into your life.","Through money, work or shopping. They bring security and order.","Close by: school, the neighborhood, a sibling, a text. It starts with talking.","Connected to your family, your home or your hometown. Wants a home together.","At a party, through a hobby, while dating. Wants to stay lovers after the wedding.","At work or in your daily routine. Helps out and makes life easier.","Through an introduction or a partnership. Open to marriage from the start.","At a time when your life is changing. A deep bond that changes you both.","On a trip, while studying, far away. May be from another city or culture.","Through your career. Someone with goals and a place in public life.","From a friend group or a community. You’re friends first.","By an unexpected route, out of sight. Private at first, or chosen by instinct."];
  var PA = ["fast, energetic and athletic","calm and solid, with a nice voice","young-looking, always moving and talkative","warm and familiar, with soft eyes","confident and noticeable, with memorable hair","neat, tidy and modest","stylish, smiling and balanced","mysterious and strong, with intense eyes","tall or big in their movements, cheerful and direct","serious, mature and formal","unusual, clever and a little distant","gentle and dreamy, with romantic eyes"];
  var PY = ["flares up fast and forgets fast","settles down with quiet and touch","feels better by talking it out","is close to family and wears their heart on their face","wants praise and gives generously","hides worry by keeping busy","looks for peace and goes quiet to avoid hurting you","feels deeply and won’t open up without trust","bounces back with humor and leaves when it gets too heavy","shows feelings late but means them","explains feelings with logic and needs space","is very sensitive and picks up every mood"];
  var PV = ["with the first move","with touch and good food","with messages and jokes","by taking care of you","with big gestures and presents","by doing things for you","with kindness and time together","with total loyalty","with trips and laughter","with commitment and long plans","by being your best friend","with tenderness and romance"];
  var PM = ["acts right away","moves slowly and doesn’t stop","talks first, then acts","protects before anything else","goes all in and wants to be seen","plans every detail","looks for a compromise","goes quiet and then goes deep","jumps into new adventures","works toward a goal","does it their own way","follows a feeling"];
  function $(i) { return document.getElementById(i); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function der(k) { return BR[k.i] + " " + k.g + "°" + (k.dk < 10 ? "0" : "") + k.dk + "′"; }
  function sira(n) { return n + (n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th") + " house"; }
  var DILIM = null, VERI = null, CINS = "k";
  function tarih(iso) { var t = new Date(iso); try { return t.toLocaleString("en-US", { day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: DILIM || "UTC" }); } catch (e) { return t.toUTCString(); } }
  function aci(x, ad) {
    if (!x.acilar || !x.acilar.length) return "";
    var l = x.acilar.map(function (a) { var g = PL[a.gezegen], c = AC[a.aci]; return g && c ? c + " " + g : ""; }).filter(Boolean);
    return l.length ? '<p class="ev-kucuk"><b>' + ad + " aspects:</b> " + l.join(" · ") + "</p>" : "";
  }
  function per(p, kim) {
    var s = p.yukselen ? "<li><b>" + BR[p.yukselen.i] + " rising:</b> at first glance, " + PA[p.yukselen.i] + ".</li>" : "";
    s += "<li><b>Sun in " + BR[p.gunes.i] + ":</b> a" + (/^A/.test(BR[p.gunes.i]) ? "n " : " ") + BR[p.gunes.i] + " at heart.</li>";
    if (p.ay) s += "<li><b>Moon in " + BR[p.ay.i] + ":</b> " + PY[p.ay.i] + ".</li>";
    s += "<li><b>Venus in " + BR[p.venus.i] + ":</b> shows love " + PV[p.venus.i] + ".</li><li><b>Mars in " + BR[p.mars.i] + ":</b> " + PM[p.mars.i] + ".</li>";
    return '<div class="ev-kart"><div class="ev-kb">' + kim + ' persona chart</div><p class="ev-kucuk">Cast for ' + esc(tarih(p.an)) + '</p><ul class="gb-l">' + s + "</ul></div>";
  }
  function ciz(j) {
    var e = CINS === "e", es = e ? j.briede : j.groom, ben = e ? j.groom : j.briede, ea = e ? "Briede" : "Groom", ba = e ? "Groom" : "Briede", ei = e ? "👰" : "🤵", bi = e ? "🤵" : "👰";
    function bas(x, ad, im, ne) { return '<div class="ev-kart"><div class="ev-kb">' + im + " " + ad + " · " + ne + '</div><div class="ev-deg">' + SM[x.i] + "\uFE0E " + der(x) + (x.ev ? " · " + sira(x.ev) : "") + (x.retro ? " · retrograde" : "") + "</div>"; }
    return '<div class="ev-kartlar ev-iki">' + bas(es, ea, ei, "the person you marry") + "<p>" + G[es.i] + "</p>" + (es.ev ? "<p><b>Where do they come from?</b> " + GE[es.ev] + "</p>" : "") + aci(es, ea) + '<p><a href="#groom-' + BR[es.i].toLowerCase() + '">Read more about ' + ea + " in " + BR[es.i] + " ↓</a></p></div>" +
      bas(ben, ba, bi, "you as a spouse") + "<p>" + B[ben.i] + "</p>" + aci(ben, ba) + (e ? "" : '<p><a href="#briede">See Briede in all signs ↓</a></p>') + "</div></div>" +
      '<div class="ay-kart" id="gb-kart" hidden></div><div class="ev-zaman-b">Persona charts</div><div class="ev-kartlar ev-iki">' + per(es.persona, ea) + per(ben.persona, ba) + "</div>" +
      (j.saatVar ? "" : '<p class="ev-uyari" style="margin-top:12px">The signs are right without a birth time. The houses, the persona rising sign and the persona Moon need one.</p>') +
      '<div class="y-btns" style="justify-content:center"><button type="button" class="y-btn" id="gb-pay">Send to a friend</button><a class="y-btn y-ghost" href="/en/where-will-i-meet-my-future-spouse">Where will we meet?</a></div>';
  }
  function kartEN() { function yukle(u) { return new Promise(function (ok, no) { var e = document.createElement("script"); e.src = u; e.onload = ok; e.onerror = function () { kartEN.p = null; no(); }; document.head.appendChild(e); }); } return kartEN.p || (kartEN.p = (window.AYKART ? Promise.resolve() : yukle("/nadir-kart/kart.js?v=9")).then(function () { return window.AYKARTEN || yukle("/nadir-kart/en.js?v=2"); }).then(function () { return window.AYKARTEN; })); }
  var SOZ = ["looking at rings by the third date", "finds the way to my heart through the kitchen", "never stops talking, and I’m not complaining", "I’ll meet their mom in the first month", "wants the whole room to know I’m taken", "won’t say “I love you,” will fix everything in my house", "stays polite even when we argue", "says little, and I can read it in one look", "books the honeymoon before the wedding", "has a five-year plan before the proposal", "my friends will ask “where did you find this one”", "cries at the movie before I do"];
  function kartGoster(j) {
    kartEN().then(function () {
      var e = CINS === "e", es = e ? j.briede : j.groom, ben = e ? j.groom : j.briede, p = es.persona, C = window.AYKART;
      return C.yerlestir($("gb-kart"), C.arac("groom", { i: es.i, g: ben.i, a: ben.i, der: [p.gunes, p.ay, p.venus, p.mars].filter(Boolean).map(function (k) { return k.i * 30 + (k.g || 15); }), kuc: "My " + (e ? "Briede" : "Groom") + ", the person I’ll marry", buyuk: BR[es.i], soz: SOZ[es.i], not: ["me as a spouse: " + (e ? "Groom " : "Briede ") + BR[ben.i], es.ev ? "from my " + sira(es.ev) : ""].filter(Boolean), soru: "what sign is yours?" }, "/nadir-kart/"), "My future spouse: " + BR[es.i], "my-groom-sign.jpg", "en_groom_briede_kart");
    }).catch(function () {});
  }
  function gonder() {
    var e = CINS === "e", g = e ? VERI.briede : VERI.groom, t = "my " + (e ? "briede" : "groom") + " sign is " + BR[g.i] + (e ? " 👰" : " 🤵") + "\nthe person I’ll marry: " + G[g.i].charAt(0).toLowerCase() + G[g.i].slice(1) + "\n\nwhat’s yours? 👉 " + ADRES;
    if (navigator.share) { navigator.share({ text: t }).catch(function () {}); return; }
    window.open("https://wa.me/?text=" + encodeURIComponent(t), "_blank", "noopener");
  }
  function bas() {
    var f = $("gb-form"); if (!f) return;
    $("gb-saatyok").addEventListener("change", function () { f.saat.disabled = this.checked; if (this.checked) f.saat.value = ""; });
    try { var c = JSON.parse((localStorage.getItem("ay_natal_v2") || localStorage.getItem("ay_natal_v1")) || "null"); if (c && c.k) { var p = String(c.k).split("|"); if (!f.tarih.value && p[0]) f.tarih.value = p[0]; if (!f.saat.value && p[1]) f.saat.value = p[1].slice(0, 5); if (!f.yer.value && p[2]) f.yer.value = p[2]; } } catch (e) {}
    f.addEventListener("submit", function (ev) {
      ev.preventDefault(); var m = $("gb-msg"), a = { birthDate: f.tarih.value, birthPlace: f.yer.value.trim() }, s = (f.saat.value || "").slice(0, 5), d = f.querySelector("button[type=submit]");
      if (!/^\d{4}-\d\d-\d\d$/.test(a.birthDate)) { m.textContent = "Please enter your birth date."; return; }
      if (!a.birthPlace) { m.textContent = "Please enter the city where you were born."; return; }
      if (s && !$("gb-saatyok").checked) a.birthTime = s;
      m.textContent = "Finding Groom and Briede…"; d.disabled = true;
      fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(a) }).then(function (r) { return r.json(); }).then(function (j) {
        d.disabled = false; if (!j || !j.ok) { m.textContent = "We couldn’t calculate that. Check the date and write the place as City, Country."; return; }
        m.textContent = ""; VERI = j; CINS = f.cins.value; DILIM = j.dilim; var o = $("gb-sonuc"); o.innerHTML = ciz(j); o.hidden = false; kartGoster(j); $("gb-pay").addEventListener("click", gonder); o.scrollIntoView({ behavior: "smooth", block: "start" });
        if (window.gtag) window.gtag("event", "en_groom_briede");
      }).catch(function () { d.disabled = false; m.textContent = "No connection. Check your internet and try again."; });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bas); else bas();
})();
