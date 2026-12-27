/* es-kart.js — Astro Yuvam: "Evleneceğin kişinin kartı". es-bul.js'in hesabını kullanır, sonucu tek resimde çizer. Resim cihazda çizilir, hiçbir yere gönderilmez. */
(function () {
  "use strict";
  var BN = ["Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak", "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"], SL = ["koc", "boga", "ikizler", "yengec", "aslan", "basak", "terazi", "akrep", "yay", "oglak", "kova", "balik"];
  /* burç takımyıldızları (gerçek yıldız konumlarından, 1000 birimlik kareye oturtuldu) */
  var TK = [[[[-500,-321],[247,1],[478,204],[500,321]]],[[[-500,-226],[-48,-48],[7,-27],[74,-20],[50,-80],[9,-132],[-389,-457]],[[74,-20],[220,78],[480,157],[202,283]],[[480,157],[500,179],[414,457]]],[[[500,-21],[407,-14],[166,-131],[-130,-377],[-372,-467],[-500,-287],[-402,-223],[-237,23],[-57,96],[253,293],[170,467]],[[-237,23],[-218,289]]],[[[-265,366],[-90,45],[-73,-124],[-111,-500]],[[-90,45],[265,500]]],[[[335,242],[339,78],[235,-25],[-197,-58],[-500,122],[-208,114],[335,242]],[[235,-25],[260,-146],[441,-242],[500,-169]]],[[[500,-151],[474,-41],[309,13],[190,30],[34,120],[-49,243],[-328,132],[-480,127]],[[76,-243],[113,-77],[190,30]],[[34,120],[-101,11],[-250,-36],[-500,-45]]],[[[105,278],[269,-169],[-37,-500],[-257,-234],[-255,418],[-269,500]],[[269,-169],[-257,-234]]],[[[475,-224],[474,-375],[434,-500]],[[474,-375],[262,-262],[182,-229],[120,-156],[-12,102],[-23,261],[-42,444],[-178,490],[-375,500],[-475,391],[-440,338],[-378,245]]],[[[313,238],[273,151],[310,-6],[266,-165],[392,-309]],[[-128,500],[-144,364],[-5,-16],[126,-115],[266,-165]],[[-348,429],[-413,203],[-423,-116],[-277,-179],[-186,-199],[-109,-176],[52,-141],[126,-115],[310,-6],[423,25],[273,151],[-5,-16],[-40,-94],[52,-141],[-23,-300],[-66,-325],[-132,-396],[-167,-433],[-171,-500]],[[-23,-300],[32,-323],[61,-265],[52,-141]]],[[[500,-327],[457,-222],[365,-87],[170,252],[109,327],[-261,126],[-500,-151],[-421,-132],[-223,-132],[-44,-118],[500,-327]]],[[[500,5],[471,-9],[244,-101],[45,-227],[-47,-201],[-90,-234],[-128,-232],[-227,-55],[-373,-14],[-312,267]],[[244,-101],[39,90]],[[45,-227],[-20,-52]],[[-90,-234],[-69,-267]],[[-389,246],[-373,-14],[-500,198]]],[[[-210,-197],[-191,-322],[-235,-259],[-210,-197],[-201,-117],[-314,6],[-399,142],[-500,283],[-451,275],[-380,225],[-317,213],[-225,183],[-165,178],[-86,186],[185,201],[293,225],[360,205],[404,226],[424,273],[370,322],[285,312],[259,274],[293,225]],[[424,273],[500,259]]]];
  var HUY = ["Cesur, dürüst, aceleci", "Sakin, sadık, keyfine düşkün", "Konuşkan, meraklı, neşeli", "Şefkatli, evcimen, alıngan", "Cömert, gururlu, sıcak", "Çalışkan, titiz, ince düşünen", "Kibar, uyumlu, kararsız", "Derin, sadık, kıskanç", "Neşeli, açık sözlü, gezgin", "Ağırbaşlı, sorumlu, sabırlı", "Bağımsız, zeki, farklı", "Duygulu, hayalperest, şefkatli"];
  var GOR = ["Hızlı yürür, kaşı gözü belirgin", "Sağlam yapılı, sesi güzel", "Yaşından genç durur, eli kolu durmaz", "Yumuşak hatlı, gözleri konuşur", "Saçına özenir, gülüşü uzaktan tanınır", "Temiz ve sade giyinir, yaşını göstermez", "Orantılı yüz, hoş bir gülümseme", "Bakışı akılda kalır, koyu renk sever", "Uzun ya da geniş yapılı, kahkahası bol", "Kemikli yüz, yaşlandıkça güzelleşir", "Saçı ya da gözlüğü farklı, hemen seçilir", "Gözleri büyük ve dalgın, yumuşak konuşur"];
  var YER = ["", "Bulunduğun yerde, sen aramazken", "Alışverişte ya da para işinde", "Mahallende, okulda ya da bir mesajda", "Memlekette ya da aile içinde", "Bir eğlencede, kursta ya da tatilde", "İş yerinde ya da her gün gittiğin yerde", "Ortak bir tanıdığın yanında", "Taşınırken ya da yeni bir başlangıçta", "Yolculukta ya da yurt dışında", "Kariyer çevrende", "Arkadaş grubunda ya da internette", "Beklemediğin, sakin bir yerde"];
  /* uzaklık kuralı /evlenecegim-kisi-nereli aracıyla aynıdır: sabit yakın, değişken orta, öncü uzak */
  var NIT = [2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1], EVM = [0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 1, 1, 2], YON = ["Mars", "Venus", "Mercury", "Moon", "Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Saturn", "Jupiter"];
  var YD = ["doğu", "güney", "batı", "kuzey", "doğu", "güney", "batı", "kuzey", "doğu", "güney", "batı", "kuzey"];
  function uzak(h) {
    var p = h.p, t = 0, w = 0, k = (p.Venus.b + 6) % 12, kb = p[YON[k]].b, ana = kb; function e(m, a) { t += m * a; w += a; }
    if (h.saat) { ana = p[h.y7].b; e(NIT[h.b7], 3); e(NIT[ana], 3); e(EVM[p[h.y7].ev], 2); }
    e(NIT[p.Venus.b], h.saat ? 2 : 3); e(NIT[kb], h.saat ? 2 : 3);
    var q = t / w, m = q < .75 ? 0 : q < 1.25 ? 1 : 2, ev = h.saat ? p[h.y7].ev : 0;
    return { m: m, y: YD[ana], ek: m > 0 && ev && ev <= 4 ? ". Ama onu kendi çevrende tanırsın" : m === 0 && (ev === 9 || ev === 12) ? ". Ama onunla yolda ya da uzakta tanışırsın" : "", t: m === 0 ? "Yakınında, senin şehrinden" : m === 1 ? "Birkaç saat uzaktan, " + YD[ana] + " yönünden" : (ev === 9 || ev === 12) ? "Uzaktan, belki yurt dışından" : "Uzaktan, " + YD[ana] + " yönünden" };
  }
  function satirlar(h, S, I) {
    var b = S[0].b, L = [["HUYU", HUY[b]], ["GÖRÜNÜŞÜ", GOR[b]]];
    if (I) L.push(["İŞİ", I[0]]);
    L.push(["NEREDEN GELİYOR", uzak(h).t, uzak(h).ek]);
    if (h.saat) L.push(["NEREDE TANIŞACAKSINIZ", YER[h.p[h.y7].ev]]);
    return { b: b, L: L };
  }
  function ciz(c, d) {
    var W = 1080, H = 1920, x = c.getContext("2d"), i, r = 7; c.width = W; c.height = H;
    function rn() { r = (r * 16807) % 2147483647; return r / 2147483647; } r = 1000 + d.b * 977;
    var SE = 'Georgia,"Noto Serif","Times New Roman",serif', SA = '-apple-system,"Segoe UI",Roboto,"Noto Sans",Arial,sans-serif';
    var g = x.createLinearGradient(0, 0, 0, H); var EL = [["#4a1a3a", "#0b1222", "#04060b", "rgba(235,120,80,.30)", "rgba(190,70,130,.26)"], ["#123f42", "#0e2433", "#060d16", "rgba(110,190,130,.24)", "rgba(210,170,90,.18)"], ["#1b3468", "#101b40", "#070a1a", "rgba(120,190,240,.28)", "rgba(130,160,230,.26)"], ["#16254a", "#0c1324", "#070a18", "rgba(96,130,210,.32)", "rgba(60,120,210,.28)"]][d.b % 4]; g.addColorStop(0, EL[0]); g.addColorStop(.42, EL[1]); g.addColorStop(1, EL[2]); x.fillStyle = g; x.fillRect(0, 0, W, H);
    [[250, 330, 520, EL[3]], [860, 620, 560, EL[4]], [540, 1700, 700, "rgba(217,150,120,.13)"]].forEach(function (n) { var q = x.createRadialGradient(n[0], n[1], 0, n[0], n[1], n[2]); q.addColorStop(0, n[3]); q.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = q; x.fillRect(0, 0, W, H); });
    for (i = 0; i < 430; i++) { var yy = rn() * (rn() < .8 ? 900 : H); x.globalAlpha = yy > 900 ? .12 + rn() * .15 : .15 + rn() * .6; x.fillStyle = rn() < .25 ? "#ffe3b0" : "#e6ecff"; x.beginPath(); x.arc(rn() * W, yy, .6 + rn() * 1.7, 0, 7); x.fill(); } x.globalAlpha = 1;
    x.strokeStyle = "rgba(231,207,149,.55)"; x.lineWidth = 2; kose(48, 48, W - 96, H - 96, 46); x.stroke();
    function kose(a, b, w, h, q) { x.beginPath(); x.moveTo(a + q, b); x.arcTo(a + w, b, a + w, b + h, q); x.arcTo(a + w, b + h, a, b + h, q); x.arcTo(a, b + h, a, b, q); x.arcTo(a, b, a + w, b, q); x.closePath(); }
    function yaz(t, a, b, f, renk, al, ar) { x.font = f; x.fillStyle = renk; x.textAlign = al || "center"; if ("letterSpacing" in x) x.letterSpacing = (ar || 0) + "px"; x.fillText(t, a, b); if ("letterSpacing" in x) x.letterSpacing = "0px"; }
    yaz("EVLENECEĞİN KİŞİ", W / 2, 150, "600 34px " + SA, "#e7cf95", "center", 9);
    // takımyıldız
    var T = TK[d.b], cx = W / 2, cy = 425, xs = [], ys = []; T.forEach(function (l) { l.forEach(function (p) { xs.push(p[0]); ys.push(p[1]); }); });
    var gen = Math.max.apply(0, xs) - Math.min.apply(0, xs), yuk = Math.max.apply(0, ys) - Math.min.apply(0, ys), s = Math.min(700 / gen, 400 / yuk), nk = {};
    x.lineWidth = 2.5; x.strokeStyle = "rgba(231,207,149,.6)"; T.forEach(function (l) { x.beginPath(); l.forEach(function (p, j) { var a = cx + p[0] * s, b = cy + p[1] * s; j ? x.lineTo(a, b) : x.moveTo(a, b); nk[p.join()] = [a, b]; }); x.stroke(); });
    Object.keys(nk).forEach(function (k, j) { var p = nk[k], R = j % 4 === 0 ? 9 : 6, q = x.createRadialGradient(p[0], p[1], 0, p[0], p[1], R * 4.5); q.addColorStop(0, "rgba(255,240,205,.75)"); q.addColorStop(1, "rgba(255,240,205,0)"); x.fillStyle = q; x.beginPath(); x.arc(p[0], p[1], R * 4.5, 0, 7); x.fill(); x.fillStyle = "#fff8e6"; x.beginPath(); x.arc(p[0], p[1], R * .62, 0, 7); x.fill(); });
    yaz(BN[d.b], W / 2, 772, "600 116px " + SE, "#fbf3e0"); yaz("burcu güçlü biri", W / 2, 858, "400 36px " + SA, "#c9bfdd");
    // satırlar
    var n = d.L.length, ust = 925, alt = 1690, ad = (alt - ust) / n; d.L.forEach(function (l, j) {
      var y = ust + ad * j; x.strokeStyle = "rgba(231,207,149,.22)"; x.lineWidth = 1.5; x.beginPath(); x.moveTo(130, y); x.lineTo(W - 130, y); x.stroke();
      yaz(l[0], W / 2, y + ad * .37, "600 26px " + SA, "#d9b96a", "center", 5); var f = 47; do { x.font = "400 " + f + "px " + SE; f--; } while (x.measureText(l[1]).width > 830 && f > 28); yaz(l[1], W / 2, y + ad * .75, "400 " + (f + 1) + "px " + SE, "#f7eedb");
    });
    yaz("seninki nasıl biri?", W / 2, 1765, "400 36px " + SE, "#c9bfdd"); yaz("✦ astroyuvam.com", W / 2, 1822, "600 36px " + SA, "#e7cf95", "center", 1);
  }
  window.AyKart = { satirlar: satirlar, ciz: ciz, uzak: uzak, sl: SL };
})();
