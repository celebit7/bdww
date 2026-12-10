{
/* ---------- W\u00f6rter & Regeln (gemeinsam f\u00fcr beide Modi) ---------- */
const WORDS={
 'Essen & Trinken':[['D\u00f6ner','Spie\u00df'],['Baklava','Pistazie'],['Lahmacun','D\u00fcnn'],['Ayran','Salzig'],['Falafel','Kichererbse'],['Simit','Sesam'],['\u00c7ay','Tulpenglas'],['K\u00fcnefe','F\u00e4den'],['Pizza','Ofen'],['Pommes','Frittiert'],['Sushi','St\u00e4bchen'],['Eis','Waffel']],
 'Berlin':[['Brandenburger Tor','Quadriga'],['Fernsehturm','Kugel'],['U-Bahn','Tunnel'],['Spree','Fluss'],['Currywurst','So\u00dfe'],['Sp\u00e4ti','Nachts'],['Kudamm','Schaufenster'],['Tempelhofer Feld','Rollbahn'],['Reichstag','Kuppel'],['Mauerpark','Karaoke'],['Berghain','T\u00fcrsteher'],['Zoo','Panda']],
 'Berufe':[['Elektriker','Kabel'],['Klempner','Rohr'],['Pilot','Cockpit'],['B\u00e4cker','Mehl'],['Friseur','Schere'],['Zahnarzt','Bohrer'],['Polizist','Uniform'],['Koch','Pfanne'],['Lehrer','Tafel'],['Feuerwehr','Leiter'],['Taxifahrer','Taxameter'],['G\u00e4rtner','Hecke']],
 'Tiere':[['Katze','Schnurren'],['Hund','Leine'],['Elefant','R\u00fcssel'],['Pinguin','Frack'],['Giraffe','Hals'],['L\u00f6we','M\u00e4hne'],['Ratte','Kanal'],['Biene','Honig'],['Hai','Flosse'],['Papagei','Nachplappern'],['Schildkr\u00f6te','Panzer'],['Kamel','H\u00f6cker']],
 'Zuhause':[['K\u00fchlschrank','Kalt'],['Waschmaschine','Schleudern'],['Sofa','Kissen'],['Steckdose','Strom'],['Herd','Kochplatte'],['Heizung','Thermostat'],['Spiegel','Reflexion'],['Wecker','Klingeln'],['Badewanne','Schaum'],['Staubsauger','Beutel'],['Fernbedienung','Batterie'],['Kerze','Docht']],
 'Sport & Freizeit':[['Fu\u00dfball','Abseits'],['Schwimmen','Bahn'],['Schach','Matt'],['Boxen','Handschuh'],['Kino','Popcorn'],['Konzert','B\u00fchne'],['Bowling','Strike'],['Angeln','K\u00f6der'],['Fitnessstudio','Hanteln'],['Tischtennis','Netz'],['Ski','Piste'],['Zelten','Schlafsack']],
 'Urlaub':[['Strand','Sand'],['Flughafen','Gate'],['Hotel','Rezeption'],['Koffer','Rollen'],['Istanbul','Bosporus'],['Kreuzfahrt','Deck'],['Sonnencreme','Lichtschutz'],['Reisepass','Stempel'],['W\u00fcste','D\u00fcne'],['Berge','Gipfel'],['Freizeitpark','Achterbahn'],['Souvenir','Magnet']]
};
const PUNS=['Handklatscher','Ein L\u00f6ffel Rohzucker','St\u00fcck Zitrone pur','L\u00f6ffel scharfe So\u00dfe','An Pomeloschale kauen','10 Liegest\u00fctze'];
const TALK=[[60,'1 Min'],[120,'2 Min'],[180,'3 Min'],[300,'5 Min']];
const HINT=[['leicht','Leicht','1 echtes Hinweiswort'],['mittel','Mittel','Nur ein Spielername'],['schwer','Schwer','Hinweis zu 40 % gef\u00e4lscht'],['ultra','Ultra schwer','70 % gef\u00e4lscht, 10 % echt, sonst nichts'],['aus','Aus','Gar nichts']];
const CFG=window.SM_CONFIG||{};
const ONLINE_REAL=!!(CFG.supabaseUrl&&CFG.supabaseAnonKey);
/* Kopfzeilen f\u00fcr Supabase: neuer \u00f6ffentlicher Schl\u00fcssel (sb_publishable_\u2026) nur als apikey, alter anon-JWT zus\u00e4tzlich als Bearer */
const sbH=()=>{const k=CFG.supabaseAnonKey||'';if(!k)return {};return /^eyJ/.test(k)?{apikey:k,Authorization:'Bearer '+k}:{apikey:k};};
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=n=>Math.floor(Math.random()*n);
const pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const norm=s=>String(s).toLowerCase().replace(/\u00df/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u0131/g,'i').replace(/[^a-z0-9]/g,'');
function lev(a,b){const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length];}
const same=(g,w)=>{const a=norm(g),b=norm(w);return !!a&&(a===b||(b.length>5&&lev(a,b)<=1));};
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}},del(k){try{localStorage.removeItem(k);}catch(e){}}};
const NATIVE=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
/* Testmodus (Tabs im selben Browser): Gruppen-Sicherung je Tab, echter Betrieb: dauerhaft auf dem Ger\u00e4t */
const gs=(()=>{const st=()=>!ONLINE_REAL&&!NATIVE?sessionStorage:localStorage;return {get(k,d){try{const v=st().getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{st().setItem(k,JSON.stringify(v));}catch(e){}},del(k){try{st().removeItem(k);}catch(e){}}};})();
/* Ger\u00e4te-ID: zuf\u00e4llig, bleibt auf dem Ger\u00e4t. Dient nur zum Blockieren und f\u00fcr Meldungen. */
const AVS=[["h01-witzbold","Witzbold"],["h02-knolle","Knolle"],["h03-brocken","Brocken"],["h04-spargel","Spargel"],["h05-sportskanone","Sportskanone"],["h06-chef","Chef"],["h07-irre","Die Irre"],["h08-arrogante","Die Arrogante"],["h09-naivchen","Naivchen"],["h10-oma","Oma Power"],["h11-zocker","Zocker"],["h12-osmane","Osmane"],["h13-kurde","Kurde"],["h14-deutscher","Deutscher"],["h15-araber","Araber"],["h16-amerikaner","Amerikaner"],["h17-pakistaner","Pakistaner"],["h18-perser","Perser"],["h19-italiener","Italiener"],["h20-spion","Spion"],["h21-suesse-spionin","S\u00fc\u00dfe Spionin"],["h22-suesser-spion","S\u00fc\u00dfer Spion"],["h23-huebsche-spionin","H\u00fcbsche Spionin"],["h24-geheimagent","Geheimagent"],["h25-spionin","Spionin"],["h26-tarnspion","Tarn-Spion"],["h27-verkleidung","Verkleidungs-Spion"],["h28-gena","Gena Konakli"],["h29-katzenfrau","Katzenfrau"],["h30-kaynana","Kaynana Kari"],["h31-taksim","Taksim Day\u0131"],["h32-yalanci","Yalanc\u0131 B\u00fclo"]];
const avOk=a=>AVS.some(x=>x[0]===a)?a:'';
const SPY=['h20-spion','h21-suesse-spionin','h22-suesser-spion','h23-huebsche-spionin','h24-geheimagent','h25-spionin','h26-tarnspion','h27-verkleidung'];
/* Figuren-Pakete: Grundfiguren f\u00fcr alle. Mit dem Level \u00f6ffnet man Zufallspakete, je Paket eine neue Figur.
   Reihenfolge (Wunsch patron): Level 1 Spargel, Level 2-9 Grundfiguren, 10-15 Spa\u00dffiguren, Deutscher, Amerikaner, Italiener, Gena Konakli, Perser/Pakistaner, zuletzt Osmane/Kurde/Araber. CFG.countries=false blendet alle L\u00e4nder-Figuren aus (z. B. App Store). */
const COUNTRY=['h14-deutscher','h19-italiener','h16-amerikaner','h18-perser','h17-pakistaner','h12-osmane','h13-kurde','h15-araber'];
const NOCTRY=CFG.countries===false;
const TIERS={S:['h01-witzbold','h02-knolle','h03-brocken','h05-sportskanone','h06-chef','h09-naivchen','h11-zocker'],R:['h07-irre','h10-oma','h08-arrogante','h29-katzenfrau'],De:['h14-deutscher'],Am:['h16-amerikaner'],I:['h19-italiener'],G:['h28-gena'],C:['h18-perser','h17-pakistaner'],D:['h12-osmane','h13-kurde','h15-araber'],T:['h31-taksim'],Y:['h32-yalanci'],U:['h30-kaynana']};
const RAR={S:['Normal','#9b90c4'],R:['Selten','#3fd6ff'],De:['Episch','#ff4f8b'],Am:['Episch','#ff4f8b'],I:['Episch','#ff4f8b'],G:['Episch','#ff4f8b'],C:['Episch','#ff4f8b'],D:['Legend\u00e4r','#ffc94d'],T:['Episch','#ff4f8b'],Y:['Selten','#3fd6ff'],U:['Ultra selten','linear-gradient(90deg,#ff4f8b,#ffc94d,#3fd6ff)']};
const PACKS=[[2,'S'],[3,'S'],[4,'S'],[5,'S'],[6,'S'],[7,'S'],[8,'S'],[10,'R'],[13,'R'],[16,'R'],[19,'R'],[22,'Y'],[20,'De'],[25,'Am'],[30,'I'],[35,'G'],[40,'C'],[45,'T'],[50,'C'],[70,'D'],[80,'D'],[91,'D']].filter(x=>!NOCTRY||!['De','Am','I','C','D'].includes(x[1]));
const rarOf=a=>{const t=Object.keys(TIERS).find(k=>TIERS[k].includes(a));return RAR[t]||RAR.S;};
const LOCKED=Object.values(TIERS).flat();
const AVP=AVS.map(x=>x[0]).filter(a=>!SPY.includes(a)&&!(NOCTRY&&COUNTRY.includes(a)));
const GUEST=['h01-witzbold','h02-knolle','h03-brocken','h04-spargel','h05-sportskanone','h06-chef','h09-naivchen','h11-zocker'];
const BASE=['h04-spargel']; /* Level 1 mit Konto: Spargel (Wunsch patron) */
const ME={lv:0,uid:''};
const seedShuffle=(arr,seed)=>{let h=2166136261;for(const c of seed)h=Math.imul(h^c.charCodeAt(0),16777619);const a=arr.slice();for(let i=a.length-1;i>0;i--){h=Math.imul(h^(h>>>15),2246822507)>>>0;const j=h%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
/* Welche Figur steckt in welchem Paket: pro Konto zuf\u00e4llig, aber fest */
const packList=uid=>{const ord={},k={};Object.keys(TIERS).forEach(t=>{ord[t]=seedShuffle(TIERS[t],uid+t);k[t]=0;});const out=PACKS.map(([L,t])=>[L,ord[t][k[t]++]]);/* Ultra selten: Kaynana Kari: 4 % Chance schon beim Start (Level 1) und in jedem Paket, sonst sp\u00e4testens bei Level 100 */
  const hit=[[1]].concat(PACKS).find(([L])=>seedShuffle([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24],uid+'k'+L)[0]===0);out.push([hit?hit[0]:100,'h30-kaynana']);return out.sort((a,b)=>a[0]-b[0]);};
const avPool=()=>ME.uid&&ME.lv?BASE.concat(packList(ME.uid).filter(x=>x[0]<=ME.lv).map(x=>x[1])):GUEST;
const avPlayer=a=>{const pl=avPool();return pl.includes(a)?a:pl[rnd(pl.length)];};
const avPlayable=a=>avOk(a)&&!SPY.includes(a)&&!(NOCTRY&&COUNTRY.includes(a));
const avName=a=>(AVS.find(x=>x[0]===a)||['',''])[1];
const avRoll=(cur,lv)=>`<div class="me-row avroll">${avImg(cur,'big',lv)}<span><b>${esc(avName(cur))}</b><small>Dein Bild wird automatisch gew\u00e4hlt.</small></span><button type="button" class="chip" data-roll>\ud83c\udfb2 Anderes</button></div>`;
const bindRoll=(get,set)=>app.querySelectorAll('[data-roll]').forEach(b=>b.onclick=()=>{const pl=avPool();let a;do{a=pl[rnd(pl.length)];}while(a===get()&&pl.length>1);set(a);const row=b.closest('.avroll');row.querySelector('img').src='av/'+a+'.jpg';row.querySelector('b').textContent=avName(a);});
/* Rahmen zeigt den Rang (alle 10 Level ein neuer), kleine Levelzahl am Bild. G\u00e4ste ohne Rahmen. */
const avImg=(a,c,lv)=>{if(!avOk(a))return '';const img=`<img class="av${c?' '+c:''}" src="av/${a}.jpg" alt="">`;lv=+lv||0;if(!lv)return img;
  const rk=Math.min(9,Math.floor((lv-1)/10));return `<span class="avw r${rk}${c?' '+c:''}">${img}${/big|xl/.test(c||'')?`<i class="lvb">${lv}</i>`:''}</span>`;};
const DID=(()=>{const st=!ONLINE_REAL&&!NATIVE?sessionStorage:localStorage;let d='';try{d=JSON.parse(st.getItem('ff_did'))||'';}catch(e){}if(!d){d='d'+Array.from(crypto.getRandomValues(new Uint8Array(10)),b=>b.toString(16).padStart(2,'0')).join('');try{st.setItem('ff_did',JSON.stringify(d));}catch(e){}}return d;})();
/* Wortfilter: grobe Beleidigungen, Hetze, Sexuelles werden durch Sterne ersetzt (Namen und Hinweise) */
const BAD=['arschloch','fotze','hurensohn','hurenkind','wichser','wixer','nutte','schlampe','missgeburt','=spast','=spasti','mongo','neger','nigger','nigga','kanake','kanacke','schwuchtel','transe','zigeuner','ficken','fick','fuck','bitch','cunt','whore','slut','faggot','retard','hitler','siegheil','heilhitler','nazi','vergas','judensau','kysnow','killyourself','bringdichum','penis','vagina','muschi','pimmel','schwanzlutscher','blowjob','porno','=porn','titten','=sex','=sexy','sexsklav'];
const leet=t=>t.toLowerCase().replace(/0/g,'o').replace(/[1!|]/g,'i').replace(/3/g,'e').replace(/[4@]/g,'a').replace(/[5$]/g,'s').replace(/7/g,'t');
const isBad=t=>{const n=norm(leet(t));return !!n&&BAD.some(b=>b[0]==='='?n===b.slice(1):n.includes(b));};
const clean=s=>{s=String(s||'');if(isBad(s.replace(/\s+/g,'')))return s.split(/(\s+)/).map(w=>/\s/.test(w)?w:'*'.repeat(Math.max(3,w.length))).join('');return s.split(/(\s+)/).map(w=>isBad(w)?'*'.repeat(Math.max(3,w.length)):w).join('');};
/* Haptik: im App-Paket \u00fcber Capacitor, im Browser \u00fcber Vibration */
/* T\u00f6ne: kleine Synthesizer-Kl\u00e4nge ohne Dateien, abschaltbar \u00fcber \ud83d\udd0a */
let AC=null,MUTE=(()=>{try{return localStorage.getItem('ff_mute')==='1';}catch(e){return false;}})();
const tone=(f,t0,d,type,v,f2)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,AC.currentTime+t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,AC.currentTime+t0+d);g.gain.setValueAtTime(0.0001,AC.currentTime+t0);g.gain.exponentialRampToValueAtTime(v||.18,AC.currentTime+t0+.015);g.gain.exponentialRampToValueAtTime(0.0001,AC.currentTime+t0+d);o.connect(g).connect(AC.destination);o.start(AC.currentTime+t0);o.stop(AC.currentTime+t0+d+.05);};
const sfx=k=>{if(MUTE)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
  if(k==='click')tone(660,0,.06,'triangle',.07);
  else if(k==='tap')tone(520,0,.12,'sine',.14,780);
  else if(k==='turn'){tone(587,0,.14,'square',.08);tone(880,.13,.22,'square',.08);}
  else if(k==='swish')tone(300,0,.22,'sine',.06,900);
  else if(k==='win'){[523,659,784,1047].forEach((f,i)=>tone(f,i*.09,.28,'triangle',.13));}
  else if(k==='lose'){tone(392,0,.25,'sawtooth',.06,196);tone(330,.2,.35,'sawtooth',.06,165);}
}catch(e){}};
window.FF_MUTE=m=>{MUTE=m;};try{const b=document.getElementById('mute');if(b&&MUTE)b.textContent='\ud83d\udd07';}catch(e){}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.btn,.chip,.lnk'))sfx('click');},true);
const buzz=k=>{sfx(k);try{const Hp=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.Haptics;if(Hp){if(k==='win')Hp.notification({type:'SUCCESS'});else Hp.impact({style:k==='turn'?'HEAVY':'MEDIUM'});return;}if(navigator.vibrate)navigator.vibrate(k==='turn'?[40,60,40]:20);}catch(e){}};
const shareLink=code=>(CFG.shareBase||(NATIVE?'':location.origin+location.pathname))+'#'+code;
const openExt=u=>{try{const B=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.Browser;if(B&&!/^mailto:|^https:\/\/wa\.me/.test(u)){B.open({url:u});return;}}catch(e){}window.open(u,'_blank')||(location.href=u);};
async function shareInvite(code,wa){const url=shareLink(code),text='Spiel Fake Fresse mit mir! Gruppe '+code+': '+url;
  if(wa){openExt('https://wa.me/?text='+encodeURIComponent(text));return '';}
  try{const S=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.Share;if(S){await S.share({title:'Fake Fresse',text,url});return '';}if(navigator.share){await navigator.share({title:'Fake Fresse',text,url});return '';}}catch(e){if(e&&e.name==='AbortError')return '';}
  try{await navigator.clipboard.writeText(text);return 'Link kopiert.';}catch(e){return url;}}

