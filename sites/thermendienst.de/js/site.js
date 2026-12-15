/* Thermendienst – alle Funktionen ohne Framework */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var TEL='tel:+493082690221',WA='https://wa.me/493075666759';
/* Daten einmal laden */
var FCP=null;var fcData=function(){return FCP||(FCP=fetch('/js/fehlercodes.json').then(function(r){return r.json()}).then(function(j){return j.brands}))};
var fcSlug=function(t){return String(t).toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};

/* Menü */
var mb=$('.menu'),dr=$('#drawer');if(mb&&dr){var tog=function(o){if(o){dr.hidden=false;requestAnimationFrame(function(){dr.classList.add('open')});document.body.style.overflow='hidden';$('.dr-x',dr).focus()}else{dr.classList.remove('open');document.body.style.overflow='';setTimeout(function(){dr.hidden=true},250);mb.focus()}mb.setAttribute('aria-expanded',o)};
  mb.addEventListener('click',function(){tog(true)});$('.dr-x',dr).addEventListener('click',function(){tog(false)});dr.addEventListener('click',function(e){if(e.target===dr)tog(false)});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!dr.hidden)tog(false)})}

/* Google-Bewertungen: erst anzeigen, wenn echte Werte eingetragen sind (js/site.js, GOOGLE) */
var GOOGLE={rating:'',count:'',url:''};
var rv=$('.reviews');if(rv&&GOOGLE.rating&&GOOGLE.count){rv.classList.add('on');$('[data-g=rating]',rv).textContent=GOOGLE.rating;$('[data-g=count]',rv).textContent=GOOGLE.count;$('a',rv).href=GOOGLE.url}

