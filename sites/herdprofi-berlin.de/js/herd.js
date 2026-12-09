/* Hero: Einschalten einmal, dann Ruhe-Video (Atmen, Blinzeln) als nahtlose Dauerschleife mit Überblendung
   + Effekt-Ebene: Zone 2 links erst nach dem Knebel, danach Ceran "atmet", Gasflammen flackern */
(function(){var st=document.querySelector('.stage');if(!st)return;var a=st.querySelector('video');if(!a)return;
var L=parseFloat(a.dataset.loop||'8.0'),F=0.8,idleSrc=a.dataset.idle,I0=0.5;a.muted=true;
function mk(){var v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.setAttribute('muted','');v.setAttribute('playsinline','');
if(a.crossOrigin)v.crossOrigin=a.crossOrigin;v.src=idleSrc||a.currentSrc||a.querySelector('source').src;
v.style.cssText='position:absolute;left:'+a.offsetLeft+'px;top:'+a.offsetTop+'px;width:'+a.offsetWidth+'px;height:'+a.offsetHeight+'px;object-fit:cover;opacity:0;transition:opacity '+F+'s linear';st.insertBefore(v,a.nextSibling);return v}
var b=mk(),b2=mk();b2.preload='none';var S=idleSrc?I0:L,rate=idleSrc?1:0.75;
var alt=a.dataset.idleAlt;function fb(){if(!idleSrc)return;if(alt&&idleSrc!==alt){idleSrc=alt;[b,b2].forEach(function(v){v.src=alt});return}idleSrc=null;S=L;rate=0.75;[b,b2].forEach(function(v){v.src=a.currentSrc||a.querySelector('source').src})}
b.addEventListener('error',fb);
a.style.transition='opacity '+F+'s linear';
function fit(){[b,b2].forEach(function(v){v.style.left=a.offsetLeft+'px';v.style.top=a.offsetTop+'px';v.style.width=a.offsetWidth+'px';v.style.height=a.offsetHeight+'px'})}
window.addEventListener('resize',fit);
var cur=a,nxt=b,busy=false;
function tick(){if(!busy&&cur.duration&&cur.currentTime>cur.duration-F-0.1){busy=true;nxt.currentTime=S;nxt.playbackRate=rate;var p=nxt.play();if(p&&p.catch)p.catch(function(){});
nxt.style.opacity='1';cur.style.opacity='0';
setTimeout(function(){cur.pause();var o=cur;cur=nxt;nxt=(cur===b)?b2:b;if(nxt.preload==='none'){nxt.preload='auto';nxt.load()}busy=false},F*1000+50)}}
[a,b,b2].forEach(function(v){v.addEventListener('timeupdate',tick)});
a.addEventListener('ended',function(){if(cur===a&&!busy){tick()}});

/* ---- Effekt-Ebene (Videopixel 1920x1080) ---- */
if(window.matchMedia&&(matchMedia('(prefers-reduced-motion: reduce)').matches||matchMedia('(pointer: coarse)').matches||matchMedia('(max-width: 820px)').matches))return; /* Handy: kein Pixel-Effekt, Video laeuft fluessig */
var R=[{k:'ce',x:200,y:770,w:660,h:190},{k:'gas',x:1060,y:750,w:600,h:200}];
var Z={x:305,y:795,w:270,h:72}; /* Zone hinten links */
R.forEach(function(r){var c=document.createElement('canvas');c.width=r.w;c.height=r.h;c.className='fx';c.style.cssText='position:absolute;pointer-events:none;z-index:1';st.insertBefore(c,b2.nextSibling);r.c=c;r.g=c.getContext('2d');
var s=document.createElement('canvas');s.width=r.w;s.height=r.h;r.s=s.getContext('2d',{willReadFrequently:true})});
function cl(x){return x<0?0:x>1?1:x}
function glow(r,g,b){if(r<40)return 0;return cl((r-g-25)/50)*cl((0.68-g/r)/0.15)*cl((110-b)/40)}
function flame(r,g,b){if(b<110)return 0;return cl((b-r-40)/60)*cl((b-90)/60)}
function place(){var vw=1920,vh=1080,W=a.clientWidth,H=a.clientHeight,k=Math.max(W/vw,H/vh),ox=a.offsetLeft+(W-vw*k)/2,oy=a.offsetTop+(H-vh*k)/2;
R.forEach(function(r){var s=r.c.style;s.left=(ox+r.x*k)+'px';s.top=(oy+r.y*k)+'px';s.width=(r.w*k)+'px';s.height=(r.h*k)+'px'})}
place();window.addEventListener('resize',place);
var dead=false,t0=performance.now(),n1=0,n2=0;
var lastF=0;function loop(now){if(dead)return;requestAnimationFrame(loop);if(now-lastF<33)return;lastF=now;var v=cur;if(v.paused||v.readyState<2)return;
var t=v.currentTime,first=false /* Zonen-Fix steckt jetzt im Video */,idle=(v!==a||t>=L-0.6);
var T=(now-t0)/1000;
/* Ceran atmet langsam (ca. 3,5 s), Flammen flackern unregelmäßig */
var fc=1+0.16*Math.sin(T*1.8);n1+=(Math.random()-0.5)*0.12;n1*=0.9;n2+=(Math.random()-0.5)*0.12;n2*=0.9;
var ff=1+0.10*Math.sin(T*7.3)+0.06*Math.sin(T*12.1)+n1;
var mz=t<1.7?1:cl(1-(t-1.7)/0.6);
for(var q=0;q<2;q++){var r=R[q];
 if(!(first&&q===0&&mz>0)&&!idle){r.g.clearRect(0,0,r.w,r.h);continue}
 try{r.s.drawImage(v,r.x,r.y,r.w,r.h,0,0,r.w,r.h);var d=r.s.getImageData(0,0,r.w,r.h)}catch(e){dead=true;R.forEach(function(x){x.c.remove()});return}
 var D=d.data,w,i,px,py,m;
 for(i=0;i<D.length;i+=4){var R0=D[i],G0=D[i+1],B0=D[i+2];
  if(q===0){px=(i>>2)%r.w+r.x;py=((i>>2)/r.w|0)+r.y;
   if(first&&px>=Z.x&&px<Z.x+Z.w&&py>=Z.y&&py<Z.y+Z.h){m=(R0>30?cl((R0-G0-15)/40)*cl((0.55-G0/R0)/0.2)*cl((110-B0)/40):0);m=Math.max(m,glow(R0,G0,B0))*mz;if(!m){D[i+3]=0;continue}D[i]=13;D[i+1]=12;D[i+2]=14;D[i+3]=255*m|0;continue}
   w=glow(R0,G0,B0);if(!w||!idle){D[i+3]=0;continue}
   D[i]=Math.min(255,R0*fc);D[i+1]=Math.min(255,G0*(fc*fc));D[i+2]=Math.min(255,B0*fc);D[i+3]=255*w|0}
  else{w=flame(R0,G0,B0);if(!w){D[i+3]=0;continue}
   var f=ff+((i>>2)%r.w>r.w/2?n2:0);
   D[i]=Math.min(255,R0*f);D[i+1]=Math.min(255,G0*f);D[i+2]=Math.min(255,B0*f);D[i+3]=255*w|0}}
 r.g.putImageData(d,0,0)}}
requestAnimationFrame(loop);
})();