/* Neue Runde auslosen: n Spieler -> Indizes. Gemeinsam f\u00fcr beide Modi. */
function drawRound(n,cfg,memo,textMode){
  const cats=cfg.cats.length?cfg.cats:Object.keys(WORDS);
  const pool=[];cats.forEach(c=>WORDS[c].forEach(w=>pool.push([c,w[0],w[1]])));
  let free=pool.filter(p=>memo.used.indexOf(p[1])<0);if(!free.length){memo.used=[];free=pool;}
  const [cat,word,hint]=pick(free);memo.used.push(word);
  const sm=rnd(n);let seer=-1;
  if(cfg.profi&&n>=4){if(!memo.nextSeer)memo.nextSeer=memo.played+8+rnd(5);if(memo.played+1>=memo.nextSeer){do{seer=rnd(n);}while(seer===sm);memo.nextSeer=memo.played+1+8+rnd(5);}}
  let start;do{start=rnd(n);}while(start===sm&&n>1);
  const order=[];for(let i=0;i<n;i++)order.push((start+i)%n);
  /* Schwer: die Fake Fresse bekommt nur den Namen eines Mitspielers, an den er sich halten soll */
  let tip=-1;if(cfg.hint==='mittel'&&n>1){const c=[...Array(n).keys()].filter(i=>i!==sm&&i!==seer);tip=c.length?pick(c):-1;}
  /* Paket je Runde: Extra-Hinweis oder (nur wenn getippt wird) einmal einen Hinweis f\u00e4lschen */
  let pkg='';if(cfg.paket!==false)pkg=textMode?pick(['hint','fake']):'hint';
  const extra=pkg==='hint'?pick(clueList(word).filter(x=>norm(x)!==norm(hint))):'';
  /* Schwer/Ultra: der Hinweis kann gef\u00e4lscht sein (stammt dann von einem anderen Wort) \u2013 die Fake Fresse wei\u00df es nicht */
  let hints=cfg.hint==='leicht'?[hint]:[],fakeHint=false;
  if(cfg.hint==='schwer'||cfg.hint==='ultra'){const x=Math.random(),fk=cfg.hint==='schwer'?.4:.7,real=cfg.hint==='schwer'?1:.8;
    if(x<fk){const o=pool.filter(p=>p[1]!==word&&norm(p[2])!==norm(hint));if(o.length){hints=[pick(o)[2]];fakeHint=true;}}
    else if(x<real)hints=[hint];}
  return {cat,word,hint,hints,fakeHint,tip,pkg,extra,faked:null,sm,seer,order,spyAv:pick(SPY)};
}
/* Punkte + Strafe. votes: {voter:target}, alles Indizes. names: Index->Name */
function scoreRound(r,n,cfg,names){
  const pts={};for(let i=0;i<n;i++)pts[i]=0;
  const groupWins=r.caught&&!r.right;
  if(groupWins){Object.entries(r.votes).forEach(([v,t])=>{if(t===r.sm)pts[v]+=100;});if(r.seer>=0)pts[r.seer]+=50;}
  else pts[r.sm]+=r.caught?250:300;
  let pun='',punFor='';
  if(cfg.puns.length){pun=pick(cfg.puns);punFor=groupWins?names[r.sm]:(r.accused!=null&&r.accused!==r.sm?names[r.accused]:'alle au\u00dfer '+names[r.sm]);}
  return {pts,pun,punFor,groupWins};
}
const mask=()=>`<svg width="120" height="64" viewBox="0 0 120 64" aria-hidden="true"><path d="M6 14 Q60 -4 114 14 Q116 46 86 52 Q70 54 60 40 Q50 54 34 52 Q4 46 6 14Z" fill="#ff4f8b"/><path d="M6 14 Q60 -4 114 14 L113 22 Q60 6 7 22Z" fill="#ff86ad"/><ellipse cx="36" cy="28" rx="13" ry="9" fill="#120a2b"/><ellipse cx="84" cy="28" rx="13" ry="9" fill="#120a2b"/><circle cx="40" cy="26" r="2.5" fill="#ffc94d"/><circle cx="88" cy="26" r="2.5" fill="#ffc94d"/></svg>`;
let setOpen=false;
function settingsHtml(cfg){
  const sum=['Hinweis: '+(HINT.find(x=>x[0]===cfg.hint)||HINT[0])[1],(TALK.find(t=>t[0]===cfg.talk)||[0,cfg.talk+' s'])[1],cfg.cats.length===Object.keys(WORDS).length?'alle Themen':cfg.cats.length+' Themen',cfg.profi?'Profi':'',cfg.paket!==false?'Paket':'',cfg.cam?'Kamera':'',cfg.puns.length?'Strafen an':'ohne Strafen'].filter(Boolean).join(' \u00b7 ');
  return `<details class="panel set" id="setD" ${setOpen?'open':''}><summary><b>Einstellungen</b><small>${esc(sum)}</small></summary>
  <div class="sec"><p class="lbl">Themen</p><div class="row">${Object.keys(WORDS).map(c=>`<button class="chip" data-cat="${esc(c)}" aria-pressed="${cfg.cats.includes(c)}">${esc(c)}</button>`).join('')}</div></div>
  <div class="sec"><p class="lbl">Hinweis f\u00fcr die Fake Fresse</p><div class="seg">${HINT.map(x=>`<button class="chip" data-hint="${x[0]}" aria-pressed="${cfg.hint===x[0]}"><b>${x[1]}</b><br><small>${x[2]}</small></button>`).join('')}</div></div>
  <div class="sec"><p class="lbl">Zeit zum Diskutieren</p><div class="row">${TALK.map(t=>`<button class="chip" data-talk="${t[0]}" aria-pressed="${cfg.talk===t[0]}">${t[1]}</button>`).join('')}</div></div>
  <div class="sec"><label class="toggle"><input type="checkbox" id="cam" ${cfg.cam?'checked':''}>Pokerface-Kamera (nur online)</label><p class="hint">Alle 4 bis 5 Runden gehen zwei Spieler live ins Bild, ohne Ton: immer die Fake Fresse und ein zuf\u00e4lliger Mitspieler. Wer von beiden blufft? Nur in eurer privaten Gruppe, nichts wird gespeichert, jeder kann ablehnen.</p></div>
  <div class="sec"><label class="toggle"><input type="checkbox" id="paket" ${cfg.paket!==false?'checked':''}>Fake-Fresse-Paket</label><p class="hint">Jede Runde bekommt die Fake Fresse ein Paket: einen Extra-Hinweis oder \u2013 wenn getippt wird \u2013 sie darf einmal den Hinweis eines Mitspielers f\u00e4lschen.</p></div>
  <div class="sec"><label class="toggle"><input type="checkbox" id="profi" ${cfg.profi?'checked':''}>Profi-Modus</label><p class="hint">Alle 8 bis 12 Runden sieht ein Spieler, wer die Fake Fresse ist, kennt aber das Wort nicht.</p></div>
  <div class="sec"><p class="lbl">Strafen f\u00fcr die Verlierer</p><div class="row">${PUNS.map(p=>`<button class="chip pun" data-pun="${esc(p)}" aria-pressed="${cfg.puns.includes(p)}">${esc(p)}</button>`).join('')}</div><p class="hint">Auf eigene Gefahr, freiwillig.</p></div></details>`;
}
function bindSettings(cfg,changed){
  const tg=(k,v)=>{const a=cfg[k],i=a.indexOf(v);i<0?a.push(v):a.splice(i,1);changed();};
  app.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{if(cfg.cats.length===1&&cfg.cats[0]===b.dataset.cat)return;tg('cats',b.dataset.cat);});
  app.querySelectorAll('[data-pun]').forEach(b=>b.onclick=()=>tg('puns',b.dataset.pun));
  app.querySelectorAll('[data-hint]').forEach(b=>b.onclick=()=>{cfg.hint=b.dataset.hint;changed();});
  app.querySelectorAll('[data-talk]').forEach(b=>b.onclick=()=>{cfg.talk=+b.dataset.talk;changed();});
  const pf=document.getElementById('profi');if(pf)pf.onchange=()=>{cfg.profi=pf.checked;changed(true);};
  const ck=document.getElementById('cam');if(ck)ck.onchange=()=>{cfg.cam=ck.checked;changed();};
  const pk=document.getElementById('paket');if(pk)pk.onchange=()=>{cfg.paket=pk.checked;changed();};
  const d=document.getElementById('setD');if(d)d.ontoggle=()=>{setOpen=d.open;};
}
function scoreTable(rows,played,plus){
  if(!played)return '';
  rows=rows.slice().sort((a,b)=>b.score-a.score);
  const tbl=`<table class="score">${rows.map((p,k)=>`<tr><td>${k===0&&p.score>0?'\ud83d\udc51 ':(k+1)+'. '}${avImg(p.av,'',p.lv)}${esc(p.name)}</td><td>${p.score}${plus&&plus(p)?`<span class="plus">+${plus(p)}</span>`:''}</td></tr>`).join('')}</table>`;
  if(plus)return `<div class="panel"><p class="lbl">Punkte nach ${played} ${played===1?'Runde':'Runden'}</p>${tbl}</div>`;
  return `<details class="panel set"><summary><b>Punkte</b><small>\ud83d\udc51 ${esc(rows[0].name)} ${rows[0].score}</small></summary><div class="sec">${tbl}</div></details>`;
}
function resultHtml(o){ /* o: groupWins, smName, word, guess, right, caught, accusedName, seerName, pun, punFor */
  return `<div class="panel center"><p class="big ${o.groupWins?'win':'lose'}">${o.groupWins?'Die Gruppe gewinnt!':'Die Fake Fresse gewinnt!'}</p>
  ${o.smAv?`<div class="hero">${avImg(o.smAv,'xl spy')}<small class="hname">${esc(avName(o.smAv))}</small></div>`:''}<p>${esc(o.smName)} war die Fake Fresse.<br>Das Wort war <b style="color:var(--gold)">${esc(o.word)}</b>.</p>
  ${o.fakeHint?'<p class="hint">\ud83d\udd75\ufe0f Ihr Hinweis war <b>gef\u00e4lscht</b>.</p>':''}${o.guess?`<p class="hint">Getippt: \u201e${esc(o.guess)}\u201c \u2013 ${o.right?'richtig!':'falsch.'}</p>`:''}
  ${!o.caught?`<p class="hint">${o.accusedName!=null?esc(o.accusedName)+' wurde zu Unrecht verd\u00e4chtigt.':'Zweimal Gleichstand oder keine Stimmen.'}</p>`:''}
  ${o.seerName?`<p class="hint">Der Wissende war ${esc(o.seerName)}.</p>`:''}
  ${o.pkgHtml||''}
  ${o.pun?`<div class="pun-box">Strafe f\u00fcr <b>${esc(o.punFor)}</b>:<br><b>${esc(o.pun)}</b></div>`:''}</div>`;
}
/* Abstimmung sichtbar: je Verd\u00e4chtigem Anzahl, Balken und wer ihn gew\u00e4hlt hat. pairs=[[W\u00e4hler,Gew\u00e4hlter],\u2026] (Namen) */
function tallyHtml(pairs,title,smName){
  const by={};pairs.forEach(([v,t])=>{(by[t]=by[t]||[]).push(v);});
  const rows=Object.entries(by).sort((a,b)=>b[1].length-a[1].length),max=rows.length?rows[0][1].length:1;
  return `<div class="panel"><p class="lbl">${esc(title)} <small class="hint">${pairs.length} ${pairs.length===1?'Stimme':'Stimmen'}</small></p>${rows.length?rows.map(([t,vs])=>`<div class="tl${t===smName?' sm':''}"><div class="tlh"><b>${esc(t)}${t===smName?' <small>Fake Fresse</small>':''}</b><span>${vs.length}</span></div><div class="bar"><i style="width:${Math.round(vs.length/max*100)}%"></i></div><small class="hint">von ${vs.map(esc).join(', ')}</small></div>`).join(''):'<p class="hint">Keine Stimmen abgegeben.</p>'}</div>`;
}
const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f;};
let timer=null,cdTimer=null;
function paint(h){
  /* Eingaben beim Neuzeichnen behalten */
  const a=document.activeElement,keep={};app.querySelectorAll('input[type=text]').forEach(i=>keep[i.id]=i.value);
  const focusId=a&&a.id&&a.tagName==='INPUT'?a.id:null;
  const hd=(h.match(/<h[12][^>]*>([\s\S]*?)<\/h[12]>|class="lbl">([^<]*)/)||[])[0]||'';
  app.innerHTML=h;
  bindPeek();
  if(hd!==paint.k){if(paint.k!==undefined){app.classList.remove('enter');void app.offsetWidth;app.classList.add('enter');sfx('swish');}paint.k=hd;}
  Object.entries(keep).forEach(([id,v])=>{const i=document.getElementById(id);if(i&&v)i.value=v;});
  if(focusId){const i=document.getElementById(focusId);if(i){i.focus();try{i.setSelectionRange(i.value.length,i.value.length);}catch(e){}}}
}


/* ================= SICHERHEIT: Melden, Blockieren, Einwilligung ================= */
const SAFE={blocks:ls.get('ff_blocks',[])};
SAFE.isBlocked=did=>!!did&&SAFE.blocks.some(b=>b.did===did);
SAFE.save=()=>ls.set('ff_blocks',SAFE.blocks);
SAFE.block=(did,name)=>{if(!did||SAFE.isBlocked(did))return;SAFE.blocks.push({did,name:String(name||'').slice(0,18),at:Date.now()});SAFE.save();
  Object.keys(CAM.pcs).forEach(k=>{const pl=O.pub&&O.pub.players.find(x=>k.split('|').includes(x.pid)&&x.did===did);if(pl){try{CAM.pcs[k].close();}catch(e){}delete CAM.pcs[k];delete CAM.streams[pl.pid];}});
  if(O.host&&O.H){const pl=O.H.players.find(x=>x.did===did);if(pl&&pl.pid!==O.pid)O.act('kick',{who:pl.pid,ban:true});}};
SAFE.unblock=did=>{SAFE.blocks=SAFE.blocks.filter(b=>b.did!==did);SAFE.save();};
SAFE.close=()=>{const o=document.getElementById('sheet');if(o)o.remove();};
SAFE.modal=(html,bind)=>{SAFE.close();const o=document.createElement('div');o.id='sheet';o.className='sheet';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.innerHTML=`<div class="sheet-in">${html}<button class="btn ghost" id="shX">Schlie\u00dfen</button></div>`;document.body.appendChild(o);
  o.onclick=e=>{if(e.target===o)SAFE.close();};document.getElementById('shX').onclick=SAFE.close;if(bind)bind(o);};
SAFE.toast=t=>{const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),3500);};
/* Liste der Mitspieler mit Melden / Blockieren (Gr\u00fcnder: auch Rauswerfen) */
SAFE.sheet=()=>{const s=O.pub;if(!s)return;const others=s.players.filter(p=>p.pid!==O.pid);
  SAFE.modal(`<h2>Melden oder blockieren</h2><p class="hint" style="margin:0 0 10px">Blockierte Spieler siehst du nicht mehr im Bild, ihre Hinweise werden ausgeblendet${O.host?' und sie k\u00f6nnen deinen Gruppen nicht mehr beitreten':''}. Meldungen pr\u00fcfen wir innerhalb von 24 Stunden.</p>
  ${others.length?others.map(p=>`<div class="srow"><b>${esc(p.name)}</b><span><button class="chip" data-rp="${esc(p.pid)}">Melden</button> ${SAFE.isBlocked(p.did)?`<button class="chip" data-ub="${esc(p.did)}">Freigeben</button>`:`<button class="chip pun" data-bk="${esc(p.pid)}" aria-pressed="true">Blockieren</button>`}${O.host?` <button class="chip" data-kk="${esc(p.pid)}">Rauswerfen</button>`:''}</span></div>`).join(''):'<p class="hint">Noch keine Mitspieler.</p>'}`,o=>{
    o.querySelectorAll('[data-rp]').forEach(b=>b.onclick=()=>SAFE.report(b.dataset.rp));
    o.querySelectorAll('[data-bk]').forEach(b=>b.onclick=()=>{const p=s.players.find(x=>x.pid===b.dataset.bk);if(p){SAFE.block(p.did,p.name);SAFE.toast(p.name+' ist blockiert.');SAFE.sheet();O.lastJson='';O.render();}});
    o.querySelectorAll('[data-ub]').forEach(b=>b.onclick=()=>{SAFE.unblock(b.dataset.ub);SAFE.sheet();O.lastJson='';O.render();});
    o.querySelectorAll('[data-kk]').forEach(b=>b.onclick=()=>{O.act('kick',{who:b.dataset.kk,ban:false});SAFE.close();});});};
SAFE.REASONS=[['beleidigung','Beleidigung oder Mobbing'],['sexuell','Nacktheit oder Sexuelles'],['gewalt','Gewalt oder Drohung'],['hass','Hass oder Hetze'],['minderjaehrig','Wirkt j\u00fcnger als 16'],['sonstiges','Etwas anderes']];
SAFE.report=pid=>{const s=O.pub,p=s&&s.players.find(x=>x.pid===pid);if(!p)return;
  SAFE.modal(`<h2>${esc(p.name)} melden</h2><p class="lbl">Was ist passiert?</p><div class="row">${SAFE.REASONS.map(([k,t],i)=>`<button class="chip" data-rs="${k}" aria-pressed="${i===0}">${t}</button>`).join('')}</div>
  <p class="lbl" style="margin-top:12px">Kurz beschreiben (freiwillig)</p><input type="text" id="rpN" maxlength="300" placeholder="z. B. hat in der Kamera \u2026" autocomplete="off">
  <label class="toggle" style="margin-top:12px"><input type="checkbox" id="rpB" checked>${esc(p.name)} auch blockieren</label>
  <button class="btn pink" id="rpGo">Meldung senden</button><p class="hint" id="rpM"></p>`,o=>{let reason='beleidigung';
    o.querySelectorAll('[data-rs]').forEach(b=>b.onclick=()=>{reason=b.dataset.rs;o.querySelectorAll('[data-rs]').forEach(x=>x.setAttribute('aria-pressed',x===b));});
    document.getElementById('rpGo').onclick=async()=>{const btn=document.getElementById('rpGo');btn.disabled=true;
      const rep={group_code:s.code,round_id:s.rid,phase:s.phase,reported_name:p.name,reported_device:p.did||'',reporter_device:DID,reason,note:document.getElementById('rpN').value.trim().slice(0,300),
        clues:(s.clues||[]).filter(c=>c.pid===pid).map(c=>c.text).slice(0,10),on_camera:!!(s.cam&&s.cam.includes(pid)),app:NATIVE?'ios':'web'};
      const ok=await SAFE.send(rep);if(document.getElementById('rpB').checked){SAFE.block(p.did,p.name);O.lastJson='';O.render();}
      SAFE.close();SAFE.toast(ok?'Danke. Wir pr\u00fcfen die Meldung innerhalb von 24 Stunden.':'Bitte die vorbereitete E-Mail absenden. Danke!');};});};
SAFE.send=async rep=>{if(ONLINE_REAL){try{const r=await fetch(CFG.supabaseUrl+'/rest/v1/reports',{method:'POST',headers:Object.assign(sbH(),{'Content-Type':'application/json',Prefer:'return=minimal'}),body:JSON.stringify(rep)});if(r.ok)return true;}catch(e){}}
  openExt('mailto:'+(CFG.contact||'info@bdw-plus.de')+'?subject='+encodeURIComponent('Meldung Fake Fresse \u2013 Gruppe '+rep.group_code)+'&body='+encodeURIComponent('Gemeldet: '+rep.reported_name+'\nGrund: '+rep.reason+'\n'+rep.note+'\nGer\u00e4t: '+rep.reported_device+'\nRunde: '+rep.round_id));return false;};
SAFE.blockList=()=>{SAFE.modal(`<h2>Blockierte Spieler</h2>${SAFE.blocks.length?SAFE.blocks.map(b=>`<div class="srow"><b>${esc(b.name||'Spieler')}</b><button class="chip" data-ub="${esc(b.did)}">Freigeben</button></div>`).join(''):'<p class="hint">Niemand blockiert.</p>'}`,o=>o.querySelectorAll('[data-ub]').forEach(b=>b.onclick=()=>{SAFE.unblock(b.dataset.ub);SAFE.blockList();}));};