/* Formular senden (Anfrage, Termin, Abo, Kündigung) */
function send(form,extra,done){
  var fd=new FormData(form);if(extra)for(var k in extra)fd.set(k,extra[k]);
  var out=$('.msg',form)||form.appendChild(Object.assign(document.createElement('div'),{className:'msg'}));
  var btn=$('button[type=submit]',form);if(btn){btn.disabled=true;btn.dataset.t=btn.textContent;btn.textContent='Wird gesendet …'}
  fetch(form.getAttribute('action')||'/api/anfrage.php',{method:'POST',body:fd,headers:{'Accept':'application/json'}})
  .then(function(r){return r.json()}).then(function(j){
    if(!j.ok)throw new Error(j.error||'Fehler');
    out.className='msg ok';
    var th=form.querySelector('[name=thema]');if(!(th&&/K\u00fcndigung/.test(th.value)))try{window.dispatchEvent(new CustomEvent('td:anfrage'))}catch(x){}
    out.innerHTML=done?done(j):('Danke! Wir melden uns schnellstmöglich.'+(j.code?'<br>Ihr Auftragscode: <span class="code">'+esc(j.code)+'</span><br><a href="/status?code='+esc(j.code)+'">Status live verfolgen</a>':''));
    form.reset();
  }).catch(function(e){out.className='msg err';out.innerHTML='Das hat nicht geklappt ('+esc(e.message)+'). Bitte rufen Sie an: <a href="'+TEL+'">030 8269 0221</a>'})
  .finally(function(){if(btn){btn.disabled=false;btn.textContent=btn.dataset.t}});
}
$$('form[data-send]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();send(f)})});

/* Preisrechner */
var CALC={
 dev:[['therme','Gastherme'],['dle','Durchlauferhitzer'],['boiler','Boiler'],['heizung','Heizung'],['ofen','Ofen / Nachtspeicher']],
 iss:{
  therme:[['stoer','Störung / kein Warmwasser','not'],['wart','Wartung','tw'],['neu','Neue Therme','ang']],
  dle:[['tausch','Austauschen','dle'],['defekt','Defekt / Sicherung fliegt','not']],
  boiler:[['kalk','Entkalken','bk'],['tausch','Neuer Boiler','bt'],['defekt','Heizt nicht / tropft','not']],
  heizung:[['kalt','Heizung kalt / Störung','not'],['wart','Wartung','tw'],['hk','Heizkörper / Thermostat','not']],
  ofen:[['rep','Reparatur','of'],['neu','Austausch','ang']]
 },
 when:[['jetzt','Notfall, jetzt'],['woche','Diese Woche'],['egal','Wann es passt']],
 P:{
  not:['ab','149 €','An- und Abfahrt wie Arbeitszeit. Mo–Fr ab 18 Uhr +50 %, Wochenende und Feiertage +100 %.'],
  tw:['ab','189 €','Reinigung, Einstellung, Abgasmessung und Wartungsprotokoll. Material nur bei Bedarf, Preis immer vorab.'],
  dle:['ab','380 €','Montage und Prüfung am vorhandenen Anschluss, bis 60 Min. Arbeitszeit. Gerät extra, An- und Abfahrt wie Arbeitszeit. Gesamtpreis vor Arbeitsbeginn.'],
  bk:['ab','250 €','Reinigen, Anode und Sicherheitsventil prüfen.'],
  bt:['ab','700 €','Nur Montage, Gerät extra. Das Gerät richtet sich nach Größe, Sie bekommen vorher ein Angebot.'],
  of:['ab','399 €','Preis auf Anfrage, je nach Modell. Gesamtpreis vor Arbeitsbeginn.'],
  ang:['Angebot','0 €','Besichtigung und schriftliches Angebot sind kostenlos.']
 }
};
var calc=$('#calc');
if(calc){
  var st={dev:null,iss:null,when:null};
  var row=function(id,list,key){var w=$('#'+id,calc);w.innerHTML=list.map(function(o){return '<button type="button" class="opt" aria-pressed="false" data-v="'+o[0]+'">'+o[1]+'</button>'}).join('');
    $$('.opt',w).forEach(function(b){b.addEventListener('click',function(){st[key]=b.dataset.v;$$('.opt',w).forEach(function(x){x.setAttribute('aria-pressed',x===b)});if(key==='dev'){st.iss=null;row('c-iss',CALC.iss[st.dev],'iss');$('#s-iss',calc).hidden=false}upd()})})};
  var upd=function(){
    var r=$('.result',calc);
    if(!st.dev||!st.iss){r.hidden=true;return}
    var it=CALC.iss[st.dev].filter(function(x){return x[0]===st.iss})[0];if(!it){r.hidden=true;return}
    var p=CALC.P[it[2]];r.hidden=false;
    $('.price',r).innerHTML='<small>'+p[0]+'</small>'+p[1];
    var hint=p[2];if(st.when==='jetzt'&&it[2]!=='not'&&it[2]!=='ang')hint+=' Im Notdienst kommen Zuschläge dazu: Mo–Fr ab 18 Uhr +50 %, Wochenende und Feiertage +100 %.';
    $('p',r).textContent=hint+' Alle Preise inkl. 19 % MwSt.';
    var thema=CALC.dev.filter(function(d){return d[0]===st.dev})[0][1]+': '+it[1];
    $('.go-termin',r).href='/termin?thema='+encodeURIComponent(thema);
    $('.go-call',r).style.display=st.when==='jetzt'?'':'none';$('.go-termin',r).style.display=st.when==='jetzt'?'none':'';
  };
  row('c-dev',CALC.dev,'dev');row('c-when',CALC.when,'when');$('#s-iss',calc).hidden=true;
}

/* Fehlercode-Finder */

var fc=$('#fc');
var NE=function(h){return Array.isArray(h)?{bedeutung:h[0],kunde:h[1],gas:h[2],ursachen:[],loesung:''}:h};
if(fc){
  var bs=$('#fc-brand',fc),ss=$('#fc-serie',fc),cs=$('#fc-code',fc),o=$('.fc-res',fc),D=null,norm=function(x){return String(x).replace(/[\s.]/g,'').toUpperCase()};
  var fill=function(){var b=D[bs.value]||{};ss.innerHTML='<option value="">Alle Serien</option>'+(b.series||[]).map(function(x){return '<option>'+esc(x)+'</option>'}).join('');
    var ks=Object.keys(b.codes||{});cs.innerHTML='<option value="">Code wählen ('+ks.length+')</option>'+ks.map(function(c){return '<option value="'+esc(c)+'">'+esc(c)+' – '+esc(NE(b.codes[c]).bedeutung)+'</option>'}).join('');
    $('.fc-where',fc).textContent=b.where||'';o.hidden=true};
  var show=function(c){var b=D[bs.value];if(!b||!c){o.hidden=true;return}var key=Object.keys(b.codes).filter(function(k){return norm(k)===norm(c)})[0];var h=key&&NE(b.codes[key]);o.hidden=false;
    var send='<a class="btn btn-fire" href="#fc-anfrage" data-take>Mit diesem Code an Meister senden</a><a class="btn btn-line" href="'+TEL+'">Anrufen</a>';
    o.innerHTML=h?'<div class="lcd" aria-hidden="true"><span>'+esc(key)+'</span></div><h3>'+esc(bs.value)+' '+esc(key)+': '+esc(h.bedeutung)+'</h3><p><b>Selbst prüfen:</b> '+esc(h.kunde)+'</p>'+((h.ursachen&&h.ursachen.length)?'<p><b>Mögliche Ursachen:</b> '+h.ursachen.map(esc).join(', ')+'</p>':'')+(h.gas?'<p class="warn">Bei Gasgeruch: nichts schalten, Fenster auf, Haus verlassen, 112 rufen.</p>':'')+'<div class="btns">'+send+'</div>'
      :'<h3>Code '+esc(c)+' ist hier nicht gelistet</h3><p>Senden Sie uns Marke, Serie und Code. Ein Meister sagt Ihnen kostenlos, was los ist.</p><div class="btns">'+send+'</div>';
    var t=$('[data-take]',o);t.addEventListener('click',function(){var f=$('form[data-fc]');if(!f)return;$('[name=marke]',f).value=bs.value;$('[name=fehlercode]',f).value=key||c;$('[name=modell]',f).value=ss.value||''})};
  fetch('/js/fehlercodes.json').then(function(r){return r.json()}).then(function(j){D=j.brands;bs.innerHTML=Object.keys(D).map(function(b){return '<option>'+esc(b)+'</option>'}).join('');
    var q=new URLSearchParams(location.search);if(q.get('marke')&&D[q.get('marke')])bs.value=q.get('marke');fill();if(q.get('code')){cs.value=q.get('code');show(q.get('code'))}});
  bs.addEventListener('change',fill);cs.addEventListener('change',function(){show(cs.value)});
  var ci=$('#fc-type',fc);ci.addEventListener('input',function(){if(this.value.length>=1)show(this.value)});
  fc.addEventListener('submit',function(e){e.preventDefault();show(ci.value||cs.value)});
}
/* Fehlercode-Formular: auch per WhatsApp */
$$('form[data-fc]').forEach(function(f){var w=$('.fc-wa',f);if(w)w.addEventListener('click',function(e){e.preventDefault();var v=function(n){var x=$('[name='+n+']',f);return x?x.value:''};
  location.href=WA+'?text='+encodeURIComponent('Fehlercode-Anfrage\nMarke: '+v('marke')+'\nSerie/Modell: '+v('modell')+'\nFehlercode: '+v('fehlercode')+'\nPLZ: '+v('plz')+'\nName: '+v('name')+(v('nachricht')?'\n'+v('nachricht'):''))})});

/* Einblenden beim Scrollen */
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});
  $$('main .band .wrap>*,main .card,main .tool,main .steps>div,main details,main .codes li,main .areas a,.ph-head .wrap>div').forEach(function(el,i){el.classList.add('rv');el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});
}

