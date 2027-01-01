/* cin-burcu.js — Astro Yuvam: "Çin Burcu Hesaplama"
   Yıl sınırı: Çin yeni yılı günleri yeniay hesabıyla çıkarıldı (1912-2050). Doğum tarihi hiçbir yere gönderilmez. */
(function () {
  "use strict";
  var K = document.querySelector("[data-cin]"); if (!K) return;
  /* 1912'den başlayarak yeni yıl günü: 1 Ocak'tan sonra kaçıncı gün (36 tabanı) */
  var Y0 = 1912, YG = "1c100p180x0m150v1e120r1a0z0n170w0m140t1b100p180y0n150u1d120q190z0o170w0l140s1b100q180x0n160u1c120r190z0o170w0k130t1b100q190x0m150u1c110r1a0z0o170w1e130s1b100q190y0m140u1d110r1a0z0n160v0l130s1c110p180x0m140u1d120r1a0z0o160v0l140s1b100p170x0m150u1d120r190y0n160v0l140t1b100p180w0m";
  var H = ["Fare", "Öküz", "Kaplan", "Tavşan", "Ejderha", "Yılan", "At", "Keçi", "Maymun", "Horoz", "Köpek", "Domuz"];
  var DEN = ["Fareden", "Öküzden", "Kaplandan", "Tavşandan", "Ejderhadan", "Yılandan", "Attan", "Keçiden", "Maymundan", "Horozdan", "Köpekten", "Domuzdan"];
  var SL = ["fare", "okuz", "kaplan", "tavsan", "ejderha", "yilan", "at", "keci", "maymun", "horoz", "kopek", "domuz"];
  var TR = ["Sıçgan", "Ud", "Pars", "Tavışgan", "Nek", "Yılan", "Yund", "Koy", "Biçin", "Takagu", "İt", "Tonguz"];
  var EL = ["Metal", "Su", "Ağaç", "Ateş", "Toprak"];
  var ELA = ["Metal seni kararlı ve ilkeli yapar, sözünden zor dönersin.", "Su seni uyumlu ve sezgili yapar, insanın halinden anlarsın.", "Ağaç seni büyümeye ve öğretmeye yatkın yapar, paylaştıkça açılırsın.", "Ateş seni hızlı ve sıcakkanlı yapar, heyecanın çevrene geçer.", "Toprak seni sabırlı ve güvenilir yapar, sırtını dayayanı yarı yolda bırakmazsın."];
  var AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  var HUY = ["Küçük fırsatı herkesten önce görürsün. Kenarda üç beş kuruşun, aklında bir yedek planın hep vardır.", "Sessizce yaparsın, sonunda en çok iş senin elinden çıkmış olur. İnadın tuttuğunda seni kimse yerinden oynatamaz.", "Haksızlık gördüğünde susamazsın. Cesaretin çabuk, öfken de çabuk. Sonradan ilk arayan yine sen olursun.", "Kavgadan kaçarsın ama aptal değilsin. Nazik görünürken ne istediğini çok iyi bilirsin.", "Girdiğin ortamda fark edilirsin. Büyük düşünür, küçük hesaplardan sıkılırsın.", "Az konuşur, çok şey fark edersin. Birinin yalanını yüzüne vurmaz, aklının bir köşesine yazarsın.", "Yerinde duramazsın. Özgürlüğüne dokunulmadıkça çok sıcak, sıkıştırıldığında çok hızlısın.", "İnce ruhlusun. Kırıldığını belli etmezsin, sesin biraz kısılır, o kadar. Güzel olan her şeye elin gider.", "Çözümü olmayan iş sana göre yoktur. Sıkıldığında kendi eğlenceni de kendin çıkarırsın.", "Gördüğünü söylersin. Dobralığın bazen incitir ama arkadan konuştuğun duyulmaz.", "Sevdiğin insan için gece üçte yola çıkarsın. Güvenin sarsıldı mı geri gelmesi uzun sürer.", "İyi niyetlisin, sofran açıktır. Hayır demeyi öğrendiğin gün hayatın yarı yarıya kolaylaşır."];
  var KECI = ["Keçiyle aran biraz serin, bu yıl alınganlıklar çoğalabilir. Aileden gelen bir sözü iki kez düşünmeden cevaplama.", "Keçi tam karşındaki hayvan. Ev, iş ya da ilişkide yer değiştirmek gündeme gelir. Aceleyle imza atmadığın sürece bu değişim sana yarar.", "Ne çok kolay ne çok zor bir yıl. 2026'nın temposundan sonra nefes alırsın, yarım kalan işler toparlanır.", "Keçi senin en iyi anlaştığın hayvanlardan. Aşk, ev ve güzel haberler yılı. Yardım istediğinde kapı açılır.", "Gösterişten çok sabır isteyen bir yıl. Büyük planını küçük adımlara bölersen sonbaharda sonucunu görürsün.", "Sakin ilerleyen bir yıl. Para işlerinde dikkatli davranır, yeni dostluklar kurarsın.", "Kendi yılını bitirip gizli dostunun yılına geçiyorsun. 2026'da yorulduysan 2027 gönlünü alır, yanında olan insan belli olur.", "Bu senin yılın, 12 yılda bir gelir. Herkesin gözü üstündedir. Büyük kararları doğum gününden sonraya bırakmak, sağlığını ihmal etmemek iyi gelir.", "Zekânla idare ettiğin bir yıl. Arkadaş çevren genişler, eski bir iş teklifi yeniden masaya gelebilir.", "Düzenini korumak istersin, yıl seni esnemeye zorlar. Ev içindeki küçük tartışmaları büyütmezsen rahat geçer.", "Keçiyle huyunuz uyuşmaz. Söz verip tutmayanlar bu yıl seni yorar. Sınırını baştan söylersen kalp kırılmaz.", "Keçi yakın dostun. Destek gördüğün, masanın kalabalıklaştığı bir yıl. Evlilik, çocuk ve taşınma için güzel bir zemin."];
  function $(s) { return K.querySelector(s); }
  function mod(a, n) { return ((a % n) + n) % n; }
  function yeniYil(y) { return Date.UTC(y, 0, 1 + parseInt(YG.substr((y - Y0) * 2, 2), 36)); }
  function yilBul(t) { var y = new Date(t).getUTCFullYear(); return t < yeniYil(y) ? y - 1 : y; }
  function tr(t, yilsiz) { var d = new Date(t); return d.getUTCDate() + " " + AY[d.getUTCMonth()] + (yilsiz ? "" : " " + d.getUTCFullYear()); }
  function h(y) { return mod(y - 4, 12); }
  function el(y) { return Math.floor(mod(y, 10) / 2); }
  function oku(v) { var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(v || ""); return m ? Date.UTC(+m[1], m[2] - 1, +m[3]) : null; }
  function iliski(a, b) {
    var f = mod(a - b, 12), g = { 0: 1, 1: 0, 2: 11, 11: 2, 3: 10, 10: 3, 4: 9, 9: 4, 5: 8, 8: 5, 6: 7, 7: 6 }[a] === b, z = { 0: 7, 7: 0, 1: 6, 6: 1, 2: 5, 5: 2, 3: 4, 4: 3, 8: 11, 11: 8, 9: 10, 10: 9 }[a] === b;
    if (g) return ["Gizli dostlar", "Çin geleneğinde her hayvanın bir gizli dostu vardır, siz birbirinizinkisiniz. Zor günde yan yana gelen ikili budur.", 5];
    if (f === 4 || f === 8) return ["Aynı üçlüden", "Aynı dilden konuşan üç hayvandan ikisisiniz. Uzun uzun anlatmadan anlaşırsınız.", 5];
    if (f === 0) return ["Aynı hayvan", "Birbirinizi ilk bakışta tanırsınız. Huylarınız aynı olduğu için inadınız da aynı anda tutar.", 4];
    if (f === 6) return ["Karşıt hayvanlar", "Çarkta tam karşı karşıyasınız. Çekim güçlüdür, tartışma da. Birbirinizde eksik olanı bulduğunuz için kopmak zor gelir.", 2];
    if (z) return ["Alınganlık çifti", "Kötü niyet yok ama söz kolay yanlış anlaşılır. Kırıldığınızı aynı gün söylerseniz büyümez.", 2];
    return ["Emekle güzelleşen", "Gelenekte ne çok uyumlu ne çok zor sayılan bir ikili. Aranızı hayvanınız değil, birbirinize nasıl davrandığınız belirler.", 3];
  }
  var S = null;
  function kartBetik() { return window.AYKART ? Promise.resolve() : kartBetik.p || (kartBetik.p = new Promise(function (ok, no) { var e = document.createElement("script"); e.src = "/nadir-kart/kart.js?v=9"; e.onload = ok; e.onerror = function () { kartBetik.p = null; no(); }; document.head.appendChild(e); })); }
  var KR = [["#1746c9", "#5b8cff", "#c9f0ff"], ["#7a3b12", "#d98a3a", "#ffe2a8"], ["#ff5a00", "#ffb000", "#ff2d6b"], ["#ff8fc2", "#ffd1e6", "#9be7ff"], ["#008f6b", "#3fe0a8", "#ffe14d"], ["#3a0ca3", "#7b2ff7", "#00d4b8"], ["#e0113c", "#ff5a5f", "#ffc93c"], ["#7ccf3f", "#d8f26b", "#ffd6e8"], ["#ffb300", "#ffe066", "#1fb6ff"], ["#d9042b", "#ff7a00", "#ffe14d"], ["#0f6fff", "#64c8ff", "#ffe9b0"], ["#ff4f9a", "#ff9ec7", "#ffe38a"]];
  function kart(y, yas) {
    kartBetik().then(function () { var C = window.AYKART, i = h(y), r = KR[i];
      return C.yerlestir($(".ay-kart"), C.kart({ gorsel: ["cin-" + SL[i]], renk: [r[0], r[1], r[2], "#ffffff", r[2]], kuc: "Çin burcum", buyuk: H[i], soz: EL[el(y)].toLocaleLowerCase("tr") + " " + H[i].toLocaleLowerCase("tr") + ek(H[i]), not: ["eski Türk takviminde adı " + TR[i].toLocaleLowerCase("tr")], soru: "seninki ne?", der: [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330], boy: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (n) { return n === i ? 36 : 14; }) }, "/nadir-kart/"), "Çin burcum " + H[i], "cin-burcum.jpg", "cin_burcu_kart");
    }).catch(function (e) { if (window.console) console.warn("kart", e); });
  }
  function ek(ad) { var u = ad.toLocaleLowerCase("tr").match(/[aıoueiöü](?=[^aıoueiöü]*$)/)[0], v = { a: "ı", "ı": "ı", o: "u", u: "u", e: "i", i: "i", "ö": "ü", "ü": "ü" }[u]; return (/[aıoueiöü]$/i.test(ad) ? "y" : "") + v + "m"; }
  function goster(t) {
    var y = yilBul(t), i = h(y), d = new Date(t), ty = d.getUTCFullYear(), bas = yeniYil(y), son = yeniYil(y + 1) - 864e5, yy = yeniYil(ty), fark = Math.round((t - yy) / 864e5), o, n = new Date(), by = yilBul(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())), L = [], k;
    o = '<div class="sr-bas cn-bas"><img src="/panel-img/cin-' + SL[i] + '.webp" width="230" height="230" alt="" decoding="async"><div><div class="yk-et">Çin burcun</div><div class="sr-ad">' + H[i] + '</div><div class="sr-alan">' + EL[el(y)] + " " + H[i].toLocaleLowerCase("tr") + "</div></div></div>";
    o += '<p class="sr-tarih">' + H[i] + " yılın <b>" + tr(bas) + "</b> günü başladı, <b>" + tr(son) + "</b> günü bitti.</p>";
    if (y !== ty) o += '<div class="yy-kutu cn-sinir"><b>Yıl tabloları seni yanıltır</b><p>' + ty + " yılına bakan bir tablo sana " + H[h(ty)] + " der. Oysa o yıl Çin yeni yılı " + tr(yy, 1) + " günü geldi, sen " + (-fark) + " gün önce doğdun. Gerçek hayvanın " + H[i] + "." + (fark === -1 ? " Akşam doğduysan Çin'de gece yarısı geçmiş, yeni yıl başlamıştı; " + H[h(ty)] + " bölümünü de oku." : "") + "</p></div>";
    else if (fark >= 0 && fark <= 30) o += '<div class="yy-kutu cn-sinir"><b>Sınırı az farkla geçmişsin</b><p>Yeni yıl ' + tr(yy, 1) + " günü başladı, sen " + (fark ? fark + " gün sonra" : "tam o gün") + " doğdun. " + (fark ? "Birkaç hafta" : "Bir gün") + " erken doğsaydın hayvanın " + H[mod(i - 1, 12)] + " olurdu.</p></div>";
    o += "<p>" + HUY[i] + " " + ELA[el(y)] + ' <a href="#' + SL[i] + '">Devamını oku</a></p><div class="ay-kart" hidden></div>';
    o += '<div class="yy-kutu"><b>Dedelerimiz bu yıla ne derdi?</b><p>On iki hayvanlı Türk takviminde yılının adı <b class="cn-tr">' + TR[i] + "</b>. Kâşgarlı Mahmud, Divânü Lugâti't-Türk'te on iki yılın adını tek tek sayar.</p></div>";
    o += '<h3 class="sr-h">6 Şubat 2027: Keçi yılı sana ne getirir?</h3><p>' + KECI[i] + "</p>";
    for (k = y; k <= y + 96; k += 12) L.push(k);
    o += '<h3 class="sr-h">Kendi yıllarına denk geldiğin yaşlar</h3><p>Hayvanın 12 yılda bir geri gelir. Gelenekte bu yıllar sıradan geçmez, hayat bir köşeyi döner. Geride kalanlarda ne yaşadığını hatırla.</p><div class="cn-yas">' + L.slice(1).map(function (z) { var s = z === by ? " simdi" : z < by ? " gec" : ""; return '<span class="' + s + '"><b>' + (z - y) + "</b><small>" + z + "</small></span>"; }).join("") + "</div>";
    o += '<h3 class="sr-h">Onun hayvanı ne, anlaşır mısınız?</h3><div class="cn-o"><label>Doğum tarihi<input type="date" class="cn-t2" data-dg min="1912-02-18" max="2049-12-31"></label><button type="button" class="yk-btn2" data-iki>İkimize bak</button></div><div class="cn-sn" aria-live="polite"></div>';
    o += '<div class="yk-dug"><button type="button" class="yk-btn2" data-paylas>Arkadaşına gönder</button><a class="yk-btn3" href="/dogum-haritasi-hesaplama">Doğum haritamı çıkar</a></div><p class="y-kucuk">Çin burcu yılını, doğum haritan seni anlatır. İkisi de sembolik bir dildir.</p>';
    S = { y: y, i: i }; $(".yk-sonuc").innerHTML = o; kart(y);
  }
  function msg(x) { var M = $(".yk-msg"); M.textContent = x || ""; M.hidden = !x; }
  try { var e0 = JSON.parse(sessionStorage.getItem("ay_dogum") || "null"); if (e0 && e0.tarih && !$(".yk-tarih").value) $(".yk-tarih").value = e0.tarih; } catch (x) {}
  $("form").addEventListener("submit", function (e) {
    e.preventDefault(); msg(""); var t = oku($(".yk-tarih").value); if (!t) return msg("Doğum tarihini gün, ay, yıl olarak yaz.");
    if (t < yeniYil(1912) || t >= yeniYil(2050)) return msg("Bu araç 1912 ile 2049 arasını hesaplar.");
    goster(t); var R = $(".yk-sonuc"); R.hidden = false; R.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    try { var q = JSON.parse(sessionStorage.getItem("ay_dogum") || "{}") || {}; if (q.tarih !== $(".yk-tarih").value) sessionStorage.setItem("ay_dogum", JSON.stringify({ ad: q.ad || "", cins: q.cins || "", tarih: $(".yk-tarih").value, saat: "", yer: "" })); } catch (x) {}
    if (window.gtag) window.gtag("event", "cin_burcu_hesap");
  });
  $(".yk-sonuc").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || !S) return;
    if (b.hasAttribute("data-iki")) { var t = oku($(".cn-t2").value), N = $(".cn-sn"); if (!t || t < yeniYil(1912) || t >= yeniYil(2050)) { N.innerHTML = '<p class="ev-uyari">Onun doğum tarihini gün, ay, yıl olarak yaz.</p>'; return; }
      var j = h(yilBul(t)), r = iliski(S.i, j); N.innerHTML = '<div class="cn-cift"><img src="/panel-img/cin-' + SL[S.i] + '.webp" alt="" width="120" height="120"><img src="/panel-img/cin-' + SL[j] + '.webp" alt="" width="120" height="120"></div><div class="cn-ba">' + H[S.i] + " ve " + H[j] + "</div><div class=\"cn-bb\">" + r[0] + "</div><p>" + r[1] + "</p>"; return; }
    if (b.hasAttribute("data-paylas")) { var m = "çin burcum " + H[S.i].toLocaleLowerCase("tr") + " çıktı. eski türk takvimindeki adı: " + TR[S.i].toLocaleLowerCase("tr") + "\n\nseninki ne? 👉 https://astroyuvam.com/cin-burcu-hesaplama"; if (navigator.share) navigator.share({ text: m }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(m).then(function () { b.textContent = "Kopyalandı"; }); }
  });
})();
