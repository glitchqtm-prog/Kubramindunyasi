/* harita-gorsel.js — doğum haritası sayfalarında yeni çarkı ve "doğduğun an gökyüzü"nü çizer (TR ve EN ortak).
   Çark verisi sunucudan gelir (data.cark4, data.gok); renk seçimi yalnızca bu tarayıcıda hatırlanır. */
(function(){
  "use strict";
  var en=(document.documentElement.lang||"tr").slice(0,2)==="en", ANAHTAR="ay-cark-renk", secili=null, soz=null, ACIK={ atlas:1, gul:1, sade:1 };
  var AD=en?{ gece:"Night", atlas:"Atlas", altin:"Gold", gul:"Rose", zumrut:"Emerald", sade:"Plain" }:{ gece:"Gece", atlas:"Atlas", altin:"Altın", gul:"Gül", zumrut:"Zümrüt", sade:"Sade" };
  var KUTU={ gece:"radial-gradient(circle at 35% 30%,#2a4a94,#0a1330 70%)", atlas:"radial-gradient(circle at 35% 30%,#fffdf7,#ecd9ae)", altin:"radial-gradient(circle at 35% 30%,#f6e2a8,#7c5a1e 60%,#120f0c)", gul:"radial-gradient(circle at 35% 30%,#ffe3ea,#e5728f)", zumrut:"radial-gradient(circle at 35% 30%,#3aa884,#08241f 75%)", sade:"radial-gradient(circle at 35% 30%,#fff,#d9dbe4)" };
  try{ secili=localStorage.getItem(ANAHTAR); }catch(e){} if(!KUTU[secili]) secili=null;
  function renk(){ return secili||(document.documentElement.getAttribute("data-tema")==="acik"?"atlas":"gece"); }
  function betik(u){ return new Promise(function(ok,no){ var s=document.createElement("script"); s.src=u; s.onload=ok; s.onerror=no; document.head.appendChild(s); }); }
  function yukle(){ return soz||(soz=Promise.all([window.AYCARK?0:betik("/cark4.js?v=3"),window.AYGOK?0:betik("/gok-kubbesi.js?v=3")]).catch(function(e){ soz=null; throw e; })); }
  var BURC_EN=["ARIES","TAURUS","GEMINI","CANCER","LEO","VIRGO","LIBRA","SCORPIO","SAGITTARIUS","CAPRICORN","AQUARIUS","PISCES"];
  function svg(data,tam){
    if(!window.AYCARK||!data||!data.cark4) return "";
    var o={ gorunum:renk(), telefon:!tam&&Math.min(window.innerWidth,screen.width||9999)<600, saatVar:!!data.yukselen, yanAcik:true, title:en?"Birth chart wheel":"Doğum haritası çarkı" }; if(en) o.burcAdlari=BURC_EN;
    return window.AYCARK.ciz(data.cark4,o);
  }
  // çarkı kutuya koyar; hazır değilse false döner (sayfa eski çizimi gösterir)
  function cark(kutu,data,canli){ var t=svg(data,kutu.classList.contains("buyuk")); if(!t) return false; kutu.innerHTML=t; kutu.classList.add("yeni"); kutu.style.background=window.AYCARK.ZEMIN[renk()]; if(canli){ kutu.classList.remove("canli"); void kutu.offsetWidth; kutu.classList.add("canli"); setTimeout(function(){ kutu.classList.remove("canli"); },3600); } return true; }
  function palet(kap,degisti){
    if(!kap||kap.firstChild) return isaretle(kap); var b=document.createElement("span"); b.className="ck-b"; b.textContent=en?"Color":"Renk"; kap.appendChild(b);
    Object.keys(AD).forEach(function(k){ var d=document.createElement("button"); d.type="button"; d.className="ck-d"; d.setAttribute("data-r",k); d.innerHTML='<i style="background:'+KUTU[k]+'"></i>'+AD[k]; d.addEventListener("click",function(){ secili=k; try{ localStorage.setItem(ANAHTAR,k); }catch(e){} isaretle(kap); degisti(); }); kap.appendChild(d); });
    isaretle(kap); new MutationObserver(function(){ if(!secili){ isaretle(kap); degisti(); } }).observe(document.documentElement,{ attributes:true, attributeFilter:["data-tema"] });
  }
  function isaretle(kap){ if(!kap) return; var r=renk(); [].forEach.call(kap.querySelectorAll(".ck-d"),function(d){ var o=d.getAttribute("data-r")===r; d.classList.toggle("on",o); d.setAttribute("aria-pressed",o); }); }
  function gok(kutu,data){ if(!kutu) return; var bol=kutu.closest("section")||kutu; if(!data.gok||!window.AYGOK){ bol.hidden=true; return; } bol.hidden=false; var d=data.dogumBilgi||{}; window.AYGOK.kur(kutu,data.gok,{ dil:en?"en":"tr", isim:d.isim||"", tarih:d.tarih||"", saat:d.saat||"", yer:d.yer||"", ornek:d.ornek }); }
  function zemin(){ return window.AYCARK?window.AYCARK.ZEMIN[renk()]:"#fff"; }
  window.AYGORSEL={ yukle:yukle, svg:svg, cark:cark, palet:palet, gok:gok, zemin:zemin, renk:renk };
})();