/* Termin buchen */
var tb=$('#termin');
if(tb){
  var q=new URLSearchParams(location.search);if(q.get('thema'))$('[name=nachricht]',tb).value=q.get('thema');
  var WD=['So','Mo','Di','Mi','Do','Fr','Sa'],MO=['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'];
  var d=new Date(),days=[];d.setDate(d.getDate()+1);
  while(days.length<12){if(d.getDay()!==0)days.push(new Date(d));d.setDate(d.getDate()+1)}
  var sel={tag:'',slot:''};
  $('.days',tb).innerHTML=days.map(function(x){var iso=x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2);return '<button type="button" class="day" aria-pressed="false" data-v="'+WD[x.getDay()]+' '+x.getDate()+'. '+MO[x.getMonth()]+' ('+iso+')">'+WD[x.getDay()]+'<b>'+x.getDate()+'</b>'+MO[x.getMonth()]+'</button>'}).join('');
  $('.slots',tb).innerHTML=['08–10','10–12','12–14','14–16','16–18'].map(function(s){return '<button type="button" class="slot" aria-pressed="false" data-v="'+s+' Uhr">'+s+'</button>'}).join('');
  $$('.day,.slot',tb).forEach(function(b){b.addEventListener('click',function(){var k=b.classList.contains('day')?'tag':'slot';sel[k]=b.dataset.v;$$('.'+(k==='tag'?'day':'slot'),tb).forEach(function(x){x.setAttribute('aria-pressed',x===b)})})});
  tb.addEventListener('submit',function(e){e.preventDefault();var o=$('.msg',tb);
    if(!sel.tag||!sel.slot){o.className='msg err';o.textContent='Bitte Tag und Zeitfenster wählen.';return}
    send(tb,{termin:sel.tag+', '+sel.slot,thema:'Termin online'},function(j){return 'Termin angefragt: '+esc(sel.tag)+', '+esc(sel.slot)+'. Wir bestätigen telefonisch.<br>Ihr Auftragscode: <span class="code">'+esc(j.code||'')+'</span><br><a href="/status?code='+esc(j.code||'')+'">Status live verfolgen</a>'});
  });
}

