/* 139-gun.js: doğum gününden 139 gün sonrası, Güneş açısı ve iki kişinin gün farkı. Hesap tarayıcıda yapılır. */
(function(){
"use strict";
var B=["Koç","Boğa","İkizler","Yengeç","Aslan","Başak","Terazi","Akrep","Yay","Oğlak","Kova","Balık"],SM=["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"],AY=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"],G=864e5,URL_="https://astroyuvam.com/139-gun-ruh-esi-hesaplama";
var EL=["ateş","toprak","hava","su"];
var ACI=[[0,"kavuşum","Aynı mevsimin insanlarısınız. Birbirinizi aynada görür gibi tanırsınız, inadınız da benzer."],[30,"yarım altmışlık","Komşu burçların hafif temposu. Biri başlatır, öteki sürdürür."],[60,"altmışlık","Kolay sohbet, kolay arkadaşlık. İlişki dostluktan güç alır."],[90,"kare","Çekim de sürtüşme de yüksek. Birbirinizi büyütürsünüz ama rahat bırakmazsınız."],[120,"üçgen","Aynı elementin akışı. Az konuşup çok anlaşırsınız."],[135,"birbuçuk kare","139 gün kuralının açısı. Rahat durmayan, insanı kendine çeken bir gerilim taşır."],[150,"görmeyen açı","İki farklı dil. Merak bitmez, alışmak zaman ister."],[180,"karşıt","Birbirinizin eksik yarısı gibi. Güçlü çekim, güçlü ayna."]];
function $(i){return document.getElementById(i)}
function gunes(t){var n=(t-Date.UTC(2000,0,1,12))/G,g=(357.528+.9856003*n)*Math.PI/180;return((280.46+.9856474*n+1.915*Math.sin(g)+.02*Math.sin(2*g))%360+360)%360}
function oku(v){var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(v||"");return m?Date.UTC(+m[1],m[2]-1,+m[3],9):null}
function ga(t){var d=new Date(t);return d.getUTCDate()+" "+AY[d.getUTCMonth()]}
function burc(t){return Math.floor(gunes(t)/30)}
function ek(i){return["Koç'a","Boğa'ya","İkizler'e","Yengeç'e","Aslan'a","Başak'a","Terazi'ye","Akrep'e","Yay'a","Oğlak'a","Kova'ya","Balık'a"][i]}
function pt(c,r,a){a=(180-a)*Math.PI/180;return[(c+r*Math.cos(a)).toFixed(1),(c+r*Math.sin(a)).toFixed(1)]}
/* Çark: ortada altın açıyla dizilen 139 tohum, kenarda sen ve 139 gün sonrası */
function cark(a,b){
  var s='<defs><radialGradient id="g139"><stop offset="0" stop-color="#2a2150"/><stop offset=".7" stop-color="#101a3a"/><stop offset="1" stop-color="#080d1e"/></radialGradient></defs><circle cx="200" cy="200" r="190" fill="url(#g139)" stroke="#d9b96a" stroke-opacity=".6"/><circle cx="200" cy="200" r="152" fill="none" stroke="#d9b96a" stroke-opacity=".35"/>',i,p,q;
  for(i=0;i<12;i++){p=pt(200,152,i*30);q=pt(200,190,i*30);s+='<path d="M'+p+"L"+q+'" stroke="#d9b96a" stroke-opacity=".35"/>';p=pt(200,171,i*30+15);s+='<text x="'+p[0]+'" y="'+(+p[1]+7)+'" text-anchor="middle" font-size="20" fill="'+(i===Math.floor(a/30)||i===Math.floor(b/30)?"#ffe9ae":"#9d97b5")+'" font-family="Segoe UI Symbol,sans-serif">'+SM[i]+"\uFE0E</text>"}
  for(i=1;i<=139;i++){p=pt(200,Math.sqrt(i)*9.6,i*137.508);s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(1.6+i/110).toFixed(1)+'" fill="#e7b84a" opacity="'+(.25+i/260).toFixed(2)+'"/>'}
  p=pt(200,152,a);q=pt(200,152,b);
  s+='<path d="M'+p+"L200 200L"+q+'" fill="none" stroke="#fff3cf" stroke-width="2.5"/>'+[p,q].map(function(k,j){return'<circle cx="'+k[0]+'" cy="'+k[1]+'" r="'+(j?10:8)+'" fill="'+(j?"#ff9fb6":"#fff")+'"/>'}).join("");
  return s;
}
function fark(x,y){var a=new Date(x),b=new Date(y),u=Date.UTC(2023,a.getUTCMonth(),a.getUTCDate()),v=Date.UTC(2023,b.getUTCMonth(),b.getUTCDate()),d=Math.round((v-u)/G);d=(d%365+365)%365;return d}
var SON="";
function kartBetik() { return window.AYKART ? Promise.resolve() : kartBetik.p || (kartBetik.p = new Promise(function (ok, no) { var e = document.createElement("script"); e.src = "/nadir-kart/kart.js?v=7"; e.onload = ok; e.onerror = function () { kartBetik.p = null; no(); }; document.head.appendChild(e); })); }
function kartGoster(i,k,e,ac){
  kartBetik().then(function(){var C=window.AYKART,d=ga(e).split(" ");return C.yerlestir($("k139"),C.kart({fig:[k],renk:[C.R[k][0],C.R[k][1],C.R[i][2],C.R[i][3],C.R[i][2]],kuc:"Doğum günümden 139 gün sonra",buyuk:d[0],ek:d[1],soz:"bu tarihte doğan biri ruh eşimmiş, tanıyan varsa etiketlesin",not:["ben "+B[i]+", o "+B[k]+", aramızda "+ac+" derece"],soru:"seninki hangi gün?",der:[40,40+ac],boy:[24,34]},"/nadir-kart/"),"Doğum günümden 139 gün sonrası "+ga(e),"139-gun.jpg","gun139_kart")}).catch(function(){});
}
function hesap(){
  var m=$("m139"),t=oku($("t139").value);if(!t){m.textContent="Doğum gününü gir.";return}m.textContent="";
  var e=t+139*G,o=t-139*G,a=gunes(t),b=gunes(e),i=Math.floor(a/30),k=Math.floor(b/30),adim=(k-i+12)%12,ac=Math.round((b-a+360)%360);
  var h='<div class="em-bas"><span class="em-rozet">139 gün sonrası</span><div class="em-b">'+ga(e)+" · "+B[k]+'</div><p>Kurala göre ruh eşinin doğum günü. Yıl önemli değil; gün ve aya bakılır.</p></div>';
  h+='<div class="ay-kart" id="k139" hidden></div><svg class="em-h" style="max-width:400px" viewBox="0 0 400 400" role="img" aria-label="'+B[i]+" ile "+B[k]+" arasında "+ac+' derece">'+cark(a,b)+"</svg>";
  h+='<div class="ev-kartlar ev-iki"><div class="ev-kart"><div class="ev-kb">İki burcun arası</div><div class="ev-deg em-kd">'+B[i]+" → "+B[k]+" · "+ac+"°</div><p>"+(adim===4?"İkiniz de "+EL[i%4]+" elementindensiniz. Konuşmadan anlaşan, birbirini yormayan bir eşleşme.":adim===5?"Birbirini hiç benzemeyen yerden tanıyan iki burç. Merakı canlı tutar, alışması zaman alır.":"İki burç arasında altı burçluk bir karşıtlık var; çekim güçlüdür.")+'</p></div><div class="ev-kart"><div class="ev-kb">Seni arayan kim?</div><div class="ev-deg em-kd">'+ga(o)+" · "+B[burc(o)]+"</div><p>Kural tersine de işler: bu tarihte doğan biri 139 gün saydığında sana ulaşır.</p></div></div>";
  var u=oku($("u139").value);
  if(u){var d=fark(t,u),d2=fark(u,t),en=Math.min(Math.abs(d-139),Math.abs(d2-139)),z=Math.abs(gunes(t)-gunes(u));if(z>180)z=360-z;var A=ACI.reduce(function(x,y){return Math.abs(y[0]-z)<Math.abs(x[0]-z)?y:x});
    h+='<div class="ev-zaman-b">Siz ikiniz</div><div class="ev-kart"><div class="ev-deg em-kd">'+(en===0?"Tam 139 gün! Kural sizi buldu.":en<=3?"139'a "+en+" gün kala. Çok yakınsınız.":"Aranızda "+Math.min(d,d2)+" gün var")+"</div><p>Güneşleriniz arasında "+Math.round(z)+"° var, en yakın açı "+A[1]+" ("+A[0]+"°). "+A[2]+"</p></div>"}
  h+='<div class="y-btns" style="justify-content:center"><button type="button" class="y-btn" id="p139">Arkadaşına gönder</button><a class="y-btn y-ghost" href="/evlenecegim-kisi-nereli">Peki nereli?</a></div>';
  SON="doğum günümden 139 gün sonrası "+ga(e)+" çıktı, "+B[k]+" burcu 😳\nbu tarihte doğan biri ruh eşimmiş\n\nseninki kim? 👉 "+URL_;
  var s=$("s139");s.innerHTML=h;s.hidden=false;kartGoster(i,k,e,ac);s.scrollIntoView({behavior:"smooth",block:"start"});
  $("p139").onclick=function(){if(window.gtag)gtag("event","gun139_paylas");if(navigator.share)navigator.share({text:SON}).catch(function(){});else window.open("https://wa.me/?text="+encodeURIComponent(SON),"_blank","noopener")};
  if(window.gtag)gtag("event","gun139_hesapla");
}
function bas(){var f=$("f139");if(!f)return;try{var c=JSON.parse((localStorage.getItem("ay_natal_v2")||localStorage.getItem("ay_natal_v1"))||"null");if(c&&c.k&&!$("t139").value)$("t139").value=String(c.k).split("|")[0]}catch(e){}f.addEventListener("submit",function(e){e.preventDefault();hesap()})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",bas);else bas();
})();
