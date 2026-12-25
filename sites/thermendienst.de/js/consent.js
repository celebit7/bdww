/* Einwilligung + Google Ads (AW-11549929255). Google wird erst nach "Akzeptieren" geladen.
   Conversions: Anruf-Klick, WhatsApp-Klick, gesendete Anfrage/Termin (Event "td:anfrage" aus site.js). */
(function(){
  var ID='AW-11549929255', K='td_consent', v=null;
  /* 25.12.2026: Label der aktiven Aktion "Website – Anruf & WhatsApp" (wie Sani/Herdprofi). Die alten SANI-Labels gibt es im Konto nicht als aktive Aktion. */
  var CONV=ID+'/Ac3vCKnVp9kcEKfet4Mr', cv=false;
  function conv(){if(cv)return; cv=true; gtag('event','conversion',{send_to:CONV,value:1.0,currency:'EUR'});}
  try{v=localStorage.getItem(K)}catch(e){}
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments)} window.gtag=gtag;
  function laden(){
    if(window.__tdG)return; window.__tdG=1;
    gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'denied',analytics_storage:'denied'});
    var s=document.createElement('script'); s.async=1; s.src='https://www.googletagmanager.com/gtag/js?id='+ID; document.head.appendChild(s);
    gtag('js',new Date()); gtag('config',ID);
    document.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a[href]'); if(!a)return;
      var h=a.getAttribute('href')||'';
      if(h.indexOf('tel:')===0||h.indexOf('wa.me/')>-1||h.indexOf('whatsapp')>-1)conv();
    },true);
    window.addEventListener('td:anfrage',conv);
    if(/^\/danke/.test(location.pathname))conv();
  }
  function banner(){
    var d=document.createElement('div'); d.id='cb';
    d.setAttribute('role','dialog'); d.setAttribute('aria-label','Cookie-Einwilligung');
    d.style.cssText='position:fixed;left:12px;right:12px;bottom:84px;z-index:9999;max-width:560px;margin:0 auto;background:#fff;color:#1a1a1a;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.25);padding:16px;font-size:15px;line-height:1.45';
    d.innerHTML='<p style="margin:0 0 12px">Wir möchten Google Ads nutzen, um zu messen, ob Anrufe und Anfragen über unsere Werbung kommen. Dafür setzt Google Cookies. Das geschieht nur mit Ihrer Einwilligung. <a href="/datenschutz#cookies">Mehr erfahren</a></p><div style="display:flex;gap:10px"><button type="button" data-a="0" style="flex:1;padding:11px;border-radius:10px;border:1px solid #bbb;background:#fff;font:inherit;font-weight:600;cursor:pointer">Ablehnen</button><button type="button" data-a="1" style="flex:1;padding:11px;border-radius:10px;border:0;background:#ff5a1f;color:#fff;font:inherit;font-weight:600;cursor:pointer">Akzeptieren</button></div>';
    d.addEventListener('click',function(e){var b=e.target.closest('button'); if(!b)return; var ok=b.getAttribute('data-a')==='1'; try{localStorage.setItem(K,ok?'ja':'nein')}catch(x){} d.remove(); if(ok)laden();});
    document.body.appendChild(d);
  }
  window.tdCookies=function(){try{localStorage.removeItem(K)}catch(e){} if(!document.getElementById('cb'))banner();};
  if(v==='ja')laden(); else if(v!=='nein'){ if(document.body)banner(); else document.addEventListener('DOMContentLoaded',banner);}
})();