/* Live-Status */
var sf=$('#status');
if(sf){
  var STEPS=[['eingegangen','Anfrage eingegangen'],['eingeplant','Termin eingeplant'],['unterwegs','Monteur unterwegs'],['vor_ort','Monteur vor Ort'],['erledigt','Erledigt, Bericht folgt']];
  var timer=null;
  var load=function(code){
    fetch('/api/status.php?code='+encodeURIComponent(code),{headers:{Accept:'application/json'}}).then(function(r){return r.json()}).then(function(j){
      var o=$('.st-out');o.hidden=false;
      if(!j.ok){o.innerHTML='<p class="msg err">Code nicht gefunden. Bitte prüfen oder anrufen: <a href="'+TEL+'">030 8269 0221</a></p>';return}
      var i=STEPS.map(function(s){return s[0]}).indexOf(j.status);
      o.innerHTML='<h3>Auftrag '+esc(j.code)+(j.thema?' · '+esc(j.thema):'')+'</h3>'+(j.termin?'<p>Termin: '+esc(j.termin)+'</p>':'')+(j.monteur?'<p>Monteur: '+esc(j.monteur)+(j.eta?' · Ankunft ca. '+esc(j.eta):'')+'</p>':'')
        +'<ol class="track">'+STEPS.map(function(s,k){return '<li class="'+(k<i?'done':k===i?'done now':'')+'"><span>'+s[1]+'</span></li>'}).join('')+'</ol><p style="color:var(--mut);font-size:14px">Aktualisiert sich alle 30 Sekunden.</p>';
    }).catch(function(){});
  };
  sf.addEventListener('submit',function(e){e.preventDefault();var c=$('[name=code]',sf).value.trim().toUpperCase();if(!c)return;history.replaceState(null,'','?code='+c);load(c);clearInterval(timer);timer=setInterval(function(){load(c)},30000)});
  var c0=new URLSearchParams(location.search).get('code');if(c0){$('[name=code]',sf).value=c0;sf.dispatchEvent(new Event('submit'))}
}

/* Wartungs-Abo: Tarif wählen */
$$('[data-plan]').forEach(function(b){b.addEventListener('click',function(){var f=$('#abo-form');$('[name=tarif]',f).value=b.dataset.plan;f.hidden=false;f.scrollIntoView({behavior:'smooth',block:'start'});$('[name=name]',f).focus({preventScroll:true})})});

