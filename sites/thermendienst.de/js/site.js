/* Hauptstadt Thermendienst – alle Funktionen ohne Framework */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var TEL='tel:+493025559736',WA='https://wa.me/493075666759';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};

/* Menü */
var mb=$('.menu');if(mb)mb.addEventListener('click',function(){var n=$('.nav');var o=n.classList.toggle('open');mb.setAttribute('aria-expanded',o)});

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
    out.innerHTML=done?done(j):('Danke! Wir melden uns schnellstmöglich.'+(j.code?'<br>Ihr Auftragscode: <span class="code">'+esc(j.code)+'</span><br><a href="/status?code='+esc(j.code)+'">Status live verfolgen</a>':''));
    form.reset();
  }).catch(function(e){out.className='msg err';out.innerHTML='Das hat nicht geklappt ('+esc(e.message)+'). Bitte rufen Sie an: <a href="'+TEL+'">030 2555 9736</a>'})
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
  tw:['ab','129 €','Reinigung, Einstellung, Abgasmessung und Wartungsprotokoll.'],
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
var FC={
 'Vaillant':{'F22':['Wassermangel, Anlagendruck zu niedrig','Druck am Manometer prüfen (Soll 1,2–2 bar). Nachfüllen nur, wenn Sie wissen wie.',0],'F28':['Keine Zündung beim Start','Ist der Gashahn offen? Einmal entstören. Kommt der Fehler wieder: Fachbetrieb.',1],'F29':['Flamme geht im Betrieb aus','Gashahn und Gaszähler prüfen. Nicht mehrfach entstören.',1],'F75':['Pumpe oder Drucksensor meldet keinen Druckanstieg','Druck prüfen, Heizung entlüften. Danach Fachbetrieb.',0],'F00':['Vorlauf-Temperaturfühler unterbrochen','Fühler oder Kabel defekt. Fachbetrieb nötig.',0],'F61':['Gasventil-Ansteuerung gestört','Bitte nicht selbst öffnen. Fachbetrieb nötig.',1]},
 'Junkers Bosch':{'EA':['Keine Flamme erkannt','Gashahn prüfen, einmal entstören. Wiederholt: Fachbetrieb.',1],'E9':['Überhitzungsschutz ausgelöst','Druck zu niedrig oder Pumpe hängt. Fachbetrieb.',0],'CE':['Anlagendruck zu niedrig','Wasser nachfüllen auf 1,2–2 bar.',0],'C6':['Gebläse oder Luftdruckwächter','Abgasweg oder Gebläse prüfen lassen.',1],'A7':['Warmwasser-Fühler defekt','Fühler tauschen. Fachbetrieb.',0]},
 'Viessmann':{'F4':['Kein Flammensignal','Gashahn prüfen, einmal entstören. Wiederholt: Fachbetrieb.',1],'F2':['Brenner zu heiß, Sicherheitsabschaltung','Nicht wiederholt entstören. Fachbetrieb.',1],'F9':['Gebläsedrehzahl zu niedrig','Gebläse prüfen lassen.',0]},
 'Buderus':{'6A':['Keine Flammenbildung','Gashahn prüfen, einmal entstören. Wiederholt: Fachbetrieb.',1],'4C':['Sicherheits-Temperaturbegrenzer ausgelöst','Druck und Pumpe prüfen lassen.',0]},
 'Wolf':{'4':['Keine Flammenbildung','Gashahn prüfen, einmal entstören. Wiederholt: Fachbetrieb.',1],'11':['Flammenvortäuschung','Elektronik oder Flammenüberwachung defekt. Fachbetrieb.',1]}
};
var fc=$('#fc');
if(fc){
  var bs=$('#fc-brand',fc);bs.innerHTML=Object.keys(FC).map(function(b){return '<option>'+b+'</option>'}).join('');
  var go=function(e){if(e)e.preventDefault();var b=bs.value,c=$('#fc-code',fc).value.replace(/[\s.]/g,'').toUpperCase();var o=$('.fc-res',fc);if(!c){o.hidden=true;return}
    var h=FC[b][c];o.hidden=false;
    o.innerHTML=h?'<h3>'+esc(b)+' '+esc(c)+': '+esc(h[0])+'</h3><p>'+esc(h[1])+'</p>'+(h[2]?'<p class="warn">Bei Gasgeruch: nichts schalten, Fenster auf, Haus verlassen, 112 rufen.</p>':'')+'<div class="btns"><a class="btn btn-fire" href="'+TEL+'">Jetzt anrufen</a><a class="btn btn-line" href="/termin?thema='+encodeURIComponent('Fehlercode '+b+' '+c)+'">Termin buchen</a></div>'
      :'<h3>Code '+esc(c)+' kennen wir hier noch nicht</h3><p>Schicken Sie uns ein Foto vom Display und vom Typenschild. Wir sagen Ihnen kostenlos, was los ist.</p><div class="btns"><a class="btn btn-wa" href="'+WA+'?text='+encodeURIComponent('Fehlercode '+b+' '+c)+'">Foto per WhatsApp</a><a class="btn btn-line" href="'+TEL+'">Anrufen</a></div>';
  };
  fc.addEventListener('submit',go);$('#fc-code',fc).addEventListener('input',function(){if(this.value.length>=2)go()});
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
      if(!j.ok){o.innerHTML='<p class="msg err">Code nicht gefunden. Bitte prüfen oder anrufen: <a href="'+TEL+'">030 2555 9736</a></p>';return}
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
})();