/* Einwilligung beim ersten Start (Alter 16+, Regeln, Datenschutz) */
const CONSENT_V=1;
const legalLinks=()=>`<div class="links"><button class="lnk" data-doc="datenschutz.html">Datenschutz</button><button class="lnk" data-doc="nutzungsbedingungen.html">Nutzungsbedingungen</button><button class="lnk" data-doc="impressum.html">Impressum</button><button class="lnk" id="kontakt">Kontakt</button></div>`;
const bindLegal=()=>{app.querySelectorAll('[data-doc]').forEach(b=>b.onclick=()=>{location.href=b.dataset.doc;});on('kontakt',()=>openExt('mailto:'+(CFG.contact||'info@bdw-plus.de')+'?subject='+encodeURIComponent('Fake Fresse')));};
function consent(next){
  if(ls.get('ff_ok',0)>=CONSENT_V){next();return;}
  paint(`<div class="panel"><h2>Willkommen!</h2><p>Fake Fresse ist ein Partyspiel f\u00fcr Freunde: Alle kennen ein Geheimwort, nur einer nicht \u2013 und der muss bluffen.</p>
  <p class="hint">Gespielt wird nur in privaten Gruppen mit Code. Konto freiwillig, keine Werbung, kein Tracking. Die Kamera ist freiwillig, Bilder werden nicht gespeichert.</p>
  <label class="toggle" style="margin-top:14px"><input type="checkbox" id="c16">Ich bin mindestens 16 Jahre alt.</label>
  <label class="toggle" style="margin-top:10px"><input type="checkbox" id="cRules">Ich halte mich an die Regeln: keine Beleidigungen, kein Mobbing, keine Nacktheit, keine Gewalt. Verst\u00f6\u00dfe kann jeder melden, sie f\u00fchren zum Ausschluss.</label>
  <p class="hint">Mit \u201eLos geht's\u201c akzeptierst du die Nutzungsbedingungen und hast die Datenschutzerkl\u00e4rung gelesen.</p>
  <button class="btn gold" id="cGo" disabled>Los geht's</button></div>${legalLinks()}`);
  const upd=()=>{document.getElementById('cGo').disabled=!(document.getElementById('c16').checked&&document.getElementById('cRules').checked);};
  document.getElementById('c16').onchange=upd;document.getElementById('cRules').onchange=upd;bindLegal();
  on('cGo',()=>{ls.set('ff_ok',CONSENT_V);ls.set('ff_ok_at',new Date().toISOString());tutorial(next);});
}
function tutorial(next){
  paint(`<div class="panel"><h2>So geht's</h2><ol class="order">
  <li>Alle bekommen dasselbe Geheimwort \u2013 nur die <b style="color:var(--pink)">Fake Fresse</b> nicht.</li>
  <li>Reihum gibt jeder einen Hinweis: ein Wort, nicht zu deutlich.</li>
  <li>Dann wird diskutiert und abgestimmt: Wer blufft?</li>
  <li>Enttarnt? Dann darf die Fake Fresse das Wort raten und doch noch gewinnen.</li></ol>
  <p class="hint">Tipp: Erst \u201eTestspiel gegen den Computer\u201c ausprobieren.</p><button class="btn gold" id="tGo">Verstanden</button></div>`);
  on('tGo',()=>{ls.set('ff_tut',1);next();});
}

/* ================= START ================= */
let MODE='home';
function home(){
  MODE='home';clearInterval(timer);clearInterval(cdTimer);
  paint(`${ACC.chip()}<div class="panel"><h2>Wie wollt ihr spielen?</h2>
  ${O.loadHost(null)?`<button class="btn pink" id="mResume">Gruppe ${esc(O.loadHost(null).code)} fortsetzen</button>`:''}<button class="btn gold" id="mOnline">Online \u2013 jeder am eigenen Handy</button>
  <p class="hint">Einer erstellt eine Gruppe, die anderen treten mit dem Code bei.${ONLINE_REAL?'':' <b>Testmodus:</b> hier nur zwischen Tabs im selben Browser, bis der Server eingerichtet ist.'}</p>
  <button class="btn" id="mBots">Testspiel gegen den Computer</button>
  <p class="hint">Du allein gegen 2 bis 5 Computer-Spieler.</p>
  <button class="btn" id="mLocal">Ein Handy f\u00fcr alle</button>
  <p class="hint">Das Handy geht reihum. Kein Internet n\u00f6tig.</p></div>
  <p class="small">So geht's: Alle bekommen dasselbe Geheimwort, nur die Fake Fresse nicht. Reihum gibt jeder einen Hinweis. Danach wird abgestimmt, wer blufft.</p>
  <div class="links">${ACC_ON?'<button class="lnk" id="board">\ud83c\udfc6 Bestenliste</button>':''}<button class="lnk" id="rules">Spielregeln</button>${SAFE.blocks.length?'<button class="lnk" id="blk">Blockierte Spieler ('+SAFE.blocks.length+')</button>':''}</div>${legalLinks()}`);
  bindLegal();on('rules',()=>tutorial(home));on('board',()=>ACC.board());on('pchip',()=>ACC.user?ACC.profile():ACC.login('in',home));on('blk',()=>SAFE.blockList());
  on('mLocal',()=>{MODE='local';L.render();});
  on('mBots',()=>{MODE='bots';if(!B.S)B.load();B.render();});
  on('mOnline',()=>{MODE='online';O.join();});
  on('mResume',()=>O.resume(O.loadHost(null)));
}

/* ================= EIN HANDY ================= */
const L={S:null};
L.fresh=()=>({phase:'setup',players:[{name:'Ayla',score:0},{name:'Deniz',score:0},{name:'Jonas',score:0},{name:'Lea',score:0},{name:'Malik',score:0}],cfg:{cats:Object.keys(WORDS),hint:'leicht',profi:false,puns:['St\u00fcck Zitrone pur','Handklatscher'],talk:120},played:0,nextSeer:0,used:[],r:null});
L.load=d=>{if(d&&d.players){L.S=d;return;}const j=ls.get('storymaker_v1',null);L.S=j&&j.players?j:L.fresh();if(L.S.phase!=='setup'&&!L.S.r)L.S.phase='setup';};
L.start=()=>{const S=L.S;S.r=Object.assign(drawRound(S.players.length,S.cfg,S,false),{i:0,cand:[...Array(S.players.length).keys()],votes:{},vi:0,tie:false,sel:null,accused:null,caught:false,guess:'',right:false,pts:{},pun:'',punFor:''});S.phase='pass';L.render();};
L.tally=()=>{const r=L.S.r,c={};Object.values(r.votes).forEach(v=>c[v]=(c[v]||0)+1);
  const max=Math.max(0,...Object.values(c)),top=Object.keys(c).filter(k=>c[k]===max).map(Number);
  if(top.length===1){r.accused=top[0];r.caught=top[0]===r.sm;if(r.caught)L.S.phase='guess';else L.finish();}
  else if(!r.tie){r.tie=true;r.cand=top;r.lastVotes=r.votes;r.votes={};r.vi=0;L.S.phase='tie';}
  else{r.accused=null;L.finish();}
  L.render();};
L.finish=()=>{const S=L.S,r=S.r,o=scoreRound(r,S.players.length,S.cfg,S.players.map(p=>p.name));S.players.forEach((p,i)=>p.score+=o.pts[i]);Object.assign(r,o);S.played++;S.phase='result';};
L.render=()=>{
  clearInterval(timer);ls.set('storymaker_v1',L.S);
  const S=L.S,P=S.players,r=S.r,name=i=>avImg(P[i].av||GUEST[i%GUEST.length])+esc(P[i].name);let h='';
  if(S.phase==='setup'){
    h=`<div class="panel"><p class="lbl">Spieler <small class="hint">${P.length} von 12 \u00b7 ab 3</small></p><div class="pchips">${P.map((p,i)=>`<span class="pc">${esc(p.name)}<button data-del="${i}" aria-label="${esc(p.name)} entfernen">\u00d7</button></span>`).join('')}</div>
    <form class="add" id="addf"><input type="text" id="newp" maxlength="18" placeholder="Name eingeben" autocomplete="off"><button class="btn" ${P.length>=12?'disabled':''}>+</button></form></div>${settingsHtml(S.cfg)}${scoreTable(P,S.played)}
    <div class="actions"><button class="btn gold" id="go" ${P.length<3?'disabled':''}>Runde starten</button></div>
    <div class="links">${S.played?'<button class="lnk" id="reset">Punkte auf null</button>':''}<button class="lnk" id="homeB">Zur\u00fcck zur Auswahl</button></div>`;
  }else if(S.phase==='pass'){const p=r.order[r.i];
    h=`<div class="card back"><p class="cat">Karte ${r.i+1} von ${P.length}</p><p>Gib das Handy an</p><div class="who">${name(p)}</div><p>Niemand sonst schaut hin.</p></div><div class="actions"><button class="btn" id="show">Ich bin ${name(p)} \u2013 Karte zeigen</button></div>`;
  }else if(S.phase==='card'){const p=r.order[r.i];
    h=cardHtml(p===r.sm?'sm':p===r.seer?'seer':'word',r.cat,r.word,{hints:r.hints,tipName:r.tip>=0?P[r.tip].name:'',pkg:r.pkg,extra:r.extra,spyAv:r.spyAv},P[r.sm].name)+`<div class="actions"><button class="btn" id="hide">Gesehen \u2013 verstecken</button></div>`;
  }else if(S.phase==='clues'){
    h=`<div class="panel"><h2>Hinweis-Runde</h2><p class="hint" style="margin:0 0 12px">Reihum sagt jeder <b>ein Wort</b> zum Geheimwort. Nicht zu deutlich, sonst err\u00e4t es die Fake Fresse. Wer will, macht eine zweite Runde.</p><ol class="order">${r.order.map(i=>`<li>${name(i)}</li>`).join('')}</ol></div><div class="actions"><button class="btn gold" id="talk">Diskussion starten</button></div>`;
  }else if(S.phase==='talk'){
    h=`<div class="panel center"><h2>Wer blufft hier?</h2>${ringHtml()}<p class="hint" id="tl">Redet, fragt nach, verd\u00e4chtigt.</p></div><div class="actions"><button class="btn pink" id="vote">Jetzt abstimmen</button></div>`;
  }else if(S.phase==='tie'){
    h=`<div class="panel center"><p class="big lose">Gleichstand!</p><p>${r.cand.map(name).join(' und ')} haben gleich viele Stimmen. Noch eine Abstimmung, nur zwischen ihnen. Bei erneutem Gleichstand entkommt die Fake Fresse.</p></div>${tallyHtml(Object.entries(r.lastVotes||{}).map(([v,t])=>[P[v].name,P[t].name]),'Erste Abstimmung')}<div class="actions"><button class="btn pink" id="revote">Stichwahl starten</button></div>`;
  }else if(S.phase==='vpass'){
    h=`<div class="card back"><p class="cat">Stimme ${r.vi+1} von ${P.length}</p><p>Gib das Handy an</p><div class="who">${name(r.vi)}</div><p>Geheime Abstimmung.</p></div><div class="actions"><button class="btn" id="vshow">Ich bin ${name(r.vi)} \u2013 abstimmen</button></div>`;
  }else if(S.phase==='vote'){const list=r.cand.filter(i=>i!==r.vi);
    h=`<div class="panel"><h2>${name(r.vi)}, wer ist die Fake Fresse?</h2><div class="vote">${list.map(i=>`<button data-v="${i}" aria-pressed="${r.sel===i}"><span>${name(i)}</span><span>${r.sel===i?'\u2713':''}</span></button>`).join('')}</div></div><div class="actions"><button class="btn pink" id="cast" ${r.sel==null?'disabled':''}>Stimme abgeben</button></div>`;
  }else if(S.phase==='guess'){
    h=guessHtml(P[r.sm].name,true);
  }else if(S.phase==='result'){
    h=resultHtml({groupWins:r.groupWins,smName:P[r.sm].name,smAv:r.spyAv,fakeHint:r.fakeHint,word:r.word,guess:r.guess,right:r.right,caught:r.caught,accusedName:r.accused!=null?P[r.accused].name:null,seerName:r.seer>=0?P[r.seer].name:'',pun:r.pun,punFor:r.punFor,pkgHtml:pkgResult(r.pkg,r.extra,null,i=>P[i].name)})
     +tallyHtml(Object.entries(r.votes).map(([v,t])=>[P[v].name,P[t].name]),r.tie?'Stichwahl':'Abstimmung',P[r.sm].name)
     +scoreTable(P.map((p,i)=>({...p,i})),S.played,p=>r.pts[p.i])+`<div class="actions"><button class="btn gold" id="next">N\u00e4chste Runde</button></div><div class="links"><button class="lnk" id="setup">Spieler und Einstellungen</button></div>`;
  }
  paint(h);window.scrollTo(0,0);L.bind();
};
L.bind=()=>{
  const S=L.S,r=S.r,P=S.players;
  app.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{P.splice(+b.dataset.del,1);L.render();});
  const f=document.getElementById('addf');if(f)f.onsubmit=e=>{e.preventDefault();const i=document.getElementById('newp'),v=clean(i.value.trim());if(v&&P.length<12&&!P.some(p=>norm(p.name)===norm(v))){P.push({name:v,score:0});i.value='';L.render();document.getElementById('newp').focus();}};
  bindSettings(S.cfg,reset=>{if(reset)S.nextSeer=0;L.render();});
  on('go',L.start);on('next',L.start);on('setup',()=>{S.phase='setup';L.render();});on('homeB',home);
  on('reset',()=>{const b=document.getElementById('reset');if(b.dataset.sure){P.forEach(p=>p.score=0);S.played=0;S.r=null;L.render();}else{b.dataset.sure=1;b.textContent='Sicher? Nochmal tippen';}});
  on('show',()=>{S.phase='card';L.render();});
  on('hide',()=>{r.i++;S.phase=r.i>=P.length?'clues':'pass';L.render();});
  on('talk',()=>{r.end=Date.now()+S.cfg.talk*1000;S.phase='talk';L.render();});
  on('vote',()=>{r.votes={};r.vi=0;S.phase='vpass';L.render();});
  on('revote',()=>{S.phase='vpass';L.render();});
  on('vshow',()=>{r.sel=null;S.phase='vote';L.render();});
  app.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{r.sel=+b.dataset.v;L.render();});
  on('cast',()=>{if(r.sel==null)return;r.votes[r.vi]=r.sel;r.sel=null;r.vi++;if(r.vi>=P.length)L.tally();else{S.phase='vpass';L.render();}});
  const gf=document.getElementById('gf');if(gf)gf.onsubmit=e=>{e.preventDefault();const g=document.getElementById('gin').value.trim();if(!g)return;r.guess=g;r.right=same(g,r.word);L.finish();L.render();};
  on('nog',()=>{L.finish();L.render();});
  if(S.phase==='talk'){const tot=S.cfg.talk*1000;const tick=()=>{const left=Math.max(0,r.end-Date.now());ringTick(left,tot,'Zeit ist um \u2013 abstimmen!');if(!left)clearInterval(timer);};tick();timer=setInterval(tick,250);}
};
/* info f\u00fcr die Fake Fresse: {hints,tipName,pkg,extra} */
function smExtras(info){
  let h='';
  if(info.hints&&info.hints.length)h+=`<p class="cat">Hinweis:</p><div class="hints">${info.hints.map(x=>`<b>${esc(x)}</b>`).join('')}</div>`;
  if(info.tipName)h+=`<p class="cat" style="margin-top:10px">Tipp: H\u00f6r genau auf</p><div class="hints"><b>${esc(info.tipName)}</b></div>`;
  if(info.pkg==='hint')h+=`<div class="pkg">\ud83d\udce6 Paket: Extra-Hinweis <b>${esc(info.extra)}</b></div>`;
  if(info.pkg==='fake')h+=`<div class="pkg">\ud83d\udce6 Paket: F\u00e4lscher \u2013 du darfst einmal den Hinweis eines Mitspielers umschreiben.</div>`;
  return h;
}
function smLine(info){const a=[];if(info.hints&&info.hints.length)a.push(info.hints.map(esc).join(' / '));if(info.tipName)a.push('h\u00f6r auf '+esc(info.tipName));if(info.pkg==='hint')a.push('\ud83d\udce6 '+esc(info.extra));if(info.pkg==='fake')a.push(info.fakeUsed?'\ud83d\udce6 F\u00e4lscher benutzt':'\ud83d\udce6 F\u00e4lscher bereit');
  return `<p class="tag pink-t">Du bist die Fake Fresse${a.length?' \u00b7 '+a.join(' \u00b7 '):''}</p>`;}
function pkgResult(pkg,extra,faked,nameOf){
  if(!pkg)return '';
  if(pkg==='hint')return `<p class="hint">\ud83d\udce6 Paket der Fake Fresse: Extra-Hinweis \u201e${esc(extra)}\u201c.</p>`;
  return faked?`<p class="hint">\ud83d\udce6 Gef\u00e4lscht! Der Hinweis von <b>${esc(nameOf(faked.who))}</b> war eigentlich \u201e${esc(faked.orig)}\u201c \u2013 die Fake Fresse hat \u201e${esc(faked.text)}\u201c daraus gemacht.</p>`:'<p class="hint">\ud83d\udce6 Die Fake Fresse hatte den F\u00e4lscher, hat ihn aber nicht benutzt.</p>';
}
/* F\u00e4lschen: Hinweise der anderen zur Auswahl */
function fakeHtml(list,sel){ /* list=[[index,name,text]] */
  if(!list.length)return '';
  return `<div class="panel pkgp"><p class="lbl">\ud83d\udce6 F\u00e4lscher: welchen Hinweis umschreiben?</p><div class="pchips">${list.map(([i,n,t])=>`<button class="pc fk" data-fk="${i}" aria-pressed="${sel===i}">${esc(n)}: ${esc(t)}</button>`).join('')}</div>
  ${sel!=null?`<form class="add" id="fkf"><input type="text" id="fkIn" maxlength="30" placeholder="Neuer Hinweis" autocomplete="off"><button class="btn pink">OK</button></form>`:''}</div>`;
}
/* Eigene Figur unten links: gedr\u00fcckt halten (oder hochziehen) = Figur h\u00e4lt das Wort hoch, loslassen = verdeckt */
function peekHtml(role,cat,word,line,av,lv,spyAv){
  const inner=role==='sm'?`${spyAv?`<span class="pks">${avImg(spyAv,'')}<i>${esc(avName(spyAv))}</i></span>`:''}<b class="pkt" style="color:var(--pink)">Du bist die Fake Fresse</b><small>Thema: ${esc(cat)}</small>${line.replace(/Du bist die Fake Fresse( \u00b7 )?/,'')}`
    :role==='seer'?`<b class="pkt" style="color:var(--cyan)">Der Wissende</b>${line}`
    :`<small>${esc(cat)}</small><b class="pkw">${esc(word)}</b>`;
  return `<div class="peek" id="peek"><div class="pkb" aria-live="polite">${inner}</div><button type="button" class="pkf" id="pkf" aria-label="Gedr\u00fcckt halten: dein Wort zeigen">${avImg(av,'big',lv)}<small>\ud83d\udc46 halten</small></button></div>`;
}
function bindPeek(){const pk=document.getElementById('peek'),f=document.getElementById('pkf');if(!pk||!f)return;let t0=0,y0=0,tm=null;
  const on=()=>{clearTimeout(tm);if(!pk.classList.contains('show')){pk.classList.add('show');sfx('tap');try{if(navigator.vibrate)navigator.vibrate(12);}catch(e){}}};
  const off=()=>{pk.classList.remove('show');pk.style.removeProperty('--lift');};
  f.addEventListener('pointerdown',e=>{e.preventDefault();t0=Date.now();y0=e.clientY;try{f.setPointerCapture(e.pointerId);}catch(_){}on();});
  f.addEventListener('pointermove',e=>{if(!t0)return;const d=Math.max(0,Math.min(60,y0-e.clientY));pk.style.setProperty('--lift',d+'px');});
  const up=()=>{if(!t0)return;const quick=Date.now()-t0<250;t0=0;pk.style.removeProperty('--lift');if(quick)tm=setTimeout(off,2500);else off();};
  f.addEventListener('pointerup',up);f.addEventListener('pointercancel',up);f.addEventListener('contextmenu',e=>e.preventDefault());}
