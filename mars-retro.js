/* mars-retro.js: Mars retrosu 2027 sayfasının araçları (doğum tarihine göre dokunuş günleri, ilmek kaydırıcısı, takvime ekle).
 * Mars konumları Swiss Ephemeris ile hesaplanıp gömülmüştür. Kullanıcı bilgisi hiçbir yere gönderilmez. */
(function () {
  "use strict";
  if (window.__MR27) return; window.__MR27 = 1;
  var D = {"l":[13522,13574,13626,13678,13729,13780,13831,13881,13931,13981,14030,14079,14128,14176,14224,14272,14319,14366,14412,14458,14504,14549,14594,14638,14682,14725,14768,14811,14853,14894,14935,14976,15016,15055,15094,15132,15170,15207,15244,15280,15315,15350,15384,15418,15450,15482,15514,15544,15574,15603,15632,15659,15686,15712,15737,15761,15785,15807,15829,15849,15869,15888,15906,15923,15939,15953,15967,15980,15991,16002,16011,16019,16026,16032,16037,16040,16042,16043,16042,16041,16038,16033,16028,16021,16013,16003,15992,15980,15966,15952,15935,15918,15899,15879,15857,15835,15811,15785,15759,15731,15703,15673,15642,15610,15577,15543,15508,15473,15437,15400,15362,15324,15285,15246,15207,15168,15128,15088,15048,15009,14969,14930,14890,14852,14813,14775,14738,14701,14665,14629,14595,14561,14528,14496,14466,14436,14407,14380,14353,14328,14304,14281,14260,14240,14221,14203,14187,14172,14158,14146,14135,14125,14117,14110,14104,14099,14096,14094,14093,14093,14095,14097,14101,14106,14113,14120,14129,14138,14149,14161,14174,14188,14203,14218,14235,14253,14272,14291,14312,14333,14355,14378,14402,14427,14452,14479,14506,14533,14562,14591,14621,14651,14682,14714,14747,14780,14814,14848,14883,14918,14954,14991,15028,15066,15104,15143,15182,15222,15262,15303,15344,15385,15427,15470,15512,15556,15599,15643,15688,15733,15778,15823,15869,15916,15962,16009,16057,16105,16153,16201,16250,16299,16348,16398,16448,16498,16548,16599,16650],"p":[[704.9,218.4,222],[694.2,217.4,221],[683.5,216.5,220],[672.9,215.6,219],[662.3,214.6,217],[651.8,213.7,216],[641.3,212.7,215],[631.0,211.8,214],[620.7,210.8,213],[610.4,209.8,211],[600.2,208.8,210],[590.1,207.8,209],[580.1,206.8,208],[570.2,205.8,206],[560.3,204.8,205],[550.5,203.8,204],[540.8,202.7,203],[531.1,201.7,201],[521.6,200.6,200],[512.1,199.6,199],[502.7,198.5,198],[493.4,197.4,196],[484.2,196.3,195],[475.1,195.2,194],[466.1,194.1,193],[457.2,193.0,191],[448.3,191.9,190],[439.6,190.7,189],[430.9,189.6,187],[422.4,188.4,186],[414.0,187.3,185],[405.6,186.1,183],[397.4,184.9,182],[389.3,183.7,181],[381.2,182.5,180],[373.4,181.3,178],[365.6,180.0,177],[357.9,178.8,176],[350.4,177.5,174],[343.0,176.3,173],[335.7,175.0,172],[328.5,173.7,170],[321.5,172.4,169],[314.6,171.1,168],[307.9,169.7,167],[301.3,168.4,165],[294.8,167.0,164],[288.5,165.7,163],[282.4,164.3,161],[276.4,162.9,160],[270.6,161.5,159],[264.9,160.1,157],[259.4,158.7,156],[254.0,157.2,155],[248.9,155.8,154],[243.9,154.3,152],[239.1,152.8,151],[234.4,151.3,150],[230.0,149.8,148],[225.7,148.3,147],[221.7,146.8,146],[217.8,145.3,145],[214.1,143.7,144],[210.6,142.2,142],[207.4,140.6,141],[204.3,139.1,140],[201.5,137.5,139],[198.9,135.9,137],[196.5,134.3,136],[194.3,132.7,135],[192.4,131.1,134],[190.7,129.5,133],[189.3,127.9,132],[188.1,126.3,130],[187.2,124.6,129],[186.5,123.0,128],[186.1,121.4,127],[185.9,119.8,126],[186.0,118.2,125],[186.3,116.5,124],[186.9,114.9,123],[187.8,113.3,122],[189.0,111.7,121],[190.4,110.2,120],[192.1,108.6,119],[194.1,107.0,118],[196.3,105.5,117],[198.8,104.0,116],[201.6,102.5,115],[204.7,101.0,114],[208.0,99.6,114],[211.6,98.2,113],[215.5,96.8,112],[219.7,95.4,111],[224.1,94.1,111],[228.7,92.9,110],[233.7,91.6,109],[238.9,90.4,108],[244.3,89.3,108],[250.0,88.2,107],[255.9,87.2,107],[262.1,86.2,106],[268.4,85.2,105],[275.0,84.4,105],[281.8,83.6,105],[288.8,82.8,104],[295.9,82.2,104],[303.2,81.6,103],[310.7,81.0,103],[318.3,80.6,103],[326.1,80.2,102],[333.9,79.9,102],[341.8,79.7,102],[349.9,79.6,102],[357.9,79.6,102],[366.1,79.6,102],[374.2,79.7,101],[382.4,79.9,101],[390.6,80.2,101],[398.8,80.6,101],[407.0,81.0,102],[415.1,81.6,102],[423.2,82.2,102],[431.2,82.9,102],[439.1,83.6,102],[446.9,84.4,102],[454.6,85.4,103],[462.2,86.3,103],[469.6,87.4,103],[476.9,88.5,104],[484.0,89.7,104],[491.0,90.9,104],[497.7,92.2,105],[504.3,93.6,105],[510.6,95.0,106],[516.8,96.4,106],[522.7,98.0,107],[528.3,99.5,108],[533.8,101.1,108],[538.9,102.7,109],[543.9,104.4,109],[548.6,106.1,110],[553.0,107.8,111],[557.1,109.6,112],[561.0,111.4,112],[564.6,113.2,113],[568.0,115.0,114],[571.0,116.8,115],[573.9,118.7,116],[576.4,120.5,117],[578.7,122.4,118],[580.7,124.3,118],[582.4,126.2,119],[583.9,128.1,120],[585.1,129.9,121],[586.1,131.8,122],[586.8,133.7,123],[587.2,135.6,124],[587.4,137.5,125],[587.3,139.4,126],[587.0,141.2,127],[586.4,143.1,129],[585.6,145.0,130],[584.6,146.8,131],[583.3,148.6,132],[581.7,150.5,133],[580.0,152.3,134],[578.0,154.1,135],[575.8,155.9,136],[573.3,157.7,137],[570.7,159.4,139],[567.8,161.2,140],[564.8,162.9,141],[561.5,164.6,142],[558.0,166.3,143],[554.4,168.0,145],[550.5,169.7,146],[546.5,171.4,147],[542.3,173.0,148],[537.9,174.6,149],[533.3,176.3,151],[528.5,177.8,152],[523.6,179.4,153],[518.6,181.0,154],[513.3,182.5,156],[507.9,184.1,157],[502.4,185.6,158],[496.7,187.1,159],[490.8,188.6,161],[484.8,190.0,162],[478.7,191.5,163],[472.4,192.9,164],[466.0,194.4,166],[459.4,195.8,167],[452.7,197.2,168],[445.9,198.5,170],[439.0,199.9,171],[431.9,201.3,172],[424.7,202.6,173],[417.4,203.9,175],[410.0,205.2,176],[402.4,206.5,177],[394.8,207.8,178],[387.0,209.1,180],[379.1,210.4,181],[371.2,211.6,182],[363.1,212.8,183],[354.9,214.0,185],[346.7,215.3,186],[338.3,216.4,187],[329.8,217.6,188],[321.3,218.8,190],[312.6,220.0,191],[303.9,221.1,192],[295.1,222.2,193],[286.2,223.4,195],[277.2,224.5,196],[268.2,225.6,197],[259.0,226.7,198],[249.8,227.7,200],[240.5,228.8,201],[231.1,229.9,202],[221.6,230.9,203],[212.1,232.0,205],[202.5,233.0,206],[192.8,234.0,207],[183.0,235.0,208],[173.2,236.1,209],[163.3,237.0,211],[153.3,238.0,212],[143.3,239.0,213],[133.2,240.0,214],[123.0,240.9,215],[112.8,241.9,217],[102.5,242.8,218],[92.2,243.8,219],[81.8,244.7,220],[71.4,245.6,221],[60.8,246.5,222]],"b":77,"r":[[19301218,19310308],[19330121,19330412],[19350227,19350518],[19370414,19370627],[19390622,19390824],[19410906,19411110],[19431028,19440110],[19451205,19460222],[19480108,19480329],[19500212,19500503],[19520325,19520610],[19540523,19540729],[19560810,19561010],[19581010,19581220],[19601120,19610206],[19621226,19630316],[19650129,19650420],[19670308,19670526],[19690427,19690708],[19710711,19710909],[19730920,19731126],[19751106,19760121],[19771212,19780302],[19800116,19800406],[19820220,19820511],[19840405,19840619],[19860609,19860812],[19880826,19881028],[19901020,19910101],[19921129,19930215],[19950103,19950324],[19970206,19970427],[19990318,19990604],[20010511,20010720],[20030729,20030927],[20051002,20051210],[20071115,20080131],[20091220,20100310],[20120124,20120414],[20140301,20140520],[20160417,20160630],[20180627,20180827],[20200910,20201114],[20221030,20230112],[20241207,20250224],[20270110,20270401],[20290214,20290505],[20310329,20310613],[20330527,20330801],[20350815,20351015],[20371013,20371223],[20391123,20400209],[20411228,20420318],[20440201,20440422]]};
  var BR = ["Koç","Boğa","İkizler","Yengeç","Aslan","Başak","Terazi","Akrep","Yay","Oğlak","Kova","Balık"];
  var SM = ["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"];
  var SL = ["koc","boga","ikizler","yengec","aslan","basak","terazi","akrep","yay","oglak","kova","balik"];
  var AY = ["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
  var GN = ["Pazar","Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi"];
  var EV = ["","sen, bedenin ve yeni yönün","para, değerler ve özgüven","iletişim, yakın çevre ve yollar","ev, aile ve kökler","aşk, yaratıcılık ve çocuklar","iş yükü, günlük düzen ve beden","ilişkiler ve ortaklıklar","ortak para, borç ve derin bağlar","yolculuk, eğitim ve inançlar","kariyer, hedef ve itibar","arkadaşlar, çevre ve gelecek planları","içe dönüş, dinlenme ve kapanışlar"];
  var T0 = Date.UTC(2026, 9, 25, 9); /* 25 Ekim 2026, 12.00 TR */
  function gun(i) { return new Date(T0 + i * 864e5); }
  function trT(d, yil) { var t = new Date(d.getTime() + 108e5); return t.getUTCDate() + " " + AY[t.getUTCMonth()] + (yil ? " " + t.getUTCFullYear() : "") + " " + GN[t.getUTCDay()]; }
  function kis(d) { var t = new Date(d.getTime() + 108e5); return t.getUTCDate() + " " + AY[t.getUTCMonth()] + " " + t.getUTCFullYear(); }
  function der(l) { l = ((l % 360) + 360) % 360; var s = Math.floor(l / 30), x = l - s * 30, g = Math.floor(x), m = Math.floor((x - g) * 60); return BR[s] + " " + g + "°" + (m < 10 ? "0" : "") + m + "′"; }
  function gunes(y, a, g) { /* öğlen 12.00 TR, 0,01° duyarlık */
    var n = Date.UTC(y, a - 1, g, 9) / 864e5 + 2440587.5 - 2451545, r = Math.PI / 180;
    var L = 280.46646 + 0.98564736 * n, M = (357.52911 + 0.98560028 * n) * r, T = n / 36525;
    var C = (1.914602 - 0.004817 * T) * Math.sin(M) + 0.019993 * Math.sin(2 * M) + 0.00029 * Math.sin(3 * M), O = (125.04 - 1934.136 * T) * r;
    return (((L + C - 0.00569 - 0.00478 * Math.sin(O)) % 360) + 360) % 360;
  }
  function gecis(hedef) { /* Mars'ın hedef dereceye değdiği anlar */
    var o = [], i, a, b;
    for (i = 0; i < D.l.length - 1; i++) {
      a = D.l[i] / 100 - hedef; b = D.l[i + 1] / 100 - hedef;
      if (a === 0 || a * b < 0) o.push({ d: gun(i + (a === 0 ? 0 : a / (a - b))), geri: b < a });
    }
    return o;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var ACI = [
    [0, "Üzerinden geçiyor", "Mars doğrudan Güneş'inin üstünde. Enerjin yükselir, sabrın kısalır; kendini ortaya koyma ve sınır çizme dönemi."],
    [180, "Tam karşısında", "Mars Güneş'inin karşısında. Mücadele başkaları üzerinden gelir: eş, ortak, rakip. Karşındakinin sana ne gösterdiğine bak."],
    [90, "Kare açı yapıyor", "Mars Güneş'ini yandan zorluyor. İki istek arasında kalabilirsin; acele yerine sıraya koymak işe yarar."],
    [270, "Kare açı yapıyor", "Mars Güneş'ini yandan zorluyor. Otorite, kurallar ya da kendi inadınla çekişme öne çıkabilir."],
    [120, "Üçgen açı yapıyor", "Mars Güneş'ini destekliyor. Çevren yavaşlarken sen işini düzenli yürütebilirsin; bitirme gücün yüksek."],
    [240, "Üçgen açı yapıyor", "Mars Güneş'ini destekliyor. Yarım kalan işleri tamamlamak için rahat bir akış var."],
    [60, "Altmışlık açı yapıyor", "Mars'tan hafif ve yapıcı bir destek geliyor. Küçük adımlar kolay sonuç verir."],
    [300, "Altmışlık açı yapıyor", "Mars'tan hafif ve yapıcı bir destek geliyor. Teklif ve iş birliklerine kulak ver."]
  ];
  function kur(kok) {
    var se = '<option value="">Bilmiyorum</option>' + BR.map(function (b, i) { return '<option value="' + i + '">' + b + "</option>"; }).join("");
    kok.innerHTML = '<form class="ev-form" novalidate><label>Doğum tarihin<input type="date" name="t" min="1930-01-01" max="2026-12-31" required></label><label>Yükselen burcun<select name="y">' + se + '</select></label><button class="ev-btn tam" type="submit">Mars bana ne zaman dokunuyor?</button><div class="ev-msg tam" role="status"></div></form><div class="ev-sonuc" hidden></div>';
    var f = kok.querySelector("form"), msg = kok.querySelector(".ev-msg"), cik = kok.querySelector(".ev-sonuc");
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(f.t.value);
      if (!m || +m[1] < 1930) { msg.textContent = "Doğum tarihini gün, ay ve yıl olarak gir."; return; }
      msg.textContent = "";
      var s = gunes(+m[1], +m[2], +m[3]), sb = Math.floor(s / 30), h = "", bul = null, i, a, g;
      for (i = 0; i < ACI.length; i++) { a = ACI[i]; g = gecis((s + a[0]) % 360); if (g.length >= 2 || (g.length && !bul)) { bul = { a: a, g: g }; if (g.length >= 2) break; } }
      h += '<div class="ev-kartlar"><div class="ev-kart"><div class="ev-kb">Güneş\'in ' + der(s) + "</div>";
      if (bul && bul.g.length >= 2) {
        h += '<div class="ev-deg">Mars ' + (bul.a[0] === 0 ? "Güneş'inin " + (bul.g.length > 2 ? "üzerinden üç kez" : "üzerinden iki kez") + " geçiyor" : "Güneş'ine " + (bul.g.length > 2 ? "üç kez" : "iki kez") + " " + (bul.a[0] === 180 ? "karşı duruyor" : bul.a[1].toLowerCase())) + "</div><p>" + bul.a[2] + '</p><ul class="mr-gun">' +
          bul.g.map(function (x, k) { return "<li><b>" + kis(x.d) + "</b><span>" + (k === 0 ? "Konu açılıyor" : x.geri ? "Geri dönüş: yeniden bakma" : "Son geçiş: karar") + "</span></li>"; }).join("") + "</ul>";
      } else if (bul) {
        h += '<div class="ev-deg">Retronun merkezi Güneş\'ine uzak</div><p>Mars bu dönemde Güneş\'ine yalnızca bir kez, ' + kis(bul.g[0].d) + " çevresinde dokunuyor (" + bul.a[1].toLowerCase() + "). Etkiyi kişiliğinde değil, aşağıdaki hayat alanlarında hissedersin.</p>";
      } else h += '<div class="ev-deg">Retro Güneş\'ine doğrudan dokunmuyor</div><p>Yılın bu ilk ayları senin için çevrendekilere göre daha sakin olabilir. Etkiyi aşağıdaki hayat alanlarında hissedersin.</p>';
      h += "</div>";
      var yk = f.y.value !== "", r = yk ? +f.y.value : sb, e1 = (5 - r + 12) % 12 + 1, e2 = (4 - r + 12) % 12 + 1;
      h += '<div class="ev-kart"><div class="ev-kb">' + (yk ? "Yükselenin " + BR[r] : BR[r] + " burcuna göre") + '</div><div class="ev-deg">' + e1 + ". evden " + e2 + '. eve</div><p><b>10 Ocak – 21 Şubat:</b> ' + EV[e1] + ".<br><b>21 Şubat – 1 Nisan:</b> " + EV[e2] + '.</p><p><a href="#' + SL[r] + '">' + SM[r] + "\uFE0E " + BR[r] + " yorumunun tamamını oku ↓</a></p>" + (yk ? "" : '<p class="ev-kucuk">Yükselenini seçersen alanlar sana daha yakından uyar.</p>') + "</div>";
      var dt = +m[1] * 1e4 + +m[2] * 100 + +m[3], retro = D.r.filter(function (x) { return dt >= x[0] && dt <= x[1]; })[0], dy = +m[1];
      h += '<div class="ev-kart"><div class="ev-kb">Doğduğunda Mars</div><div class="ev-deg">' + (retro ? "Geri gidiyordu" : "İleri gidiyordu") + "</div><p>" + (retro ? "Mars retrosunda doğanlardansın. Öfkeni ve isteğini önce içinde tartar, sonra net bir karar verirsin. 2027'nin bu dönemi sana alışık olduğun bir ritim gibi gelebilir." : "Doğduğun gün Mars düz ilerliyordu. İsteklerini dışarı yöneltmek sana daha doğal gelir; bu yüzden yavaşlayan dönemlerde sabırsızlanabilirsin.") + "</p>" +
        (dy <= 1991 ? "<p>Mars aynı yoldan en son 1995 kışında geçti; o zaman " + (1995 - dy - (dt % 1e4 > 324 ? 1 : 0)) + (dt % 1e4 > 102 && dt % 1e4 <= 324 ? " yaşına yeni basıyordun" : " yaşındaydın") + ". O aylarda neyin mücadelesini verdiğini hatırlamak bu dönemi anlamana yardım eder.</p>" : "") + "</div></div>" +
        '<div class="y-btns" style="justify-content:center"><button type="button" class="y-btn" data-ics>Tarihleri takvimime ekle</button><a class="y-btn y-ghost" href="/transit-analizi.html">12 ayımı ayrıntılı gör</a></div>';
      cik.innerHTML = h; cik.hidden = false;
      cik.querySelector("[data-ics]").addEventListener("click", function () { ics(bul && bul.g.length >= 2 ? bul.g : []); });
      cik.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.gtag) window.gtag("event", "mars_retro_hesapla");
    });
  }
  function ics(kisi) {
    var o = [["20270110", "Mars retrosu başlıyor (Başak 10°)"], ["20270219", "Mars Güneş'e karşı: retronun ortası"], ["20270221", "Başak'ta Ay tutulması, Mars Aslan'a dönüyor"], ["20270319", "Mars Venüs'e karşı"], ["20270401", "Mars retrosu bitiyor (Aslan 20°)"], ["20270608", "Mars'ın gölgesi bitiyor"]];
    kisi.forEach(function (x, i) { var t = new Date(x.d.getTime() + 108e5); if (t.getUTCFullYear() === 2027) o.push([t.toISOString().slice(0, 10).replace(/-/g, ""), "Mars Güneş'ine dokunuyor (" + (i + 1) + ". geçiş)"]); });
    var s = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Astro Yuvam//Mars Retrosu 2027//TR\r\n" + o.map(function (x) { var y = +x[0].slice(0, 4), a = +x[0].slice(4, 6), g = +x[0].slice(6), s2 = new Date(Date.UTC(y, a - 1, g + 1)).toISOString().slice(0, 10).replace(/-/g, ""); return "BEGIN:VEVENT\r\nUID:mars-" + x[0] + "-" + x[1].length + "@astroyuvam.com\r\nDTSTAMP:20261223T120000Z\r\nDTSTART;VALUE=DATE:" + x[0] + "\r\nDTEND;VALUE=DATE:" + s2 + "\r\nSUMMARY:" + x[1] + "\r\nDESCRIPTION:https://astroyuvam.com/mars-retrosu-2027.html\r\nEND:VEVENT\r\n"; }).join("") + "END:VCALENDAR\r\n";
    var u = URL.createObjectURL(new Blob([s], { type: "text/calendar;charset=utf-8" })), a = document.createElement("a"); a.href = u; a.download = "mars-retrosu-2027.ics"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4e3);
  }
  function ilmek(kok) {
    var svg = document.getElementById("mr-svg"); if (!svg) return;
    var nk = svg.querySelector("#mr-nokta"), yz = svg.querySelector("#mr-yazi"), n = D.p.length - 1;
    kok.innerHTML = '<div class="mr-kontrol"><button type="button" class="y-oynat" aria-label="Oynat">▶</button><input type="range" min="0" max="' + n + '" value="' + D.b + '" aria-label="Tarih"></div><div class="mr-bilgi" aria-live="polite"></div>';
    var r = kok.querySelector("input"), b = kok.querySelector("button"), bil = kok.querySelector(".mr-bilgi"), z = null;
    function ciz() {
      var i = +r.value, p = D.p[i], l = D.l[i] / 100, ge = i < n && D.l[i + 1] < D.l[i];
      nk.setAttribute("transform", "translate(" + p[0] + " " + p[1] + ")"); yz.textContent = "";
      bil.innerHTML = "<b>" + trT(gun(i), 1) + "</b><span>" + der(l) + "</span><span class=\"" + (ge ? "mr-geri" : "mr-ileri") + "\">" + (ge ? "geri gidiyor" : "ileri gidiyor") + "</span><span>" + p[2] + " milyon km uzakta</span>";
    }
    function dur() { clearInterval(z); z = null; b.textContent = "▶"; b.setAttribute("aria-label", "Oynat"); }
    r.addEventListener("input", function () { dur(); ciz(); });
    b.addEventListener("click", function () { if (z) return dur(); if (+r.value >= n) r.value = 0; b.textContent = "❚❚"; b.setAttribute("aria-label", "Durdur"); z = setInterval(function () { if (+r.value >= n) return dur(); r.value = +r.value + 1; ciz(); }, 45); });
    ciz();
  }
  function bas() { document.querySelectorAll("[data-mars-arac]").forEach(kur); document.querySelectorAll("[data-mars-ilmek]").forEach(ilmek); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bas); else bas();
})();
