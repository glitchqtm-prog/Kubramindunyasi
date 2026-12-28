/* tanisma-harita.js: "Nerede Tanışırsın?" aracının ilçe haritası. Yalnızca sonuç çıkınca yüklenir.
   Doğrultu: doğum anında eşi anlatan gezegenin, yaşanan yerden hangi yönde durduğu. Seçilen ilçe hiçbir yere gönderilmez. */
(function(){
"use strict";
if(window.AYTH)return;
var D=Math.PI/180,ADRES="https://astroyuvam.com/evlenecegin-kisiyle-nerede-tanisirsin",DEPO="ay_yasadigim",dizin=null,iller={},S=null,kok=null,V=null;
var NEREYE=["",
"Aramana gerek yok. Bu ilçelerde kendi işine bakarken seni ilk o fark eder.",
"Bu ilçelerdeki çarşıya, pazara, iş görüştüğün yerlere dikkat et.",
"Bu ilçelerdeki okullar, kurslar, komşu ziyaretleri ve kısa yollar önemli.",
"Bu ilçelerde oturan akrabalar, aile dostları ve misafirlikler önemli.",
"Bu ilçelerdeki kurslar, konserler, buluşma yerleri ve gezmeler önemli.",
"Bu ilçelerdeki iş yerleri ve her gün uğradığın yerler önemli: aynı servis, aynı spor salonu, aynı kahveci.",
"Bu ilçelerde oturan ortak bir tanıdık sizi buluşturabilir.",
"Bu ilçelerden birine taşınmak ya da orada yeni bir işe başlamak yolunuzu kesiştirebilir.",
"Yola çıkarken bu ilçelerden geçiyorsan gözünü aç: otogar, havalimanı, üniversite. Evinden uzakta tanıştığın kişinin de bu ilçelerle bir bağı çıkabilir.",
"Bu ilçelerdeki iş görüşmeleri, toplantılar ve mesleğinle ilgili yerler önemli.",
"Arkadaşlarının buluştuğu yerlere bak. İnternette tanıştığın biri de bu ilçelerde oturuyor olabilir.",
"Bu ilçelerin sakin köşelerine bak: sahil yürüyüşü, kütüphane, hastane koridoru."];
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function $(q){return kok.querySelector(q)}
function sade(s){return String(s||"").toLocaleLowerCase("tr").replace(/[^a-zçğıöşü ]/g," ").replace(/\s+/g," ").trim()}
function al(y){return fetch("/veri/ilce/"+y+".json").then(function(r){if(!r.ok)throw 0;return r.json()})}
function dizinAl(){return dizin?Promise.resolve(dizin):al("dizin").then(function(j){return dizin=j})}
function ilAl(s){
  if(iller[s])return Promise.resolve(iller[s]);
  var ad=dizin.filter(function(x){return x[1]===s})[0][0];
  return al(s).then(function(L){return iller[s]=L.map(function(x){
    return{il:ad,d:x.d,ad:x.d==="Merkez"?ad+" Merkez":x.d,m:x.m,e:x.e,p:x.p.map(function(o){var X=0,Y=0,r=[];for(var i=0;i<o.length;i+=2){X+=o[i];Y+=o[i+1];r.push([X/1e4,Y/1e4])}return r})}})});
}
function dogrultu(g,la,lo){var H=(V.gast+lo-g.ra)*D,f=la*D,d=g.dec*D;return(Math.atan2(-Math.cos(d)*Math.sin(H),Math.sin(d)*Math.cos(f)-Math.cos(d)*Math.cos(H)*Math.sin(f))/D+360)%360}
/* Büyük daire üzerinde km kadar ilerle */
function ileri(ev,az,km){var a=km/6371,f=ev[0]*D,z=az*D,g=Math.asin(Math.sin(f)*Math.cos(a)+Math.cos(f)*Math.sin(a)*Math.cos(z));return[g/D,ev[1]+Math.atan2(Math.sin(z)*Math.sin(a)*Math.cos(f),Math.cos(a)-Math.sin(f)*Math.sin(g))/D]}
function icinde(p,x,y){var c=false;for(var k=0;k<p.length;k++){var r=p[k];for(var i=0,j=r.length-1;i<r.length;j=i++){if((r[i][1]>y)!==(r[j][1]>y)&&x<(r[j][0]-r[i][0])*(y-r[i][1])/(r[j][1]-r[i][1])+r[i][0])c=!c}}return c}
function kutu(x){if(!x.k){var a=1e9,b=1e9,c=-1e9,d=-1e9;x.p.forEach(function(r){r.forEach(function(q){a=Math.min(a,q[0]);b=Math.min(b,q[1]);c=Math.max(c,q[0]);d=Math.max(d,q[1])})});x.k=[a,b,c,d]}return x.k}
/* Çizgi sırayla hangi ilçelerden geçiyor? [{x: ilçe, g: giriş km, c: çıkış km}] */
function gecen(L,ev,az,R){
  var o=[],son=null,ad=Math.max(.1,R/500);
  for(var k=ad;k<=R;k+=ad){
    var q=ileri(ev,az,k),b=null;
    if(son&&icinde(son.x.p,q[1],q[0]))b=son.x;
    else for(var i=0;i<L.length;i++){var t=kutu(L[i]);if(q[1]>=t[0]&&q[1]<=t[2]&&q[0]>=t[1]&&q[0]<=t[3]&&icinde(L[i].p,q[1],q[0])){b=L[i];break}}
    if(b&&son&&son.x===b)son.c=k;
    else if(b){var e=o.filter(function(z){return z.x===b})[0];if(e){e.c=k;son=e}else{son={x:b,g:k,c:k,b:0};o.push(son)}}
    else son=null;
    if(b)son.b=(son.b||0)+ad;
  }
  return o.filter(function(z){return z.b>=.6||z.b>=ad*3});
}
function topla(ev,R){
  var a=R/111,b=a/Math.cos(ev[0]*D);
  return Promise.all(dizin.filter(function(x){return x[2]<=ev[1]+b&&x[4]>=ev[1]-b&&x[3]<=ev[0]+a&&x[5]>=ev[0]-a}).map(function(x){return ilAl(x[1])})).then(function(L){return[].concat.apply([],L)});
}
function hesap(ev){
  var az=dogrultu(V.ana,ev.m[0],ev.m[1]),ask=V.ask?dogrultu(V.ask,ev.m[0],ev.m[1]):null;
  function dene(R){return topla(ev.m,R).then(function(L){
    var on=gecen(L,ev.m,az,R).filter(function(z){return z.x!==ev}),ar=gecen(L,ev.m,(az+180)%360,R).filter(function(z){return z.x!==ev});
    if(R<100&&on.length<5&&!(on.length>=3&&R>=50))return dene(R*2);
    var deniz=!on.length,ana=(deniz?ar:on).slice(0,6),oteki=deniz?[]:ar.slice(0,4),s=ana[ana.length-1];
    var G=Math.max(9,Math.min(R,s?s.g+Math.min(22,(s.c-s.g)*.6)+1.5:R*.5));
    return{ev:ev,az:az,ask:ask,L:L,ana:ana,oteki:oteki,deniz:deniz,G:G};
  })}
  return dene(25);
}
/* ---- çizim ---- */
function harita(s,W,H,k,paylas){
  var olc=(Math.min(W,H)/2-14*k)/s.G,cx=W/2,cy=H/2,c0=Math.cos(s.ev.m[0]*D),bx=W/2/olc/111.2/c0,by=H/2/olc/111.2,la=s.ev.m[0],lo=s.ev.m[1],ff='font-family="Segoe UI,system-ui,Arial,sans-serif"';
  function P(y,x){return[cx+(x-lo)*c0*111.2*olc,cy-(y-la)*111.2*olc]}
  function yol(x){return x.p.map(function(r){var o="",px=-99,py=-99;r.forEach(function(q,i){var a=P(q[1],q[0]);if(i&&i<r.length-1&&Math.abs(a[0]-px)+Math.abs(a[1]-py)<1.1)return;px=a[0];py=a[1];o+=(o?"L":"M")+a[0].toFixed(1)+" "+a[1].toFixed(1)});return o+"Z"}).join("")}
  function cizgi(az,km1,km2){var a=ileri(s.ev.m,az,km1),b=ileri(s.ev.m,az,km2),p=P(a[0],a[1]),q=P(b[0],b[1]);return'x1="'+p[0].toFixed(1)+'" y1="'+p[1].toFixed(1)+'" x2="'+q[0].toFixed(1)+'" y2="'+q[1].toFixed(1)+'"'}
  var uz=Math.sqrt(W*W+H*H)/2/olc+2,gor=s.L.filter(function(x){var t=kutu(x);return t[0]<=lo+bx&&t[2]>=lo-bx&&t[1]<=la+by&&t[3]>=la-by});
  var idA="th"+(paylas?"p":"e"),h='<defs><radialGradient id="'+idA+'"><stop offset="0" stop-color="#ffe9ae"/><stop offset="1" stop-color="#ffe9ae" stop-opacity="0"/></radialGradient></defs><rect width="'+W+'" height="'+H+'" fill="#070d20"/>';
  gor.forEach(function(x){var i=-1;s.ana.forEach(function(z,n){if(z.x===x)i=n});
    h+='<path d="'+yol(x)+'" fill="'+(x===s.ev?"#3a4785":"#1c2652")+'" stroke="#5a689f" stroke-width="'+.8*k+'" stroke-linejoin="round"/>';
    if(i>=0)h+='<path class="th-il" style="animation-delay:'+(.55+i*.22).toFixed(2)+'s" d="'+yol(x)+'" fill="#e3b94f" fill-opacity="'+Math.max(.34,.74-i*.08).toFixed(2)+'" stroke="#ffe3a0" stroke-width="'+1.5*k+'" stroke-linejoin="round"/>'});
  if(s.ask!=null)h+='<line '+cizgi(s.ask,0,uz)+' stroke="#ff8fb4" stroke-width="'+2*k+'" stroke-dasharray="'+2*k+" "+6*k+'" stroke-linecap="round" opacity=".95"/>';
  h+='<line '+cizgi(s.deniz?s.az:(s.az+180)%360,0,uz)+' stroke="#fff3cf" stroke-width="'+1.6*k+'" stroke-dasharray="'+7*k+" "+7*k+'" opacity=".55"/>';
  var az=s.deniz?(s.az+180)%360:s.az;
  h+='<line class="th-cz" pathLength="1" '+cizgi(az,0,uz)+' stroke="#070d20" stroke-opacity=".55" stroke-width="'+7*k+'"/><line class="th-cz" pathLength="1" '+cizgi(az,0,uz)+' stroke="#fff6dc" stroke-width="'+3.4*k+'" stroke-linecap="round"/>';
  var dolu=[[cx-34*k,cy-13*k,cx+34*k,cy+34*k],[W-46*k,0,W,58*k]];
  function yaz(t,y,x,b,r,kl,zorla){var p=P(y,x),g=t.length*b*.56,ds=[[0,b*.35],[0,-b],[0,b*1.6],[0,b*2.7],[0,-b*2.1]].concat(zorla?[[g*.7,b*.35],[-g*.7,b*.35],[g*.6,-b*1.4],[-g*.6,-b*1.4],[g*.6,b*2],[-g*.6,b*2]]:[]);
    for(var i=0;i<(zorla?ds.length:1);i++){var X=Math.max(g/2+4,Math.min(W-g/2-4,p[0]+ds[i][0])),Y=p[1]+ds[i][1];if(p[0]<0||p[0]>W||p[1]<0||p[1]>H)return 0;var q=[X-g/2-2,Y-b,X+g/2+2,Y+b*.35];if(q[1]<2||q[3]>H-2)continue;
      if(dolu.some(function(d){return q[0]<d[2]&&q[2]>d[0]&&q[1]<d[3]&&q[3]>d[1]}))continue;dolu.push(q);
      h+='<text x="'+X.toFixed(1)+'" y="'+Y.toFixed(1)+'" text-anchor="middle" '+ff+' font-size="'+b.toFixed(1)+'" '+kl+' fill="'+r+'" stroke="#070d20" stroke-width="'+3.4*k+'" stroke-linejoin="round" paint-order="stroke">'+esc(t)+"</text>";return 1}return 0}
  s.ana.forEach(function(z){var o=ileri(s.ev.m,az,(z.g+z.c)/2),e=z.x.e,p=P(e[0],e[1]),ic=p[0]>30*k&&p[0]<W-30*k&&p[1]>20*k&&p[1]<H-20*k;
    if(!(ic&&yaz(z.x.ad,e[0],e[1],17*k,"#fff",'font-weight="700"',1)))yaz(z.x.ad,o[0],o[1],17*k,"#fff",'font-weight="700"',1)});
  gor.forEach(function(x){if(x===s.ev||s.ana.some(function(z){return z.x===x}))return;yaz(x.ad,x.e[0],x.e[1],12.5*k,"#aeb8e2",'font-weight="500"',0)});
  h+='<circle cx="'+cx+'" cy="'+cy+'" r="'+26*k+'" fill="url(#'+idA+')" opacity=".55"/><path transform="translate('+cx+" "+cy+") scale("+1.15*k+')" d="M0-11 2.6-2.6 11 0 2.6 2.6 0 11-2.6 2.6-11 0-2.6-2.6Z" fill="#fff"/><text x="'+cx+'" y="'+(cy+28*k)+'" text-anchor="middle" '+ff+' font-size="'+14*k+'" font-weight="700" fill="#fff" stroke="#070d20" stroke-width="'+3.4*k+'" paint-order="stroke">'+(paylas?esc(s.ev.ad):"sen")+"</text>";
  h+='<g transform="translate('+(W-26*k)+" "+30*k+') scale('+k+')"><path d="M0-15 5 3 0-1-5 3Z" fill="#ffe3a0"/><text y="18" text-anchor="middle" '+ff+' font-size="12" font-weight="700" fill="#ffe3a0">K</text></g>';
  return h;
}
function adi(z){return z.x.ad+(/^(Akdeniz|Marmara)$/.test(z.x.d)?" ilçesi":"")}function yaninda(z){return adi(z)+(z.x.il!==S.ev.il&&z.x.d!=="Merkez"?" ("+z.x.il+")":"")}
function goster(){
  var s=S,h='<svg class="th-h" viewBox="0 0 640 640" role="img" aria-label="'+esc("Tanışma çizgin "+s.ev.ad+" ilçesinden başlıyor, geçtiği ilçeler: "+s.ana.map(yaninda).join(", "))+'">'+harita(s,640,640,kok.clientWidth<480?1.5:1)+"</svg>";
  h+='<p class="th-lj" style="background:#0b1228;color:#dfe3f7;border-radius:10px;padding:8px 10px"><span><i style="border-color:#fff6dc"></i>tanışma çizgin</span>'+(V.ask?'<span><i style="border-color:#ff8fb4;border-style:dotted"></i>Venüs çizgin</span>':"")+"</p>";
  if(!s.ana.length)h+='<p class="th-m">Bu çizgi yakınında başka bir ilçeye uğramıyor. O kişi büyük ihtimalle senin ilçende, burnunun dibinde.</p>';
  else{
    h+='<div class="alt">Çizginin geçtiği ilçeler, sana yakın olandan başlayarak</div><p class="th-sh">'+s.ana.map(function(z){return"<span>"+esc(yaninda(z))+"</span>"}).join("")+"</p>";
    if(s.deniz)h+='<p class="th-m">Çizginin bir ucu burada denize ya da sınıra çıkıyor, o yüzden karaya bakan ucunu okuduk.</p>';
    h+='<p class="th-m">'+esc(NEREYE[V.ev]||"")+" O kişi orada oturuyor, çalışıyor ya da okuyor da olabilir.</p>";
    if(s.oteki.length)h+='<div class="alt">Çizginin öbür ucundaki ilçeler</div><p class="th-sh th-o">'+s.oteki.map(function(z){return"<span>"+esc(yaninda(z))+"</span>"}).join("")+'</p><p class="th-k">Aynı çizgi ters yöne de uzanır. Yolun buralara daha sık düşüyorsa onları da hesaba kat.</p>';
  }
  h+='<p class="th-k">'+(V.ask?"<b>Pembe noktalı çizgi Venüs'ün:</b> flörtün ve keyifli buluşmaların kolaylaştığı taraf. Evlilik için asıl çizgi açık renkli olan.":"<b>Eşini anlatan gezegen aynı zamanda Venüs.</b> Aşk ve evlilik senin haritanda aynı çizgide buluşuyor.")+"</p>";
  h+='<div class="aksiyon" style="margin-top:10px"><button type="button" class="abtn gold" data-g="1">Haritayı paylaş</button></div><p class="th-kn">Sembolik bir yorumdur, kesin kehanet değildir. Seçtiğin ilçe cihazında kalır. İlçe sınırları: <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener nofollow">© OpenStreetMap</a> katkıcıları.</p>';
  var o=$(".th-s");o.innerHTML=h;$("[data-g]").onclick=paylas;
}
function olay(a){if(window.gtag)window.gtag("event",a)}
function paylas(){olay("tanisma_harita_paylas");
  var s=S,W=1080,H=1350,l=s.ana.slice(0,4).map(adi).join(" · ")||s.ev.ad,f='font-family="Georgia,Times New Roman,serif"',g='font-family="Segoe UI,system-ui,Arial,sans-serif"';
  var m="evleneceğim kişiyle tanışma çizgim "+(s.ana.slice(0,3).map(adi).join(", ")||s.ev.ad)+" tarafından geçiyormuş 😳\n\nseninki nereden geçiyor 👉 "+ADRES;
  function yazi(){if(navigator.share)navigator.share({text:m}).catch(function(){});else window.open("https://wa.me/?text="+encodeURIComponent(m),"_blank","noopener")}
  var v='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+" "+H+'"><rect width="'+W+'" height="'+H+'" fill="#060a17"/><text x="540" y="86" text-anchor="middle" '+g+' font-size="28" letter-spacing="5" fill="#d9b96a">EVLENECEĞİM KİŞİYLE</text><text x="540" y="166" text-anchor="middle" '+f+' font-size="62" fill="#f7eedb">Tanışma çizgim</text><svg x="70" y="205" width="940" height="940" viewBox="0 0 940 940">'+harita(s,940,940,1.5,1)+'</svg><rect x="70" y="205" width="940" height="940" fill="none" stroke="#d9b96a" stroke-opacity=".6" stroke-width="2"/><text x="540" y="1215" text-anchor="middle" '+g+' font-size="'+(l.length>46?28:35)+'" font-weight="600" fill="#f0e6d2">'+esc(l)+'</text><text x="540" y="1296" text-anchor="middle" '+f+' font-size="32" letter-spacing="3" fill="#d9b96a">✦ ASTRO YUVAM</text><text x="1010" y="1168" text-anchor="end" '+g+' font-size="17" fill="#8f97bd">harita verisi © OpenStreetMap katkıcıları</text></svg>';
  var im=new Image();im.onload=function(){var c=document.createElement("canvas");c.width=W;c.height=H;c.getContext("2d").drawImage(im,0,0);c.toBlob(function(b){if(!b)return yazi();var d=new File([b],"tanisma-cizgim.png",{type:"image/png"});
    if(navigator.canShare&&navigator.canShare({files:[d]}))navigator.share({files:[d],text:m}).catch(function(){});
    else{var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=d.name;document.body.appendChild(a);a.click();a.remove()}},"image/png")};
  im.onerror=yazi;im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(v);
}
var sira=0;
function sec(ilS,ilce,sakla){
  var n=++sira;$(".th-s").innerHTML='<p class="th-m" style="text-align:center">Haritan çiziliyor…</p>';
  return ilAl(ilS).then(function(L){var ev=L.filter(function(x){return x.d===ilce})[0];if(!ev)throw 0;return hesap(ev)}).then(function(s){
    if(n!==sira)return;S=s;goster();if(sakla){try{localStorage.setItem(DEPO,ilS+"|"+ilce)}catch(e){}olay("tanisma_harita_ilce")}
  }).catch(function(){if(n===sira)$(".th-s").innerHTML='<p class="th-m" style="text-align:center">Harita şu an açılamadı. İnternetini kontrol edip ilçeni yeniden seç.</p>'});
}
function ilceDoldur(ilS,secili){return ilAl(ilS).then(function(L){var a=L.map(function(x){return x.d}).sort(function(p,q){return p.localeCompare(q,"tr")});
  $(".th-c").innerHTML='<option value="">İlçeni seç</option>'+a.map(function(x){return"<option"+(x===secili?" selected":"")+">"+esc(x)+"</option>"}).join("");$(".th-c").disabled=false;return a})}
/* "Kadıköy, İstanbul, Türkiye" gibi yazılmış doğum yerinden il ve ilçeyi bul */
function coz(t){var p=String(t||"").split(",").map(sade).filter(Boolean),il=null,i;
  for(i=p.length-1;i>=0&&!il;i--)il=dizin.filter(function(x){return sade(x[0])===p[i]||(i===p.length-1||p.length===1)&&p[i].split(" ").indexOf(sade(x[0]))>=0})[0]||null;
  if(!il)return Promise.resolve(null);
  return ilAl(il[1]).then(function(L){var b=L.filter(function(x){return p.indexOf(sade(x.d))>=0&&sade(x.d)!==sade(il[0])})[0]||null;return[il[1],b&&b.d]});
}
function kur(yer,v,dogum){
  V=v;kok=yer;S=null;
  kok.innerHTML='<h3>🗺️ Peki hangi ilçede?</h3><p>Haritanda eşini anlatan gezegen '+esc(V.ana.g)+'. Doğduğun anda gökyüzünde belli bir yerdeydi. Yaşadığın yerden ona doğru çektiğimiz çizgi senin tanışma çizgin.</p><div class="th-sec"><label>Şu an yaşadığın il<select class="th-i" aria-label="Yaşadığın il"></select></label><label>İlçe<select class="th-c" aria-label="Yaşadığın ilçe" disabled><option>Önce il seç</option></select></label></div><p class="th-n" aria-live="polite"></p><div class="th-s" aria-live="polite"></div>';
  dizinAl().then(function(){
    $(".th-i").innerHTML='<option value="">İlini seç</option>'+dizin.slice().sort(function(a,b){return a[0].localeCompare(b[0],"tr")}).map(function(x){return'<option value="'+x[1]+'">'+esc(x[0])+"</option>"}).join("");
    $(".th-i").onchange=function(){sira++;$(".th-n").textContent=this.value?"İlçeni seç, haritan açılsın.":"";$(".th-s").innerHTML="";if(this.value)ilceDoldur(this.value);else{$(".th-c").innerHTML="<option>Önce il seç</option>";$(".th-c").disabled=true}};
    $(".th-c").onchange=function(){if(this.value){$(".th-n").textContent="";sec($(".th-i").value,this.value,1)}};
    var k=null;try{k=localStorage.getItem(DEPO)}catch(e){}
    (k&&k.indexOf("|")>0?Promise.resolve(k.split("|")):coz(dogum)).then(function(b){if(!b)return;$(".th-i").value=b[0];return ilceDoldur(b[0],b[1]).then(function(a){if(b[1]&&a.indexOf(b[1])>=0){sec(b[0],b[1]);if(!k)$(".th-n").textContent="Doğduğun ilçeyle başladık. Başka yerde yaşıyorsan yukarıdan değiştir."}else $(".th-n").textContent="İlçeni seç, haritan açılsın."})});
  }).catch(function(){kok.hidden=true});
}
window.AYTH={kur:kur,ilceler:function(){return S?S.ana.concat(S.ana.length<3?S.oteki:[]).slice(0,3).map(adi).join(", "):""}};
})();