function cardHtml(role,cat,word,info,smName){
  if(role==='sm')return `<div class="card sm">${info&&info.spyAv?`<div class="hero">${avImg(info.spyAv,'xl spy')}<small class="hname">${esc(avName(info.spyAv))}</small></div>`:mask()}<div class="role">Du bist die Fake Fresse</div><p>Du kennst das Wort nicht. H\u00f6r gut zu und bluffe.</p><p class="cat" style="margin-top:12px">Thema: ${esc(cat)}</p>${smExtras(info||{})}</div>`;
  if(role==='seer')return `<div class="card"><div class="role" style="color:var(--cyan)">Der Wissende</div><p><b style="color:var(--gold);font-size:22px">${esc(smName)}</b><br>ist die Fake Fresse.</p><p>Du kennst das Wort nicht. Bluffe unauff\u00e4llig und hilf beim Enttarnen.</p><p class="cat" style="margin-top:12px">Thema: ${esc(cat)}</p></div>`;
  return `<div class="card"><p class="cat">${esc(cat)}</p><div class="word">${esc(word)}</div><p>Das ist das Geheimwort. Verrate es nicht direkt.</p></div>`;
}
const ringHtml=()=>`<svg class="ring" viewBox="0 0 220 220"><circle cx="110" cy="110" r="96" fill="none" stroke="#3b2c7a" stroke-width="14"/><circle id="arc" cx="110" cy="110" r="96" fill="none" stroke="#3fd6ff" stroke-width="14" stroke-linecap="round" transform="rotate(-90 110 110)" stroke-dasharray="603" stroke-dashoffset="0"/><text id="tt" x="110" y="126" text-anchor="middle" fill="#f3efff" font-family="Lilita One" font-size="48"></text></svg>`;
function ringTick(left,tot,doneText){const arc=document.getElementById('arc'),tt=document.getElementById('tt'),tl=document.getElementById('tl');if(!tt)return;const s=Math.ceil(left/1000);if(s<=5&&s!==ringTick.s){ringTick.s=s;sfx(s?'click':'lose');}else if(s>5)ringTick.s=null;tt.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(arc)arc.setAttribute('stroke-dashoffset',603*(1-Math.min(1,left/tot)));if(!left){if(arc)arc.setAttribute('stroke','#ff4f8b');else tt.classList.add('over');if(tl&&doneText)tl.textContent=doneText;}}
const guessHtml=(smName,mine)=>`<div class="panel center">${mask()}<p class="big win">Enttarnt!</p>${mine?`<p><b>${esc(smName)}</b> ist die Fake Fresse. Letzte Chance: Wenn du das Wort err\u00e4tst, gewinnst du trotzdem.</p>
  <form id="gf"><input type="text" id="gin" placeholder="Das Wort ist \u2026" autocomplete="off"><button class="btn gold">Raten</button></form><div class="links"><button class="lnk" id="nog">Ich wei\u00df es nicht</button></div>`:`<p><b>${esc(smName)}</b> ist die Fake Fresse und hat jetzt eine letzte Chance, das Wort zu erraten.</p><p class="hint" id="cd"></p>`}</div>`;

/* ================= ONLINE ================= */
/* Der Gr\u00fcnder-Handy ist der Spielleiter: es h\u00e4lt den Spielstand, alle anderen schicken nur Aktionen.
   Geheime Karten gehen verschl\u00fcsselt (ECDH + AES-GCM) nur an den jeweiligen Spieler. */
const O={};
/* Spieler-ID je Tab: \u00fcbersteht Neuladen, zwei Tabs = zwei Spieler */
O.store=()=>NATIVE?localStorage:sessionStorage;
O.pid=(()=>{let id='';try{id=O.store().getItem('sm_pid')||'';}catch(e){}if(!id){id='p'+Math.random().toString(36).slice(2,11);try{O.store().setItem('sm_pid',id);}catch(e){}}return id;})();
O.setPid=id=>{O.pid=id;try{O.store().setItem('sm_pid',id);}catch(e){}};
O.name=ls.get('sm_name','');
O.av=avPlayer(ls.get('ff_av',''));ls.set('ff_av',O.av);

/* ================= KONTO, LEVEL, BESTENLISTE ================= */
/* Rang wechselt alle 10 Level. Jedes Level braucht mehr Punkte: von L nach L+1 sind es 20*L. */
const RANKS=['Rekrut','Lehrling','Geselle','Profi','Meister','Agent','Meisterspion','Superstar','Boss','Super Boss'];
const lvStart=L=>10*L*(L-1);
const lvOf=xp=>Math.min(100,Math.max(1,Math.floor((1+Math.sqrt(1+.4*(xp||0)))/2)));
const rankOf=L=>RANKS[Math.min(RANKS.length-1,Math.floor((L-1)/10))];
const STARS=[1,5,15,40,100];
const starsOf=w=>STARS.filter(x=>(w||0)>=x).length;
const GP='Gast: ';
const ACC={user:null,prof:null,mode:ls.get('ff_mode',''),done:{},gain:null};
const ACC_ON=ONLINE_REAL?!!CFG.accounts:true;
const PK_OK=!NATIVE&&!!window.PublicKeyCredential&&ONLINE_REAL&&!!CFG.passkeys;
/* Testmodus ohne Server: Konten nur lokal im Browser, damit sich alles ausprobieren l\u00e4sst */
const MOCK={get:()=>Object.assign(ls.get('ff_mock',{users:{},profs:{}}),{cur:sessionStorage.getItem('ff_mock_cur')}),set:v=>{if(v.cur)sessionStorage.setItem('ff_mock_cur',v.cur);else sessionStorage.removeItem('ff_mock_cur');const w=Object.assign({},v);delete w.cur;ls.set('ff_mock',w);}};
const toLogin=v=>{v=String(v||'').trim();if(v.includes('@'))return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)?v.toLowerCase():'';
  let d=v.replace(/[^\d+]/g,'');if(d.startsWith('+'))d=d.slice(1);else if(d.startsWith('00'))d=d.slice(2);else if(d.startsWith('0'))d='49'+d.slice(1);
  return /^\d{8,15}$/.test(d)?'t'+d+'@tel.fakefresse.celebis.de':'';};
const authErr=e=>{const m=String(e&&(e.message||e.code)||e||'');
  if(/invalid login|invalid_credentials/i.test(m))return 'E-Mail/Handynummer oder Passwort stimmt nicht.';
  if(/already registered|already exists|user_already_exists/i.test(m))return 'Daf\u00fcr gibt es schon ein Konto. Bitte anmelden.';
  if(/password/i.test(m)&&/6|short|weak/i.test(m))return 'Das Passwort braucht mindestens 6 Zeichen.';
  if(/rate|too many/i.test(m))return 'Zu viele Versuche. Bitte kurz warten.';
  if(/fetch|network|failed/i.test(m))return 'Keine Verbindung. Bitte Internet pr\u00fcfen.';
  return 'Das hat nicht geklappt ('+m.slice(0,80)+').';};
const API={
  async sb(){await loadSupabase();if(!O.sb)O.sb=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseAnonKey);return O.sb;},
  async session(){if(!ONLINE_REAL){const m=MOCK.get();return m.cur?{id:m.cur}:null;}
    const sb=await API.sb(),{data}=await sb.auth.getSession();return data&&data.session?data.session.user:null;},
  async signUp(login,pw,name,av){if(!ONLINE_REAL){const m=MOCK.get();if(m.users[login])throw new Error('already registered');const id='u'+Date.now();m.users[login]={pw,id};m.profs[id]={id,name,av,xp:0,rounds:0,wins:0,bluffs:0,caught:0};m.cur=id;MOCK.set(m);return {id};}
    const sb=await API.sb(),{data,error}=await sb.auth.signUp({email:login,password:pw,options:{data:{name,av}}});if(error)throw error;
    if(!data.session)throw new Error('Bitte best\u00e4tige zuerst den Link in deiner E-Mail.');return data.user;},
  async signIn(login,pw){if(!ONLINE_REAL){const m=MOCK.get(),u=m.users[login];if(!u||u.pw!==pw)throw new Error('invalid login');m.cur=u.id;MOCK.set(m);return {id:u.id};}
    const sb=await API.sb(),{data,error}=await sb.auth.signInWithPassword({email:login,password:pw});if(error)throw error;return data.user;},
  async passkeyIn(){const sb=await API.sb(),{data,error}=await sb.auth.signInWithPasskey();if(error)throw error;return (data&&data.user)||(await API.session());},
  async passkeyAdd(){const sb=await API.sb(),{error}=await sb.auth.registerPasskey();if(error)throw error;},
  async signOut(){if(!ONLINE_REAL){const m=MOCK.get();m.cur=null;MOCK.set(m);return;}const sb=await API.sb();await sb.auth.signOut({scope:'local'});},
  async profile(){if(!ONLINE_REAL)return MOCK.get().profs[ACC.user.id]||null;
    const sb=await API.sb(),{data,error}=await sb.from('profiles').select('*').eq('id',ACC.user.id).maybeSingle();if(error)throw error;return data;},
  async setProfile(name,av){if(!ONLINE_REAL){const m=MOCK.get(),p=m.profs[ACC.user.id]||{id:ACC.user.id,xp:0,rounds:0,wins:0,bluffs:0,caught:0};Object.assign(p,{name,av});m.profs[p.id]=p;MOCK.set(m);return p;}
    const sb=await API.sb(),{data,error}=await sb.rpc('set_profile',{p_name:name,p_av:av});if(error)throw error;return data;},
  async record(rid,f){if(!ONLINE_REAL){const m=MOCK.get(),p=m.profs[ACC.user.id];if(!p)return null;p.xp+=10+(f.win?50:0)+(f.sm&&f.bluff?25:0)+(!f.sm&&f.caught?15:0);p.rounds++;p.wins+=f.win?1:0;p.bluffs+=f.sm&&f.bluff?1:0;p.caught+=!f.sm&&f.caught?1:0;MOCK.set(m);return p;}
    const sb=await API.sb(),{data,error}=await sb.rpc('record_round',{p_rid:rid,p_win:f.win,p_sm:f.sm,p_bluff:f.bluff,p_caught:f.caught});if(error)throw error;return data;},
  async top(){if(!ONLINE_REAL)return Object.values(MOCK.get().profs).sort((a,b)=>b.xp-a.xp).slice(0,50);
    const sb=await API.sb(),{data,error}=await sb.from('profiles').select('id,name,av,xp,wins').order('xp',{ascending:false}).limit(50);if(error)throw error;return data||[];},
  async deleteMe(){if(!ONLINE_REAL){const m=MOCK.get();delete m.profs[ACC.user.id];Object.keys(m.users).forEach(k=>{if(m.users[k].id===ACC.user.id)delete m.users[k];});m.cur=null;MOCK.set(m);return;}
    const sb=await API.sb(),{error}=await sb.rpc('delete_me');if(error)throw error;await sb.auth.signOut({scope:'local'});}
};
const withTimeout=(p,ms)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),ms))]);
ACC.apply=p=>{ACC.prof=p;if(p){O.name=p.name;ME.lv=lvOf(p.xp);ME.uid=String(p.id||(ACC.user&&ACC.user.id)||'');O.av=avPlayer(p.av||O.av);}else{ME.lv=0;ME.uid='';O.av=avPlayer(O.av);}};
ACC.lv=()=>ACC.user&&ACC.prof?lvOf(ACC.prof.xp):0;
ACC.init=async()=>{if(!ACC_ON)return;try{const u=await withTimeout(API.session(),5000);if(u){ACC.user=u;let p=await withTimeout(API.profile(),5000);
    if(!p){const md=u.user_metadata||{};p=await API.setProfile(String(md.name||O.name||'Spieler').replace(/^gast[:\s]*/i,'').slice(0,18)||'Spieler',avOk(md.av)||O.av);}ACC.apply(p);}}catch(e){}};
ACC.myName=()=>ACC.user&&ACC.prof?ACC.prof.name:GP+(O.name||'').replace(/^gast[:\s]*/i,'');
ACC.lvInfo=xp=>{const L=lvOf(xp),a=lvStart(L),b=lvStart(L+1);return {L,rank:rankOf(L),pct:L>=100?100:Math.round(((xp||0)-a)*100/(b-a)),need:b-(xp||0)};};
ACC.starsHtml=w=>{const n=starsOf(w);return n?'<span class="stars" title="'+n+' Sterne">'+'\u2605'.repeat(n)+'</span>':'';};
ACC.chip=()=>{if(!ACC_ON)return '';if(ACC.user&&ACC.prof){const p=ACC.prof,i=ACC.lvInfo(p.xp);
    return `<button class="pchip" id="pchip">${avImg(p.av,'big',i.L)}<span class="pci"><b>${esc(p.name)} ${ACC.starsHtml(p.wins)}</b><small>Level ${i.L} \u00b7 ${esc(i.rank)}</small><i class="xp"><i style="width:${i.pct}%"></i></i></span><span class="pcg">\u203a</span></button>`;}
  return `<button class="pchip" id="pchip">${avImg(O.av,'big')}<span class="pci"><b>Gast-Modus</b><small>Konto anlegen: Level, R\u00e4nge und Bestenliste</small></span><span class="pcg">\u203a</span></button>`;};
ACC.entry=next=>{MODE='acc';
  paint(`<div class="panel center"><div class="hero">${avImg(O.av,'xl')}</div><h2>Wie willst du spielen?</h2>
  <button class="btn gold" id="eAcc">Anmelden oder Konto erstellen</button><p class="hint">Mit Konto sammelst du Punkte, steigst vom Rekruten bis zum Super Boss auf und kommst in die Bestenliste.</p>
  <button class="btn" id="eGuest">Als Gast spielen</button><p class="hint">Sofort los, ohne Anmeldung. Dein Name beginnt mit \u201eGast:\u201c, es wird nichts gespeichert.</p></div>`);
  on('eAcc',()=>ACC.login('in',next));on('eGuest',()=>{ACC.mode='guest';ls.set('ff_mode','guest');next();});};
ACC.login=(tab,next)=>{MODE='acc';next=next||home;const up=tab==='up';
  paint(`<div class="panel"><div class="seg two"><button class="chip" id="tIn" aria-pressed="${!up}">Anmelden</button><button class="chip" id="tUp" aria-pressed="${up}">Neues Konto</button></div>
  <form id="af" autocomplete="on">${up?`${avRoll(O.av)}
  <p class="lbl" style="margin-top:14px">Dein Spielname</p><input type="text" id="aN" maxlength="18" placeholder="z. B. Deniz" autocomplete="nickname" value="${esc((O.name||'').replace(/^gast[:\s]*/i,''))}">`:''}
  <p class="lbl" style="margin-top:14px">E-Mail oder Handynummer</p><input type="text" id="aL" name="username" autocomplete="username" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="name@mail.de oder 0151 \u2026">
  <p class="lbl" style="margin-top:14px">Passwort</p><input type="password" id="aP" name="password" minlength="6" autocomplete="${up?'new-password':'current-password'}" placeholder="mindestens 6 Zeichen">
  <button class="btn gold" id="aGo">${up?'Konto erstellen':'Anmelden'}</button></form>
  ${!up&&PK_OK?'<button class="btn" id="aPk">\ud83d\udd11 Mit Passkey anmelden</button>':''}
  <p class="hint" id="amsg">${up?'Einfaches Passwort reicht, mindestens 6 Zeichen. Dein Handy kann es sich mit Face ID merken.':'Tipp: Dein iPhone f\u00fcllt gespeicherte Passw\u00f6rter mit Face ID aus.'}</p></div>
  <div class="links"><button class="lnk" id="aGuest">Lieber als Gast spielen</button></div>${legalLinks()}`);
  bindLegal();const msg=t=>{document.getElementById('amsg').textContent=t;};
  bindRoll(()=>O.av,a=>{O.av=a;ls.set('ff_av',a);});
  on('tIn',()=>ACC.login('in',next));on('tUp',()=>ACC.login('up',next));
  on('aGuest',()=>{ACC.mode='guest';ls.set('ff_mode','guest');next();});
  const done=async u=>{ACC.user=u;let p=await API.profile().catch(()=>null);if(!p)p=await API.setProfile((O.name||'Spieler').replace(/^gast[:\s]*/i,'').slice(0,18)||'Spieler',O.av);ACC.apply(p);ACC.mode='user';ls.set('ff_mode','user');buzz('win');next();};
  on('aPk',async()=>{msg('Passkey wird gepr\u00fcft \u2026');try{const u=await API.passkeyIn();if(!u)throw new Error('Kein Passkey gefunden.');await done(u);}catch(e){msg(/abort|cancel|NotAllowed/i.test(String(e&&e.name||e))?'Abgebrochen.':'Passkey ging nicht. Bitte mit Passwort anmelden und im Profil einen Passkey einrichten.');}});
  document.getElementById('af').onsubmit=async e=>{e.preventDefault();const login=toLogin(document.getElementById('aL').value),pw=document.getElementById('aP').value;
    if(!login){msg('Bitte g\u00fcltige E-Mail oder Handynummer eingeben.');return;}if(pw.length<6){msg('Das Passwort braucht mindestens 6 Zeichen.');return;}
    let name='';if(up){name=clean(document.getElementById('aN').value.trim()).replace(/^gast[:\s]*/i,'');if(!name){msg('Bitte einen Spielnamen eingeben.');return;}O.name=name;ls.set('sm_name',name);}
    const b=document.getElementById('aGo');b.disabled=true;msg(up?'Konto wird erstellt \u2026':'Anmeldung \u2026');
    try{const u=up?await API.signUp(login,pw,name,O.av):await API.signIn(login,pw);if(up)ACC.user=u,await API.setProfile(name,O.av).then(ACC.apply).catch(()=>{});await done(u);}
    catch(err){b.disabled=false;msg(/best\u00e4tige/.test(String(err&&err.message))?err.message:authErr(err));}};};