/* Autostart absichern: iPhone (z. B. Stromsparmodus) startet sonst nicht. Bei erster Berührung/Scrollen starten. */
(function(){var v=document.querySelector('.stage video');if(!v)return;v.muted=true;v.setAttribute('muted','');v.playsInline=true;v.removeAttribute('controls');
function go(){if(v.paused&&!v.ended&&v.currentTime<1&&v.style.opacity!=='0'){var p=v.play();if(p&&p.catch)p.catch(function(){})}}
go();v.addEventListener('loadeddata',go);document.addEventListener('visibilitychange',function(){if(!document.hidden)go()});
['touchstart','touchend','scroll','click','keydown'].forEach(function(e){window.addEventListener(e,function h(){go();if(!v.paused)window.removeEventListener(e,h)},{passive:true})});})();
/* iPhone-Stromsparmodus: Safari blockiert dann jeden Video-Autostart. Ersatz: Ruhe-Video als bewegtes Bild (Safari spielt MP4 im <img> auch im Stromsparmodus). Bei Antippen startet das echte Video. */
(function(){var st=document.querySelector('.stage'),v=st&&st.querySelector('video');if(!v)return;
var ua=navigator.userAgent,saf=/iP(hone|ad|od)/.test(ua)||(/Safari/.test(ua)&&!/Chrome|CriOS|FxiOS|Android|Edg/.test(ua));if(!saf)return;
var img=null;function pos(){if(img)img.style.cssText='position:absolute;left:'+v.offsetLeft+'px;top:'+v.offsetTop+'px;width:'+v.offsetWidth+'px;height:'+v.offsetHeight+'px;object-fit:cover;pointer-events:none'}
function fb(){if(img||!v.paused||v.currentTime>0.2)return;img=new Image();img.alt='';img.className='vfb';img.onerror=function(){img.remove();img=null};img.src=v.dataset.idle||'video/ruhe.mp4';pos();v.parentNode.insertBefore(img,v.nextSibling)}
v.addEventListener('playing',function(){if(img){img.remove();img=null}});window.addEventListener('resize',pos);setTimeout(fb,2500);})();
