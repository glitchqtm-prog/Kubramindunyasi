/* es-foto.js — Astro Yuvam: "Evleneceğin kişiyle ilk karşılaşman". es-bul.js'in hesabını kullanır.
   Harita cihazda hesaplanır; sunucuya yalnız yüz kartı (burç ve gezegen adları, yaş) gider, doğum bilgisi gitmez. Yazı resmin üstüne cihazda yazılır. */
(function () {
  "use strict";
  var UC = "https://astro-rapor.onrender.com/api/es-foto";
  var BN = ["Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak", "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"];
  var DE = ["Koç'ta", "Boğa'da", "İkizler'de", "Yengeç'te", "Aslan'da", "Başak'ta", "Terazi'de", "Akrep'te", "Yay'da", "Oğlak'ta", "Kova'da", "Balık'ta"];
  var G = { Sun: "Güneş", Moon: "Ay", Mercury: "Merkür", Venus: "Venüs", Mars: "Mars", Jupiter: "Jüpiter", Saturn: "Satürn", Uranus: "Uranüs", Neptune: "Neptün", Pluto: "Plüton" };
  var YON = ["Mars", "Venus", "Mercury", "Moon", "Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Saturn", "Jupiter"];
  var YUZ = ["uzun ve ince yüz, belirgin elmacık kemiği", "geniş yüz, dolgun yanaklar", "dar ve hareketli yüz", "yuvarlak, yumuşak yüz", "geniş alın, güçlü çene", "ince, zarif yüz", "dengeli, kalbe benzeyen yüz", "köşeli çene, derin bakış", "uzun ama dolgun yüz, açık alın", "ince uzun yüz, belirgin kemikler", "uzun, düz hatlı, akılda kalan yüz", "geniş ve yumuşak yüz"];
  var SIRA = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"];
  var BURUN = ["yuvarlak göz, belirgin burun", "süzgün göz, kısa ve yuvarlak burun", "çekik göz, ince uzun burun", "badem göz, küçük ve kalkık burun", "keskin göz, kemerli burun", "iri göz, düz ve büyük burun", "derin göz, geniş burun"];
  var GOZ = ["koyu kahve", "yeşile çalan ela", "açık kahve", "gri", "kehribar", "ela", "yeşil", "siyaha yakın", "bal rengi", "çok koyu kahve", "açık mavi", "mavi yeşil"];
  var SAC = ["bakır kızılı", "simsiyah", "koyu kahve", "kestane", "bal sarısı", "çok koyu kahve", "açık kahve", "bordoya çalan koyu kahve", "altın kahve", "kuzguni siyah", "küllü sarı", "koyu sarı"];
  var MK = ["çok kısa pixie kesim", "kısa, katlı küt", "yüksek at kuyruğu", "göğsünü geçen gür düz saç", "omuz hizası gür küt", "ensede topuz", "kâküllü, çene hizası küt", "uzun, katlı ince saç", "kulağının arkasına attığı kısa saç", "omuz hizası yumuşak dalga", "omzuna düşen örgü", "yarısı toplu dalgalı saç", "kocaman kıvırcık saç", "uzun, parlak dalgalar", "omuz hizası sık bukle", "alçak at kuyruğu", "ortadan ayrılmış düz saç", "düzgün topuz", "perde kâküllü uzun saç", "yandan ayrılmış dalgalı saç", "tutamları düşen gevşek topuz", "beline kadar düz saç", "kabarık sık kıvırcık saç", "geriye taranmış kısa saç", "rüzgârda dağılmış uzun saç", "iki gevşek örgü", "tepede dağınık topuz", "keskin, çene hizası küt", "ortadan ayrılmış dümdüz saç", "sıkı yüksek topuz", "asimetrik kısa kesim", "bir yanı kazınmış saç", "katlı, asi kesim", "çok uzun, dalgalı saç", "omuz hizası ince düz saç", "dağınık alçak topuz"];
  var ME = ["*sıfıra vurulmuş saç", "kısa, dik saç", "*kel", "geriye taranmış gür saç", "sık ve kısa saç", "omzuna inen saç", "alnına düşen perçem", "orta boy dağınık saç", "üstü bukleli, yanları kısa saç", "alnına düşen dalgalı saç", "-alnı açık, kısa saç", "kulak hizası düz saç", "kocaman kıvırcık saç", "topuz yaptığı uzun saç", "geriye giden hacimli saç", "yandan ayrılmış düzgün saç", "çok kısa saç", "-seyrek, düzgün taranmış saç", "orta boy dalgalı saç", "kulak hizası ipek gibi saç", "önü yüksek taranmış saç", "*kel", "geriye yatırılmış saç", "kısa ve sık bukle", "rüzgârda dağılmış uzunca saç", "makineyle kısaltılmış saç", "kısa at kuyruğu", "-yüksek alınlı kısa saç", "asker tıraşı", "-tepesi açık, yanları kısa saç", "arkası uzun kesim", "yanları kazınmış, üstü uzun saç", "yuvarlak afro", "omuz hizası dalgalı saç", "ince telli yumuşak saç", "katlı, dağınık saç"];
  var TEN = ["güneş yanığı", "zeytin tonu", "açık ve pembe", "çok açık", "altın bronz", "buğday", "porselen gibi açık", "koyu esmer", "bronz ve çilli", "esmer", "açık", "açık ve çilli"];
  var YAPI = ["orta boylu, ince ve çevik", "kısa ve sağlam yapılı", "ince, dar omuzlu", "kısa ve yumuşak hatlı", "uzun ve geniş omuzlu", "ince, orta boylu", "uzun ve zarif", "kısa ve kaslı", "çok uzun ve atletik", "zayıf ve kemikli", "uzun ve sağlam yapılı", "balık etli, orta boylu"];
  var BAKIS = ["kahkaha atan", "sakin gülümseyen", "tek kaşı havada, muzip", "utangaç gülen", "kendinden emin", "nazikçe gülümseyen", "başını yana eğip gülen", "derin bakan", "gözleri kısılarak gülen", "ciddi ama sıcak bakan", "meraklı bakan", "dalgın gülümseyen"];
  var IZ = ["burnunda çiller", "gözünün yanında küçük bir ben", "yuvarlak gözlük", "yanaklarında gamze", "çenesinde çukur", "ön dişleri aralıklı", "belirgin elmacık kemiği", "küçük bir takı", "dalgın gözler", "belirgin kaşlar"];
  var TARZ = ["sporcu", "rahat ve kaliteli", "genç ve desenli", "yumuşak ve bol", "gösterişli", "sade ve ütülü", "şık ve uyumlu", "koyu ve dar", "doğaya çıkar gibi", "ciddi ve klasik", "alışılmadık", "bol ve hayalperest"];
  /* gezegenin rahat ve zor burçları: yöneticinin gücü yüzün ne kadar dikkat çektiğini belirler */
  var IYI = [[4, 0], [3, 1], [2, 5], [1, 6, 11], [0, 7, 9], [8, 11, 3], [9, 10, 6]], ZOR = [[10, 6], [9, 7], [8, 11], [7, 0, 5], [6, 1, 3], [2, 5, 9], [3, 4, 0]];
  /* sunucudaki yer listesiyle aynı sıra; {n}: kadın/adam, {i}: kadınla/adamla */
  var YZ = [null, ["evleneceğim {i} sokakta göz göze gelebilirmişiz", "evleneceğim {i} bir kafenin önünde tanışabilirmişiz"], ["evleneceğim {i} pazarda karşılaşabilirmişiz", "evleneceğim {n} fırında önümdeki kişi olabilirmiş"], ["evleneceğim {i} kısa bir yolculukta karşılaşabilirmişiz", "evleneceğim {n} her gün geçtiğim sokakta olabilirmiş"], ["evleneceğim {i} bir ev ziyaretinde tanışabilirmişiz", "evleneceğim {i} bir aile yemeğinde tanışabilirmişiz"], ["evleneceğim {i} konserde yan yana düşebilirmişiz", "evleneceğim {i} aynı kursa yazılabilirmişiz"], ["evleneceğim {i} iş vesilesiyle tanışabilirmişiz", "evleneceğim {i} spor yaparken tanışabilirmişiz"], ["evleneceğim {i} bir düğünde tanışabilirmişiz", "evleneceğim {i} bizi bir arkadaşım tanıştırabilirmiş"], ["evleneceğim {n} mahallemize taşınabilirmiş", "evleneceğim {n} yakınıma taşınabilirmiş"], ["evleneceğim {i} havalimanında tanışabilirmişiz", "evleneceğim {i} aynı trene binebilirmişiz"], ["evleneceğim {i} bir toplantıda tanışabilirmişiz", "evleneceğim {i} bir seminerde tanışabilirmişiz"], ["evleneceğim {n} arkadaşların masasında olabilirmiş", "evleneceğim {i} piknikte tanışabilirmişiz"], ["evleneceğim {i} sahilde karşılaşabilirmişiz", "evleneceğim {i} kütüphanede karşılaşabilirmişiz"]];
  function aci(a, b) { var d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; }
  /* haritadan yüz kartı (sıra sunucudaki lib/yuz.js ile aynı). Doğum saati yoksa güneş evleri kullanılır (Güneş'in burcu 1. ev) */
  function sade(ad) { return String(ad || "").trim().split(/\s+/)[0].toLocaleLowerCase("tr").replace(/[çğıöşüâîû]/g, function (c) { return { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u" }[c]; }); }
  /* 7. evin burcuna ters düşen boy/yapı alınmaz, yerine burcun kendi tarifi geçer (sayfadaki "Eşi Nasıl Görünür" yazılarıyla çelişmesin) */
  var TERS = [[3, 4, 6, 8, 10, 11], [2, 6, 9], [1, 3, 4, 10, 11], [4, 6, 8, 9, 10], [], [1, 3, 4, 10, 11], [9], [4, 6, 8, 10, 11], [0, 1, 2, 3, 5, 7, 9, 11], [4, 6, 8, 10, 11], [1, 3, 7, 11], [4, 7, 8, 9, 10]];
  function kart(h, kadin, yas, ad) {
    var p = h.p, b7 = h.saat ? h.b7 : (p.Sun.b + 6) % 12, y = YON[b7], Y = p[y], yi = SIRA.indexOf(y), ev = h.saat ? Y.ev : (Y.b - p.Sun.b + 12) % 12 + 1, iz = -1, en = 99, dolu = h.saat && h.i7.length;
    function dl(n, boy) { return Math.min(Math.floor(30 / boy) - 1, Math.floor(p[n].l % 30 / boy)); }
    if (dolu) iz = SIRA.indexOf(h.i7.slice().sort(function (a, b) { return aci(p[a].l, Y.l) - aci(p[b].l, Y.l); })[0]);
    else SIRA.forEach(function (n, i) { if (n === y) return; [0, 60, 90, 120, 180].forEach(function (a) { var s = Math.abs(aci(p[n].l, Y.l) - a); if (s < en) { en = s; iz = i; } }); });
    var dogu = (p.Sun.l - Y.l + 360) % 360 < 180, e = yas + (yi === 6 || iz === 6 ? 2 : 0) + (yi === 2 ? -1 : 0) + (dogu ? 0 : 1), ask = kadin ? "Venus" : "Mars", ob = kadin ? "Mars" : "Venus";
    e = Math.max(23, Math.min(68, Math.round(e)));
    var ju = p.Juno ? p.Juno.b : Y.b, md = p[ask].b * 3 + dl(ask, 10), ters = TERS[b7].indexOf(p[ob].b) >= 0, yp = ters ? b7 : p[ob].b, gz = IYI[yi].indexOf(Y.b) >= 0 ? 2 : ZOR[yi].indexOf(Y.b) >= 0 ? 0 : 1;
    if (!kadin && (b7 === 1 || b7 === 4)) while (/[*-]/.test(ME[md][0])) md = (md + 1) % 36; /* Boğa ve Aslan gür saçı anlatır */
    var k = [b7, yi, Y.b, iz, ju, md, p.Sun.b, p.Moon.b, p.Mercury.b, yp, ev, dl("Venus", 15), p.Moon.b * 3 + dl("Moon", 10), dl("Mercury", 2.5), gz, e];
    var t = 7, s = [p.Sun.l, p.Moon.l, p.Venus.l, p.Mars.l].map(function (x) { return Math.round(x * 100); }).join() + b7 + sade(ad), i; for (i = 0; i < s.length; i++) t = (t * 31 + s.charCodeAt(i)) % 1999999973;
    var m = (kadin ? MK : ME)[md], kel = m[0] === "*"; if (m[0] === "-") m = e < 32 ? "makineyle kısaltılmış saç" : m.slice(1); if (kel) m = m.slice(1);
    var ten = (ju === 7 || ju === 9) && [4, 6, 8, 10, 11].indexOf(Y.b) >= 0 ? "sıcak bronz" : TEN[ju];
    return { k: k, t: t, kadin: kadin, yazi: YZ[ev][k[11]].replace("{n}", kadin ? "kadın" : "adam").replace("{i}", kadin ? "kadınla" : "adamla"),
      neden: [["Yüzü", YUZ[b7], (h.saat ? "7. evin " : "Güneş'ine göre 7. evin ") + BN[b7] + " burcunda"], ["Gözü ve burnu", BURUN[yi], "7. evin yöneticisi " + G[y]], ["Göz rengi", GOZ[p.Moon.b], "Ay " + DE[p.Moon.b]], [kel ? "Kaşı" : "Saç rengi", SAC[Y.b], G[y] + " " + DE[Y.b]], ["Saçı", m, G[ask] + " " + DE[p[ask].b]], ["Teni", ten, "Juno " + DE[ju]], ["Boyu ve yapısı", YAPI[yp], ters ? (h.saat ? "7. evin " : "Güneş'ine göre 7. evin ") + BN[b7] + " burcunda" : G[ob] + " " + DE[p[ob].b]], ["Bakışı", BAKIS[p.Mercury.b], "Merkür " + DE[p.Mercury.b]], ["Ayırt eden yanı", IZ[iz], G[SIRA[iz]] + (dolu ? " 7. evinde" : ", yöneticiye en yakın açıda")], ["Giyimi", TARZ[p.Moon.b], "Ay " + DE[p.Moon.b]]] };
  }
  /* Bu cihazda daha önce çıkan fotoğraf yeniden istenmez: hem aynı kişi görünür hem hak harcanmaz */
  var ANAHTAR = "ay_es_foto", GUNLUK = 3;
  function oku() { try { var d = JSON.parse(localStorage.getItem(ANAHTAR)) || {}; } catch (e) { d = {}; } d.kisi = d.kisi || {}; var b = new Date(), g = b.getFullYear() + "-" + b.getMonth() + "-" + b.getDate(); if (d.gun !== g) { d.gun = g; d.say = 0; } return d; }
  function yaz(d) { try { localStorage.setItem(ANAHTAR, JSON.stringify(d)); } catch (e) {} }
  function adres(K) { return "/es-foto-kayit/" + (K.kadin ? "k" : "e") + K.t + "-" + (K.n || 0); }
  function dolap() { return window.caches ? caches.open("ay-es-foto") : Promise.reject(); }
  function resme(b) { return new Promise(function (ol, ret) { var i = new Image(); i.onload = function () { ol(i); }; i.onerror = ret; i.src = URL.createObjectURL(b); }); }
  function hatirla(K) { var x = oku().kisi[(K.kadin ? "k" : "e") + K.t]; if (x) K.n = x.n; return K; }
  function iste(K) {
    var D = oku(), A = (K.kadin ? "k" : "e") + K.t, tanidik = D.kisi[A];
    return dolap().then(function (c) { return c.match(adres(K)); }).then(function (r) { return r ? r.blob() : null; }).catch(function () { return null; }).then(function (b) {
      if (b) return b;
      if (!tanidik && D.say >= GUNLUK) throw new Error("kisi");
      return fetch(UC, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ k: K.k, kadin: K.kadin, t: K.t, n: K.n || 0 }) }).then(function (r) {
        if (!r.ok) return r.json().catch(function () { return {}; }).then(function (j) { throw new Error(j.sebep || "hata"); });
        return r.blob();
      }).then(function (B) {
        D = oku(); if (!D.kisi[A]) D.say++; D.kisi[A] = { n: K.n || 0 }; yaz(D);
        dolap().then(function (c) { c.put(adres(K), new Response(B, { headers: { "Content-Type": B.type } })); return c.keys().then(function (l) { if (l.length > 8) c.delete(l[0]); }); }).catch(function () {});
        return B;
      });
    }).then(resme);
  }
  /* 1080x1920: fotoğraf + hikâye yazısı */
  function ciz(c, im, yazi) {
    var W = 1080, H = 1920, x = c.getContext("2d"), o = Math.max(W / im.naturalWidth, H / im.naturalHeight), w = im.naturalWidth * o, h = im.naturalHeight * o, F = '-apple-system,"Segoe UI",Roboto,"Noto Sans",Arial,sans-serif'; c.width = W; c.height = H;
    x.drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
    x.font = "600 54px " + F; x.textAlign = "center"; x.textBaseline = "middle";
    x.save(); x.font = "700 34px " + F; x.fillStyle = "rgba(255,255,255,.2)"; [[150, 90], [560, 120], [950, 80], [80, 640], [1010, 620], [110, 1180], [980, 1170], [250, 1660], [820, 1680]].forEach(function (p) { x.save(); x.translate(p[0], p[1]); x.rotate(-.42); x.fillText("astroyuvam.com", 0, 0); x.restore(); }); x.restore();
    var L = [], s = "", S = yazi.split(" "), tm = x.measureText(yazi).width, en = tm > 700 ? Math.min(760, tm / Math.ceil(tm / 700) + 90) : 700; S.forEach(function (q) { var d = s ? s + " " + q : q; if (x.measureText(d).width > en && s) { L.push(s); s = q; } else s = d; }); L.push(s);
    var y0 = 1430 - (L.length - 1) * 42; x.fillStyle = "#fff"; L.forEach(function (l, i) { var g = x.measureText(l).width + 56; kutu(W / 2 - g / 2, y0 + i * 84 - 43, g, 86, 18); });
    x.fillStyle = "#111"; L.forEach(function (l, i) { x.fillText(l, W / 2, y0 + i * 84 + 2); });
    x.font = "500 27px " + F; x.shadowColor = "rgba(0,0,0,.7)"; x.shadowBlur = 8; x.fillStyle = "rgba(255,255,255,.92)"; x.fillText("astroyuvam.com · yapay zekâ ile oluşturuldu", W / 2, 1852); x.shadowBlur = 0;
    function kutu(a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); x.fill(); }
  }
  window.AyFoto = { kart: kart, iste: iste, ciz: ciz, hatirla: hatirla };
})();