ACC.profile=()=>{if(!ACC.user||!ACC.prof){ACC.login('in',home);return;}MODE='acc';const p=ACC.prof,i=ACC.lvInfo(p.xp);
  paint(`<div class="panel center"><div class="hero">${avImg(p.av,'xl',i.L)}</div><h2 style="margin:6px 0 2px">${esc(p.name)} ${ACC.starsHtml(p.wins)}</h2>
  <p class="rank">Level ${i.L} \u00b7 ${esc(i.rank)}</p><i class="xp big"><i style="width:${i.pct}%"></i></i><p class="hint">${i.L>=100?'H\u00f6chstes Level erreicht!':'Noch '+i.need+' Punkte bis Level '+(i.L+1)+(i.L%10===0?' \u2013 neuer Rang: '+esc(rankOf(i.L+1)):'')}</p>
  <div class="stats"><div><b>${p.xp}</b><span>Punkte</span></div><div><b>${p.rounds}</b><span>Runden</span></div><div><b>${p.wins}</b><span>Siege</span></div><div><b>${p.bluffs}</b><span>Bluffs</span></div><div><b>${p.caught}</b><span>L\u00fcgner erwischt</span></div></div>
  ${ACC.collHtml()}<p class="hint">Punkte gibt es in Online-Runden: Mitspielen +10, Sieg +50, als Fake Fresse unentdeckt +25, Fake Fresse richtig gew\u00e4hlt +15.</p></div>
  <button class="btn gold" id="pBoard">\ud83c\udfc6 Bestenliste</button>
  <div class="panel">${avRoll(p.av)}
  <p class="lbl" style="margin-top:14px">Spielname</p><input type="text" id="pN" maxlength="18" value="${esc(p.name)}" autocomplete="off">
  <button class="btn" id="pSave">Speichern</button>${PK_OK?'<button class="btn" id="pPk">\ud83d\udd11 Passkey einrichten (Face ID / Fingerabdruck)</button>':''}<p class="hint" id="pmsg"></p></div>
  <div class="links"><button class="lnk" id="pHome">Zur\u00fcck</button><button class="lnk" id="pOut">Abmelden</button><button class="lnk" id="pDel">Konto l\u00f6schen</button></div>`);
  const msg=t=>{document.getElementById('pmsg').textContent=t;};let av=p.av;
  bindRoll(()=>av,a=>{av=a;});
  on('pBoard',()=>ACC.board());on('pHome',home);
  on('pSave',async()=>{const n=clean(document.getElementById('pN').value.trim()).replace(/^gast[:\s]*/i,'');if(!n){msg('Bitte einen Namen eingeben.');return;}
    try{ACC.apply(await API.setProfile(n,av));ls.set('ff_av',av);ls.set('sm_name',n);ACC.profile();}catch(e){msg(authErr(e));}});
  on('pPk',async()=>{msg('Passkey wird eingerichtet \u2026');try{await API.passkeyAdd();msg('Passkey eingerichtet. Ab jetzt anmelden mit \u201eMit Passkey anmelden\u201c.');}catch(e){msg(/abort|cancel|NotAllowed/i.test(String(e&&e.name||e))?'Abgebrochen.':'Passkey ist gerade nicht verf\u00fcgbar. Passwort-Anmeldung funktioniert weiter.');}});
  on('pOut',async()=>{await API.signOut().catch(()=>{});ACC.user=null;ACC.prof=null;ACC.mode='';ls.set('ff_mode','');O.name=(ls.get('sm_name','')||'');ACC.entry(home);});
  on('pDel',()=>{const b=document.getElementById('pDel');if(b.dataset.sure){b.disabled=true;API.deleteMe().then(()=>{ACC.user=null;ACC.prof=null;ACC.mode='';ls.set('ff_mode','');paint('<div class="panel center"><p>Dein Konto und alle Punkte sind gel\u00f6scht.</p></div><button class="btn" id="dOk">OK</button>');on('dOk',()=>ACC.entry(home));}).catch(e=>{b.disabled=false;msg(authErr(e));});return;}
    b.dataset.sure=1;b.textContent='Wirklich l\u00f6schen? Nochmal tippen';b.classList.add('danger');msg('L\u00f6schen entfernt Konto, Level und Punkte endg\u00fcltig.');});};
ACC.collHtml=()=>{const pl=packList(ME.uid);return `<p class="lbl" style="margin-top:14px">Deine Figuren</p><div class="coll">${BASE.concat(pl.filter(x=>x[0]<=ME.lv).map(x=>x[1])).map(a=>`<span class="ci" style="--rc:${rarOf(a)[1]}">${avImg(a)}<small>${esc(avName(a))}</small></span>`).join('')}${pl.filter(x=>x[0]>ME.lv).map(([L])=>`<span class="ci lock"><i>\ud83c\udf81</i><small>Level ${L}</small></span>`).join('')}</div>`;};
ACC.board=async()=>{MODE='acc';paint('<div class="panel center"><p>Bestenliste wird geladen \u2026</p></div>');let rows=[];
  try{rows=await API.top();}catch(e){paint(`<div class="panel center"><p>${esc(authErr(e))}</p></div><button class="btn" id="bBack">Zur\u00fcck</button>`);on('bBack',home);return;}
  const me=ACC.user&&ACC.user.id;
  paint(`<div class="panel"><h2>\ud83c\udfc6 Bestenliste</h2>${rows.length?`<ol class="board">${rows.map((r,k)=>{const i=ACC.lvInfo(r.xp);return `<li class="${r.id===me?'me':''}"><span class="pos">${k<3?['\ud83e\udd47','\ud83e\udd48','\ud83e\udd49'][k]:k+1}</span>${avImg(r.av,'big',i.L)}<span class="bn"><b>${esc(r.name)}</b> ${ACC.starsHtml(r.wins)}<small>Level ${i.L} \u00b7 ${esc(i.rank)}</small></span><span class="bx">${r.xp}</span></li>`;}).join('')}</ol>`:'<p class="hint">Noch keine Eintr\u00e4ge. Spielt die erste Online-Runde!</p>'}
  <p class="hint">Nur Spieler mit Konto. G\u00e4ste erscheinen hier nicht.</p></div><button class="btn" id="bBack">Zur\u00fcck</button>`);on('bBack',home);};
/* Online-Runde fertig: Punkte gutschreiben (nur mit Konto, jede Runde nur einmal) */
ACC.onResult=s=>{if(!ACC.user||!s.res)return;const R=s.res,key=s.code+':'+s.hostPid+':'+s.rid;if(ACC.done[key])return;ACC.done[key]=1;
  if(!(s.players.find(p=>p.pid===O.pid)||{}).inRound)return;
  const sm=R.smPid===O.pid,f={sm,win:sm?!R.groupWins:!!R.groupWins,bluff:sm&&!R.caught,caught:!sm&&R.votes&&R.votes[O.pid]===R.smPid};
  const before=ACC.prof?ACC.prof.xp:0,L0=lvOf(before);
  API.record(key,f).then(p=>{if(!p)return;ACC.apply(p);const L1=lvOf(p.xp);const pk=packList(ME.uid).filter(x=>x[0]>L0&&x[0]<=L1).map(x=>x[1]);ACC.gain={key,xp:p.xp-before,up:L1>L0?L1:0,rankUp:L1>L0&&rankOf(L1)!==rankOf(L0)?rankOf(L1):'',packs:pk};if(ACC.gain.up)buzz('win');O.render();}).catch(()=>{});};
ACC.gainHtml=s=>{const g=ACC.gain;if(!ACC_ON)return '';if(!ACC.user)return '<p class="hint center">Gast-Modus: Punkte und Level gibt es nur mit Konto.</p>';if(!g||g.key!==s.code+':'+s.hostPid+':'+s.rid||g.xp<=0)return '';
  return `<div class="gain"><b>+${g.xp} Punkte</b>${g.up?` \u00b7 <span class="lvup">Level ${g.up}${g.rankUp?' \u2013 neuer Rang: '+esc(g.rankUp):''}!</span>`:''}${g.packs&&g.packs.length?`<button class="btn pink" id="openPack">\ud83c\udf81 Figuren-Paket \u00f6ffnen</button>`:''}</div>`;};
ACC.openPack=(figs,back)=>{const a=figs[0];paint(`<div class="panel center"><h2>\ud83c\udf81 Neues Paket!</h2><div class="pack" id="pack"><div class="pk-back">?</div><div class="pk-front" style="border-color:${rarOf(a)[1]}"><small class="rar" style="background:${rarOf(a)[1]}">${rarOf(a)[0]}</small>${avImg(a,'xl',ME.lv)}<b>${esc(avName(a))}</b></div></div><p class="hint" id="pmsg">Tippe auf die Karte.</p><button class="btn gold" id="pUse" hidden>Als Profilbild nehmen</button><button class="btn" id="pBack">${figs.length>1?'N\u00e4chstes Paket':'Weiter'}</button></div>`);
  const pk=document.getElementById('pack');pk.onclick=()=>{if(pk.classList.contains('open'))return;pk.classList.add('open');buzz('win');document.getElementById('pmsg').textContent='Freigeschaltet! Die Figur kann ab jetzt automatisch f\u00fcr dich gew\u00e4hlt werden.';document.getElementById('pUse').hidden=false;};
  on('pUse',async()=>{O.av=a;ls.set('ff_av',a);try{ACC.apply(await API.setProfile(ACC.prof.name,a));}catch(e){}document.getElementById('pUse').hidden=true;document.getElementById('pmsg').textContent='Ist jetzt dein Profilbild.';});
  on('pBack',()=>figs.length>1?ACC.openPack(figs.slice(1),back):back());};
const b64=buf=>btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
O.keys=null;O.keyCache={};
async function myKeys(){if(!O.keys){const kp=await crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},true,['deriveKey']);O.keys={kp,pub:await crypto.subtle.exportKey('jwk',kp.publicKey)};}return O.keys;}
async function sharedKey(pub){const id=pub.x+pub.y;if(O.keyCache[id])return O.keyCache[id];const k=await crypto.subtle.importKey('jwk',pub,{name:'ECDH',namedCurve:'P-256'},false,[]);const {kp}=await myKeys();return O.keyCache[id]=await crypto.subtle.deriveKey({name:'ECDH',public:k},kp.privateKey,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);}
async function seal(pub,obj){const key=await sharedKey(pub),iv=crypto.getRandomValues(new Uint8Array(12));return {iv:b64(iv),ct:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(obj))))};}
async function open(pub,box){const key=await sharedKey(pub);return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(box.iv)},key,unb64(box.ct))));}

let sbLoad=null;
function loadSupabase(){if(window.supabase)return Promise.resolve();if(!sbLoad)sbLoad=new Promise((res,rej)=>{const s=document.createElement('script');s.src='vendor/supabase.js';s.onload=res;s.onerror=()=>{sbLoad=null;rej();};document.head.appendChild(s);});return sbLoad;}
async function makeTransport(code,onMsg){
  if(ONLINE_REAL){
    await loadSupabase();
    if(!O.sb)O.sb=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseAnonKey);
    const ch=O.sb.channel('storymaker-'+code,{config:{broadcast:{self:false}}});
    ch.on('broadcast',{event:'m'},({payload})=>onMsg(payload));
    await new Promise((res,rej)=>ch.subscribe(st=>{if(st==='SUBSCRIBED')res();else if(st==='CHANNEL_ERROR'||st==='TIMED_OUT')rej(st);}));
    return {send:m=>ch.send({type:'broadcast',event:'m',payload:m}),close:()=>O.sb.removeChannel(ch)};
  }
  const bc=new BroadcastChannel('storymaker-'+code);bc.onmessage=e=>onMsg(e.data);
  return {send:m=>{bc.postMessage(m);return Promise.resolve();},close:()=>bc.close()};
}

