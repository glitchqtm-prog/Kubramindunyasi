/* /evlilik-hesap.js — Astro Yuvam "Haritada evlilik göstergeleri" hesaplayıcısı.
 * Doğum haritası Astro Yuvam sunucusunda (Placidus) hesaplanır; Juno için gömülü efemeris tablosu (Swiss Ephemeris'ten üretildi),
 * Vertex ve transitler tarayıcıda astronomy-engine ile hesaplanır. */
(function () {
  "use strict";
  var T = {"dsc":{"Aries":"You're looking for a partner who gets you moving: brave, honest and direct. Stagnation bores you; starting new things together and keeping the excitement alive matters to you. Watch out for impatience and competition: asking “what do we want?” instead of “who's right?” protects your relationship.","Taurus":"You're looking for a partner who is reassuring, loyal, calm and grounded. You watch what people do more than what they say; stability, touch and building a good life together are your language of love. Watch out for your comfort zone: not confusing habit with love keeps the relationship fresh.","Gemini":"You're looking for a partner who can really talk with you, who feeds your curiosity and is witty and smart. Without a meeting of minds your heart won't open; learning and laughing together is what fuels the relationship. Watch out for indecision: depth is worth as much as lightness.","Cancer":"You're looking for a partner who is caring, protective, close to family and emotionally available. For you, marriage means building a home. Watch out for roles: putting your partner in a parent role, or expecting one from them, can tip the balance.","Leo":"You're looking for a partner who shines: generous, self-assured and someone you're proud to be with. You want to be appreciated and to show your love wholeheartedly. Watch out for the spotlight: applauding your partner's light without envy helps the relationship grow.","Virgo":"You're looking for a partner who is reliable, attentive, helpful and right there beside you in everyday life. You see love in small acts of service and in the details. Watch out for perfectionism: don't let criticism get in the way of closeness.","Libra":"You're looking for a partner who is graceful, fair, easygoing and able to build an equal partnership with you. You have a natural talent for relationships, and marriage may be an important goal for you. Watch out for putting yourself last: don't give up what you really want just to keep the peace.","Scorpio":"You're looking for a partner who is deep, passionate, loyal and not afraid to see every layer of you. Shallow relationships aren't for you. Watch out for trust and control: being able to be vulnerable is your real strength.","Sagittarius":"You're looking for a free-spirited, optimistic partner who will explore the world and new ideas with you. It could even be someone from another culture or a faraway place. Watch out for fear of commitment: committing doesn't mean losing your freedom; it means talking about the space in which you'll grow together.","Capricorn":"You're looking for a partner who is mature, responsible, goal-driven and thinks long term. Someone older or already settled in life may attract you. You take marriage seriously; you usually build it slowly but solidly. Watch out for distance: make room for feelings too.","Aquarius":"You're looking for a partner who can also be your friend: original, independent and free-thinking. Unconventional relationships don't scare you. Watch out for coolness: your need for space can feel like distance to your partner, so own the closeness too.","Pisces":"You're looking for a partner who is sensitive, romantic, intuitive and understands your soul. You experience love almost as a spiritual union. Watch out for idealizing: rather than trying to rescue your partner or see them as flawless, loving them as they are is the most beautiful kind of love."},"yon":{"1":"Marriage is part of who you are; relationships define you, and partners often enter your life through your own energy. You need to balance staying yourself with growing together with your partner.","2":"Money, values and security are bound up with your partner. Marriage needs a financial foundation, or your partner contributes to your material life. Shared budgets and shared values decide how solid the relationship is.","3":"Communication is how you meet a partner: your close circle, neighbors, school, a course, social media or siblings. Talking, messaging and learning together matter a great deal in the relationship.","4":"For you, marriage and home are almost the same thing. A partner may come through family, or the relationship may quickly turn into setting up a home. Family approval and harmony at home are important.","5":"Marriage starts with love, fun and creativity: first a big romance, then a partnership. Children may be an important part of the relationship. Keeping the romance alive after the wedding matters.","6":"You may meet a partner at work, in your daily routine or somewhere connected to health. Supporting each other, practical help and a shared routine come first in the relationship.","7":"The ruler is in its own house; relationships are a natural, strong area for you. Marriage holds a defining place in your life, and you get support from partnerships.","8":"A deep, transformative and passionate bond. Marriage tests shared resources, trust and intimacy; the relationship can change you at the roots. Joint finances and inheritance may also come up.","9":"A partner may come from far away, from another culture, or through education, travel or faith. Marriage broadens your horizons; exploring together nourishes your relationship.","10":"Marriage is tied to career and status. You may meet a partner through work or somewhere connected to your career; marriage also affects your standing in the world.","11":"Your partner may be your friend first; you might meet through a circle of friends, a community or an online platform. Shared dreams and friendship are at the heart of the relationship.","12":"Relationships may develop in a more hidden, quiet or spiritual way. A love left unspoken for a long time, or a bond that begins at a distance, is possible. Sacrifice and compassion matter in marriage; take care not to lose yourself."},"gez7":{"Güneş":"Your sense of self shines through relationships; marriage holds a central place in your life. Strong, confident partners attract you. It's important not to look for your own light through your partner.","Ay":"You look for emotional security in a relationship; your partner should make you feel at home. Your relationships may have ups and downs, but when you bond, you bond deeply.","Merkür":"Communication is the heart of the relationship. You're drawn to someone you can talk to and share ideas with, sometimes a younger or young-at-heart partner. Agreements and contracts matter in your life.","Venüs":"One of the loveliest placements for marriage. You attract harmonious, charming and loving relationships; your partner may be refined and kind. While keeping the peace, say what you really want too.","Mars":"Passionate, dynamic and at times stormy relationships. Energetic, go-getting partners attract you. When you turn competition into a shared goal, you make a very strong team.","Jüpiter":"A protective and lucky placement for marriage. Generous, optimistic, wise partners; relationships expand your life. Watch out for overly high expectations and idealism.","Satürn":"You take marriage seriously; you usually commit slowly but solidly. Mature, responsible partners. A lasting relationship that grows stronger over time is possible; don't let your fears close the door.","Uranüs":"Surprising beginnings and unconventional relationships. You need a partner who is different and respects your freedom. Giving each other space protects the relationship.","Neptün":"A romantic, spiritual and idealizing view of love, with a strong longing for a soulmate. Seeing your partner as they really are prevents disappointment.","Plüton":"Intense, transformative and passionate relationships; partners set off deep changes in your life. Noticing issues of power and control deepens the bond.","Kuzey Ay Düğümü":"Your path of growth in this life runs through relationships: learning to partner, to compromise and to become “us” is how you grow.","Güney Ay Düğümü":"You carry a natural experience of relationships, but your real growth lies in building your own identity. Learning to love without losing yourself in your partner is your lesson.","Chiron":"You may carry an old vulnerability in relationships; that wound can also become a gift for understanding and healing others. Building trust step by step does you good."},"venus":{"Aries":"You show love quickly, boldly and openly. Excitement, spontaneous gestures and making the first move are your love language.","Taurus":"Touch, a beautiful table, loyalty and stability. Love is something tangible for you, and it deepens over time.","Gemini":"Talking, texting, laughing. Without a mental spark your heart won't wake up; a playful, curious kind of love.","Cancer":"Tenderness, protection and the warmth of home. Nurturing the one you love and making them feel safe is your love language.","Leo":"A generous, warm and expressive love. You want to be appreciated and to put the one you love on a pedestal.","Virgo":"You show love through service: helping out, remembering the details, making life easier.","Libra":"Grace, harmony and romance. A relationship is an art form for you; you look for equality and finesse.","Scorpio":"Deep, passionate and all-in. All or nothing; once trust is earned, endless loyalty.","Sagittarius":"A free, adventurous and fun-loving kind of love. You want to explore, laugh and grow together.","Capricorn":"Loyal, serious and in it for the long run. You show love not with words but with effort and reliability.","Aquarius":"An original, free kind of love that starts as friendship. Having space and a mental connection are musts for you.","Pisces":"Romantic, selfless and spiritual. You want to become one with the person you love and understand them intuitively."},"juno":{"Aries":"You want a lively, honest partnership in which you can keep your independence. Being a couple who takes action together and cheers each other on does you good.","Taurus":"Trust, loyalty and stability, both material and emotional. Your marriage should be solid ground and a peaceful home.","Gemini":"A marriage where the conversation never runs out, where you learn together and are each other's favorite person to talk to.","Cancer":"A family-centered marriage with emotional security at its core and a warm home.","Leo":"A couple who appreciate each other, show their love and shine together. Loyalty and pride matter.","Virgo":"A practical partnership that runs smoothly day to day, where you support each other and share responsibilities.","Libra":"Equality, fairness and grace. Juno is considered especially strong in Libra; the idea of marriage carries a special meaning for you.","Scorpio":"A deep bond, complete trust and passion. A superficial union won't satisfy you; you want to transform together.","Sagittarius":"A marriage that respects freedom, where you travel, learn and grow together. Shared beliefs and vision matter.","Capricorn":"A serious, responsible, long-term union. Building a life together is what marriage means to you.","Aquarius":"A marriage built on friendship, free and not boxed in by convention. Giving each other room to be individuals is a must.","Pisces":"A spiritual union, compassion and unconditional love. Romance and intuition need to stay alive in your marriage."},"vertex":{"Aries":"People who call you to courage and action, and who enter your life suddenly.","Taurus":"Calm but deep encounters that give you a sense of security and self-worth.","Gemini":"Encounters that begin with a conversation or a message and open up your mind.","Cancer":"Fated bonds connected to family, home and emotional security.","Leo":"Encounters that open your heart and set your creativity and love life on fire.","Virgo":"People who arrive through work, health or everyday life and bring order to your life.","Libra":"Major turning points in relationships, with partnership and marriage as the theme.","Scorpio":"Deep, transformative bonds that shake you but help you grow.","Sagittarius":"Eye-opening encounters that come through travel, education or other cultures.","Capricorn":"People who bring responsibility, direction and maturity into your life.","Aquarius":"Unusual, liberating bonds that grow out of friendships and communities.","Pisces":"Spiritual, intuitive encounters that begin almost like a dream."},"yonetici":{"Aries":"Mars","Taurus":"Venüs","Gemini":"Merkür","Cancer":"Ay","Leo":"Güneş","Virgo":"Merkür","Libra":"Venüs","Scorpio":"Mars","Sagittarius":"Jüpiter","Capricorn":"Satürn","Aquarius":"Satürn","Pisces":"Jüpiter"},"modern":{"Scorpio":"Plüton","Aquarius":"Uranüs","Pisces":"Neptün"}}; if (!T) return;
  var API = "https://astro-rapor.onrender.com/api/harita";
  var VS = "︎";
  var BN = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
  function ayEn(o){var B={"Koç":"Aries","Boğa":"Taurus","İkizler":"Gemini","Yengeç":"Cancer","Aslan":"Leo","Başak":"Virgo","Terazi":"Libra","Akrep":"Scorpio","Yay":"Sagittarius","Oğlak":"Capricorn","Kova":"Aquarius","Balık":"Pisces"};if(Array.isArray(o))return o.map(ayEn);if(o&&typeof o==="object"){for(var k in o)o[k]=ayEn(o[k]);return o}return typeof o==="string"&&B[o]?B[o]:o}

  var GL = ["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"];
  var EL = ["Fire","Earth","Air","Water"];
  var AYL = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  var PG = {"Güneş":"☉","Ay":"☽","Merkür":"☿","Venüs":"♀","Mars":"♂","Jüpiter":"♃","Satürn":"♄","Uranüs":"♅","Neptün":"♆","Plüton":"♇","Kuzey Ay Düğümü":"☊","Güney Ay Düğümü":"☋","Chiron":"⚷"};
  var EV = ["","Self","Money and values","Communication","Home and family","Love and creativity","Work and daily life","Relationships and marriage","Deep bonds","Travel and learning","Career","Friends","Inner world"];
  function $(s, k) { return (k || document).querySelector(s); }
  function norm(d) { return ((d % 360) + 360) % 360; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function sg(l) { return Math.floor(norm(l) / 30); }
  function derece(l) { var x = norm(l) % 30, d = Math.floor(x), m = Math.round((x - d) * 60); if (m === 60) { d++; m = 0; } return d + "°" + String(m).padStart(2, "0") + "′"; }
  function konum(l) { return GL[sg(l)] + VS + " " + BN[sg(l)] + " " + derece(l); }
  function trT(d) { return d.getDate() + " " + AYL[d.getMonth()] + " " + d.getFullYear(); }
  function yukle(src) { return new Promise(function (ok, no) { if (document.querySelector('script[src="' + src + '"]')) { var t = setInterval(function () { if ((src.indexOf("juno") >= 0 && window.AY_JUNO) || (src.indexOf("astronomy") >= 0 && window.Astronomy)) { clearInterval(t); ok(); } }, 50); return; } var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }

  /* ---------- Juno (gömülü tablo + kübik enterpolasyon) ---------- */
  var JB = null;
  function juno(jd) {
    var J = window.AY_JUNO; if (!JB) JB = atob(J.v);
    function v(i) { return (JB.charCodeAt(2 * i) | (JB.charCodeAt(2 * i + 1) << 8)) / 100; }
    var x = (jd - J.j0) / J.adim, i = Math.floor(x), t = x - i, p = [v(i - 1), v(i), v(i + 1), v(i + 2)];
    for (var k = 1; k < 4; k++) { while (p[k] - p[k - 1] > 180) p[k] -= 360; while (p[k] - p[k - 1] < -180) p[k] += 360; }
    return norm(-t * (t - 1) * (t - 2) / 6 * p[0] + (t + 1) * (t - 1) * (t - 2) / 2 * p[1] - (t + 1) * t * (t - 2) / 2 * p[2] + (t + 1) * t * (t - 1) / 6 * p[3]);
  }
  // Türkiye saat dilimi (yaklaşık): 2016 sonrası UTC+3, öncesi UTC+2 ve yaz saati +3
  function trOfset(y, m, d) {
    if (y > 2016 || (y === 2016 && (m > 9 || (m === 9 && d >= 7)))) return 3;
    if (y >= 1985 || (y >= 1972 && y <= 1978)) { var yaz = (m > 3 && m < 10) || (m === 3 && d >= 25) || (m === 10 && d <= 25); return yaz ? 3 : 2; }
    return 2;
  }

  /* ---------- Vertex: MC'den RAMC, yükselenden enlem, sonra eş-enlemle doğu ufku ---------- */
  function vertex(asc, mc, jd) {
    var R = Math.PI / 180, T_ = (jd - 2451545) / 36525, e = (23.4392911 - 0.0130042 * T_) * R;
    var ramc = Math.atan2(Math.sin(mc * R) * Math.cos(e), Math.cos(mc * R));
    var tanf = (-Math.cos(ramc) / Math.tan(asc * R) - Math.sin(ramc) * Math.cos(e)) / Math.sin(e), lat = Math.atan(tanf);
    var r2 = ramc + Math.PI, colat = Math.PI / 2 - lat;
    return norm(Math.atan2(Math.cos(r2), -(Math.sin(r2) * Math.cos(e) + Math.tan(colat) * Math.sin(e))) / R);
  }

  /* ---------- harita ---------- */
  function haritaGetir(g) {
    var anahtar = [g.birthDate, g.birthTime, g.birthPlace].join("|");
    try { var c = JSON.parse(localStorage.getItem("ay_natal_en_v2") || "null"); if (c && c.k === anahtar && c.v && c.v.ok) return Promise.resolve(c.v); } catch (e) {}
    var b = { name: g.name || "", birthDate: g.birthDate, birthPlace: g.birthPlace, lang: "en" }; if (g.birthTime) b.birthTime = g.birthTime;
    return fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) })
      .then(function (r) { return r.json().then(function (j) { j = ayEn(j); if (r.status === 429) throw new Error("You've used up today's calculations. Please try again tomorrow."); return j; }); })
      .then(function (j) { if (j && j.ok) { delete j.cark; try { localStorage.setItem("ay_natal_en_v2", JSON.stringify({ k: anahtar, v: j })); } catch (e) {} } return j; });
  }
  function hazirla(j) {
    var N = { p: {}, cusp: null };
    (j.gezegenler || []).forEach(function (g) { var i = BN.indexOf(g.burc); if (i >= 0) N.p[g.ad] = { lon: i * 30 + (+g.derece || 0), ev: g.ev, retro: !!g.retro }; });
    if (j.yukselen) N.asc = BN.indexOf(j.yukselen.burc) * 30 + (+j.yukselen.derece || 0);
    if (j.mc) N.mc = BN.indexOf(j.mc.burc) * 30 + (+j.mc.derece || 0);
    if (j.evler && j.evler.length === 12) N.cusp = j.evler.slice().sort(function (a, b) { return a.ev - b.ev; }).map(function (e) { return BN.indexOf(e.burc) * 30 + (+e.derece || 0); });
    return N;
  }
  function evBul(N, l) { if (!N.cusp) return null; for (var i = 0; i < 12; i++) { var a = N.cusp[i], b = N.cusp[(i + 1) % 12]; if (norm(l - a) < norm(b - a)) return i + 1; } return 1; }

  /* ---------- zamanlama: önümüzdeki 6 yıl ---------- */
  function zaman(N) {
    var A = window.Astronomy, E = [], bas = new Date(), bit = new Date(bas.getTime() + 6 * 365.25 * 864e5), dsc = N.cusp[6];
    function lon(b, d) { return A.Ecliptic(A.GeoVector(A.Body[b], d, true)).elon; }
    function kes(f, t0, t1) { var a = t0, b = t1, fa = f(a); for (var i = 0; i < 20; i++) { var m = new Date((a.getTime() + b.getTime()) / 2), fm = f(m); if ((fm < 0) === (fa < 0)) { a = m; fa = fm; } else b = m; } return new Date((a.getTime() + b.getTime()) / 2); }
    [["Jupiter","Jupiter"],["Saturn","Saturn"]].forEach(function (pl) {
      var b = pl[0], adim = 5 * 864e5, t = bas, evOnce = evBul(N, lon(b, t)), fDsc = function (d) { return norm(lon(b, d) - dsc + 180) - 180; }, fOnce = fDsc(t);
      var fVen = N.p["Venüs"] ? function (d) { return norm(lon(b, d) - N.p["Venüs"].lon + 180) - 180; } : null, vOnce = fVen ? fVen(t) : 0;
      if (evOnce === 7) E.push({ d: bas, tip: "ev", b: pl[1] + " is in your 7th house right now", a: pl[1] === "Jupiter" ? "You're in one of the sky's most supportive periods for relationships and marriage." : "Saturn asks for seriousness and commitment in relationships; lasting decisions ripen during this period." });
      for (var x = bas.getTime() + adim; x <= bit.getTime(); x += adim) {
        var d = new Date(x), t0 = new Date(x - adim), ev = evBul(N, lon(b, d)), fd = fDsc(d);
        if (ev !== evOnce) {
          var giris = ev === 7, cikis = evOnce === 7;
          if (giris || cikis) { var tk = kes(function (z) { return evBul(N, lon(b, z)) === 7 ? 1 : -1; }, t0, d);
            E.push({ d: tk, tip: "ev", b: pl[1] + (giris ? " enters your 7th house" : " leaves your 7th house"), a: giris ? (pl[1] === "Jupiter" ? "A relationship and marriage window that comes around roughly every 12 years is opening. A strong period for a new love, an engagement or a decision to marry." : "A period of seriousness that comes roughly every 29 years: relationships either become official or get tested.") : pl[1] + " is leaving your relationship sector; bonds formed during this time settle into place." });
          }
          evOnce = ev;
        }
        if ((fd < 0) !== (fOnce < 0) && Math.abs(fd - fOnce) < 30) E.push({ d: kes(fDsc, t0, d), tip: "dsc", b: pl[1] + " is exactly on your Descendant (the 7th house cusp)", a: pl[1] === "Jupiter" ? "One of the strongest days for marriage indicators: relationships expand and opportunities come knocking." : "A moment of clarity in a relationship: a bond may become official, or the truth comes plainly into view." });
        fOnce = fd;
        if (fVen && pl[1] === "Jupiter") { var fv = fVen(d); if ((fv < 0) !== (vOnce < 0) && Math.abs(fv - vOnce) < 30) E.push({ d: kes(fVen, t0, d), tip: "ven", b: "Jupiter over your natal Venus", a: "One of the luckiest days of the year for your love life; the doors are open to love, harmony and a new relationship." }); vOnce = fv; }
      }
    });
    // tutulmalar: 1.–7. ev ekseni
    try {
      var t = A.SearchGlobalSolarEclipse(bas);
      while (t.peak.date < bit) { var l = A.SunPosition(t.peak.date).elon, ev = evBul(N, l); if (ev === 7 || ev === 1) E.push({ d: t.peak.date, tip: "tut", b: "Solar eclipse in house " + ev + " (" + BN[sg(l)] + ")", a: ev === 7 ? "A new chapter in relationships: a meeting, an engagement or a turning point in a relationship." : "The balance between self and relationship is being reset; it's time to talk about “me” and “us.”" }); t = A.NextGlobalSolarEclipse(t.peak); }
      var m = A.SearchLunarEclipse(bas);
      while (m.peak.date < bit) { var lm = A.EclipticGeoMoon(m.peak.date).lon, em = evBul(N, lm); if (em === 7 || em === 1) E.push({ d: m.peak.date, tip: "tut", b: "Lunar eclipse in house " + em + " (" + BN[sg(lm)] + ")", a: em === 7 ? "A cycle in your relationship is coming to a close; a decision may become clear." : "A new awareness about yourself is affecting your relationships too." }); m = A.NextLunarEclipse(m.peak); }
    } catch (e) {}
    E.sort(function (a, b) { return a.d - b.d; });
    return E;
  }

  /* ---------- mini çark: 7. ev vurgulu ---------- */
  function cark(N, ek) {
    var S = 320, C = 160, R0 = 150, R1 = 126, R2 = 60, off = N.asc;
    function P(l, r) { var a = (180 + l - off) * Math.PI / 180; return [C + r * Math.cos(a), C - r * Math.sin(a)]; }
    function yay(a1, a2, r1, r2) { var p1 = P(a1, r1), p2 = P(a2, r1), p3 = P(a2, r2), p4 = P(a1, r2), buyuk = norm(a2 - a1) > 180 ? 1 : 0;
      return "M" + p1 + " A" + r1 + "," + r1 + " 0 " + buyuk + " 0 " + p2 + " L" + p3 + " A" + r2 + "," + r2 + " 0 " + buyuk + " 1 " + p4 + "Z"; }
    var h = '<svg viewBox="0 0 ' + S + ' ' + S + '" role="img" aria-label="Birth chart with the 7th house highlighted"><circle cx="160" cy="160" r="150" fill="rgba(4,6,13,.7)" stroke="rgba(217,185,106,.5)"/>';
    h += '<path d="' + yay(N.cusp[6], N.cusp[7], R1, R2) + '" fill="rgba(217,185,106,.22)" stroke="rgba(217,185,106,.7)"/>';
    h += '<circle cx="160" cy="160" r="' + R1 + '" fill="none" stroke="rgba(217,185,106,.3)"/><circle cx="160" cy="160" r="' + R2 + '" fill="rgba(217,185,106,.04)" stroke="rgba(217,185,106,.25)"/>';
    for (var s = 0; s < 12; s++) { var a = P(s * 30, R0), b = P(s * 30, R1), m = P(s * 30 + 15, (R0 + R1) / 2); h += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="rgba(217,185,106,.3)"/><text x="' + m[0] + '" y="' + m[1] + '" fill="rgba(231,207,149,.8)" font-size="12">' + GL[s] + VS + "</text>"; }
    N.cusp.forEach(function (c, i) { var a = P(c, R1), b = P(c, R2), n = P(c + norm(N.cusp[(i + 1) % 12] - c) / 2, R2 + 11); h += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + (i === 0 || i === 6 ? "rgba(231,207,149,.8)" : "rgba(143,155,184,.25)") + '"/><text x="' + n[0] + '" y="' + n[1] + '" fill="' + (i === 6 ? "#f3dca0" : "#a39db6") + '" font-size="' + (i === 6 ? 12 : 9) + '" font-family="Segoe UI,sans-serif" font-weight="' + (i === 6 ? 700 : 400) + '">' + (i + 1) + "</text>"; });
    ek.forEach(function (x, k) { var q = P(x.l, 100 - (k % 2) * 16); h += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="10" fill="#131928" stroke="' + x.renk + '"/><text x="' + q[0] + '" y="' + q[1] + '" fill="' + x.renk + '" font-size="' + (x.g.length > 2 ? 8 : 12) + '" font-family="Segoe UI Symbol,Segoe UI,sans-serif">' + x.g + "</text>"; });
    var ac = P(N.asc + 4, R1 - 10), dc = P(N.cusp[6] - 4, R1 - 10);
    h += '<text x="' + ac[0] + '" y="' + ac[1] + '" fill="#e7cf95" font-size="10" font-family="Segoe UI,sans-serif" font-weight="700">AC</text><text x="' + dc[0] + '" y="' + dc[1] + '" fill="#e7cf95" font-size="10" font-family="Segoe UI,sans-serif" font-weight="700">DC</text></svg>';
    return h;
  }

  /* ---------- sonuç ---------- */
  function kartEN() { function yukle(u) { return new Promise(function (ok, no) { var e = document.createElement("script"); e.src = u; e.onload = ok; e.onerror = function () { kartEN.p = null; no(); }; document.head.appendChild(e); }); } return kartEN.p || (kartEN.p = (window.AYKART ? Promise.resolve() : yukle("/nadir-kart/kart.js?v=9")).then(function () { return window.AYKARTEN || yukle("/nadir-kart/en.js?v=2"); }).then(function () { return window.AYKARTEN; })); }
  function kartGoster(out, N, ven, ju) {
    kartEN().then(function (E) { var C = window.AYKART, d = N.cusp ? sg(N.cusp[6]) : null, v = ven ? sg(ven.lon) : sg(ju), i = d == null ? v : d, u = sg(ju), der = ["Güneş", "Ay", "Merkür", "Venüs", "Mars", "Jüpiter", "Satürn", "Uranüs", "Neptün", "Plüton"].filter(function (a) { return N.p[a]; }).map(function (a) { return N.p[a].lon; });
      E.kart($(".ay-kart", out), { gorsel: ["yuzuk"], en: 900, renk: [C.R[i][0], C.R[i][1], C.R[v][2], C.R[u][3], C.R[u][2]], kuc: d == null ? "My love language" : "My marriage house", buyuk: BN[i], soz: E.S.juno[1][i], sayi: [["Venus", BN[v]], ["Juno", BN[u]]], soru: "what’s yours?", der: der, as: N.asc }, "My marriage indicators", "my-marriage-indicators.jpg", "en_evlilik_kart"); }).catch(function () {});
  }
  function sonuc(k, j, g) {
    var N = hazirla(j), out = $(".ev-sonuc", k), saat = !!N.cusp;
    var p = g.birthDate.split("-"), hh = g.birthTime ? g.birthTime.split(":") : ["12", "00"], of = trOfset(+p[0], +p[1], +p[2]);
    var jd = Date.UTC(+p[0], +p[1] - 1, +p[2], +hh[0] - of, +hh[1]) / 864e5 + 2440587.5;
    var ju = juno(jd), ven = N.p["Venüs"];
    var kartlar = [], ozet = [];
    if (saat) {
      var dsc = N.cusp[6], dB = BN[sg(dsc)], yon = T.yonetici[dB], mod = T.modern[dB], yp = N.p[yon];
      kartlar.push(kart("Your 7th house sign (Descendant)", konum(dsc), T.dsc[dB], "This sign describes what you look for in a partner, your relationship style and how you approach marriage."));
      if (yp) kartlar.push(kart("Ruler of your 7th house", (PG[yon] || "") + VS + " " + yon + ", " + BN[sg(yp.lon)] + ", house " + yp.ev + "", T.yon[yp.ev], "Shows where and how marriage comes into your life, and the setting in which you're likely to meet a partner." + (mod && N.p[mod] ? " Its modern ruler, " + mod + ", is in house " + N.p[mod].ev + "." : "")));
      var ic = Object.keys(N.p).filter(function (a) { return N.p[a].ev === 7; });
      if (ic.length) ic.forEach(function (a) { if (T.gez7[a]) kartlar.push(kart("In your 7th house: " + a, (PG[a] || "") + VS + " " + konum(N.p[a].lon), T.gez7[a], "")); });
      else kartlar.push(kart("Planets in your 7th house", "Empty house", "An empty 7th house doesn't mean marriage is unimportant; in that case the sign on the house and its ruler are what count. Plenty of happy marriages show up in charts with an empty 7th house.", ""));
      var vx = vertex(N.asc, N.mc, jd); kartlar.push(kart("Vertex (point of fate)", konum(vx) + " · " + evBul(N, vx) + "H", T.vertex[BN[sg(vx)]], "The point of encounters that feel as if fate itself brought them into your life."));
      ozet.push("My 7th house: " + dB);
    }
    if (ven) kartlar.push(kart("Venus: your love language", konum(ven.lon) + (saat ? " · " + ven.ev + "H" : ""), T.venus[BN[sg(ven.lon)]], ""));
    kartlar.push(kart("Juno: the marriage asteroid", konum(ju) + (saat ? " · " + evBul(N, ju) + "H" : ""), T.juno[BN[sg(ju)]], "Juno describes what you need from marriage in the long run."));
    ozet.push("My Venus: " + (ven ? BN[sg(ven.lon)] : "?"), "My Juno: " + BN[sg(ju)]);
    var partner = $(".ev-partner", k).value, pHtml = "";
    if (partner !== "" && saat) {
      var ps = +partner, ds = sg(N.cusp[6]), ayni = ps === ds, el = ps % 4 === ds % 4, zit = norm((ps - ds) * 30) === 180;
      pHtml = '<div class="ev-partner-sonuc">' + (ayni ? "✦ Your partner's Sun sign is exactly your 7th house sign: " + BN[ps] + ". In astrology this strong match is read as “finding the one you were looking for.”" : el ? "✦ Your partner's sign (" + BN[ps] + ") shares an element with your 7th house sign (" + EL[ps % 4] + "). There's a natural fit with the qualities you're looking for." : zit ? "✦ Your partner's Sun sign (" + BN[ps] + ") is the same as your rising sign. You may see yourselves in each other and feel a very familiar energy." : "Your partner's sign (" + BN[ps] + ") carries a different energy from your 7th house sign. That doesn't mean you're incompatible; in synastry, Moon, Venus and Mars contacts matter far more.") + ' You can also try our <a href="/en/zodiac-compatibility-test">free compatibility test</a>.</div>';
    }
    var ekler = [];
    if (saat) { if (ven) ekler.push({ l: ven.lon, g: "♀" + VS, renk: "#f3b6c8" }); ekler.push({ l: ju, g: "⚵", renk: "#a99cf0" }); ekler.push({ l: vertex(N.asc, N.mc, jd), g: "Vx", renk: "#8fd8b0" }); }
    out.innerHTML = (saat ? "" : '<div class="ev-uyari">Because you didn\'t enter a birth time, your 7th house, its ruler and the Vertex couldn\'t be calculated. Venus and Juno still tell you a lot; add your birth time for the full result.</div>') +
      (saat ? '<div class="ev-ust"><div class="ev-cark">' + cark(N, ekler) + '<div class="ev-lej"><span style="color:#f3b6c8">♀' + VS + ' Venus</span><span style="color:#a99cf0">⚵ Juno</span><span style="color:#8fd8b0">Vx Vertex</span><span style="color:#e7cf95">▮ 7th house</span></div></div><div class="ev-kartlar">' + kartlar.slice(0, 2).join("") + "</div></div>" + '<div class="ev-kartlar ev-iki">' + kartlar.slice(2).join("") + "</div>" : '<div class="ev-kartlar ev-iki">' + kartlar.join("") + "</div>") + '<div class="ay-kart" hidden></div>' + pHtml +
      (saat ? '<div class="ev-zaman-b">Your strongest periods for relationships in the next 6 years</div><ol class="ev-zaman"><li class="yuk">Calculating…</li></ol><p class="ev-kucuk">These dates don\'t guarantee a marriage; they show the periods when the sky supports relationships most. Eclipses and Saturn periods aren\'t easy, but they are decisive.</p>' : "") +
      '<div class="ev-btns"><button type="button" class="ev-btn ev-paylas">Share my result</button><a class="ev-btn ev-ghost" href="/en/zodiac-compatibility-test">Try the compatibility test →</a></div>';
    out.hidden = false; kartGoster(out, N, ven, ju);
    $(".ev-paylas", out).onclick = function () { var m = ozet.join(", ") + ". What do the marriage indicators in your chart say? astroyuvam.com/en/marriage-indicators-in-the-birth-chart"; if (navigator.share) navigator.share({ text: m }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(m).then(function () { $(".ev-paylas", out).textContent = "Copied ✓"; }); };
    if (saat) yukle("/astronomy.browser.min.js").then(function () {
      var E = zaman(N), ol = $(".ev-zaman", out);
      ol.innerHTML = E.length ? E.slice(0, 14).map(function (e) { return '<li class="' + e.tip + '"><time>' + trT(e.d) + "</time><div><b>" + esc(e.b) + "</b><span>" + esc(e.a) + "</span></div></li>"; }).join("") : "<li>In the next 6 years neither Jupiter nor Saturn passes through your 7th house, and no eclipse falls on your 1st–7th house axis. In that case it's more useful to look at Venus and Juno transits and at your personal year starting from your birthday (Solar Return).</li>";
    }).catch(function () { $(".ev-zaman", out).innerHTML = "<li>The timing couldn't be calculated right now.</li>"; });
    out.scrollIntoView({ behavior: "smooth", block: "start" });
    if (window.gtag) gtag("event", "evlilik_hesap", { saat: saat ? "var" : "yok" });
  }
  function kart(b, deg, metin, alt) { return '<div class="ev-kart"><div class="ev-kb">' + esc(b) + '</div><div class="ev-deg">' + deg + "</div><p>" + esc(metin) + "</p>" + (alt ? '<p class="ev-kucuk">' + esc(alt) + "</p>" : "") + "</div>"; }

  /* ---------- form ---------- */
  function kur(k) {
    k.innerHTML = '<form class="ev-form" novalidate>' +
      '<label>Your name (optional)<input type="text" class="ev-ad" autocomplete="given-name"></label>' +
      '<label>Date of birth<input type="date" data-dg class="ev-tarih" min="1930-01-01" max="2030-12-31" required></label>' +
      '<label>Time of birth<input type="time" data-dg class="ev-saat"><span class="ev-cb"><input type="checkbox" class="ev-saatyok"> I don\'t know my birth time</span></label>' +
      '<label>Place of birth<input type="text" data-yer class="ev-yer" placeholder="e.g. London" required></label>' +
      '<label class="tam">Your partner\'s Sun sign (optional)<select class="ev-partner"><option value="">Don\'t choose</option>' + BN.map(function (b, i) { return '<option value="' + i + '">' + GL[i] + VS + " " + b + "</option>"; }).join("") + "</select></label>" +
      '<button class="ev-btn tam" type="submit">✦ Calculate my marriage indicators</button><div class="ev-msg tam" aria-live="polite"></div></form><div class="ev-sonuc" hidden></div>';
    var f = $(".ev-form", k), msg = $(".ev-msg", k);
    $(".ev-saatyok", k).onchange = function () { $(".ev-saat", k).disabled = this.checked; if (this.checked) $(".ev-saat", k).value = ""; };
    // üyeysen bilgilerin otomatik dolsun
    try { for (var i = 0; i < localStorage.length; i++) { var kk = localStorage.key(i); if (/^sb-.*-auth-token$/.test(kk)) { var o = JSON.parse(localStorage.getItem(kk) || "{}"), u = o.user || (o.currentSession && o.currentSession.user), m = u && u.user_metadata; if (m && m.birth_date) { $(".ev-ad", k).value = (m.full_name || "").split(" ")[0]; $(".ev-tarih", k).value = m.birth_date; $(".ev-saat", k).value = (m.birth_time || "").slice(0, 5); $(".ev-yer", k).value = m.birth_place || ""; msg.textContent = "Your member details have been filled in ✦"; } } } } catch (e) {}
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var g = { name: $(".ev-ad", k).value.trim(), birthDate: $(".ev-tarih", k).value, birthTime: $(".ev-saatyok", k).checked ? "" : ($(".ev-saat", k).value || "").slice(0, 5), birthPlace: $(".ev-yer", k).value.trim() };
      if (!/^\d{4}-\d{2}-\d{2}$/.test(g.birthDate)) { msg.textContent = "Please choose your date of birth."; return; }
      if (!g.birthPlace) { msg.textContent = "Please enter your place of birth."; return; }
      var btn = $(".ev-btn", f); btn.disabled = true; msg.textContent = "Calculating your chart…";
      Promise.all([haritaGetir(g), yukle("/juno-veri.js")]).then(function (r) {
        btn.disabled = false; var j = r[0];
        if (!j || !j.ok) { msg.textContent = (j && j.yer && j.mesaj) || "Your chart couldn't be calculated right now. Could you try again in a moment?"; return; }
        msg.textContent = ""; sonuc(k, j, g);
      }).catch(function (er) { btn.disabled = false; msg.textContent = (er && er.message && er.message.length < 120 ? er.message : "Couldn't connect. Could you try again in a moment?"); });
    });
  }
  function basla() { document.querySelectorAll("[data-evlilik]").forEach(kur); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", basla); else basla();
})();
