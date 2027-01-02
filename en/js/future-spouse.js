/* future-spouse.js — Astro Yuvam (English): future spouse photo, sign, profession and meeting place.
   Hesap es-bul.js / es-foto.js ile aynıdır (betik: notlar araclar/en-es/js.py ile üretilir). Harita tarayıcıda hesaplanır; fotoğraf için yalnız yüz kartı,
   tanışma yeri aracı için doğum bilgisi sunucuya gider. Burç metinleri sayfadan okunur (#fs-<sign>). */
(function () {
  "use strict";
  var K = document.querySelector("[data-es]"), H = window.AyHesap; if (!K) return;
  var TUR = K.getAttribute("data-es"), VS = "\uFE0E", GUN = 864e5, API = "https://astro-rapor.onrender.com/api/", UC = API + "es-foto";
  var BN = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"], SL = BN.map(function (x) { return x.toLowerCase(); });
  var GL = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
  var G = { Sun: "the Sun", Moon: "the Moon", Mercury: "Mercury", Venus: "Venus", Mars: "Mars", Jupiter: "Jupiter", Saturn: "Saturn", Uranus: "Uranus", Neptune: "Neptune", Pluto: "Pluto" };
  var YON = ["Mars", "Venus", "Mercury", "Moon", "Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Saturn", "Jupiter"];
  var AL = [
    ["Management and public service", "manager, civil servant, business owner, city or government employee"],
    ["Health and care", "nurse, doctor, pharmacist, dietitian, childcare worker, vet"],
    ["Education and law", "teacher, professor, lawyer, consultant, publisher"],
    ["Business and sales", "shop owner, sales rep, buyer, import and export, e-commerce"],
    ["Finance and accounting", "banker, accountant, insurance agent, auditor, tax or credit specialist"],
    ["Engineering and skilled trades", "mechanical or electrical engineer, technician, electrician, auto mechanic"],
    ["Security, sports and field work", "soldier, police officer, firefighter, athlete, coach, surgeon"],
    ["Art, design and beauty", "designer, hairstylist, architect, musician, photographer, fashion"],
    ["Software and technology", "developer, data specialist, electronics, aviation, someone who works remotely"],
    ["Media, communication and writing", "journalist, marketer, social media manager, translator, logistics"],
    ["Food, hospitality and travel", "chef, café or restaurant, hotel, tour guide, cruise or shipping"],
    ["Construction, real estate and production", "contractor, real estate agent, farmer, factory work, land and property"]
  ];
  var PA = { Sun: { 0: 3, 7: 1 }, Moon: { 10: 3, 1: 3, 11: 1 }, Mercury: { 9: 3, 3: 3, 4: 1 }, Venus: { 7: 3, 3: 2, 10: 1 }, Mars: { 6: 3, 5: 3 }, Jupiter: { 2: 4, 10: 1, 3: 1 }, Saturn: { 11: 3, 0: 2, 5: 1 }, Uranus: { 8: 4 }, Neptune: { 1: 3, 7: 1, 10: 1 }, Pluto: { 4: 3, 1: 1 } };
  var BA = [{ 6: 2, 5: 1 }, { 4: 1, 11: 2, 7: 1 }, { 9: 2, 3: 2 }, { 10: 2, 1: 1 }, { 0: 2, 7: 1 }, { 1: 2, 4: 1, 9: 1 }, { 7: 1, 2: 1, 3: 1 }, { 4: 1, 1: 1, 6: 1 }, { 2: 2, 10: 1 }, { 0: 1, 11: 1, 5: 1 }, { 8: 3 }, { 1: 1, 7: 1, 10: 1 }];
  /* hiçbir alan ötekileri bastırmasın: 6.000 haritada sınanan denge katsayıları */
  var DN = [.99, 1.04, .66, .95, 1.61, 1.09, 1.05, .9, 1.32, 1.05, .9, 1.1];
  function $(s) { return K.querySelector(s); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function buyuk(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function sz(n) { return G[n].replace("the ", ""); }
  function sira(n) { return n + (["", "st", "nd", "rd"][n] || "th"); }
  function msg(x) { var M = $(".yk-msg"); M.textContent = x || ""; M.hidden = !x; }
  function yazi(s) { var e = document.querySelector(s); return e ? e.textContent.trim() : ""; }
  function bk(l) { return Math.floor(H.norm(l) / 30) % 12; }
  function olc(ad, v) { if (window.gtag) window.gtag("event", "en_es_" + ({ is: "meslek", kart: "foto", yer: "tanisma" }[TUR] || "burc") + "_" + ad, v || {}); }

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

  /* ---------- chart ---------- */
  var TB = null;
  function juno(t) {
    var J = window.AY_JUNO; if (!J) return null; if (!TB) TB = atob(J.v);
    function v(i) { return (TB.charCodeAt(2 * i) | (TB.charCodeAt(2 * i + 1) << 8)) / 100; }
    var x = (t / GUN + 2440587.5 - J.j0) / J.adim, i = Math.floor(x), u = x - i, p = [v(i - 1), v(i), v(i + 1), v(i + 2)];
    for (var k = 1; k < 4; k++) { while (p[k] - p[k - 1] > 180) p[k] -= 360; while (p[k] - p[k - 1] < -180) p[k] += 360; }
    return H.norm(-u * (u - 1) * (u - 2) / 6 * p[0] + (u + 1) * (u - 1) * (u - 2) / 2 * p[1] - (u + 1) * u * (u - 2) / 2 * p[2] + (u + 1) * u * (u - 1) / 6 * p[3]);
  }
  function harita(t, yer) {
    var c = yer ? H.evUclari(t, yer.lat, yer.lon) : null, p = {}, o;
    for (var n in G) { o = H.boylam(n, t); p[n] = { l: o, b: bk(o), ev: c ? H.evBul(o, c) : 0 }; }
    o = juno(t); if (o !== null) p.Juno = { l: o, b: bk(o), ev: c ? H.evBul(o, c) : 0 };
    var h = { p: p, saat: !!c };
    if (c) { h.b7 = bk(c[7]); h.y7 = YON[h.b7]; h.b4 = bk(c[4]); h.y4 = YON[h.b4]; h.i7 = []; h.i4 = []; for (n in G) { if (p[n].ev === 7) h.i7.push(n); if (p[n].ev === 4) h.i4.push(n); } }
    return h;
  }
  function burcIsaret(h) {
    var L = [], p = h.p;
    if (h.saat) {
      L.push([h.b7, 3, "Your 7th house, the house of marriage, begins in " + BN[h.b7]]);
      L.push([p[h.y7].b, 3, buyuk(G[h.y7]) + ", the ruler of your 7th house, is in " + BN[p[h.y7].b]]);
      h.i7.forEach(function (n) { L.push([p[n].b, 2, "You have " + G[n] + " in your 7th house, in " + BN[p[n].b]]); });
    }
    if (!(h.saat && h.y7 === "Venus")) L.push([p.Venus.b, h.saat ? 1 : 2, "Venus, who you like, is in " + BN[p.Venus.b]]);
    if (!(h.saat && h.y7 === "Mars")) L.push([p.Mars.b, 1, "Mars, who you're drawn to, is in " + BN[p.Mars.b]]);
    if (p.Juno) L.push([p.Juno.b, h.saat ? 2 : 3, "Juno, the marriage asteroid, is in " + BN[p.Juno.b]]);
    return L;
  }
  function burcSirala(h) {
    var L = burcIsaret(h), P = [], i; for (i = 0; i < 12; i++) P.push({ b: i, p: 0, n: [] });
    L.forEach(function (x) { P[x[0]].p += x[1]; P[x[0]].n.push(x[2]); });
    return P.filter(function (x) { return x.p; }).sort(function (a, b) { return b.p - a.p || b.n.length - a.n.length || (h.saat ? (b.b === h.b7) - (a.b === h.b7) : 0) || a.b - b.b; });
  }
  function isSirala(h) {
    var P = AL.map(function (x, i) { return { a: i, p: 0 }; }), p = h.p;
    function kat(T, w) { for (var a in T) P[a].p += T[a] * w; }
    kat(PA[h.y4], 1.2); kat(BA[p[h.y4].b], .8); kat(BA[h.b4], 1.2); h.i4.forEach(function (n) { kat(PA[n], 1.4); });
    kat(PA[h.y7], 1); kat(BA[p[h.y7].b], .7); h.i7.forEach(function (n) { kat(PA[n], .7); });
    P.forEach(function (x) { x.p *= DN[x.a]; });
    return P.sort(function (a, b) { return b.p - a.p || a.a - b.a; });
  }

  /* ---------- photo card (same order as lib/yuz.js) ---------- */
  var SIRA = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"];
  var YUZ = ["long and lean, high cheekbones", "broad, with full cheeks", "narrow and lively", "round and soft", "wide forehead, strong jaw", "slim and delicate", "balanced, heart-shaped", "square jaw, deep gaze", "long but full, open forehead", "long and thin, clear bone structure", "long, straight lines, hard to forget", "wide and gentle"];
  var BURUN = ["round eyes, prominent nose", "heavy-lidded eyes, short round nose", "narrow eyes, long thin nose", "almond eyes, small upturned nose", "sharp eyes, a bump on the nose", "large eyes, straight strong nose", "deep-set eyes, wide nose"];
  var GOZ = ["dark brown", "hazel green", "light brown", "gray", "amber", "hazel", "green", "almost black", "honey", "very dark brown", "light blue", "blue-green"];
  var SAC = ["copper red", "jet black", "dark brown", "chestnut", "honey blond", "very dark brown", "light brown", "dark burgundy brown", "golden brown", "raven black", "ash blond", "dark blond"];
  var MK = ["very short pixie cut", "short choppy bob", "high ponytail", "thick straight hair past the chest", "blunt shoulder-length cut", "low bun", "chin-length bob with bangs", "long wispy layers", "short hair tucked behind the ears", "soft shoulder-length waves", "loose braid over one shoulder", "wavy, half up", "big curly mane", "long glossy waves", "big shoulder-length curls", "sleek low ponytail", "straight, parted in the middle", "neat chignon", "long with curtain bangs", "side-parted waves", "loose updo", "straight, down to the waist", "dense natural curls", "short and slicked back", "long and windblown", "two loose braids", "messy top knot", "sharp jaw-length bob", "straight with a middle part", "tight high bun", "short asymmetrical cut", "one side shaved", "shaggy layers", "very long loose waves", "fine, straight, to the shoulders", "soft messy low bun"];
  var ME = ["*shaved head", "short spiky hair", "*bald", "thick hair brushed back", "short dense hair", "hair down to the shoulders", "floppy fringe", "medium messy hair", "curls on top, short sides", "waves falling on the forehead", "-short hair, open forehead", "straight, ear-length", "big curly mane", "long hair in a bun", "full swept-back hair", "neat side part", "very short crop", "-thin, neatly combed hair", "medium wavy hair", "silky, ear-length", "high quiff", "*bald", "slicked back", "tight short curls", "windblown, longish", "buzz cut", "short ponytail", "-short hair, high forehead", "crew cut", "-short hair at the sides, bare on top", "mullet", "shaved sides, long on top", "round afro", "wavy, to the shoulders", "fine soft hair", "shaggy layers"];
  var TEN = ["sun-tanned", "olive", "fair and rosy", "very pale", "golden tan", "light wheat", "porcelain", "deep brown", "tanned with freckles", "brown", "light and cool", "pale with freckles"];
  var YAPI = ["medium height, lean and quick", "short and sturdy", "slim, narrow shoulders", "short and soft", "tall, broad shoulders", "slender, medium height", "tall and graceful", "compact and muscular", "very tall and athletic", "thin and bony", "tall and solid", "soft, medium height"];
  var BAKIS = ["laughing out loud", "smiling calmly", "one eyebrow up, playful", "shy smile", "sure of themselves", "polite smile", "head tilted, smiling", "steady, deep gaze", "eyes crinkled with laughter", "serious but warm", "curious", "smiling, a little far away"];
  var IZ = ["freckles on the nose", "a small mole near the eye", "round glasses", "dimples", "a cleft chin", "a gap between the front teeth", "striking cheekbones", "a small piece of jewelry", "dreamy eyes", "strong eyebrows"];
  var TARZ = ["sporty", "comfortable and well made", "young and patterned", "soft and loose", "eye-catching", "simple and ironed", "elegant and matching", "dark and fitted", "ready for the outdoors", "serious and classic", "unusual", "flowing and dreamy"];
  var IYI = [[4, 0], [3, 1], [2, 5], [1, 6, 11], [0, 7, 9], [8, 11, 3], [9, 10, 6]], ZOR = [[10, 6], [9, 7], [8, 11], [7, 0, 5], [6, 1, 3], [2, 5, 9], [3, 4, 0]];
  /* same order as the place list on the server; {n}: the woman / the man */
  var YZ = [null, ["I might lock eyes with {n} I'm going to marry on the street", "I might meet {n} I'm going to marry outside a café"], ["I might run into {n} I'm going to marry at the market", "{n} I'm going to marry might be right in front of me at the bakery"], ["I might meet {n} I'm going to marry on a short trip", "{n} I'm going to marry might be on the street I walk down every day"], ["I might meet {n} I'm going to marry on a family visit", "I might meet {n} I'm going to marry at a family dinner"], ["{n} I'm going to marry might be standing next to me at a concert", "{n} I'm going to marry might sign up for the same class"], ["I might meet {n} I'm going to marry through work", "I might meet {n} I'm going to marry while working out"], ["I might meet {n} I'm going to marry at a wedding", "a friend might introduce me to {n} I'm going to marry"], ["{n} I'm going to marry might move to my neighbourhood", "{n} I'm going to marry might move in nearby"], ["I might meet {n} I'm going to marry at the airport", "{n} I'm going to marry might get on the same train"], ["I might meet {n} I'm going to marry in a meeting", "I might meet {n} I'm going to marry at a seminar"], ["{n} I'm going to marry might be at my friends' table", "I might meet {n} I'm going to marry at a picnic"], ["I might run into {n} I'm going to marry by the sea", "I might run into {n} I'm going to marry at the library"]];
  /* same words as lib/nerede-tanis-en.js */
  var YER = ["", "Right where you are, when you aren't looking", "While shopping, or over a money matter", "In your neighborhood, at school or in a message", "Back home, or through family", "At a party, in a class or on vacation", "At work, or somewhere you go every day", "Through someone you both know", "While moving, or at a fresh start", "On a trip or abroad", "In your professional circle", "In a group of friends, or online", "Somewhere quiet, when you least expect it"];
  var HUY = ["Brave, honest, impatient", "Calm, loyal, fond of comfort", "Talkative, curious, cheerful", "Caring, home-loving, sensitive", "Generous, proud, warm", "Hardworking, precise, thoughtful", "Polite, easygoing, indecisive", "Deep, loyal, jealous", "Cheerful, blunt, a traveler", "Serious, responsible, patient", "Independent, clever, different", "Emotional, dreamy, kind"];
  var NIT = [2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1], EVM = [0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 1, 1, 2], YD = ["the east", "the south", "the west", "the north", "the east", "the south", "the west", "the north", "the east", "the south", "the west", "the north"];
  function uzak(h) {
    var p = h.p, t = 0, w = 0, k = (p.Venus.b + 6) % 12, kb = p[YON[k]].b, ana = kb; function e(m, a) { t += m * a; w += a; }
    if (h.saat) { ana = p[h.y7].b; e(NIT[h.b7], 3); e(NIT[ana], 3); e(EVM[p[h.y7].ev], 2); }
    e(NIT[p.Venus.b], h.saat ? 2 : 3); e(NIT[kb], h.saat ? 2 : 3);
    var q = t / w, m = q < .75 ? 0 : q < 1.25 ? 1 : 2, ev = h.saat ? p[h.y7].ev : 0;
    return (m === 0 ? "Close by, from your own area" : m === 1 ? "A few hours away, toward " + YD[ana] : (ev === 9 || ev === 12) ? "Far away, maybe another country" : "Far away, toward " + YD[ana]) + (m > 0 && ev && ev <= 4 ? ". But you meet in your own surroundings" : m === 0 && (ev === 9 || ev === 12) ? ". But you meet while you're away" : "");
  }
  function aci(a, b) { var d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; }
  function sade(ad) { return sade2(String(ad || "").trim().split(/\s+/)[0]); }
  var TERS = [[3, 4, 6, 8, 10, 11], [2, 6, 9], [1, 3, 4, 10, 11], [4, 6, 8, 9, 10], [], [1, 3, 4, 10, 11], [9], [4, 6, 8, 10, 11], [0, 1, 2, 3, 5, 7, 9, 11], [4, 6, 8, 10, 11], [1, 3, 7, 11], [4, 7, 8, 9, 10]];
  function kart(h, kadin, yas, ad) {
    var p = h.p, b7 = h.saat ? h.b7 : (p.Sun.b + 6) % 12, y = YON[b7], Y = p[y], yi = SIRA.indexOf(y), ev = h.saat ? Y.ev : (Y.b - p.Sun.b + 12) % 12 + 1, iz = -1, en = 99, dolu = h.saat && h.i7.length;
    function dl(n, boy) { return Math.min(Math.floor(30 / boy) - 1, Math.floor(p[n].l % 30 / boy)); }
    if (dolu) iz = SIRA.indexOf(h.i7.slice().sort(function (a, b) { return aci(p[a].l, Y.l) - aci(p[b].l, Y.l); })[0]);
    else SIRA.forEach(function (n, i) { if (n === y) return; [0, 60, 90, 120, 180].forEach(function (a) { var s = Math.abs(aci(p[n].l, Y.l) - a); if (s < en) { en = s; iz = i; } }); });
    var dogu = (p.Sun.l - Y.l + 360) % 360 < 180, e = yas + (yi === 6 || iz === 6 ? 2 : 0) + (yi === 2 ? -1 : 0) + (dogu ? 0 : 1), ask = kadin ? "Venus" : "Mars", ob = kadin ? "Mars" : "Venus";
    e = Math.max(23, Math.min(68, Math.round(e)));
    var ju = p.Juno ? p.Juno.b : Y.b, md = p[ask].b * 3 + dl(ask, 10), ters = TERS[b7].indexOf(p[ob].b) >= 0, yp = ters ? b7 : p[ob].b, gz = IYI[yi].indexOf(Y.b) >= 0 ? 2 : ZOR[yi].indexOf(Y.b) >= 0 ? 0 : 1;
    if (!kadin && (b7 === 1 || b7 === 4)) while (/[*-]/.test(ME[md][0])) md = (md + 1) % 36;
    var k = [b7, yi, Y.b, iz, ju, md, p.Sun.b, p.Moon.b, p.Mercury.b, yp, ev, dl("Venus", 15), p.Moon.b * 3 + dl("Moon", 10), dl("Mercury", 2.5), gz, e];
    var t = 7, s = [p.Sun.l, p.Moon.l, p.Venus.l, p.Mars.l].map(function (x) { return Math.round(x * 100); }).join() + b7 + sade(ad), i; for (i = 0; i < s.length; i++) t = (t * 31 + s.charCodeAt(i)) % 1999999973;
    var m = (kadin ? MK : ME)[md], kel = m[0] === "*"; if (m[0] === "-") m = e < 32 ? "buzz cut" : m.slice(1); if (kel) m = m.slice(1);
    var ten = (ju === 7 || ju === 9) && [4, 6, 8, 10, 11].indexOf(Y.b) >= 0 ? "warm tan" : TEN[ju], ev7 = (h.saat ? "7th house" : "7th sign from your Sun") + " in " + BN[b7];
    return { k: k, t: t, kadin: kadin, yazi: YZ[ev][k[11]].replace("{n}", kadin ? "the woman" : "the man"),
      neden: [["Face", YUZ[b7], ev7], ["Eyes and nose", BURUN[yi], "7th house ruler: " + sz(y)], ["Eye color", GOZ[p.Moon.b], "Moon in " + BN[p.Moon.b]], [kel ? "Eyebrows" : "Hair color", SAC[Y.b], sz(y) + " in " + BN[Y.b]], ["Hair", m, sz(ask) + " in " + BN[p[ask].b]], ["Skin", ten, "Juno in " + BN[ju]], ["Height and build", YAPI[yp], ters ? ev7 : sz(ob) + " in " + BN[p[ob].b]], ["Expression", BAKIS[p.Mercury.b], "Mercury in " + BN[p.Mercury.b]], ["What stands out", IZ[iz], sz(SIRA[iz]) + (dolu ? " in your 7th house" : ", closest aspect to the ruler")], ["Style", TARZ[p.Moon.b], "Moon in " + BN[p.Moon.b]]] };
  }
  var ANAHTAR = "ay_es_foto_en", GUNLUK = 3;
  function oku() { try { var d = JSON.parse(localStorage.getItem(ANAHTAR)) || {}; } catch (e) { d = {}; } d.kisi = d.kisi || {}; var b = new Date(), g = b.getFullYear() + "-" + b.getMonth() + "-" + b.getDate(); if (d.gun !== g) { d.gun = g; d.say = 0; } return d; }
  function yaz(d) { try { localStorage.setItem(ANAHTAR, JSON.stringify(d)); } catch (e) {} }
  function adres(K) { return "/es-foto-kayit/en-" + (K.kadin ? "k" : "e") + K.t + "-" + (K.n || 0); }
  function dolap() { return window.caches ? caches.open("ay-es-foto") : Promise.reject(); }
  function resme(b) { return new Promise(function (ol, ret) { var i = new Image(); i.onload = function () { ol(i); }; i.onerror = ret; i.src = URL.createObjectURL(b); }); }
  function hatirla(K) { var x = oku().kisi[(K.kadin ? "k" : "e") + K.t]; if (x) K.n = x.n; return K; }
  function iste(K) {
    var D = oku(), A = (K.kadin ? "k" : "e") + K.t, tanidik = D.kisi[A];
    return dolap().then(function (c) { return c.match(adres(K)); }).then(function (r) { return r ? r.blob() : null; }).catch(function () { return null; }).then(function (b) {
      if (b) return b;
      if (!tanidik && D.say >= GUNLUK) throw new Error("kisi");
      return fetch(UC, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ k: K.k, kadin: K.kadin, t: K.t, n: K.n || 0, lang: "en" }) }).then(function (r) {
        if (!r.ok) return r.json().catch(function () { return {}; }).then(function (j) { throw new Error(j.sebep || "hata"); });
        return r.blob();
      }).then(function (B) {
        D = oku(); if (!D.kisi[A]) D.say++; D.kisi[A] = { n: K.n || 0 }; yaz(D);
        dolap().then(function (c) { c.put(adres(K), new Response(B, { headers: { "Content-Type": B.type } })); return c.keys().then(function (l) { if (l.length > 8) c.delete(l[0]); }); }).catch(function () {});
        return B;
      });
    }).then(resme);
  }
  function ciz(c, im, yazi) {
    var W = 1080, Y = 1920, x = c.getContext("2d"), o = Math.max(W / im.naturalWidth, Y / im.naturalHeight), w = im.naturalWidth * o, h = im.naturalHeight * o, F = '-apple-system,"Segoe UI",Roboto,"Noto Sans",Arial,sans-serif'; c.width = W; c.height = Y;
    x.drawImage(im, (W - w) / 2, (Y - h) / 2, w, h);
    x.font = "600 54px " + F; x.textAlign = "center"; x.textBaseline = "middle";
    x.save(); x.font = "700 34px " + F; x.fillStyle = "rgba(255,255,255,.2)"; [[150, 90], [560, 120], [950, 80], [80, 640], [1010, 620], [110, 1180], [980, 1170], [250, 1660], [820, 1680]].forEach(function (p) { x.save(); x.translate(p[0], p[1]); x.rotate(-.42); x.fillText("astroyuvam.com", 0, 0); x.restore(); }); x.restore();
    var L = [], s = "", S = yazi.split(" "), tm = x.measureText(yazi).width, en = tm > 700 ? Math.min(760, tm / Math.ceil(tm / 700) + 90) : 700; S.forEach(function (q) { var d = s ? s + " " + q : q; if (x.measureText(d).width > en && s) { L.push(s); s = q; } else s = d; }); L.push(s);
    var y0 = 1430 - (L.length - 1) * 42; x.fillStyle = "#fff"; L.forEach(function (l, i) { var g = x.measureText(l).width + 56; kutu(W / 2 - g / 2, y0 + i * 84 - 43, g, 86, 18); });
    x.fillStyle = "#111"; L.forEach(function (l, i) { x.fillText(l, W / 2, y0 + i * 84 + 2); });
    x.font = "500 27px " + F; x.shadowColor = "rgba(0,0,0,.7)"; x.shadowBlur = 8; x.fillStyle = "rgba(255,255,255,.92)"; x.fillText("astroyuvam.com · made with AI", W / 2, 1852); x.shadowBlur = 0;
    function kutu(a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); x.fill(); }
  }

  /* ---------- results ---------- */
  var son = null;
  function bas(gl, et, ad, dr) { return '<div class="yk-bas"><span class="yk-gl" aria-hidden="true">' + gl + '</span><div><div class="yk-et">' + et + '</div><div class="yk-ad">' + ad + '</div><div class="yk-dr">' + dr + "</div></div></div>"; }
  function sor(q) { return '<div class="yy-kutu es-tut"><b>' + q + '</b><p class="yk-dug"><button type="button" class="yk-btn3" data-tut="1">Yes, it matches</button><button type="button" class="yk-btn3" data-tut="0">No, not really</button></p></div>'; }
  function liste(L) { return '<ul class="es-l">' + L.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }
  function kartEN() { function yukle(u) { return new Promise(function (ok, no) { var e = document.createElement("script"); e.src = u; e.onload = ok; e.onerror = function () { kartEN.p = null; no(); }; document.head.appendChild(e); }); } return kartEN.p || (kartEN.p = (window.AYKART ? Promise.resolve() : yukle("/nadir-kart/kart.js?v=9")).then(function () { return window.AYKARTEN || yukle("/nadir-kart/en.js?v=2"); }).then(function () { return window.AYKARTEN; })); }
  function kartGoster(tur, v) {
    kartEN().then(function (E) { var C = window.AYKART, h = v.h, der = h ? ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"].filter(function (k) { return h.p[k]; }).map(function (k) { return h.p[k].l; }) : [], S;
      if (tur === "burc") { S = burcSirala(h); return E.sign($(".ay-kart"), "spouse", { i: S[0].b, g: S[1] ? S[1].b : S[0].b, a: S[1] ? S[1].b : S[0].b, der: der, not: S[1] ? ["second guess: " + BN[S[1].b]] : [] }); }
      if (tur === "is") { S = isSirala(h); var ad = AL[S[0].a][0].replace(",", "").split(" "); return C.yerlestir($(".ay-kart"), C.arac("is", { i: h.b4, g: h.b7, a: S[0].a, der: der, kuc: "My future spouse’s job", buyuk: ad[0], buyuk2: ad.slice(1).join(" "), soz: ["they’ll run our house like a meeting", "I’ll sneeze once and get three questions", "I’m never winning an argument", "they’ll haggle, I’ll carry the bags", "they’ll split the bill in their head", "nothing in our house stays broken for long", "I’ll feel safe walking home at night", "they’re picking the paint colors", "“just a minute” will mean two hours", "my friends will text them instead of me", "I’m never cooking again", "they’ll knock on the walls before we buy the house"][S[0].a], not: ["second guess: " + AL[S[1].a][0].toLowerCase()], soru: "what does yours do?" }, "/nadir-kart/"), "My future spouse’s job", "future-spouse-job.jpg", "en_es_is_kart"); }
      var y = v.d.kartlar.filter(function (k) { return k.tur === "yedinci"; })[0], s = v.d.kartlar.filter(function (k) { return k.tur === "serendip"; })[0]; if (!y || !y.ev) return;
      var r = (y.ev + 2) % 12, q = (r + 4) % 12, D = [], O = [], i; for (i = 1; i <= 12; i++) { D.push((70 + (i - y.ev) * 30 + 720) % 360); O.push(i === y.ev ? 36 : 14); }
      E.kart($(".ay-kart"), { gorsel: ["konum"], renk: [C.R[r][0], C.R[r][1], C.R[q][2], C.R[r][3], C.R[q][2]], kuc: "Where I’ll meet my spouse", buyuk: [["Without","looking"], ["While","shopping"], ["Around the","corner"], ["Through","family"], ["Somewhere","fun"], ["At","work"], ["Through","a friend"], ["During","a big change"], ["On a","trip"], ["In my","career circle"], ["In a","friend group"], ["Somewhere","quiet"]][y.ev - 1][0], buyuk2: [["Without","looking"], ["While","shopping"], ["Around the","corner"], ["Through","family"], ["Somewhere","fun"], ["At","work"], ["Through","a friend"], ["During","a big change"], ["On a","trip"], ["In my","career circle"], ["In a","friend group"], ["Somewhere","quiet"]][y.ev - 1][1], soz: ["please not on a day I’m wearing pajamas outside", "I guess I need to shop more often", "my mom was right, I should go out more", "no more excuses to skip family dinners", "I’m done saying “I’ll stay in tonight”", "I’m dressing up for work tomorrow", "friends, please introduce me to people", "I’ll be extra nice to the new neighbors", "bag packed, just missing a ticket", "turning my camera on in every meeting now", "I’m not canceling on the group chat again", "it’ll be the day I didn’t brush my hair"][y.ev - 1], not: s && s.yer ? ["thanks to " + s.yer.charAt(0).toLowerCase() + s.yer.slice(1)] : [], soru: "where’s yours?", der: D, boy: O }, "Where I’ll meet my spouse", "where-we-meet.jpg", "en_nerede_kart");
    }).catch(function () {});
  }
  var DUG = '<div class="yk-dug"><button type="button" class="yk-btn2" data-paylas>Send to a friend</button>';
  var RAPOR = '<div class="yy-kutu es-zam"><b>Curious about the rest of your chart?</b><p>Your Birth Chart Report has a whole chapter on how you love and the partner you keep meeting, plus your next twelve months with dates. More than 30 pages, written for your chart.</p><p class="yk-dug"><a class="yk-btn2" href="/en/birth-chart-report">See what’s inside</a></p><p class="yk-saat">$9.99, paid once.</p></div>';
  function saatsiz(x) { return '<p class="ev-uyari">' + x + " Your birth certificate or a parent is the best place to find it.</p>"; }
  function gosterBurc(h, yer) {
    var S = burcSirala(h), a = S[0], b = S[1], c = S[2], top = S.reduce(function (x, y) { return x + y.n.length; }, 0), o;
    o = bas(GL[a.b] + VS, "Strongest sign", BN[a.b], (a.n.length === 1 ? "your heaviest indicator is here" : a.n.length + " of your " + top + " indicators are here") + (yer ? " · " + esc(yer.ad) : ""));
    o += '<p class="yk-kisa">' + esc(yazi("#fs-" + SL[a.b] + " p")) + ' <a href="#fs-' + SL[a.b] + '">Read more</a></p><div class="ay-kart" hidden></div>' + liste(a.n);
    if (b) o += '<div class="yk-ucler es-iki">' + [b, c].filter(Boolean).map(function (x, i) { return '<a class="yk-uc" href="#fs-' + SL[x.b] + '"><i>' + (i ? "Third" : "Second") + " sign</i><b><span aria-hidden=\"true\">" + GL[x.b] + VS + "</span>" + BN[x.b] + "</b><small>" + esc(x.n[0]) + "</small></a>"; }).join("") + "</div>";
    o += '<div class="yy-kutu nb-es"><b>Is there someone on your mind?</b><p>Add their birth date and we’ll compare it with the signs in your chart.</p><label>Their birth date<input type="date" class="es-t2" data-dg min="1900-01-01" max="2030-12-31" aria-label="Their birth date"></label><div class="nb-r2 es-r2" aria-live="polite"></div></div>';
    if (!h.saat) o += saatsiz("Without a birth time we could only read Venus, Mars and Juno. Add your time and birthplace and your marriage house joins in.");
    o += sor("Already married? Is your spouse’s sign one of these three?") + DUG + '<a class="yk-btn3" href="/en/future-spouse-profession-calculator">What do they do for work?</a></div>' + RAPOR;
    son = { h: h, m: "the sign I’m going to marry, according to my chart: " + BN[a.b] + (b ? "\nsecond guess: " + BN[b.b] : "") + "\n\nwhat’s yours? 👉 " };
    return o;
  }
  function gosterIs(h, yer) {
    var S = isSirala(h), a = S[0], y = AL[a.a], n = h.i4.map(function (x) { return G[x]; }), o;
    var nn = n.length > 1 ? n.slice(0, -1).join(", ") + " and " + n[n.length - 1] : n[0];
    o = '<div class="es-is"><div class="yk-et">Your spouse’s strongest field</div><div class="yk-ad">' + y[0] + "</div><p>For example: " + y[1] + ".</p></div>" +
      '<p class="yk-kisa">' + esc(yazi("#fs-" + SL[h.b4] + " p")) + ' <a href="#fs-' + SL[h.b4] + '">Read more</a></p><div class="ay-kart" hidden></div>' +
      '<div class="yk-ucler es-iki">' + [S[1], S[2]].map(function (x, i) { return '<div class="yk-uc"><i>' + (i ? "Third" : "Second") + " possibility</i><b>" + AL[x.a][0] + "</b><small>" + AL[x.a][1] + "</small></div>"; }).join("") + "</div>" +
      '<div class="yy-kutu"><b>Where does your chart say this?</b><p>Your 4th house is in ' + BN[h.b4] + ". Its ruler, " + G[h.y4] + ", is in " + BN[h.p[h.y4].b] + " in your " + sira(h.p[h.y4].ev) + " house. " + (n.length ? "You have " + nn + " in the 4th house, so " + (n.length > 1 ? "those themes come" : "that theme comes") + " into their work." : "Your 4th house is empty, so the ruler does the talking.") + " The planet that describes your spouse is " + G[h.y7] + ", in " + BN[h.p[h.y7].b] + ".</p>" + (yer ? '<p class="yk-saat">Calculated for ' + esc(yer.ad) + ".</p>" : "") + "</div>" +
      sor("Already married? Does your spouse work in one of these fields?") + DUG + '<a class="yk-btn3" href="/en/what-zodiac-sign-will-i-marry">What’s their sign?</a></div>' + RAPOR;
    son = { h: h, m: "my future spouse’s job, according to my chart: " + y[0].toLowerCase() + "\nsecond guess: " + AL[S[1].a][0].toLowerCase() + "\n\nwhat does yours do? 👉 " };
    return o;
  }
  function gosterFoto(h, yer, kadin, yas, ad) {
    var S = burcSirala(h), I = h.saat ? AL[isSirala(h)[0].a] : null, b = S[0].b, C = hatirla(kart(h, kadin, yas, ad));
    var L = [["Sign", "Strong " + BN[b]], ["Character", HUY[b]]]; if (I) L.push(["Work", I[0]]); L.push(["From", uzak(h)]); if (h.saat) L.push(["You meet", YER[h.p[h.y7].ev]]);
    son = { h: h, K: C, m: C.yazi + " 😳\n\nwho’s yours? 👉 " };
    return '<div class="ef-cer"><canvas class="es-kart" width="1080" height="1920" role="img" aria-label="The photo made from your chart"></canvas><div class="ef-bek" role="status"></div></div>' +
      '<div class="ef-alt" hidden><div class="yk-dug"><button type="button" class="yk-btn2" data-resim>Share to your story</button><button type="button" class="yk-btn3" data-indir>Download</button></div><div class="yk-dug"><button type="button" class="yk-btn3" data-paylas>Send to a friend, who’s theirs?</button></div>' +
      '<p class="ef-not">Made with AI from the signs in your chart. This isn’t a real person. It’s a symbolic reading, not a definite prediction.</p><button type="button" class="ef-yeni" data-yeni' + (C.n ? " hidden" : "") + ">Something odd in the photo? Take it again</button></div>" +
      '<div class="yy-kutu"><b>Where does your chart get this face?</b><dl class="ef-sat ef-ned">' + C.neden.map(function (x) { return "<dt>" + esc(x[0]) + "</dt><dd>" + esc(buyuk(x[1])) + "<small>" + esc(x[2]) + "</small></dd>"; }).join("") + "</dl></div>" +
      '<div class="yy-kutu"><b>What are they like?</b><dl class="ef-sat">' + L.map(function (x) { return "<dt>" + x[0] + "</dt><dd>" + esc(x[1]) + "</dd>"; }).join("") + "</dl></div>" +
      (h.saat ? "" : saatsiz("Without a birth time the houses are counted from your Sun sign. Add your time and the face and the meeting place come from your own houses.")) +
      sor("Already married? Does it look like your spouse?") + '<div class="yk-dug"><a class="yk-btn3" href="/en/what-zodiac-sign-will-i-marry">Their zodiac sign</a><a class="yk-btn3" href="/en/where-will-i-meet-my-future-spouse">Where you’ll meet</a></div>' + RAPOR;
  }
  /* Hak bittiğinde geri sayım. Fotoğraf hakkı 00.00 UTC'de, kişi hakkı cihazın gece yarısında yenilenir. */
  var sayac = 0;
  function geriSay(B, tur) {
    if (tur === "site") { /* No clock: the provider does not always reopen at the stated hour (2 Jan 2027). */
      clearInterval(sayac); B.innerHTML = '<b>The photo queue is full right now</b><span>Save your details and come back a little later without typing them again. You can already read about the person in your chart below.</span><button type="button" class="yk-btn2" style="flex:none" data-sakla>Save my details for later</button>'; return;
    }
    var s = new Date(), hedef = tur === "site" ? Date.UTC(s.getUTCFullYear(), s.getUTCMonth(), s.getUTCDate() + 1) : new Date(s.getFullYear(), s.getMonth(), s.getDate() + 1).getTime(), z = new Date(hedef), iki = function (n) { return (n < 10 ? "0" : "") + n; }, an = iki(z.getHours()) + ":" + iki(z.getMinutes());
    B.classList.add("ef-dol"); B.innerHTML = '<div class="ef-hal" aria-hidden="true"><i>Time left</i><strong></strong></div><b>' + (tur === "site" ? "Today’s photos are all taken" : "You’ve looked at 3 people today") + "</b><span>" + (tur === "site" ? "New photos open at " + an + " your time. You can already read about the person in your chart below." : "Your next one opens at " + an + ". Photos you already have still open with the same details.") + '</span><button type="button" class="yk-btn2" data-sakla>Save my details for later</button>';
    var D = B.querySelector("strong"), O = B.querySelector(".ef-hal");
    function yaz1() {
      var k = Math.max(0, Math.ceil((hedef - Date.now()) / 1e3)); if (!B.isConnected || !B.contains(D)) return clearInterval(sayac);
      D.textContent = iki(Math.floor(k / 3600)) + ":" + iki(Math.floor(k / 60) % 60) + ":" + iki(k % 60); O.style.setProperty("--o", (1 - k / 86400).toFixed(4));
      if (!k) { clearInterval(sayac); B.innerHTML = '<b>New photos are open</b><button type="button" class="yk-btn2" data-tekrar>Show my photo</button>'; }
    }
    clearInterval(sayac); yaz1(); sayac = setInterval(yaz1, 1e3);
  }
  function fotoGetir() {
    var C = son.K, B = $(".ef-bek"), A = $(".ef-alt"), V = $(".es-kart"); B.style.display = ""; B.classList.remove("ef-dol"); clearInterval(sayac); A.hidden = true;
    B.innerHTML = "<b>Your chart is ready</b><span>The photo is on its way, a few seconds</span>";
    iste(C).then(function (im) {
      if (son.K !== C) return; ciz(V, im, C.yazi); V.setAttribute("aria-label", "The photo made from your chart. The caption says: " + C.yazi); B.style.display = "none"; A.hidden = false; olc("cikti"); try { localStorage.removeItem("ay_es_sonra_en"); } catch (x) {}
    }).catch(function (e) {
      if (son.K !== C) return; var m = e.message;
      if (m === "kisi" || m === "site") geriSay(B, m); else B.innerHTML = '<b>The photo didn’t arrive</b><span>The connection may have dropped.</span><button type="button" class="yk-btn2" style="flex:none" data-tekrar>Try again</button>';
      olc("hata", { sebep: m });
    });
  }
  function resim(b, indir) {
    olc(indir ? "indir" : "paylas");
    $(".es-kart").toBlob(function (B) { if (!B) return; var d = new File([B], "first-meeting.jpg", { type: "image/jpeg" });
      if (!indir && navigator.canShare && navigator.canShare({ files: [d] })) navigator.share({ files: [d] }).catch(function () {});
      else { var a = document.createElement("a"); a.href = URL.createObjectURL(B); a.download = d.name; document.body.appendChild(a); a.click(); a.remove(); b.textContent = "Saved"; } }, "image/jpeg", .93);
  }
  function onaBak(T) {
    var R = $(".es-r2"), p = T.split("-").map(Number), tz = bizimTz(); if (!R || !p[0] || p[0] < 1900) return;
    var t0 = H.yerelUTC(p[0], p[1], p[2], 0, 0, tz), t = t0 + GUN / 2, M = burcIsaret(son.h), isr = {}, say = 0;
    M.forEach(function (x) { isr[x[0]] = 1; });
    R.innerHTML = "<ul>" + ["Sun", "Moon", "Venus", "Mars"].map(function (g) {
      var b = [bk(H.boylam(g, t))];
      if (g === "Moon" || g === "Sun") [t0, t0 + GUN - 1e3].forEach(function (z) { var q = bk(H.boylam(g, z)); if (b.indexOf(q) < 0) b.push(q); });
      var v = b.filter(function (q) { return isr[q]; }); if (v.length) say++;
      return "<li><b>Their " + g + " in " + b.map(function (q) { return BN[q]; }).join(" or ") + ":</b> " + (v.length ? "your chart points to " + BN[v[0]] + " too." : "no sign of this one in your chart.") + "</li>";
    }).join("") + "</ul><p><b>" + (say >= 3 ? "Your chart points to them very strongly." : say === 2 ? "They look like the person in your chart." : say === 1 ? "You have one sign in common." : "Your chart describes someone else.") + "</b> " + (say ? "Find out their rising sign too and the picture is complete." : "That doesn’t mean it can’t work. Their rising sign may be one of these.") + ' For the two of you together, try the <a href="/en/zodiac-compatibility-test">compatibility test</a>.</p>';
    olc("kisi");
  }

  /* ---------- meeting place: four indicators, calculated on our server ---------- */
  function gosterYer(d) {
    var h = d.ozet ? '<div class="yy-kutu"><b>' + esc(d.ozet.rozet) + "</b><p>" + d.ozet.ikon + " " + esc(d.ozet.metin) + "</p></div>" : "", by = {};
    d.kartlar.forEach(function (k, i) {
      by[k.tur] = k;
      var ic = "<p>" + esc(k.metin) + '</p><p class="yk-saat">' + esc(k.alt) + "</p><details><summary>What is this?</summary><p>" + esc(k.aciklama) + "</p></details>";
      h = i ? h + '<div class="yy-kutu fs-k"><b>' + esc(k.baslik) + "</b>" + (k.yer ? '<p class="fs-y">' + esc(k.yer) + "</p>" : "") + ic + "</div>" : '<div class="es-is fs-k"><div class="yk-et">' + esc(k.baslik) + '</div><div class="yk-ad">' + esc(k.yer) + "</div>" + ic + "</div>" + h;
    });
    if (!d.saatVar) h += saatsiz("Without a birth time the houses are counted from your Sun sign and the Vertex is left out. Your birth time makes the place exact.");
    son = { m: "where I’ll meet the person I’m going to marry 😳\n📍 " + by.yedinci.yer.toLowerCase().replace(/\bi\b/g, "I") + (by.serendip ? "\n🍀 what brings us together: " + by.serendip.yer.toLowerCase() : "") + "\n\nwhere will you meet yours? 👉 " };
    son.d = d; return h + '<div class="ay-kart" hidden></div>' + (d.yer ? '<p class="yk-saat">Calculated for ' + esc(d.yer) + ".</p>" : "") + sor("Already married? Is this how you met?") + DUG + '<a class="yk-btn3" href="/en/future-spouse-calculator">See their photo</a></div>' + RAPOR;
  }

  var F = $("form"), sk = $(".es-saatyok"), e0 = null;
  if (sk) sk.addEventListener("change", function () { $(".yk-saati").disabled = sk.checked; if (sk.checked) $(".yk-saati").value = ""; });
  try { e0 = JSON.parse(sessionStorage.getItem("ay_dogum_en") || (TUR === "kart" && localStorage.getItem("ay_es_sonra_en")) || "null"); if (e0) { if (e0.ad && $(".ef-ad") && !$(".ef-ad").value) $(".ef-ad").value = e0.ad; if (e0.cins && $("[name=kim][value=" + e0.cins + "]")) $("[name=kim][value=" + e0.cins + "]").checked = true; if (e0.tarih && !$(".yk-tarih").value) $(".yk-tarih").value = e0.tarih; if (e0.saat && !$(".yk-saati").value) $(".yk-saati").value = e0.saat; if (e0.yer && !$(".yk-yer").value) $(".yk-yer").value = e0.yer; } } catch (x) {}
  F.addEventListener("submit", function (e) {
    e.preventDefault(); msg("");
    var T = $(".yk-tarih").value, s = $(".yk-saati").value.slice(0, 5), Y = $(".yk-yer").value.trim(), yok = sk && sk.checked;
    if (!/^\d{4}-\d\d-\d\d$/.test(T)) return msg("Please enter your full birth date.");
    if (!yok && !/^\d\d:\d\d$/.test(s)) return msg(sk ? "Enter your birth time, or tick “I don’t know my birth time”." : "Your spouse’s work is read from the houses, and the houses depend on your birth time. Please add it. Your birth certificate or a parent is the best place to look.");
    if ((!yok || TUR === "yer") && !Y) return msg("Please enter the city you were born in.");
    var kim = $("[name=kim]:checked"), q = T.split("-").map(Number), bg = new Date(), yas = bg.getFullYear() - q[0] - (bg.getMonth() + 1 < q[1] || (bg.getMonth() + 1 === q[1] && bg.getDate() < q[2]) ? 1 : 0);
    if (TUR === "kart") {
      if (!$(".ef-ad").value.trim()) return msg("Please enter your first name.");
      if (!kim) return msg("Please choose who you’d like to see.");
      if (yas < 18) return msg("This tool is for people aged 18 and over.");
      if (!$(".ef-onay").checked) return msg("Please tick the box below to continue.");
    }
    var b = $("button[type=submit]"), eski = b.textContent, S = $(".yk-sonuc"); b.disabled = true; b.textContent = "Reading your chart…";
    function bitir(ic) {
      S.innerHTML = ic; if (TUR === "kart") fotoGetir(); else kartGoster(TUR, son);
      try { sessionStorage.setItem("ay_dogum_en", JSON.stringify({ ad: $(".ef-ad") ? $(".ef-ad").value.trim() : (e0 && e0.ad) || "", cins: kim ? kim.value : (e0 && e0.cins) || "", tarih: T, saat: yok ? "" : s, yer: Y })); } catch (x) {}
      S.hidden = false; S.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); olc("hesap");
    }
    var is;
    if (TUR === "yer") {
      var A = { birthDate: T, birthPlace: Y, lang: "en" }; if (!yok) A.birthTime = s;
      is = fetch(API + "nerede-tanisirsin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(A) }).then(function (r) { return r.json(); }).then(function (j) { if (!j || !j.ok) return msg((j && j.errors && j.errors.join(" ")) || (j && j.mesaj) || "We couldn’t calculate this right now. Please try again in a moment."); bitir(gosterYer(j)); });
    } else is = Promise.all([yok ? { ad: "", tz: bizimTz() } : yerBul(Y), H.astro()]).then(function (v) {
      var yer = v[0], p = q;
      if (!yer) return msg("We couldn’t find that place. Check the spelling, or add the state or country.");
      if (yer.hata) return msg("We couldn’t reach the city list. Check your connection and try again.");
      if (yer.belirsiz) return msg("There’s more than one place with that name. Please pick yours from the list.");
      if (!yok && Math.abs(yer.lat) > 66) return msg("Houses can’t be calculated this way beyond the polar circle. Tick “I don’t know my birth time” to go on without them.");
      var h = harita(H.yerelUTC(p[0], p[1], p[2], yok ? 12 : +s.slice(0, 2), yok ? 0 : +s.slice(3), yer.tz), yok ? null : yer);
      bitir(TUR === "kart" ? gosterFoto(h, yer, kim.value === "kadin", yas, $(".ef-ad").value) : TUR === "is" ? gosterIs(h, yer) : gosterBurc(h, yok ? null : yer));
    });
    is.catch(function () { msg("Something went wrong. Please check your connection and try again."); }).then(function () { b.disabled = false; b.textContent = eski; });
  });
  $(".yk-sonuc").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-tut")) { olc(b.getAttribute("data-tut") === "1" ? "tuttu" : "tutmadi"); b.closest(".es-tut").innerHTML = "<b>Thank you, we counted your answer.</b>"; return; }
    if (b.hasAttribute("data-resim")) return resim(b); if (b.hasAttribute("data-indir")) return resim(b, true);
    if (b.hasAttribute("data-tekrar")) return fotoGetir();
    if (b.hasAttribute("data-sakla")) { try { localStorage.setItem("ay_es_sonra_en", sessionStorage.getItem("ay_dogum_en")); b.textContent = "Saved on this device"; b.disabled = true; olc("sakla"); } catch (x) { b.textContent = "Couldn’t save on this device"; } return; }
    if (b.hasAttribute("data-yeni")) { var y = son.K, z = {}, k; for (k in y) z[k] = y[k]; z.n = 1; son.K = z; fotoGetir(); b.hidden = true; olc("yeni"); return; }
    if (!b.hasAttribute("data-paylas")) return;
    var x = son.m + document.querySelector("link[rel=canonical]").href; olc("gonder");
    if (navigator.share) navigator.share({ text: x }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(x).then(function () { b.textContent = "Copied"; });
  });
  ["change", "input"].forEach(function (o) { $(".yk-sonuc").addEventListener(o, function (e) { if (e.target.classList.contains("es-t2") && /^\d{4}-\d\d-\d\d$/.test(e.target.value)) onaBak(e.target.value); }); });
  if (H) F.addEventListener("focusin", function () { H.astro().catch(function () {}); }, { once: true });
  window.AyEsEN = { harita: H && harita, burcSirala: burcSirala, isSirala: isSirala, kart: kart, uzak: uzak };
})();