O.join=()=>{
  clearInterval(timer);
  const pre=(location.hash.match(/^#([A-Z0-9]{4})$/i)||[])[1]||'';
  const saved=O.loadHost(pre)||(!pre&&O.loadHost(null));
  if(saved&&pre){O.resume(saved);return;}
  const last=gs.get('ff_last',null);
  if(pre&&O.name&&last&&last.code===pre.toUpperCase()&&Date.now()-last.at<3*3600e3&&!O.autoTried){O.autoTried=true;paint('<div class="panel center"><p>Verbinde wieder mit Gruppe '+esc(pre.toUpperCase())+' \u2026</p></div>');O.connect(pre.toUpperCase(),false);return;}
  paint(`<div class="panel">${ACC.user&&ACC.prof?`<div class="me-row">${avImg(ACC.prof.av,'big',lvOf(ACC.prof.xp))}<span><b>${esc(ACC.prof.name)}</b><small>Level ${lvOf(ACC.prof.xp)} \u00b7 ${esc(rankOf(lvOf(ACC.prof.xp)))}</small></span></div>`:`${avRoll(O.av)}
  <p class="lbl" style="margin-top:14px">Dein Spielname</p><div class="gname"><span>Gast:</span><input type="text" id="nm" maxlength="18" placeholder="z. B. Deniz" autocomplete="off" value="${esc((O.name||'').replace(/^gast[:\s]*/i,''))}"></div>
  ${ACC_ON?'<p class="hint">Ohne Konto spielst du als Gast. <button class="lnk inl" id="jAcc">Anmelden</button> f\u00fcr Level und Bestenliste.</p>':''}`}
  ${saved?`<button class="btn gold" id="resume">Meine Gruppe ${esc(saved.code)} fortsetzen</button>`:''}<button class="btn ${saved?'':'gold'}" id="mk">Neue Gruppe erstellen</button>
  <p class="hint">Nur private Gruppen: Mitspielen kann nur, wer euren Code hat.</p>
  <p class="lbl" style="margin-top:20px">Oder mit Code beitreten</p><form class="add" id="jf"><input type="text" id="cd4" maxlength="4" placeholder="Code, z. B. K7QZ" autocomplete="off" style="text-transform:uppercase" value="${esc(pre.toUpperCase())}"><button class="btn">Los</button></form>
  <p class="hint" id="jmsg"></p></div><div class="links"><button class="lnk" id="homeB">Zur\u00fcck zur Auswahl</button></div>`);
  bindRoll(()=>O.av,a=>{O.av=a;ls.set('ff_av',a);});
  on('resume',()=>{if(!nm())return;O.resume(saved);});
  const nm=()=>{if(ACC.user&&ACC.prof){O.name=ACC.prof.name;return O.name;}const v=clean(document.getElementById('nm').value.trim()).replace(/^gast[:\s]*/i,'');if(!v){document.getElementById('jmsg').textContent='Bitte zuerst einen Namen eingeben.';return null;}O.name=v;ls.set('sm_name',v);return v;};
  on('jAcc',()=>ACC.login('in',()=>{MODE='online';O.join();}));
  on('mk',async()=>{if(!nm())return;O.clearHost();const code=Array.from({length:4},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[rnd(32)]).join('');await O.connect(code,true);});
  document.getElementById('jf').onsubmit=async e=>{e.preventDefault();if(!nm())return;const c=document.getElementById('cd4').value.trim().toUpperCase();if(!/^[A-Z0-9]{4}$/.test(c)){document.getElementById('jmsg').textContent='Der Code hat 4 Zeichen.';return;}await O.connect(c,false);};
  on('homeB',()=>{O.leave();home();});
};
O.connect=async(code,host,restore)=>{
  const msg=document.getElementById('jmsg');if(msg)msg.textContent='Verbinde \u2026';
  if(!(window.crypto&&crypto.subtle)){if(msg)msg.textContent='Online-Spiel braucht eine sichere Verbindung (https).';return;}
  if(ONLINE_REAL&&!O.banChecked){try{const r=await fetch(CFG.supabaseUrl+'/rest/v1/rpc/is_banned',{method:'POST',headers:Object.assign(sbH(),{'Content-Type':'application/json'}),body:JSON.stringify({dev:DID})});if(r.ok&&(await r.json())===true){O.view('Dieses Ger\u00e4t ist wegen eines Regelversto\u00dfes gesperrt. Kontakt: '+(CFG.contact||'info@bdw-plus.de'));return;}O.banChecked=true;}catch(e){}}
  try{O.t=await makeTransport(code,m=>O.onMsg(m));}catch(e){if(msg)msg.textContent='Verbindung fehlgeschlagen. Internet pr\u00fcfen und nochmal versuchen.';return;}
  O.code=code;O.host=host;O.pub=null;O.priv=null;O.lastState=0;O.lastJson='';O.hostGone=false;if(!host)gs.set('ff_last',{code,at:Date.now()});
  try{history.replaceState(null,'','#'+code);}catch(e){}
  const {pub}=await myKeys();
  if(host&&restore){O.H=restore;const now=Date.now();O.H.players.forEach(p=>{if(p.pid===O.pid){p.pub=pub;p.did=DID;}p.last=now;});
    const me=O.H.players.findIndex(p=>p.pid===O.pid);if(me>0)O.H.players.unshift(O.H.players.splice(me,1)[0]);
    O.flash='Gruppe wiederhergestellt \u2013 es geht weiter.';O.hostLoop();O.broadcast();if(O.H.r&&!['lobby','result'].includes(O.H.phase))O.H.r.pids.forEach(pid=>O.sendPriv(pid));}
  else if(host){O.H={code,hostPid:O.pid,cfg:ls.get('sm_cfg',null)||{cats:Object.keys(WORDS),hint:'leicht',profi:false,puns:['St\u00fcck Zitrone pur','Handklatscher'],talk:120},
    players:[{pid:O.pid,did:DID,name:ACC.myName(),av:O.av,lv:ACC.lv(),pub,score:0,last:Date.now()}],phase:'lobby',r:null,played:0,used:[],nextSeer:0,rid:0};
    O.hostLoop();O.broadcast();}
  else{O.hello();O.waitTimer=setTimeout(()=>{if(!O.pub)O.view('Keine Gruppe mit diesem Code gefunden. Stimmt der Code? Ist der Gr\u00fcnder noch online?');},8000);}
  clearInterval(O.ping);O.ping=setInterval(()=>{if(!O.host&&O.t){O.t.send({t:'ping',pid:O.pid});if(O.pub&&Date.now()-O.lastState>9000)O.hello();const gone=!!O.pub&&Date.now()-O.lastState>10000;if(gone!==O.hostGone){O.hostGone=gone;O.render();}}},5000);
  if(!O.pub&&!host)O.view('Suche Gruppe '+code+' \u2026');
};
O.hello=async()=>{const {pub}=await myKeys();O.t.send({t:'hello',pid:O.pid,did:DID,name:ACC.myName(),av:O.av,lv:ACC.lv(),pub});};
/* Gr\u00fcnder: Gruppe lokal sichern, damit sie ein Neuladen \u00fcbersteht (3 Stunden) */
O.saveHost=()=>{if(O.host&&O.H)gs.set('ff_host',{code:O.H.code,pid:O.pid,name:O.name,at:Date.now(),H:O.H});};
O.loadHost=code=>{const v=gs.get('ff_host',null);if(!v||!v.H||Date.now()-v.at>3*3600e3)return null;return !code||v.code===String(code).toUpperCase()?v:null;};
O.clearHost=()=>gs.del('ff_host');
O.resume=v=>{MODE='online';O.setPid(v.pid);O.name=v.name||O.name;paint('<div class="panel center"><p>Stelle Gruppe '+esc(v.code)+' wieder her \u2026</p></div><p class="hint center" id="jmsg"></p>');O.connect(v.code,true,v.H);};
O.act=(a,x)=>{const m=Object.assign({t:'act',pid:O.pid,a},x||{});if(O.host)O.hostHandle(m);else O.t.send(m);};
O.leave=()=>{CAM.stop();if(O.host)O.clearHost();gs.del('ff_last');clearInterval(O.ping);clearInterval(O.loop);clearTimeout(O.waitTimer);if(O.t){if(!O.host)O.t.send({t:'bye',pid:O.pid});else O.t.send({t:'closed'});O.t.close();}O.t=null;O.H=null;O.pub=null;O.priv=null;O.code=null;try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}};

/* ---- Spielleiter (Gr\u00fcnder-Handy) ---- */
const H_=()=>O.H;
O.publicState=()=>{const H=H_(),r=H.r,now=Date.now();
  const s={code:H.code,hostPid:H.hostPid,hostPub:H.players[0].pub,cfg:H.cfg,phase:H.phase,played:H.played,rid:H.rid,now,
    players:H.players.map(p=>({pid:p.pid,did:p.did||'',name:p.name,av:p.av||'',lv:p.lv||0,score:p.score,online:p.pid===H.hostPid||now-p.last<12000,inRound:!!(r&&r.pids.includes(p.pid))}))};
  if(r){Object.assign(s,{cat:r.cat,order:r.order.map(i=>r.pids[i]),turn:r.turn,clueRound:r.clueRound,clues:r.clues,seen:r.seen,cand:r.cand.map(i=>r.pids[i]),voted:Object.keys(r.votes).map(i=>r.pids[i]),counts:Object.values(r.votes).reduce((a,t)=>(a[r.pids[t]]=(a[r.pids[t]]||0)+1,a),{}),lastVotes:r.lastVotes?Object.entries(r.lastVotes).map(([v,t])=>[r.pids[v],r.pids[t]]):null,tie:r.tie,endAt:r.endAt,
    accused:r.accused!=null?r.pids[r.accused]:null,cam:r.cam?r.cam.map(i=>r.pids[i]):null});
    if(H.phase==='guess')s.smPid=r.pids[r.sm];
    if(H.phase==='result')s.res={groupWins:r.groupWins,smPid:r.pids[r.sm],word:r.word,guess:r.guess,right:r.right,caught:r.caught,seerPid:r.seer>=0?r.pids[r.seer]:null,pkg:r.pkg,extra:r.extra,faked:r.faked,fakeHint:r.fakeHint,spyAv:r.spyAv,pun:r.pun,punFor:r.punFor,pts:Object.fromEntries(Object.entries(r.pts).map(([i,v])=>[r.pids[i],v])),votes:Object.fromEntries(Object.entries(r.votes).map(([v,t])=>[r.pids[v],r.pids[t]]))};}
  return s;};
O.broadcast=()=>{const s=O.publicState();O.t.send({t:'state',s});O.onState(s);O.saveHost();};
O.sendPriv=async pid=>{const H=H_(),r=H.r;if(!r)return;const i=r.pids.indexOf(pid);if(i<0)return;const p=H.players.find(x=>x.pid===pid);
  const card={rid:H.rid,role:i===r.sm?'sm':i===r.seer?'seer':'word',cat:r.cat,word:i===r.sm||i===r.seer?'':r.word,hints:i===r.sm?r.hints:[],tipName:i===r.sm&&r.tip>=0?(H.players.find(x=>x.pid===r.pids[r.tip])||{}).name||'':'',pkg:i===r.sm?r.pkg:'',extra:i===r.sm?r.extra:'',spyAv:i===r.sm?r.spyAv:'',smName:i===r.seer?H.players.find(x=>x.pid===r.pids[r.sm]).name:''};
  if(pid===O.pid){O.priv=card;O.render();return;}
  O.t.send({t:'priv',to:pid,box:await seal(p.pub,card)});};
O.hostLoop=()=>{clearInterval(O.loop);let beat=0;O.loop=setInterval(()=>{const H=H_();if(!H)return;const r=H.r,now=Date.now();
  if(r&&(H.phase==='vote')&&now>=r.endAt)O.resolve();
  else if(r&&H.phase==='guess'&&now>=r.endAt)O.finish();
  else if(r&&H.phase==='clues'){const cur=r.pids[r.order[r.turn]],p=H.players.find(x=>x.pid===cur);if(p&&cur!==H.hostPid&&now-p.last>12000)O.nextTurn();}
  if(++beat%10===0)O.broadcast();},500);};
O.hostHandle=m=>{const H=H_();if(!H)return;const now=Date.now();let p=H.players.find(x=>x.pid===m.pid);
  if(m.t==='hello'){
    if(SAFE.isBlocked(m.did)||(H.banned||[]).includes(m.did)){O.t.send({t:'deny',to:m.pid});return;}
    const nmx=clean(String(m.name||'Gast').slice(0,24))||'Gast';
    let avx=avPlayable(String(m.av||''))?String(m.av):AVP[0];
    /* Doppelte Bilder in einer Gruppe vermeiden: wer sp\u00e4ter kommt, bekommt eine freie Figur */
    if(H.players.some(x=>x.pid!==m.pid&&x.av===avx)){const used=H.players.filter(x=>x.pid!==m.pid).map(x=>x.av),free=GUEST.concat(AVP).filter(a=>!used.includes(a));if(free.length)avx=free[rnd(Math.min(free.length,GUEST.filter(a=>!used.includes(a)).length||free.length))];}const lvx=Math.max(0,Math.min(100,parseInt(m.lv)||0));
    if(p){p.name=nmx;p.av=avx;p.lv=lvx;p.pub=m.pub;p.did=String(m.did||'');p.last=now;}
    else{if(H.players.length>=12){O.t.send({t:'deny',to:m.pid,why:'full'});return;}p={pid:m.pid,did:String(m.did||''),name:nmx,av:avx,lv:lvx,pub:m.pub,score:0,last:now};H.players.push(p);}
    O.broadcast();O.sendPriv(m.pid);return;}
  if(!p)return;p.last=now;
  if(m.t==='ping')return;
  if(m.t==='bye'){if(H.phase==='lobby'||!(H.r&&H.r.pids.includes(m.pid)))H.players=H.players.filter(x=>x.pid!==m.pid);else p.last=0;O.broadcast();return;}
  if(m.t!=='act')return;
  const r=H.r,me=r?r.pids.indexOf(m.pid):-1,isHost=m.pid===H.hostPid;
  switch(m.a){
    case 'cfg':if(isHost&&(H.phase==='lobby'||H.phase==='result')){H.cfg=m.cfg;ls.set('sm_cfg',m.cfg);}break;
    case 'kick':if(isHost&&m.who!==H.hostPid&&(H.phase==='lobby'||H.phase==='result'||m.ban)){const k=H.players.find(x=>x.pid===m.who);if(m.ban&&k&&k.did){H.banned=(H.banned||[]).concat(k.did);}H.players=H.players.filter(x=>x.pid!==m.who);if(m.ban)O.t.send({t:'deny',to:m.who});if(H.r&&H.r.pids.includes(m.who)&&!['lobby','result'].includes(H.phase)){const cur=H.phase==='clues'&&H.r.pids[H.r.order[H.r.turn]]===m.who;if(cur){O.nextTurn();return;}}}break;
    case 'start':if(isHost&&(H.phase==='lobby'||H.phase==='result'))O.startRound();return;
    case 'lobby':if(isHost&&H.phase==='result')H.phase='lobby';break;
    case 'seen':if(H.phase==='reveal'&&me>=0&&!r.seen.includes(m.pid)){r.seen.push(m.pid);const need=r.pids.filter(id=>O.isOnline(id));if(need.every(id=>r.seen.includes(id))){H.phase='clues';}}break;
    case 'go':if(isHost&&H.phase==='reveal')H.phase='clues';break;
    case 'clue':if(H.phase==='clues'&&r.pids[r.order[r.turn]]===m.pid){const t=clean(String(m.text||'').trim().slice(0,30));if(!t)return;r.clues.push({pid:m.pid,text:t,round:r.clueRound});O.nextTurn();return;}break;
    case 'skip':if(isHost&&H.phase==='clues'){O.nextTurn();return;}break;
    case 'tovote':if(isHost&&H.phase==='clues'){O.toVote();}break;
    case 'more':if(isHost&&H.phase==='vote'&&!r.tie&&!Object.keys(r.votes).length){H.phase='clues';r.clueRound++;r.turn=0;}break;
    case 'vote':if(H.phase==='vote'&&me>=0){const t=r.pids.indexOf(m.target);if(t>=0&&t!==me&&r.cand.includes(t)){r.votes[me]=t;const voters=r.pids.map((id,i)=>i).filter(i=>O.isOnline(r.pids[i])&&r.cand.some(c=>c!==i));if(voters.every(i=>r.votes[i]!=null)){O.resolve();return;}}}break;
    case 'endvote':if(isHost&&H.phase==='vote'){O.resolve();return;}break;
    case 'guess':if(H.phase==='guess'&&me===r.sm){r.guess=String(m.text||'').slice(0,40);r.right=same(r.guess,r.word);O.finish();return;}break;
    case 'noguess':if(H.phase==='guess'&&me===r.sm){O.finish();return;}break;
    case 'fake':if(me===r.sm&&r.pkg==='fake'&&!r.faked&&(H.phase==='clues'||(H.phase==='vote'&&!r.tie))){const c=r.clues[m.idx],t=clean(String(m.text||'').trim().slice(0,30));if(c&&c.pid!==m.pid&&t){r.faked={pid:c.pid,orig:c.text,text:t};c.text=t;}}break;
  }
  O.broadcast();};
O.isOnline=pid=>{const H=H_(),p=H.players.find(x=>x.pid===pid);return !!p&&(pid===H.hostPid||Date.now()-p.last<12000);};
O.startRound=()=>{const H=H_();const ps=H.players.filter(p=>O.isOnline(p.pid));if(ps.length<3){O.flash='Mindestens 3 Spieler m\u00fcssen online sein.';O.render();return;}
  H.rid++;const d=drawRound(ps.length,H.cfg,H,true);
  H.r=Object.assign(d,{pids:ps.map(p=>p.pid),turn:0,clueRound:1,clues:[],seen:[],cand:ps.map((_,i)=>i),votes:{},tie:false,endAt:0,accused:null,caught:false,guess:'',right:false,pts:{},pun:'',punFor:''});
  H.r.cam=null;
  if(H.cfg.cam&&ps.length>=3){if(!H.nextCam)H.nextCam=H.played+4+rnd(2);if(H.played+1>=H.nextCam){const o=[...Array(ps.length).keys()].filter(i=>i!==d.sm);H.r.cam=shuffle([d.sm,pick(o)]);H.nextCam=H.played+1+4+rnd(2);}}
  H.phase='reveal';O.broadcast();H.r.pids.forEach(pid=>O.sendPriv(pid));};
O.nextTurn=()=>{const H=H_(),r=H.r;r.turn++;if(r.turn>=r.order.length)O.toVote();else O.broadcast();};
O.toVote=()=>{const H=H_(),r=H.r;H.phase='vote';r.turn=r.order.length;r.endAt=Date.now()+H.cfg.talk*1000;O.broadcast();};
O.resolve=()=>{const H=H_(),r=H.r,c={};Object.values(r.votes).forEach(v=>c[v]=(c[v]||0)+1);
  const max=Math.max(0,...Object.values(c)),top=Object.keys(c).filter(k=>c[k]===max).map(Number);
  if(top.length===1){r.accused=top[0];r.caught=top[0]===r.sm;if(r.caught){H.phase='guess';r.endAt=Date.now()+45000;O.broadcast();}else O.finish();}
  else if(!r.tie&&top.length>1){r.tie=true;r.cand=top;r.lastVotes=r.votes;r.votes={};r.endAt=Date.now()+Math.min(60,H.cfg.talk)*1000;O.broadcast();}
  else{r.accused=null;r.caught=false;O.finish();}};
O.finish=()=>{const H=H_(),r=H.r;if(H.phase==='result')return;const names=r.pids.map(id=>(H.players.find(p=>p.pid===id)||{name:'?'}).name);
  const o=scoreRound(r,r.pids.length,H.cfg,names);Object.assign(r,o);r.pids.forEach((id,i)=>{const p=H.players.find(x=>x.pid===id);if(p)p.score+=o.pts[i];});
  H.played++;H.phase='result';O.broadcast();};

/* ---- Pokerface-Kamera: Video direkt von Handy zu Handy (WebRTC), Verbindungsaufbau \u00fcber den Spielkanal ---- */
const CAM={rid:null,local:null,pcs:{},streams:{},pend:{},declined:false,err:''};
CAM.ice={iceServers:CFG.iceServers||[{urls:'stun:stun.cloudflare.com:3478'}]};
/* TURN-Zugang (kurzlebig) vom eigenen Server holen, falls eingerichtet */
CAM.loadIce=async()=>{if(!CFG.turnUrl||CAM.iceAt&&Date.now()-CAM.iceAt<3600e3)return;try{const r=await fetch(CFG.turnUrl,{headers:sbH()});const j=await r.json();if(j&&j.iceServers){CAM.ice={iceServers:[].concat(j.iceServers)};CAM.iceAt=Date.now();}}catch(e){}};
CAM.stop=()=>{if(!CAM.rid&&!CAM.local)return;Object.values(CAM.pcs).forEach(pc=>{try{pc.close();}catch(e){}});if(CAM.local)CAM.local.getTracks().forEach(t=>t.stop());Object.assign(CAM,{rid:null,local:null,pcs:{},streams:{},pend:{},declined:false,err:''});};
CAM.sync=s=>{if(CAM.rid!==s.rid){CAM.stop();CAM.rid=s.rid;}if(CAM.local)s.players.filter(p=>p.inRound&&p.online&&p.pid!==O.pid&&!SAFE.isBlocked(p.did)&&!CAM.pcs[p.pid+'|'+O.pid]).forEach(p=>CAM.offer(p.pid));};
CAM.start=async()=>{await CAM.loadIce();try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('nocam');
    CAM.local=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:320},height:{ideal:240}},audio:false});CAM.err='';CAM.streams[O.pid]=CAM.local;if(O.pub)CAM.sync(O.pub);O.render();}
  catch(e){CAM.err='Kamera ging nicht an. Bitte im Browser erlauben.';CAM.declined=true;O.render();}};
