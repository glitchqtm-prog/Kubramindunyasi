/* burc-grup.js: burcun element ve nitelik grubunu gösterir, iki burcun grup uyumunu anlatır. */
(function () {
  "use strict";
  if (window.__BG) return; window.__BG = 1;
  var B = ["Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak", "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"], EL = ["Ateş", "Toprak", "Hava", "Su"], NI = ["öncü", "sabit", "değişken"], LD = [0, 9, 6, 3], E = {"00": "Kahkaha da kavga da yüksek sesle. Birlikte çok eğlenir, aynı anda ikisi de haklı olduğunda işler ısınır.", "02": "En akıcı eşleşmelerden biri. Hava fikri verir, ateş “hadi yapalım” der. Sıkılmazlar, faturayı kimin ödeyeceğini unutabilirler.", "01": "Biri gaz, biri fren. Ateş acele ettirir, toprak yavaşlatır. Birbirinin hızına saygı duyarlarsa kurdukları şey uzun ömürlü olur.", "03": "Yoğun çekim, bol buhar. Ateşin düz sözü suyu incitir, suyun sessizliği ateşi delirtir. Kırıldığını söylemek burada altın kural.", "11": "Sakin, güvenilir, planlı. Aynı evi, aynı bütçeyi kolay yönetirler. Ara sıra birinin “bu akşam plansız çıkalım” demesi gerekir.", "13": "Tarla ile yağmur. Toprak güven verir, su yakınlık katar. Aile ve ev kurma konusunda en çok övülen eşleşme.", "12": "Biri “nasıl yapacağız?” der, diğeri “peki şöyle olsa?” İş ortaklığında birbirini tamamlar, evde sabır ister.", "22": "Sohbet hiç bitmez. Her şeyi konuşurlar; bazen asıl konuyu konuşmadıklarını geç fark ederler.", "23": "Hava anlatır, su hisseder. “Neden ağlıyorsun?” ile “neden anlamıyorsun?” arasında gidip gelirler. Birbirinden en çok öğrenen ikili budur.", "33": "Tek bakışla anlaşırlar. Aynı gün ikisi de üzgün olursa evde kimse perdeyi açmaz; dışarıdan bir arkadaş iyi gelir."}, sec = 0;
  function $(q) { return document.querySelector(q); }
  function ve(a) { return a.slice(0, -1).join(", ") + " ve " + a[a.length - 1]; }
  function goster() {
    var e = sec % 4, n = sec % 3, k = B.filter(function (_, i) { return i % 4 === e && i !== sec; }), m = B.filter(function (_, i) { return i % 3 === n && i !== sec; });
    [].forEach.call(document.querySelectorAll(".bg-b"), function (b) { b.setAttribute("aria-pressed", +b.dataset.i === sec); });
    [].forEach.call(document.querySelectorAll(".bg-uc3"), function (p) { p.style.display = +p.dataset.e === e ? "" : "none"; });
    [].forEach.call(document.querySelectorAll(".bg-h"), function (h) { if (+h.dataset.i % 4 === e) h.setAttribute("data-on", 1); else h.removeAttribute("data-on"); });
    $("#bg-sonuc").innerHTML = '<b class="bg-ad">' + B[sec] + " · " + EL[e] + " grubu</b><p>Grup kardeşleri " + ve(k) + ". " + EL[e] + " grubunun lideri " + (LD[e] === sec ? "de kendisi" : B[LD[e]]) + ".</p><p>Nitelik grubu " + NI[n] + ": " + ve(m) + ' ile aynı.</p><p><a href="#' + ["ates", "toprak", "hava", "su"][e] + '">' + EL[e] + " grubunu oku ↓</a></p>";
    uyum();
  }
  function uyum() {
    var v = $("#bg-es").value, u = $("#bg-uyum"); if (v === "") { u.hidden = true; return; }
    var a = sec % 4, b = +v % 4, s = E[Math.min(a, b) + "" + Math.max(a, b)];
    u.hidden = false; u.innerHTML = "<b>" + B[sec] + " ile " + B[+v] + " (" + EL[a] + " + " + EL[b] + "):</b> " + s;
  }
  function bas() {
    if (!$("#bg-sonuc")) return;
    [].forEach.call(document.querySelectorAll(".bg-b"), function (b) { b.addEventListener("click", function () { sec = +b.dataset.i; goster(); }); });
    [].forEach.call(document.querySelectorAll(".bg-h"), function (h) { h.style.cursor = "pointer"; h.addEventListener("click", function () { sec = +h.dataset.i; goster(); }); });
    $("#bg-es").addEventListener("change", uyum);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bas); else bas();
})();
