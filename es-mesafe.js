/* es-mesafe.js: "Evleneceğin kişi nereli?" aracı. Haritayı sunucu hesaplar (Swiss Ephemeris); yön ve şehirler burada bulunur. */
(function(){
"use strict";
if(window.__EM)return;window.__EM=1;
var EN=document.documentElement.lang==="en",API="https://astro-rapor.onrender.com/api/es-mesafe",ADRES=EN?"https://astroyuvam.com/en/where-is-my-future-spouse-from":"https://astroyuvam.com/evlenecegim-kisi-nereli";
var IL=[["Adana",36.99,35.33,22.8],["Adıyaman",37.76,38.28,2.9],["Afyonkarahisar",38.76,30.54,7.5],["Ağrı",39.71,43.04,1.2],["Aksaray",38.37,34.03,3.3],["Amasya",40.65,35.83,1.1],["Ankara",39.92,32.85,58],["Antalya",36.91,30.7,27],["Ardahan",41.11,42.7,0.2],["Artvin",41.18,41.82,0.3],["Aydın",37.85,27.84,11.6],["Balıkesir",39.65,27.89,12.8],["Bartın",41.64,32.34,0.8],["Batman",37.89,41.13,4.5],["Bayburt",40.26,40.22,0.5],["Bilecik",40.14,29.98,0.7],["Bingöl",38.88,40.49,1.3],["Bitlis",38.4,42.11,0.5],["Bolu",40.74,31.61,1.8],["Burdur",37.72,30.29,1.0],["Bursa",40.2,29.06,32],["Çanakkale",40.16,26.41,1.4],["Çankırı",40.6,33.62,0.9],["Çorum",40.55,34.95,2.7],["Denizli",37.77,29.09,10.6],["Diyarbakır",37.91,40.22,18.3],["Düzce",40.84,31.16,1.9],["Edirne",41.68,26.56,1.8],["Elazığ",38.67,39.22,4.4],["Erzincan",39.74,39.49,1.5],["Erzurum",39.91,41.28,7.4],["Eskişehir",39.78,30.52,9.2],["Gaziantep",37.06,37.38,22],["Giresun",40.92,38.39,1.3],["Gümüşhane",40.46,39.47,0.4],["Hakkari",37.57,43.74,0.8],["Hatay",36.21,36.16,15.6],["Iğdır",39.92,44.05,1.0],["Isparta",37.76,30.55,1.7],["İstanbul",41.01,28.95,155],["İzmir",38.41,27.14,44],["Kahramanmaraş",37.58,36.93,11.3],["Karabük",41.2,32.63,1.3],["Karaman",37.18,33.22,1.8],["Kars",40.6,43.09,0.9],["Kastamonu",41.38,33.78,1.3],["Kayseri",38.73,35.49,14.5],["Kırıkkale",39.85,33.51,1.9],["Kırklareli",41.74,27.23,0.6],["Kırşehir",39.15,34.16,1.5],["Kilis",36.72,37.12,1.1],["Kocaeli",40.76,29.93,21],["Konya",37.87,32.48,23],["Kütahya",39.42,29.98,1.9],["Malatya",38.35,38.32,7.5],["Manisa",38.61,27.43,14.7],["Mardin",37.31,40.74,9],["Mersin",36.8,34.63,19.5],["Muğla",37.22,28.37,10.8],["Muş",38.73,41.48,0.8],["Nevşehir",38.62,34.71,0.8],["Niğde",37.97,34.68,0.9],["Ordu",40.98,37.89,7.7],["Osmaniye",37.07,36.25,2.0],["Rize",41.02,40.52,1.2],["Sakarya",40.78,30.4,11.1],["Samsun",41.28,36.34,13.8],["Siirt",37.93,41.94,1.1],["Sinop",42.03,35.16,0.3],["Sivas",39.75,37.02,2.6],["Şanlıurfa",37.17,38.79,22.3],["Şırnak",37.51,42.45,0.7],["Tekirdağ",40.98,27.51,11.9],["Tokat",40.31,36.55,1.3],["Trabzon",41.01,39.73,8.2],["Tunceli",39.1,39.54,0.4],["Uşak",38.67,29.41,3.7],["Van",38.49,43.38,11.3],["Yalova",40.66,29.28,0.7],["Yozgat",39.82,34.8,0.9],["Zonguldak",41.45,31.79,1.0]],
DIS=[["Almatı",43.25,76.91],["Amman",31.96,35.95],["Amsterdam",52.37,4.89],["Aşkabat",37.95,58.38],["Atina",37.98,23.73],["Bağdat",33.34,44.4],["Bakü",40.38,49.89],["Barselona",41.39,2.16],["Batum",41.64,41.63],["Belgrad",44.8,20.47],["Berlin",52.52,13.41],["Beyrut",33.89,35.5],["Brüksel",50.85,4.35],["Budapeşte",47.5,19.04],["Bükreş",44.43,26.11],["Cidde",21.49,39.19],["Doha",25.29,51.53],["Dubai",25.08,55.31],["Erbil",36.19,44.01],["Filibe",42.15,24.75],["Frankfurt",50.12,8.68],["Hamburg",53.55,9.99],["İskenderiye",31.2,29.92],["Kahire",30.06,31.25],["Kiev",50.45,30.52],["Kopenhag",55.68,12.57],["Köln",50.93,6.95],["Köstence",44.18,28.63],["Kuveyt",29.37,47.97],["Lefkoşa",35.17,33.35],["Limasol",34.68,33.04],["Londra",51.51,-0.13],["Los Angeles",34.05,-118.24],["Madrid",40.42,-3.7],["Milano",45.46,9.19],["Moskova",55.75,37.62],["Münih",48.14,11.58],["Nahçıvan",39.21,45.41],["New York",40.71,-74.01],["Odessa",46.49,30.74],["Oslo",59.91,10.75],["Paris",48.85,2.35],["Prag",50.09,14.42],["Riyad",24.69,46.72],["Rodos",36.44,28.22],["Roma",41.89,12.51],["Saraybosna",43.85,18.36],["Selanik",40.64,22.93],["Seul",37.57,126.98],["Sidney",-33.87,151.21],["Soçi",43.6,39.72],["Sofya",42.7,23.32],["Stockholm",59.33,18.07],["Strazburg",48.58,7.75],["Stuttgart",48.78,9.18],["Tahran",35.69,51.42],["Taşkent",41.26,69.22],["Tebriz",38.08,46.29],["Tiflis",41.69,44.83],["Tokyo",35.69,139.69],["Toronto",43.71,-79.4],["Tunus",36.82,10.17],["Üsküp",42.0,21.43],["Varna",43.22,27.91],["Varşova",52.23,21.01],["Viyana",48.21,16.37],["Zürih",47.37,8.55]];
var H_=null;function HEPSI(){if(!H_){DIS.forEach(function(c){c.dis=1});H_=IL.concat(DIS)}return H_}
function SEHIR_KUR(f){var h='<option value="">Şehrini seç</option><optgroup label="Türkiye">'+IL.map(function(c,i){return'<option value="'+i+'">'+c[0]+"</option>"}).join("")+'</optgroup><optgroup label="Yurt dışı (en yakın şehir)">'+DIS.map(function(c,i){return'<option value="'+(i+IL.length)+'">'+c[0]+"</option>"}).join("")+"</optgroup>";f.sehir.innerHTML=h}
function SEHIR_BUL(f,cb){cb(f.sehir.value===""?null:HEPSI()[+f.sehir.value])}
var T=EN?{
 y:["Nearby","A few hours away","Far away"],b:["They're close to you","A road between you","Coming from far away"],
 a:["Same city, or right next to it: roughly 0–100 km (60 miles).","Another city, a few hours by road: roughly 100–500 km (60–300 miles).","500 km (300 miles) or more, or another country."],
 yon:"Direction",sen:"you",k:"N",g:"S",d:"E",bt:"W",hs:"Cities in that direction",ayni:"of the signs in your chart agree",
 karisik:"Your chart gives mixed signals, so the result lands in between.",yurt:"The ruler of your marriage house is in the house of long journeys, so another country is a strong possibility.",
 saat:"Without a birth time only the Venus signs are used. Add your time to include your 7th house and its ruler: the result gets much more personal.",
 pay:"Send to a friend",gor:"Share the picture",tekrar:"Try another person",evli:"Already married? Did your chart get it right?",evet:"Yes, it did",hayir:"No, it didn't",tsk:"Thank you! We're counting the answers and will share the result here.",
 bek:"Reading your chart…",tarih:"Please enter your birth date.",yer:"Please enter your birth city (needed with a birth time).",sehir:"Choose the city you live in now.",hata:"Something went wrong. Please try again in a moment.",bag:"Couldn't connect. Please check your internet and try again.",
 km:" km",ozet:"What your chart says",kart:"Where is my future spouse from?",ora:"or right there in "
}:{
 y:["Yakında","Birkaç saat uzakta","Uzakta"],b:["Yakınında biri","Arada yol var","Uzaktan geliyor"],
 a:["Aynı şehirden ya da hemen yanı başından: yaklaşık 0–100 km.","Başka bir şehirden, birkaç saatlik yoldan: yaklaşık 100–500 km.","500 km ve ötesinden ya da yurt dışından."],
 yon:"Yönü",sen:"sen",k:"K",g:"G",d:"D",bt:"B",hs:"Bu yöndeki şehirler",ayni:"gösterge aynı şeyi söylüyor",
 karisik:"Haritandaki işaretler karışık; sonuç bu yüzden ortada çıkıyor.",yurt:"Evlilik evinin yöneticisi uzak yolların evinde. Yurt dışı ya da farklı bir kültür güçlü bir ihtimal.",
 saat:"Doğum saati olmadan yalnızca Venüs göstergelerine bakılır. Saatini eklersen 7. evin ve yöneticisi de hesaba girer, sonuç çok daha sana özel olur.",
 pay:"Arkadaşına gönder",gor:"Görseli paylaş",tekrar:"Başkası için dene",evli:"Evli misin? Haritan tutturdu mu?",evet:"Evet, tuttu",hayir:"Hayır, tutmadı",tsk:"Teşekkürler! Cevapları sayıyoruz, birikince sonucu burada paylaşacağız.",
 bek:"Haritan okunuyor…",tarih:"Doğum tarihini gir.",yer:"Doğum saatini yazdıysan doğduğun şehir de gerekli.",sehir:"Şu an yaşadığın şehri seç.",hata:"Şu an hesaplanamadı, birazdan tekrar dene.",bag:"Bağlantı kurulamadı. İnternetini kontrol edip tekrar dener misin?",
 km:" km",ozet:"Haritan ne diyor?",kart:"Evleneceğim kişi nereli?",ora:""
};
function $(i){return document.getElementById(i)}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var R=Math.PI/180;
function km(a,b){var x=Math.sin((b[1]-a[1])*R/2),y=Math.sin((b[2]-a[2])*R/2),h=x*x+Math.cos(a[1]*R)*Math.cos(b[1]*R)*y*y;return 12742*Math.asin(Math.sqrt(h))}
function aci(a,b){var f=a[1]*R,g=b[1]*R,l=(b[2]-a[2])*R;return(Math.atan2(Math.sin(l)*Math.cos(g),Math.cos(f)*Math.sin(g)-Math.sin(f)*Math.cos(g)*Math.cos(l))/R+360)%360}
function fark(a,b){var d=Math.abs(a-b)%360;return d>180?360-d:d}
var SINIR=[[0,100],[100,500],[500,1e5]];
function sec(ev,m,yon,yurt){
  var L=HEPSI().filter(function(c){return c!==ev}).map(function(c){var d=km(ev,c);return{c:c,d:d,f:fark(aci(ev,c),yon),n:c[3]||0,dis:!!c.dis}});
  if(m===0){
    var y=L.filter(function(x){return x.d<=(EN?100:135)}).sort(function(a,b){return(a.f>60)-(b.f>60)||a.d-b.d}).slice(0,5);
    if(!y.length)y=L.sort(function(a,b){return a.d-b.d}).slice(0,2);
    return y;
  }
  var s=SINIR[m],u=EN?9000:4200,o=[];
  [34,48,62,80].some(function(g){o=L.filter(function(x){return x.d>=s[0]&&x.d<=(m===2?u:s[1])&&x.f<=g});return o.length>=(m===2?4:3)});
  if(m===2&&!EN){var ic=o.filter(function(x){return!x.dis}).sort(function(a,b){return b.n-a.n}).slice(0,yurt?3:6),ds=o.filter(function(x){return x.dis}).sort(function(a,b){return a.f+a.d/150-(b.f+b.d/150)}).slice(0,yurt?7:Math.max(4,9-ic.length));return yurt?ds.concat(ic):ic.concat(ds)}
  var say={};return o.sort(function(a,b){return m===2?(b.n/Math.pow(b.d,.7)-a.n/Math.pow(a.d,.7)):(b.n-a.n)}).filter(function(x){if(m<2||!EN)return true;var u=/^[A-Z]{2}$/.test(x.c[4])?"US":x.c[4];say[u]=(say[u]||0)+1;return say[u]<=(u==="US"?5:2)}).slice(0,9);
}
/* Kullanıcının şehrini ortaya alan yıldız haritası (uzaklık ve yön doğru) */
function harita(ev,m,yon,S,W,H,yazi){
  var cx=W/2,cy=H/2,r=Math.min(W,H)/2-(yazi?30:34),us=EN?.5:(m===2?.72:1),mx=EN?[260,760,9000][m]:[330,640,2300][m],k=W/640*(yazi?1.12:1.5);
  S.forEach(function(x){if(x.d>mx)mx=Math.min(x.d*1.04,EN?12000:4300)});
  function rr(d){return r*Math.pow(Math.min(d,mx)/mx,us)}
  function pt(c){var d=km(ev,c),a=(aci(ev,c)-90)*R,q=rr(d);return[cx+q*Math.cos(a),cy+q*Math.sin(a),d]}
  function yay(a1,a2,i,o){var p=function(a,q){a=(a-90)*R;return(cx+q*Math.cos(a)).toFixed(1)+" "+(cy+q*Math.sin(a)).toFixed(1)};return"M"+p(a1,i)+"A"+i+" "+i+" 0 0 1 "+p(a2,i)+"L"+p(a2,o)+"A"+o+" "+o+" 0 0 0 "+p(a1,o)+"Z"}
  var s="",i1=SINIR[m],ff='font-family="Segoe UI,system-ui,Arial,sans-serif"';
  s+='<defs><radialGradient id="emg"><stop offset="0" stop-color="#22306a"/><stop offset=".6" stop-color="#101a3a"/><stop offset="1" stop-color="#080d1e"/></radialGradient><radialGradient id="emw" gradientUnits="userSpaceOnUse" cx="'+cx+'" cy="'+cy+'" r="'+r+'"><stop offset="0" stop-color="#ffcf5a" stop-opacity=".5"/><stop offset="1" stop-color="#f2b632" stop-opacity=".2"/></radialGradient></defs>';
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="url(#emg)" stroke="#d9b96a" stroke-opacity=".55"/>';
  if(m===0)s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+rr(100).toFixed(1)+'" fill="url(#emw)" stroke="#e7cf95" stroke-opacity=".6"/>';
  else s+='<path d="'+yay(yon-34,yon+34,rr(i1[0]).toFixed(1),(m===2?r:rr(i1[1])).toFixed(1))+'" fill="url(#emw)" stroke="#e7cf95" stroke-opacity=".5"/>';
  (EN?[100,500,2000,6000]:[100,500,1500]).forEach(function(d){if(d>mx*.97)return;var q=rr(d);if(q<22*k)return;s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+q.toFixed(1)+'" fill="none" stroke="#f0e6d2" stroke-opacity=".2" stroke-dasharray="3 5"/><text x="'+cx+'" y="'+(cy-q-4*k).toFixed(1)+'" text-anchor="middle" '+ff+' font-size="'+11*k+'" fill="#b9b1cc">'+d+T.km+"</text>"});
  [[T.k,0,-1],[T.d,1,0],[T.g,0,1],[T.bt,-1,0]].forEach(function(y){s+='<text x="'+(cx+y[1]*(r+13*k))+'" y="'+(cy+y[2]*(r+13*k)+5*k)+'" text-anchor="middle" '+ff+' font-size="'+14*k+'" font-weight="700" fill="#d9b96a">'+y[0]+"</text>"});
  var kume=S.map(function(x){return x.c}),kutu=[[cx-24*k,cy-10*k,cx+24*k,cy+26*k]];
  HEPSI().forEach(function(c){if(c===ev||kume.indexOf(c)>=0)return;if(EN&&m===2&&(c[3]||0)<12)return;var p=pt(c);if(p[2]>mx)return;s+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+(c.dis?1.4:1.9)*k+'" fill="#cfd6ff" opacity="'+(c.dis?.42:.8)+'"/>'});
  S.forEach(function(x){if(x.d>mx)return;var p=pt(x.c);kutu.push([p[0]-5*k,p[1]-5*k,p[0]+5*k,p[1]+5*k]);s+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+8*k+'" fill="#e7cf95" opacity=".2"/><circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+3.6*k+'" fill="#ffe9ae"/>'});
  S.forEach(function(x){if(x.d>mx)return;var p=pt(x.c),t=x.c[0],g=t.length*7.4*k,y=null;
    [[8*k,4*k,"start"],[-8*k,4*k,"end"],[0,-9*k,"middle"],[0,17*k,"middle"]].some(function(o){var a=p[0]+o[0]-(o[2]==="end"?g:o[2]==="middle"?g/2:0),b=[a-1,p[1]+o[1]-12*k,a+g,p[1]+o[1]+4*k];if(b[0]<4||b[2]>W-4)return false;if(kutu.some(function(q,i){return b[0]<q[2]&&b[2]>q[0]&&b[1]<q[3]&&b[3]>q[1]}))return false;kutu.push(b);y=o;return true});
    if(y)s+='<text x="'+(p[0]+y[0]).toFixed(1)+'" y="'+(p[1]+y[1]).toFixed(1)+'" text-anchor="'+y[2]+'" '+ff+' font-size="'+13*k+'" font-weight="600" fill="#fff6dc" stroke="#0a1024" stroke-width="'+3*k+'" paint-order="stroke">'+esc(t)+"</text>"});
  s+='<path transform="translate('+cx+" "+cy+") scale("+1.15*k+')" d="M0-11 2.6-2.6 11 0 2.6 2.6 0 11-2.6 2.6-11 0-2.6-2.6Z" fill="#fff"/><text x="'+cx+'" y="'+(cy+25*k)+'" text-anchor="middle" '+ff+' font-size="'+13*k+'" font-weight="700" fill="#fff" stroke="#0a1024" stroke-width="'+3*k+'" paint-order="stroke">'+(yazi||T.sen)+"</text>";
  return s;
}
var S=null;
function ciz(j,ev){
  var m={yakin:0,orta:1,uzak:2}[j.mesafe],L=sec(ev,m,j.yon.derece,j.yurtdisi),ad=L.map(function(x){return x.c[0]+(EN&&x.c[4]?", "+x.c[4]:"")});
  if(m===0)ad.unshift(ev[0]);
  S={m:m,ad:ad,ev:ev,L:L,yon:j.yon};
  var u=j.uyum,h='<div class="em-bas"><span class="em-rozet">'+T.y[m]+'</span><div class="em-b">'+T.b[m]+'</div><p>'+T.a[m]+"</p></div>";
  h+='<svg class="em-h" viewBox="0 0 640 640" role="img" aria-label="'+esc(T.hs+": "+ad.join(", "))+'">'+harita(ev,m,j.yon.derece,L,640,640)+"</svg>";
  h+='<div class="em-satir"><div class="ev-kart"><div class="ev-kb">'+T.yon+'</div><div class="ev-deg">'+esc(j.yon.ad.charAt(0).toLocaleUpperCase(EN?"en":"tr")+j.yon.ad.slice(1))+'</div><p class="ev-kucuk">'+esc(j.yon.gezegen+" · "+j.yon.burc)+'</p></div><div class="ev-kart"><div class="ev-kb">'+T.hs+'</div><p class="em-sh">'+ad.map(function(x){return"<span>"+esc(x)+"</span>"}).join("")+"</p></div></div>";
  if(j.yurtdisi)h+='<p class="em-not">✈️ '+T.yurt+"</p>";
  h+='<div class="ev-zaman-b">'+T.ozet+'</div><p class="ev-kucuk" style="margin:0 0 8px">'+(u.ayni>1?u.toplam+(EN?" signs read, ":" göstergeden ")+u.ayni+(EN?" of them agree.":(u.ayni===u.toplam?" tanesi, yani hepsi aynı şeyi söylüyor.":" tanesi aynı şeyi söylüyor.")):T.karisik)+'</p><div class="ev-kartlar ev-iki">';
  j.kartlar.forEach(function(k){h+='<div class="ev-kart"><div class="ev-kb">'+esc(k.baslik)+' <i class="em-m em-m'+k.mesafe+'">'+T.y[k.mesafe]+'</i></div><div class="ev-deg em-kd">'+esc(k.alt)+"</div><p>"+esc(k.metin)+"</p></div>"});
  h+="</div>";
  if(!j.saatVar)h+='<p class="ev-uyari" style="margin-top:12px">'+T.saat+"</p>";
  h+='<div class="y-btns" style="justify-content:center"><button type="button" class="y-btn" id="em-gor">'+T.gor+'</button><button type="button" class="y-btn y-ghost" id="em-pay">'+T.pay+'</button><button type="button" class="y-btn y-ghost" id="em-tek">'+T.tekrar+"</button></div>";
  h+='<div class="em-evli" id="em-evli"><b>'+T.evli+'</b><div class="y-btns" style="justify-content:center;margin-top:8px"><button type="button" class="y-btn y-ghost" data-c="tuttu">'+T.evet+'</button><button type="button" class="y-btn y-ghost" data-c="tutmadi">'+T.hayir+"</button></div></div>";
  return h;
}
function olay(a){if(window.gtag)window.gtag("event",a)}
function metin(){var s=S,l=s.ad.slice(0,4).join(", ");
  return EN?"my future spouse: "+T.b[s.m].toLowerCase()+", "+s.yon.ad+" of "+s.ev[0]+" 👀\nmaybe "+l+"\n\nwhere is yours from? 👉 "+ADRES
  :"evleneceğim kişi "+["yakınımdaymış","birkaç saat uzaktaymış","uzaktan geliyormuş"][s.m]+" 👀\nyönü: "+s.yon.ad+"\nşehirler: "+l+"\n\nseninki nereli? 👉 "+ADRES}
function gonder(){olay("es_mesafe_paylas");var t=metin();if(navigator.share){navigator.share({text:t}).catch(function(){});return}window.open("https://wa.me/?text="+encodeURIComponent(t),"_blank","noopener")}
function gorsel(){olay("es_mesafe_gorsel");
  var s=S,W=1080,H=1350,f='font-family="Georgia,Times New Roman,serif"',g='font-family="Segoe UI,system-ui,Arial,sans-serif"',l=(s.m?[]:[s.ev[0]]).concat(s.L.map(function(x){return x.c[0]})).slice(0,5).join(" · ");
  var v='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+" "+H+'"><rect width="'+W+'" height="'+H+'" fill="#060a17"/><text x="540" y="92" text-anchor="middle" '+g+' font-size="30" letter-spacing="5" fill="#d9b96a">'+esc(T.kart.toLocaleUpperCase(EN?"en":"tr"))+'</text><text x="540" y="182" text-anchor="middle" '+f+' font-size="70" fill="#f7eedb">'+esc(T.b[s.m])+'</text><g transform="translate(80 215)">'+harita(s.ev,s.m,s.yon.derece,s.L,920,920,esc(s.ev[0]))+'</g><text x="540" y="1200" text-anchor="middle" '+g+' font-size="'+(l.length>52?28:34)+'" fill="#f0e6d2">'+esc(l)+'</text><text x="540" y="1290" text-anchor="middle" '+f+' font-size="34" letter-spacing="3" fill="#d9b96a">✦ ASTRO YUVAM</text></svg>';
  var im=new Image();im.onload=function(){var c=document.createElement("canvas");c.width=W;c.height=H;c.getContext("2d").drawImage(im,0,0);c.toBlob(function(b){if(!b)return gonder();var d=new File([b],EN?"future-spouse.png":"evlenecegim-kisi.png",{type:"image/png"});
    if(navigator.canShare&&navigator.canShare({files:[d]}))navigator.share({files:[d],text:metin()}).catch(function(){});
    else{var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=d.name;document.body.appendChild(a);a.click();a.remove()}},"image/png")};
  im.onerror=gonder;im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(v);
}
function bas(){
  var f=$("em-form");if(!f)return;var m=$("em-msg"),d=f.querySelector("button[type=submit]");
  $("em-saatyok").addEventListener("change",function(){f.saat.disabled=this.checked;if(this.checked)f.saat.value=""});
  try{var c=JSON.parse((localStorage.getItem("ay_natal_v2")||localStorage.getItem("ay_natal_v1"))||"null");if(c&&c.k){var p=String(c.k).split("|");if(!f.tarih.value&&p[0])f.tarih.value=p[0];if(!f.saat.value&&p[1])f.saat.value=p[1].slice(0,5);if(!f.yer.value&&p[2])f.yer.value=p[2]}}catch(e){}
  SEHIR_KUR(f);
  f.addEventListener("submit",function(e){e.preventDefault();
    var a={birthDate:f.tarih.value,birthPlace:f.yer.value.trim()},s=(f.saat.value||"").slice(0,5);if(EN)a.lang="en";
    if(!/^\d{4}-\d\d-\d\d$/.test(a.birthDate)){m.textContent=T.tarih;return}
    if(s&&!$("em-saatyok").checked){a.birthTime=s;if(!a.birthPlace){m.textContent=T.yer;return}}
    SEHIR_BUL(f,function(ev){
      if(!ev){m.textContent=T.sehir;return}
      m.textContent=T.bek;d.disabled=true;
      fetch(API,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)}).then(function(r){return r.json()}).then(function(j){
        d.disabled=false;if(!j||!j.ok){m.textContent=(j&&j.errors&&j.errors.join(" "))||(j&&j.mesaj)||T.hata;return}
        m.textContent="";var o=$("em-sonuc");o.innerHTML=ciz(j,ev);o.hidden=false;
        $("em-pay").onclick=gonder;$("em-gor").onclick=gorsel;$("em-tek").onclick=function(){f.reset();f.saat.disabled=false;["tarih","saat","yer"].forEach(function(n){try{f[n].dispatchEvent(new Event("change",{bubbles:true}))}catch(x){}});o.hidden=true;f.scrollIntoView({behavior:"smooth",block:"center"})};
        $("em-evli").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;olay("es_mesafe_"+b.getAttribute("data-c")+"_"+["yakin","orta","uzak"][S.m]);this.innerHTML="<b>"+T.tsk+"</b>"});
        o.scrollIntoView({behavior:"smooth",block:"start"});olay("es_mesafe_hesapla");
      }).catch(function(){d.disabled=false;m.textContent=T.bag});
    });
  });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",bas);else bas();
})();