CAM.sig=(to,cam,kind,data)=>O.t&&O.t.send({t:'rtc',from:O.pid,to,cam,kind,data});
CAM.pc=(key,other,cam)=>{const pc=new RTCPeerConnection(CAM.ice);CAM.pcs[key]=pc;
  pc.onicecandidate=e=>{if(e.candidate)CAM.sig(other,cam,'ice',e.candidate.toJSON());};
  pc.ontrack=e=>{CAM.streams[cam]=e.streams[0];CAM.attach();};
  pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed'){try{pc.close();}catch(e){}delete CAM.pcs[key];}};return pc;};
CAM.offer=async to=>{const key=to+'|'+O.pid,pc=CAM.pc(key,to,O.pid);CAM.local.getTracks().forEach(t=>pc.addTrack(t,CAM.local));
  const o=await pc.createOffer();await pc.setLocalDescription(o);CAM.sig(to,O.pid,'offer',{type:o.type,sdp:o.sdp});};
CAM.onSignal=async m=>{try{const sp=O.pub&&O.pub.players.find(p=>p.pid===m.from);if(sp&&SAFE.isBlocked(sp.did))return;if(m.kind==='offer')await CAM.loadIce();const other=m.cam===O.pid?m.from:m.cam,key=other+'|'+m.cam;let pc=CAM.pcs[key];
  if(m.kind==='offer'){if(pc){try{pc.close();}catch(e){}}pc=CAM.pc(key,m.from,m.cam);await pc.setRemoteDescription(m.data);const a=await pc.createAnswer();await pc.setLocalDescription(a);CAM.sig(m.from,m.cam,'answer',{type:a.type,sdp:a.sdp});(CAM.pend[key]||[]).forEach(c=>pc.addIceCandidate(c).catch(()=>{}));delete CAM.pend[key];}
  else if(m.kind==='answer'&&pc){await pc.setRemoteDescription(m.data);(CAM.pend[key]||[]).forEach(c=>pc.addIceCandidate(c).catch(()=>{}));delete CAM.pend[key];}
  else if(m.kind==='ice'){if(pc&&pc.remoteDescription)await pc.addIceCandidate(m.data);else(CAM.pend[key]=CAM.pend[key]||[]).push(m.data);}}catch(e){}};
CAM.attach=()=>{Object.entries(CAM.streams).forEach(([pid,st])=>{const v=document.getElementById('cv-'+pid);if(v&&v.srcObject!==st){v.srcObject=st;v.play().catch(()=>{});}});};

/* ---- alle Handys: Nachrichten empfangen ---- */
O.onMsg=async m=>{
  if(m&&m.t==='rtc'){if(m.to===O.pid)CAM.onSignal(m);return;}
  if(!m||!O.t)return;
  if(O.host){if(m.t==='hello'||m.t==='act'||m.t==='ping'||m.t==='bye')O.hostHandle(m);return;}
  if(m.t==='state'){clearTimeout(O.waitTimer);O.onState(m.s);const s=m.s;
    if(O.pub&&s.phase!=='lobby'&&s.phase!=='result'&&s.players.some(p=>p.pid===O.pid&&p.inRound)&&(!O.priv||O.priv.rid!==s.rid)&&Date.now()-(O.askedAt||0)>3000){O.askedAt=Date.now();O.hello();}}
  else if(m.t==='priv'&&m.to===O.pid&&O.pub){try{O.priv=await open(O.pub.hostPub,m.box);O.render();}catch(e){}}
  else if(m.t==='closed'){O.leave();O.view('Der Gr\u00fcnder hat die Gruppe geschlossen.');}
  else if(m.t==='deny'&&m.to===O.pid){O.leave();O.view(m.why==='full'?'Die Gruppe ist voll (h\u00f6chstens 12 Spieler).':'Du kannst dieser Gruppe nicht beitreten.');}
};
O.onState=s=>{O.lastState=Date.now();O.offset=s.now-Date.now();
  if(!O.host&&!s.players.some(p=>p.pid===O.pid)){if(O.pub){O.leave();O.view('Du bist nicht mehr in der Gruppe.');}return;}
  const j=JSON.stringify(Object.assign({},s,{now:0}));if(j===O.lastJson&&O.pub)return;O.lastJson=j;
  if(O.pub&&O.pub.phase!==s.phase)O.sel=null;
  {const myTurn=s.phase==='clues'&&s.order&&s.order[s.turn]===O.pid,k=s.rid+'|'+s.phase+'|'+(myTurn?s.turn+'|'+s.clueRound:'');if(O.buzzK&&O.buzzK!==k){if(myTurn)buzz('turn');else if(s.phase==='result')buzz('win');else if(s.phase==='reveal'||s.phase==='vote')buzz('tap');}O.buzzK=k;}
  if(!O.pub||O.pub.rid!==s.rid||(O.pub.tie!==s.tie))O.sel=null;
  O.pub=s;O.render();};
O.view=text=>{clearInterval(timer);paint(`<div class="panel center"><p>${esc(text)}</p></div><button class="btn" id="backJ">Zur\u00fcck</button>`);on('backJ',()=>{O.leave();O.join();});};

O.render=()=>{
  if(MODE!=='online'||!O.pub)return;
  clearInterval(timer);
  const s=O.pub,me=O.pid,isHost=O.host,nm=id=>{const p=s.players.find(x=>x.pid===id);return p?p.name:'?';},E=id=>{const p=s.players.find(x=>x.pid===id);return avImg(p&&p.av,'',p&&p.lv)+esc(nm(id));};
  const inRound=s.players.some(p=>p.pid===me&&p.inRound);
  const pv=O.priv&&O.priv.rid===s.rid?O.priv:null;
  const fakeUsed=O.fakeRid===s.rid;
  const meP=s.players.find(p=>p.pid===me)||{};
  const cardLine0=pv?(pv.role==='sm'?smLine(Object.assign({},pv,{fakeUsed})):pv.role==='seer'?`<p class="tag">Du bist der Wissende \u00b7 ${esc(pv.smName)} ist die Fake Fresse</p>`:`<p class="tag">Dein Wort: <b>${esc(pv.word)}</b></p>`):'';
  const cardLine=pv?peekHtml(pv.role,pv.cat,pv.word,pv.role==='sm'?smLine(Object.assign({},pv,{fakeUsed})):pv.role==='seer'?`<p>${esc(pv.smName)} ist die Fake Fresse</p>`:'',meP.av,meP.lv,pv.spyAv):'';
  const fakeBoxO=()=>pv&&pv.role==='sm'&&pv.pkg==='fake'&&!fakeUsed?fakeHtml((s.clues||[]).map((c,k)=>[k,nm(c.pid),c.text]).filter(([k])=>s.clues[k].pid!==me),O.fkSel):'';
  const dd=id=>(s.players.find(x=>x.pid===id)||{}).did,blk=id=>SAFE.isBlocked(dd(id));
  const clueList=()=>s.clues&&s.clues.length?`<ul class="clues">${s.clues.map(c=>`<li><span>${E(c.pid)}</span><b>${blk(c.pid)?'<i class="hint">ausgeblendet</i>':esc(c.text)}</b></li>`).join('')}</ul>`:'<p class="hint">Noch keine Hinweise.</p>';
  let h=`<div class="codebar"><span>Gruppe <b>${esc(s.code)}</b></span><span>${s.players.filter(p=>p.online).length} online</span></div>`;
  if(O.hostGone&&!isHost)h+=`<p class="tag pink-t">Verbindung zum Gr\u00fcnder unterbrochen \u2013 einen Moment, es geht gleich weiter \u2026</p>`;
  const camOn=s.cam&&['reveal','clues','vote','guess'].includes(s.phase);
  if(camOn){CAM.sync(s);const iam=s.cam.includes(me);
    h+=`<div class="panel campanel"><p class="lbl">\ud83c\udfa5 Pokerface-Kamera: einer von beiden ist die Fake Fresse</p><div class="cams">${s.cam.map(id=>`<div class="cam${id===me?' me':''}">${blk(id)?'<p class="hint center" style="padding-top:30%">blockiert</p>':`<video id="cv-${esc(id)}" autoplay playsinline muted></video>`}<span>${E(id)}${id===me?' (du)':''}</span>${id!==me&&!blk(id)?`<div class="camact"><button data-crp="${esc(id)}">Melden</button><button data-cbk="${esc(id)}">Blockieren</button></div>`:''}</div>`).join('')}</div>
    ${iam&&!CAM.local&&!CAM.declined?`<p class="hint">Du bist diese Runde im Bild (nur Video, kein Ton).</p><button class="btn" id="camgo">Kamera einschalten</button><div class="links"><button class="lnk" id="camno">Nicht jetzt</button></div>`:''}${CAM.err?`<p class="hint">${esc(CAM.err)}</p>`:''}</div>`;}
  else CAM.stop();
  if(O.flash){h+=`<p class="tag pink-t">${esc(O.flash)}</p>`;O.flash='';}
  if(s.phase==='lobby'||(s.phase!=='result'&&!inRound)){
    const waiting=s.phase!=='lobby';
    h+=`<div class="panel">${waiting?'<p class="lbl">Runde l\u00e4uft \u2013 du bist ab der n\u00e4chsten dabei</p>':`<div class="codebig"><span class="lbl">Code zum Beitreten</span><b>${esc(s.code)}</b></div><div class="row" style="margin-top:10px"><button class="chip" id="invWa">Per WhatsApp einladen</button><button class="chip" id="invSh">Link teilen</button></div><p class="hint" id="invM"></p>`}
    <div class="pchips" style="margin-top:12px">${s.players.map(p=>`<span class="pc"><i class="dot ${p.online?'on':''}"></i>${avImg(p.av,'big',p.lv)}${esc(p.name)}${p.pid===s.hostPid?' \ud83d\udc51':''}${p.pid===me?' (du)':''}${isHost&&p.pid!==me?`<button data-kick="${esc(p.pid)}" aria-label="${esc(p.name)} entfernen">\u00d7</button>`:'<i style="width:8px"></i>'}</span>`).join('')}</div></div>`;
    if(isHost)h+=settingsHtml(s.cfg)+scoreTable(s.players,s.played)+`<div class="actions"><button class="btn gold" id="start" ${s.players.filter(p=>p.online).length<3?'disabled':''}>Runde starten${s.players.filter(p=>p.online).length<3?' (ab 3)':''}</button></div>`;
    else h+=(waiting?'':`<p class="hint center">Warte, bis ${E(s.hostPid)} die Runde startet \u2026</p>`)+scoreTable(s.players,s.played);
  }
  else if(s.phase==='reveal'){
    h+=(pv?cardHtml(pv.role,pv.cat,pv.word,pv,pv.smName):`<div class="card back"><p>Karte wird geladen \u2026</p></div>`);
    h+=s.seen.includes(me)?`<p class="hint center">Gesehen. Warte auf: ${s.order.filter(id=>!s.seen.includes(id)).map(E).join(', ')||'\u2013'}</p>`:`<div class="actions"><button class="btn" id="seen" ${pv?'':'disabled'}>Gesehen \u2013 weiter</button></div>`;
    if(isHost)h+=`<div class="links"><button class="lnk" id="go">Nicht warten \u2013 Hinweise starten</button></div>`;
  }
  else if(s.phase==='clues'){
    const cur=s.order[s.turn];
    h+=cardLine;
    if(cur===me)h+=`<div class="panel hot"><p class="lbl">Du bist dran: ein Wort zum Geheimwort</p><form class="add" id="cf"><input type="text" id="clueIn" maxlength="30" placeholder="Dein Hinweis" autocomplete="off"><button class="btn">OK</button></form></div>`;
    else h+=`<p class="tag"><b>${E(cur)}</b> ist dran \u2026</p>`;
    h+=`<div class="panel"><p class="lbl">Hinweise${s.clueRound>1?' \u2013 Runde '+s.clueRound:''}</p>${clueList()}</div>`;
    h+=fakeBoxO();
    if(isHost)h+=`<div class="links"><button class="lnk" id="skip">${E(cur)} \u00fcberspringen</button><button class="lnk" id="tovote">Direkt abstimmen</button></div>`;
  }
  else if(s.phase==='vote'){
    const myVote=O.sel,cand=s.cand.filter(id=>id!==me),voted=s.voted.includes(me);
    h+=cardLine+`<div class="panel"><div class="vhead"><h2>${s.tie?'Stichwahl!':'Wer ist die Fake Fresse?'}</h2><b class="timer" id="tt"></b></div>
    <div class="vote">${cand.map(id=>`<button data-vt="${esc(id)}" aria-pressed="${myVote===id}"><span>${E(id)}${myVote===id?' \u2713':''}</span><span class="cnt">${s.counts&&s.counts[id]?s.counts[id]:''}</span></button>`).join('')}</div>
    <p class="hint" id="tl">${s.voted.length} von ${s.order.length} haben abgestimmt${voted?' \u00b7 deine Stimme ist drin, \u00e4nderbar':''}.</p></div>
    ${s.tie&&s.lastVotes?tallyHtml(s.lastVotes.map(([v,t])=>[nm(v),nm(t)]),'Erste Abstimmung'):''}<div class="panel"><p class="lbl">Die Hinweise</p>${clueList()}</div>`+(s.tie?'':fakeBoxO());
    if(isHost)h+=`<div class="links"><button class="lnk" id="endvote">Jetzt aufl\u00f6sen</button>${!s.tie&&!s.voted.length?'<button class="lnk" id="more">Noch eine Hinweis-Runde</button>':''}</div>`;
  }
  else if(s.phase==='guess'){
    h+=guessHtml(nm(s.smPid),s.smPid===me);
  }
  else if(s.phase==='result'){
    const R=s.res;ACC.onResult(s);
    h+=ACC.gainHtml(s)+resultHtml({groupWins:R.groupWins,smName:nm(R.smPid),smAv:R.spyAv,fakeHint:R.fakeHint,word:R.word,guess:R.guess,right:R.right,caught:R.caught,accusedName:s.accused?nm(s.accused):null,seerName:R.seerPid?nm(R.seerPid):'',pun:R.pun,punFor:R.punFor,pkgHtml:pkgResult(R.pkg,R.extra,R.faked?{who:R.faked.pid,orig:R.faked.orig,text:R.faked.text}:null,nm)});
    h+=tallyHtml(Object.entries(R.votes).map(([v,t])=>[nm(v),nm(t)]),s.tie?'Stichwahl':'Abstimmung',nm(R.smPid))+scoreTable(s.players,s.played,p=>R.pts[p.pid]);

    h+=isHost?`<div class="actions"><button class="btn gold" id="start">N\u00e4chste Runde</button></div><div class="links"><button class="lnk" id="lobby">Spieler und Einstellungen</button></div>`:`<p class="tag">${E(s.hostPid)} startet die n\u00e4chste Runde.</p>`;
  }
  h+=`<div class="links"><button class="lnk" id="safety">Melden / Blockieren</button><button class="lnk" id="leave">${isHost?'Gruppe schlie\u00dfen':'Gruppe verlassen'}</button></div>`;
  paint(h);O.bind();CAM.attach();
};
O.bind=()=>{
  on('camgo',()=>CAM.start());on('safety',()=>SAFE.sheet());
  on('invWa',()=>shareInvite(O.pub.code,true));on('invSh',async()=>{const t=await shareInvite(O.pub.code,false);const m=document.getElementById('invM');if(m&&t)m.textContent=t;});
  app.querySelectorAll('[data-crp]').forEach(b=>b.onclick=()=>SAFE.report(b.dataset.crp));
  app.querySelectorAll('[data-cbk]').forEach(b=>b.onclick=()=>{const p=O.pub.players.find(x=>x.pid===b.dataset.cbk);if(p){SAFE.block(p.did,p.name);SAFE.toast(p.name+' ist blockiert.');O.lastJson='';O.render();}});on('camno',()=>{CAM.declined=true;O.render();});
  app.querySelectorAll('[data-fk]').forEach(b=>b.onclick=()=>{O.fkSel=+b.dataset.fk;O.render();const i=document.getElementById('fkIn');if(i)i.focus();});
  const fk=document.getElementById('fkf');if(fk)fk.onsubmit=e=>{e.preventDefault();const v=document.getElementById('fkIn').value.trim();if(!v||O.fkSel==null)return;O.act('fake',{idx:O.fkSel,text:v});O.fakeRid=O.pub.rid;O.fkSel=null;O.render();};
  const s=O.pub;
  if(O.host)bindSettings(s.cfg,reset=>{if(reset)O.H.nextSeer=0;O.act('cfg',{cfg:s.cfg});});
  app.querySelectorAll('[data-kick]').forEach(b=>b.onclick=()=>O.act('kick',{who:b.dataset.kick}));
  on('start',()=>O.act('start'));on('lobby',()=>O.act('lobby'));on('seen',()=>O.act('seen'));on('go',()=>O.act('go'));
  on('skip',()=>O.act('skip'));on('tovote',()=>O.act('tovote'));on('endvote',()=>O.act('endvote'));on('more',()=>O.act('more'));
  const cf=document.getElementById('cf');if(cf)cf.onsubmit=e=>{e.preventDefault();const i=document.getElementById('clueIn'),v=i.value.trim();if(!v)return;i.value='';O.act('clue',{text:v});};
  app.querySelectorAll('[data-vt]').forEach(b=>b.onclick=()=>{O.sel=b.dataset.vt;O.act('vote',{target:O.sel});O.render();});
  const gf=document.getElementById('gf');if(gf)gf.onsubmit=e=>{e.preventDefault();const v=document.getElementById('gin').value.trim();if(v)O.act('guess',{text:v});};
  on('nog',()=>O.act('noguess'));
  on('openPack',()=>{const g=ACC.gain;if(!g||!g.packs||!g.packs.length)return;const f=g.packs;g.packs=[];MODE='acc';ACC.openPack(f,()=>{MODE='online';O.lastJson='';O.render();});});
  on('leave',()=>{const b=document.getElementById('leave');if(O.host&&!b.dataset.sure){b.dataset.sure=1;b.textContent='Sicher? Alle fliegen raus \u2013 nochmal tippen';return;}O.leave();home();});
  if(s.phase==='vote'||s.phase==='guess'){const tot=s.phase==='vote'?(s.tie?Math.min(60,s.cfg.talk):s.cfg.talk)*1000:45000;
    const tick=()=>{const left=Math.max(0,s.endAt-(Date.now()+O.offset));ringTick(left,tot,'');const cd=document.getElementById('cd');if(cd)cd.textContent='Noch '+Math.ceil(left/1000)+' Sekunden';};tick();timer=setInterval(tick,250);}
};

/* ================= GEGEN DEN COMPUTER ================= */
/* Hinweisw\u00f6rter je Geheimwort: daran erkennen die Computer-Spieler, ob ein Hinweis passt. */
const CLUES={
 'D\u00f6ner':'Spie\u00df,Fleisch,Brot,So\u00dfe,Imbiss','Baklava':'Pistazie,Sirup,S\u00fc\u00df,Bl\u00e4tterteig,Nachtisch','Lahmacun':'D\u00fcnn,Hackfleisch,Rollen,Zitrone,Teig','Ayran':'Salzig,Joghurt,Getr\u00e4nk,Kalt,Schaum',
 'Falafel':'Kichererbse,Frittiert,B\u00e4llchen,Vegetarisch,Sesamso\u00dfe','Simit':'Sesam,Ring,B\u00e4cker,Fr\u00fchst\u00fcck,Knusprig','\u00c7ay':'Tulpenglas,Hei\u00df,Zucker,Teekanne,Schwarz','K\u00fcnefe':'F\u00e4den,K\u00e4se,Sirup,Hei\u00df,Ofen',
 'Pizza':'Ofen,K\u00e4se,Italien,Salami,Lieferung','Pommes':'Frittiert,Ketchup,Kartoffel,Salz,Mayo','Sushi':'St\u00e4bchen,Reis,Fisch,Japan,Algen','Eis':'Waffel,Kalt,Kugel,Sommer,Schmelzen',
 'Brandenburger Tor':'Quadriga,S\u00e4ulen,Silvester,Pariser Platz,Wahrzeichen','Fernsehturm':'Kugel,Alexanderplatz,Hoch,Aussicht,Antenne','U-Bahn':'Tunnel,Gleis,Ticket,BVG,Station','Spree':'Fluss,Boot,Ufer,Br\u00fccke,Wasser',
 'Currywurst':'So\u00dfe,Pommes,Imbiss,Pappteller,Gew\u00fcrz','Sp\u00e4ti':'Nachts,Bier,Kiosk,Ecke,Snacks','Kudamm':'Schaufenster,Einkaufen,Luxus,Boulevard,Ged\u00e4chtniskirche','Tempelhofer Feld':'Rollbahn,Flughafen,Drachen,Grillen,Weite',
 'Reichstag':'Kuppel,Bundestag,Politik,Glas,Abgeordnete','Mauerpark':'Karaoke,Flohmarkt,Sonntag,Mauer,Prenzlauer Berg','Berghain':'T\u00fcrsteher,Techno,Club,Schlange,Wochenende','Zoo':'Panda,Tiere,Gehege,Eintritt,Affen',
 'Elektriker':'Kabel,Strom,Sicherung,Leitung,Lampe','Klempner':'Rohr,Wasser,Toilette,Zange,Abfluss','Pilot':'Cockpit,Flugzeug,Himmel,Uniform,Landung','B\u00e4cker':'Mehl,Br\u00f6tchen,Fr\u00fch,Ofen,Teig',
 'Friseur':'Schere,Haare,F\u00f6hn,Termin,Spiegel','Zahnarzt':'Bohrer,Z\u00e4hne,Spritze,Karies,Stuhl','Polizist':'Uniform,Blaulicht,Streife,Ausweis,Festnahme','Koch':'Pfanne,K\u00fcche,Rezept,Messer,Restaurant',
 'Lehrer':'Tafel,Schule,Noten,Klasse,Hausaufgaben','Feuerwehr':'Leiter,L\u00f6schen,Sirene,Schlauch,Rot','Taxifahrer':'Taxameter,Fahrgast,Auto,Gelb,Trinkgeld','G\u00e4rtner':'Hecke,Pflanzen,Erde,Gie\u00dfkanne,Rasen',
 'Katze':'Schnurren,Miau,Pfoten,Maus,Krallen','Hund':'Leine,Bellen,Gassi,Knochen,Treu','Elefant':'R\u00fcssel,Gro\u00df,Grau,Sto\u00dfz\u00e4hne,Afrika','Pinguin':'Frack,Eis,Watscheln,Antarktis,Fisch',
 'Giraffe':'Hals,Flecken,Gro\u00df,Bl\u00e4tter,Afrika','L\u00f6we':'M\u00e4hne,K\u00f6nig,Br\u00fcllen,Savanne,Raubkatze','Ratte':'Kanal,Schwanz,Nagetier,Keller,Falle','Biene':'Honig,Summen,Stachel,Blume,Wabe',
 'Hai':'Flosse,Meer,Z\u00e4hne,Gef\u00e4hrlich,Schwimmen','Papagei':'Nachplappern,Bunt,Federn,Sprechen,K\u00e4fig','Schildkr\u00f6te':'Panzer,Langsam,Alt,Reptil,Ei','Kamel':'H\u00f6cker,W\u00fcste,Spucken,Durst,Reiten',
 'K\u00fchlschrank':'Kalt,K\u00fcche,Milch,T\u00fcr,Gefrierfach','Waschmaschine':'Schleudern,W\u00e4sche,Trommel,Waschpulver,Bad','Sofa':'Kissen,Wohnzimmer,Gem\u00fctlich,Liegen,Fernsehen','Steckdose':'Strom,Stecker,Wand,Kabel,Ladeger\u00e4t',
 'Herd':'Kochplatte,Kochen,Topf,Hei\u00df,Backofen','Heizung':'Thermostat,Warm,Winter,Heizk\u00f6rper,Gas','Spiegel':'Reflexion,Glas,Bad,Gesicht,Schminken','Wecker':'Klingeln,Morgen,Aufstehen,Uhr,Schlummern',
 'Badewanne':'Schaum,Wasser,Entspannen,Badezimmer,Ente','Staubsauger':'Beutel,Saugen,Laut,Teppich,Putzen','Fernbedienung':'Batterie,Kn\u00f6pfe,Fernseher,Sofa,Umschalten','Kerze':'Docht,Wachs,Flamme,Romantisch,Feuerzeug',
 'Fu\u00dfball':'Abseits,Tor,Elfmeter,Stadion,Schiedsrichter','Schwimmen':'Bahn,Wasser,Badehose,Kraulen,Becken','Schach':'Matt,K\u00f6nig,Dame,Brett,Strategie','Boxen':'Handschuh,Ring,Faust,K.o.,Runde',
 'Kino':'Popcorn,Leinwand,Film,Ticket,Dunkel','Konzert':'B\u00fchne,Musik,Band,Publikum,Lautsprecher','Bowling':'Strike,Kegel,Kugel,Bahn,Schuhe','Angeln':'K\u00f6der,Fisch,Rute,See,Geduld',
 'Fitnessstudio':'Hanteln,Muskeln,Training,Laufband,Schwitzen','Tischtennis':'Netz,Schl\u00e4ger,Ball,Platte,Aufschlag','Ski':'Piste,Schnee,Berg,Lift,Winter','Zelten':'Schlafsack,Natur,Lagerfeuer,Heringe,Drau\u00dfen',
 'Strand':'Sand,Meer,Sonne,Handtuch,Muscheln','Flughafen':'Gate,Koffer,Abflug,Kontrolle,Terminal','Hotel':'Rezeption,Zimmer,Fr\u00fchst\u00fcck,Schl\u00fcsselkarte,Pool','Koffer':'Rollen,Packen,Reise,Schwer,Gep\u00e4ck',
 'Istanbul':'Bosporus,Moschee,Basar,T\u00fcrkei,M\u00f6wen','Kreuzfahrt':'Deck,Schiff,Meer,Kabine,Buffet','Sonnencreme':'Lichtschutz,Haut,Sonnenbrand,Eincremen,Strand','Reisepass':'Stempel,Foto,Grenze,Ausweis,Visum',
 'W\u00fcste':'D\u00fcne,Sand,Hitze,Kamel,Oase','Berge':'Gipfel,Wandern,Aussicht,H\u00f6he,Schnee','Freizeitpark':'Achterbahn,Schlange,Fahrgesch\u00e4ft,Zuckerwatte,Schreien','Souvenir':'Magnet,Andenken,Kaufen,Mitbringsel,Kitsch'
};
const clueList=w=>(CLUES[w]||'').split(',').filter(Boolean);
/* passt ein Hinweis zum Wort? */
function fits(clue,w){const c=norm(clue),n=norm(w);if(!c)return false;if(c.length>=4&&(n.includes(c)||c.includes(n)))return true;return clueList(w).some(x=>{const y=norm(x);return y===c||(c.length>=5&&y.length>=5&&lev(c,y)<=1);});}
const BOTN=['Ayla','Deniz','Jonas','Lea','Malik'];
const B={S:null,tm:null};
B.fresh=()=>({phase:'setup',name:ls.get('sm_name','')||'Ich',bots:4,played:0,used:[],nextSeer:0,players:[],r:null});
B.load=()=>{const j=ls.get('storymaker_bots',null);B.S=j&&j.name?j:B.fresh();if(B.S.phase!=='setup'&&!B.S.r)B.S.phase='setup';if(B.S.phase==='clues'||B.S.phase==='vote')B.S.phase='setup';};
B.cfg=()=>L.S.cfg;
/* Welches Wort vermutet ein Spieler ohne Wort? Punkte je passendem Hinweis + Hinweis auf der Karte */
B.believe=(i,noise)=>{const r=B.S.r,cands=WORDS[r.cat].map(w=>w[0]);let best=null,bs=-1;
  cands.forEach(w=>{let s=0;r.clues.forEach(c=>{if(c.who!==i&&fits(c.text,w))s+=c.who===r.tip&&i===r.sm?2:1;});
    if(i===r.sm){const h=WORDS[r.cat].find(x=>x[0]===w)[1];if(r.hints.includes(h))s+=1.5;if(r.pkg==='hint'&&fits(r.extra,w))s+=2;}
    s+=Math.random()*noise;if(s>bs){bs=s;best=w;}});return best;};
B.botClue=i=>{const r=B.S.r,said=r.clues.map(c=>norm(c.text));let w=r.word;
  if(i===r.sm||i===r.seer){w=(r.clues.length||r.hints.length||r.pkg==='hint')&&Math.random()<(i===r.sm&&r.pkg==='hint'?0.8:0.55)?B.believe(i,0.9):pick(WORDS[r.cat])[0];} /* blufft nicht immer treffsicher */
  const opts=clueList(w).filter(x=>!said.includes(norm(x)));return opts.length?pick(opts):pick(['Hmm','Typisch','Kenn ich','Klassiker']);};
B.botVote=i=>{const r=B.S.r,cand=r.cand.filter(c=>c!==i);if(!cand.length)return null;
  if(i===r.seer&&cand.includes(r.sm))return r.sm;
  const w=i===r.sm?B.believe(i,0.3):r.word;let best=cand[0],bs=-1;
  cand.forEach(c=>{const mine=r.clues.filter(x=>x.who===c);let s=mine.length?mine.reduce((a,x)=>a+(fits(x.text,w)?0:2),0)/mine.length:1;if(c===0)s*=0.85;s+=Math.random()*1.2;if(s>bs){bs=s;best=c;}});return best;};
B.start=()=>{const S=B.S,keep=S.players.length===S.bots+1,old=S.players;if(!keep)S.played=0;
  S.players=[{name:S.name,score:keep?old[0].score:0}].concat(BOTN.slice(0,S.bots).map((n,k)=>({name:n,bot:true,score:keep?old[k+1].score:0})));
  S.r=Object.assign(drawRound(S.players.length,B.cfg(),S,true),{clues:[],turn:0,clueRound:1,cand:[...Array(S.players.length).keys()],votes:{},tie:false,sel:null,accused:null,caught:false,guess:'',right:false,pts:{},pun:'',punFor:'',rid:Date.now()});
  S.phase='card';B.render();};
B.run=()=>{clearTimeout(B.tm);const S=B.S,r=S.r;if(S.phase!=='clues')return;
  if(r.turn>=r.order.length){
    if(r.sm!==0&&r.pkg==='fake'&&!r.faked){const tg=r.clues.map((c,k)=>[c,k]).filter(([c])=>c.who!==r.sm);const mine=tg.filter(([c])=>c.who===0);const pickT=mine.length&&Math.random()<0.7?mine[mine.length-1]:(tg.length?pick(tg):null);
      if(pickT){const [c,k]=pickT;const wrong=pick(WORDS[r.cat].filter(w=>w[0]!==r.word))[0];const t=pick(clueList(wrong).filter(x=>!fits(x,r.word)))||'Hmm';r.faked={idx:k,who:c.who,orig:c.text,text:t};c.text=t;}}
    S.phase='vote';r.sel=null;B.render();return;}
  const who=r.order[r.turn];if(who===0){B.render();return;}
  B.render();const rid=r.rid;B.tm=setTimeout(()=>{if(B.S.r!==r||r.rid!==rid||MODE!=='bots')return;r.clues.push({who,text:B.botClue(who),round:r.clueRound});r.turn++;B.run();},900+rnd(700));};
B.vote=()=>{const S=B.S,r=S.r;r.votes={0:r.sel};for(let i=1;i<S.players.length;i++){const v=B.botVote(i);if(v!=null)r.votes[i]=v;}
  const c={};Object.values(r.votes).forEach(v=>c[v]=(c[v]||0)+1);const max=Math.max(0,...Object.values(c)),top=Object.keys(c).filter(k=>c[k]===max).map(Number);
  if(top.length===1){r.accused=top[0];r.caught=top[0]===r.sm;
    if(r.caught&&r.sm===0){S.phase='guess';B.render();return;}
    if(r.caught){r.guess=B.believe(r.sm,0.2);r.right=same(r.guess,r.word);}
    B.finish();}
  else if(!r.tie){r.tie=true;r.cand=top;r.sel=null;r.lastVotes=r.votes;r.votes={};S.phase='vote';B.render();return;}
  else{r.accused=null;B.finish();}};
B.finish=()=>{const S=B.S,r=S.r,o=scoreRound(r,S.players.length,B.cfg(),S.players.map(p=>p.name));S.players.forEach((p,i)=>p.score+=o.pts[i]);Object.assign(r,o);S.played++;S.phase='result';B.render();};
B.render=()=>{
  clearInterval(timer);ls.set('storymaker_bots',B.S);
  const S=B.S,P=S.players,r=S.r,nm=i=>(i===0?avImg(O.av,'',ACC.lv()):avImg(GUEST[(i*5+3)%GUEST.length]))+esc(P[i].name);let h='';
  const clueHtml=()=>r.clues.length?`<ul class="clues">${r.clues.map(c=>`<li><span>${nm(c.who)}${c.who===0&&P[0].name!=='Ich'?' (du)':''}</span><b>${esc(c.text)}</b></li>`).join('')}</ul>`:'<p class="hint">Noch keine Hinweise.</p>';
  const info=r?{hints:r.hints,tipName:r.tip>=0&&P[r.tip]?P[r.tip].name:'',pkg:r.pkg,extra:r.extra,fakeUsed:!!r.faked,spyAv:r.spyAv}:{};
  const fakeBox=()=>r.sm===0&&r.pkg==='fake'&&!r.faked&&!r.tie?fakeHtml(r.clues.map((c,k)=>[k,P[c.who].name,c.text]).filter(([k])=>r.clues[k].who!==0),r.fkSel):'';
  const line=()=>peekHtml(r.sm===0?'sm':r.seer===0?'seer':'word',r.cat,r.word,r.sm===0?smLine(info):r.seer===0?`<p>${esc(P[r.sm].name)} ist die Fake Fresse</p>`:'',O.av,ACC.lv(),r.spyAv);
  const line0=()=>r.sm===0?smLine(info):r.seer===0?`<p class="tag">Du bist der Wissende \u00b7 ${nm(r.sm)} ist die Fake Fresse</p>`:`<p class="tag">Dein Wort: <b>${esc(r.word)}</b></p>`;
  if(S.phase==='setup'){
    h=`<div class="panel"><p class="lbl">Dein Name</p><input type="text" id="bn" maxlength="18" value="${esc(S.name)}" autocomplete="off">
    <p class="lbl" style="margin-top:14px">Computer-Gegner</p><div class="row">${[2,3,4,5].map(n=>`<button class="chip" data-bots="${n}" aria-pressed="${S.bots===n}">${n}</button>`).join('')}</div>
    <p class="hint">Die Computer-Spieler geben Hinweise, bluffen als Fake Fresse und stimmen ab.</p></div>${settingsHtml(B.cfg())}${scoreTable(P,S.played)}
    <div class="actions"><button class="btn gold" id="bgo">Testspiel starten</button></div><div class="links"><button class="lnk" id="homeB">Zur\u00fcck zur Auswahl</button></div>`;
  }else if(S.phase==='card'){
    h=cardHtml(r.sm===0?'sm':r.seer===0?'seer':'word',r.cat,r.word,info,P[r.sm].name)+`<div class="actions"><button class="btn" id="bseen">Gesehen \u2013 los geht's</button></div>`;
  }else if(S.phase==='clues'){
    const cur=r.order[r.turn];
    h=line()+(cur===0?`<div class="panel hot"><p class="lbl">Du bist dran: ein Wort zum Geheimwort</p><form class="add" id="bcf"><input type="text" id="clueIn" maxlength="30" placeholder="Dein Hinweis" autocomplete="off"><button class="btn">OK</button></form></div>`:`<p class="tag"><b>${nm(cur)}</b> \u00fcberlegt \u2026</p>`)
     +`<div class="panel"><p class="lbl">Hinweise${r.clueRound>1?' \u2013 Runde '+r.clueRound:''}</p>${clueHtml()}</div>`+fakeBox();
  }else if(S.phase==='vote'){
    const cand=r.cand.filter(i=>i!==0);
    h=line()+`<div class="panel"><h2 style="font-size:22px">${r.tie?'Stichwahl! Wer ist es?':'Wer ist die Fake Fresse?'}</h2><div class="vote">${cand.map(i=>`<button data-bv="${i}" aria-pressed="${r.sel===i}"><span>${nm(i)}</span><span>${r.sel===i?'\u2713':''}</span></button>`).join('')}</div>${r.tie?'<p class="hint">Gleichstand \u2013 nur zwischen diesen Spielern.</p>':''}</div>
    ${r.tie&&r.lastVotes?tallyHtml(Object.entries(r.lastVotes).map(([v,t])=>[P[v].name,P[t].name]),'Erste Abstimmung'):''}<div class="panel"><p class="lbl">Die Hinweise</p>${clueHtml()}</div>${fakeBox()}
    <div class="actions"><button class="btn pink" id="bvote" ${r.sel==null?'disabled':''}>Stimme abgeben</button></div>${!r.tie&&r.clueRound<3?'<div class="links"><button class="lnk" id="bmore">Noch eine Hinweis-Runde</button></div>':''}`;
  }else if(S.phase==='guess'){
    h=guessHtml(P[0].name,true);
  }else if(S.phase==='result'){
    h=resultHtml({groupWins:r.groupWins,smName:P[r.sm].name,smAv:r.spyAv,fakeHint:r.fakeHint,word:r.word,guess:r.guess,right:r.right,caught:r.caught,accusedName:r.accused!=null?P[r.accused].name:null,seerName:r.seer>=0?P[r.seer].name:'',pun:r.pun,punFor:r.punFor,pkgHtml:pkgResult(r.pkg,r.extra,r.faked,i=>P[i].name)})
     +tallyHtml(Object.entries(r.votes).map(([v,t])=>[P[v].name,P[t].name]),r.tie?'Stichwahl':'Abstimmung',P[r.sm].name)
     +scoreTable(P.map((p,i)=>({...p,i})),S.played,p=>r.pts[p.i])
     +`<details class="panel set"><summary><b>Alle Hinweise</b><small>${r.clues.length}</small></summary><div class="sec">${clueHtml()}</div></details>
     <div class="actions"><button class="btn gold" id="bgo">N\u00e4chste Runde</button></div><div class="links"><button class="lnk" id="bset">Einstellungen</button></div>`;
  }
  paint(h);window.scrollTo(0,0);B.bind();
};
B.bind=()=>{
  const S=B.S,r=S.r;
  const bn=document.getElementById('bn');if(bn)bn.oninput=()=>{S.name=bn.value.trim().slice(0,18)||'Ich';ls.set('storymaker_bots',S);};
  app.querySelectorAll('[data-bots]').forEach(b=>b.onclick=()=>{S.bots=+b.dataset.bots;S.played=0;S.players=[];B.render();});
  if(S.phase==='setup'||S.phase==='result')bindSettings(B.cfg(),reset=>{if(reset)S.nextSeer=0;ls.set('storymaker_v1',L.S);B.render();});
  on('bgo',B.start);on('bset',()=>{S.phase='setup';B.render();});on('homeB',()=>{clearTimeout(B.tm);home();});
  on('bseen',()=>{S.phase='clues';B.run();});
  const cf=document.getElementById('bcf');if(cf)cf.onsubmit=e=>{e.preventDefault();const v=document.getElementById('clueIn').value.trim();if(!v)return;r.clues.push({who:0,text:v.slice(0,30),round:r.clueRound});r.turn++;B.run();};
  app.querySelectorAll('[data-bv]').forEach(b=>b.onclick=()=>{r.sel=+b.dataset.bv;B.render();});
  on('bvote',()=>{if(r.sel!=null)B.vote();});
  on('bmore',()=>{r.clueRound++;r.turn=0;S.phase='clues';B.run();});
  const gf=document.getElementById('gf');if(gf)gf.onsubmit=e=>{e.preventDefault();const g=document.getElementById('gin').value.trim();if(!g)return;r.guess=g;r.right=same(g,r.word);B.finish();};
  on('nog',()=>B.finish());
  app.querySelectorAll('[data-fk]').forEach(b=>b.onclick=()=>{r.fkSel=+b.dataset.fk;B.render();const i=document.getElementById('fkIn');if(i)i.focus();});
  const fk=document.getElementById('fkf');if(fk)fk.onsubmit=e=>{e.preventDefault();const v=document.getElementById('fkIn').value.trim().slice(0,30);if(!v||r.fkSel==null||r.faked)return;const c=r.clues[r.fkSel];r.faked={idx:r.fkSel,who:c.who,orig:c.text,text:v};c.text=v;r.fkSel=null;B.render();};
};

/* ---------- Himmel & Start ---------- */
function sky(){const c=document.getElementById('sky'),x=c.getContext('2d'),d=Math.min(2,devicePixelRatio||1);c.width=innerWidth*d;c.height=innerHeight*d;let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;
  for(let i=0;i<140;i++){x.globalAlpha=.25+r()*.6;x.fillStyle=r()<.15?'#ffc94d':'#ffffff';x.beginPath();x.arc(r()*c.width,r()*c.height,(r()*1.3+.3)*d,0,7);x.fill();}}
addEventListener('resize',sky);sky();
addEventListener('pagehide',()=>{if(O.t&&!O.host)O.t.send({t:'bye',pid:O.pid});});
window.claude?.hot?.snapshot?.(()=>L.S);
const boot=d=>{L.load(d);consent(()=>ACC.init().then(()=>{if(/^#[A-Z0-9]{4}$/i.test(location.hash)){MODE='online';O.join();}else if(ACC_ON&&!ACC.user&&ACC.mode!=='guest')ACC.entry(home);else home();}));};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{});
/* Live-Update (nur App): neue Fassung von der Webseite holen, beim n\u00e4chsten \u00d6ffnen aktiv. Bilder, die in der App fehlen, kommen von der Webseite. */
const LIVE_BASE=(CFG.shareBase||'https://fakefresse.celebis.de/').replace(/#.*$/,'');
if(NATIVE){
  try{localStorage.setItem('ff_live_ok',String(window.FF_LIVE||''));}catch(e){}
  document.addEventListener('error',e=>{const t=e.target;if(t&&t.tagName==='IMG'&&!t.dataset.rf){const src=t.getAttribute('src')||'';if(/^av\//.test(src)){t.dataset.rf=1;t.src=LIVE_BASE+src;}}},true);
  const liveCheck=async()=>{try{const url=LIVE_BASE+'live.json?t='+Date.now();let d=null;const H=window.Capacitor.Plugins&&window.Capacitor.Plugins.CapacitorHttp;
    if(H){const r=await H.get({url,responseType:'json'});d=typeof r.data==='string'?JSON.parse(r.data):r.data;}else{d=await (await fetch(url,{cache:'no-store'})).json();}
    const cur=window.FF_LIVE||window.FF_BUILD||0;if(!d||!(d.v>cur)||(d.min||1)>1||typeof d.js!=='string'||typeof d.css!=='string')return;
    localStorage.setItem('ff_live',JSON.stringify({v:d.v,js:d.js,css:d.css}));LIVE_READY=true;}catch(e){}};
  var LIVE_READY=false;setTimeout(liveCheck,4000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')return;if(LIVE_READY&&!O.code&&MODE==='home')location.reload();else liveCheck();});
}
}