/* Monteur-Bereich */
var mp=$('#monteur');
if(mp){
  var key='';var api=function(body){body.key=key;return fetch('/api/monteur.php',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)}).then(function(r){return r.json()})};
  var OPTS=['eingegangen','eingeplant','unterwegs','vor_ort','erledigt'];
  var list=function(){api({action:'list'}).then(function(j){var o=$('#m-list');if(!j.ok){o.innerHTML='<p class="msg err">'+esc(j.error||'Kein Zugriff')+'</p>';return}
    $('#m-login').hidden=true;$('#m-app').hidden=false;
    o.innerHTML=j.items.map(function(a){return '<div class="bill" style="margin-bottom:12px"><b class="code" style="font-size:20px">'+esc(a.code)+'</b> · '+esc(a.name)+' · <a href="tel:'+esc(a.telefon)+'">'+esc(a.telefon)+'</a> · '+esc(a.plz)+'<br>'+esc(a.thema)+(a.termin?' · '+esc(a.termin):'')+'<form class="f" data-code="'+esc(a.code)+'" style="margin-top:10px"><label>Status<select name="status">'+OPTS.map(function(s){return '<option'+(s===a.status?' selected':'')+'>'+s+'</option>'}).join('')+'</select></label><label>Monteur<input name="monteur" value="'+esc(a.monteur||'')+'"></label><label>Ankunft ca.<input name="eta" value="'+esc(a.eta||'')+'" placeholder="14:30"></label><label>Notiz<input name="notiz" value="'+esc(a.notiz||'')+'"></label><button class="btn btn-fire full" type="submit">Speichern</button></form></div>'}).join('')||'<p>Keine offenen Aufträge.</p>';
    $$('form[data-code]',o).forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var b={action:'update',code:f.dataset.code};new FormData(f).forEach(function(v,k){b[k]=v});api(b).then(function(){list()})})});
  })};
  $('#m-login').addEventListener('submit',function(e){e.preventDefault();key=$('[name=key]',this).value;list()});
  $('#m-new').addEventListener('submit',function(e){e.preventDefault();var b={action:'create'};new FormData(this).forEach(function(v,k){b[k]=v});var f=this;api(b).then(function(j){if(j.ok){f.reset();list()}})});
}
/* Fehlercode-Feld im Footer */
(function(){var f=$('#fcf');if(!f)return;var b=$('#fcf-b',f),s=$('#fcf-s',f),c=$('#fcf-c',f),l=$('#fcf-l',f),r=$('.ff-r',f),w=$('#fcf-w',f),D=null,
  N=function(x){return String(x).replace(/[\s.\-]/g,'').toUpperCase()},
  H=function(h){return Array.isArray(h)?{bedeutung:h[0]}:h},
  fill=function(){var x=D&&D[b.value]||{};s.innerHTML='<option value="">Alle Serien</option>'+(x.series||[]).map(function(v){return '<option>'+esc(v)+'</option>'}).join('');
    l.innerHTML=Object.keys(x.codes||{}).map(function(k){return '<option value="'+esc(k)+'">'+esc(H(x.codes[k]).bedeutung)+'</option>'}).join('');look()},
  look=function(){var x=D&&D[b.value];if(!x||!c.value){r.textContent=x&&x.where?x.where:'Marke wählen, Code eintippen, Bedeutung sehen. Oder direkt per WhatsApp senden.';return null}
    var k=Object.keys(x.codes).filter(function(y){return N(y)===N(c.value)})[0];
    if(k){r.innerHTML='<span class="lcd sm"><span>'+esc(k)+'</span></span> <b>'+esc(H(x.codes[k]).bedeutung)+'</b> <a href="/fehlercode?marke='+encodeURIComponent(b.value)+'&code='+encodeURIComponent(k)+'">Mehr dazu</a>';return k}
    r.innerHTML='Code '+esc(c.value)+' ist noch nicht gelistet. Senden Sie ihn per WhatsApp, ein Meister schaut kostenlos drauf. Oder: <a href="/termin">Monteur beauftragen</a>';return null};
  var load=function(){if(D)return;fcData().then(function(j){D=j;var v=b.value;
    b.innerHTML='<option value="">Marke</option>'+Object.keys(D).map(function(k){return '<option>'+esc(k)+'</option>'}).join('')+'<option>Andere</option><option value="?">Weiß ich nicht</option>';b.value=v;fill()})};b.addEventListener('focus',load);
  var dunno=function(){r.innerHTML='<b>Kein Problem.</b> Wollen Sie einen Monteur beauftragen? <span class="ff-x"><a class="btn btn-fire" href="/termin">Ja, Monteur beauftragen</a><a class="btn btn-line" href="'+TEL+'">Anrufen</a></span>'};
  $('#fcf-x',f).addEventListener('click',dunno);
  b.addEventListener('change',function(){if(b.value==='?'){dunno();return}fill()});c.addEventListener('input',look);
  f.addEventListener('submit',function(e){e.preventDefault();if(!D){load();return}var k=look();if(k)location.href='/fehlercode?marke='+encodeURIComponent(b.value)+'&code='+encodeURIComponent(k)});
  w.addEventListener('click',function(e){e.preventDefault();location.href=WA+'?text='+encodeURIComponent('Fehlercode-Anfrage\nGerät/Marke: '+(b.value||'-')+'\nSerie: '+(s.value||'-')+'\nFehlercode: '+(c.value||'-')+'\n(Foto vom Display folgt)')});
  if('IntersectionObserver' in window){var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){load();o.disconnect()}});o.observe(f)}
})();
/* Suchfeld Fehlercode */
$$('form[data-fcs]').forEach(function(f){var q=$('input',f),L=$('.fcs-list',f),IX=null,sel=-1,hits=[],
  N=function(x){return String(x).replace(/[\s.\-]/g,'').toUpperCase()},
  AL={vaillant:'Vaillant',junkers:'Junkers / Bosch',bosch:'Junkers / Bosch',viessmann:'Viessmann',buderus:'Buderus',wolf:'Wolf','brötje':'Brötje',broetje:'Brötje',remeha:'Remeha',stiebel:'Stiebel Eltron',aeg:'AEG',clage:'Clage'},
  build=function(D){IX=[];Object.keys(D).forEach(function(b){Object.keys(D[b].codes||{}).forEach(function(k){var h=D[b].codes[k];IX.push({b:b,k:k,n:N(k),u:h.u,m:Array.isArray(h)?h[0]:h.bedeutung})})})},
  url=function(h){return h.u?'/'+h.u:'/fehlercode-'+fcSlug(h.b.split(' ')[0])+'-'+fcSlug(h.k)},
  run=function(){var v=q.value.trim().toLowerCase();if(!IX||!v){L.hidden=true;q.setAttribute('aria-expanded','false');return}
    var br=null,rest=[];v.split(/\s+/).forEach(function(t){var m=Object.keys(AL).filter(function(a){return a.indexOf(t)===0&&t.length>=3})[0];if(m&&!br)br=AL[m];else rest.push(t)});
    var c=N(rest.join('')),w=rest.join(' ');
    hits=IX.filter(function(h){return (!br||h.b===br)&&(!c||h.n.indexOf(c)===0||(w.length>3&&h.m.toLowerCase().indexOf(w)>=0))}).sort(function(a,b){return (a.n===c?0:1)-(b.n===c?0:1)||a.n.length-b.n.length}).slice(0,7);sel=-1;
    L.innerHTML=hits.length?hits.map(function(h,i){return '<li role="option" id="fcs-o'+i+'"><a href="'+url(h)+'"><span class="lcd xs"><span>'+esc(h.k)+'</span></span><span><b>'+esc(h.b)+' '+esc(h.k)+'</b><small>'+esc(h.m)+'</small></span></a></li>'}).join('')
      :'<li class="none"><b>Nichts gefunden.</b> Senden Sie uns den Code, ein Meister schaut kostenlos drauf.<span><a class="btn btn-wa" href="'+WA+'?text='+encodeURIComponent('Fehlercode: '+q.value)+'">Per WhatsApp senden</a><a class="btn btn-line" href="/termin">Monteur beauftragen</a></span></li>';
    L.hidden=false;q.setAttribute('aria-expanded','true')},
  mark=function(){$$('li',L).forEach(function(li,i){li.classList.toggle('on',i===sel)});q.setAttribute('aria-activedescendant',sel>=0?'fcs-o'+sel:'')};
  q.addEventListener('focus',function(){fcData().then(function(D){if(!IX){build(D);run()}})});
  q.addEventListener('input',function(){if(IX)run();else fcData().then(function(D){build(D);run()})});
  q.addEventListener('keydown',function(e){if(L.hidden||!hits.length)return;if(e.key==='ArrowDown'){sel=Math.min(sel+1,hits.length-1);mark();e.preventDefault()}else if(e.key==='ArrowUp'){sel=Math.max(sel-1,0);mark();e.preventDefault()}else if(e.key==='Escape'){L.hidden=true}});
  f.addEventListener('submit',function(e){e.preventDefault();var h=hits[sel>=0?sel:0];if(h)location.href=url(h);else run()});
  $$('[data-q]',f).forEach(function(b){b.addEventListener('click',function(){q.value=b.dataset.q;q.focus();fcData().then(function(D){if(!IX)build(D);run()})})});
  document.addEventListener('click',function(e){if(!f.contains(e.target))L.hidden=true});
});

