/* Einwilligung + Google Ads (AW-11549929255). Google wird erst nach "Akzeptieren" geladen. */
(function(){
  var ID='AW-11549929255', K='hp_consent', v=null;
  try{v=localStorage.getItem(K)}catch(e){}
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments)} window.gtag=gtag;
  function laden(){
    if(window.__hpG)return; window.__hpG=1;
    gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'denied',analytics_storage:'denied'});
    var s=document.createElement('script'); s.async=1; s.src='https://www.googletagmanager.com/gtag/js?id='+ID; document.head.appendChild(s);
    gtag('js',new Date()); gtag('config',ID);
    /* 18.12.2026: echte Conversion mit Label (wie auf den Sani-Seiten) – vorher eigener Ereignisname, den Google Ads nicht gezaehlt hat */
    var CONV=ID+'/Ac3vCKnVp9kcEKfet4Mr', cv=false;
    function conv(){if(cv)return; cv=true; gtag('event','conversion',{send_to:CONV,value:1.0,currency:'EUR'});}
    document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="tel:"],a[href*="wa.me"]'); if(a)conv();},true);
    if(/danke\.html/.test(location.pathname))conv();
  }
  function banner(){
    var d=document.createElement('div'); d.id='cb';
    d.innerHTML='<p>Wir möchten Google Ads nutzen, um zu messen, ob Anrufe und Anfragen über unsere Werbung kommen. Dafür setzt Google Cookies. Das geschieht nur mit Ihrer Einwilligung. <a href="datenschutz.html#cookies">Mehr erfahren</a></p><div><button type="button" data-a="0">Ablehnen</button><button type="button" data-a="1">Akzeptieren</button></div>';
    d.addEventListener('click',function(e){var b=e.target.closest('button'); if(!b)return; var ok=b.dataset.a==='1'; try{localStorage.setItem(K,ok?'ja':'nein')}catch(x){} d.remove(); if(ok)laden();});
    document.body.appendChild(d);
  }
  window.hpCookies=function(){try{localStorage.removeItem(K)}catch(e){} if(!document.getElementById('cb'))banner();};
  if(v==='ja')laden(); else if(v!=='nein'){ if(document.body)banner(); else document.addEventListener('DOMContentLoaded',banner);}
})();