/* Leistungskarten: Loop-Video nur auf großen Bildschirmen, nur sichtbar */
(function(){var vs=document.querySelectorAll('.card video[data-src]');if(!vs.length)return
var c=navigator.connection;if(matchMedia('(prefers-reduced-motion: reduce)').matches||(c&&c.saveData)||!('IntersectionObserver' in window))return
function ld(v){if(!v.src){v.src=v.dataset.src;v.preload='auto'}}
function go(v){ld(v);var p=v.play();if(p)p.then(function(){v.classList.add('on')}).catch(function(){})}
function st(v){v.classList.remove('on');setTimeout(function(){if(!v.classList.contains('on'))v.pause()},400)}
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 var pre=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){ld(e.target);pre.unobserve(e.target)}})},{rootMargin:'200px'});
 vs.forEach(function(v){pre.observe(v);var k=v.closest('.card');k.addEventListener('mouseenter',function(){go(v)});k.addEventListener('mouseleave',function(){st(v)});k.addEventListener('focus',function(){go(v)});k.addEventListener('blur',function(){st(v)})})
}else{
 var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.intersectionRatio>=.6)go(v);else if(v.src)st(v)})},{threshold:[0,.6,1]});
 vs.forEach(function(v){io.observe(v)})
}})();
(function(){var v=document.querySelector('.jav video[data-src]');if(!v||!('IntersectionObserver' in window))return
var c=navigator.connection;if(matchMedia('(prefers-reduced-motion: reduce)').matches||(c&&c.saveData))return
new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;var p=v.play();if(p)p.then(function(){v.classList.add('on')}).catch(function(){})}else if(v.src)v.pause()})},{rootMargin:'100px'}).observe(v)})();
})();

/* Aktion: Countdown bis Ende, danach automatisch ausblenden */
(function(){var els=document.querySelectorAll('[data-end]');if(!els.length)return;
function fmt(ms){var s=Math.floor(ms/1000),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),x=s%60;function z(n){return(n<10?'0':'')+n}
return(d>0?d+(d===1?' Tag ':' Tage '):'')+z(h)+':'+z(m)+':'+z(x)}
function tick(){var now=Date.now(),live=false;els.forEach(function(el){var end=Date.parse(el.getAttribute('data-end')),left=end-now;
if(left>0){live=true;el.hidden=false;el.querySelectorAll('[data-cd]').forEach(function(b){b.textContent=fmt(left)})}else{el.hidden=true}});
if(!live)clearInterval(t)}
var t=setInterval(tick,1000);tick();})();
