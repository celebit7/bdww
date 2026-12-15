#!/usr/bin/env python3
"""Erzeugt alle HTML-Seiten. Aufruf: python3 _build/build.py  (aus dem Seitenordner)
Texte hier ändern, dann neu bauen. Kopf, Menü, Fuß und Handy-Leiste sind überall gleich."""
import os, html, json
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOMAIN = 'https://thermendienst.de'
TEL, TELH = 'tel:+493082690221', '030 8269 0221'
WA, WAH = 'https://wa.me/493075666759', '030 7566 6759'
MAIL = 'service@thermendienst.de'
FIRMA = 'BeDeWo Plus UG (haftungsbeschränkt)'
ANSCHRIFT = ADR = 'Landhausstraße 31, 10717 Berlin'
STANDORT = 'Frankfurter Allee 65, 10247 Berlin'
MEISTERBETRIEB = 'BeDeWo Plus UG (haftungsbeschränkt)'
HERO = '/assets/img/meister.webp'  # altes Meister-Foto (Reserve)
CDN = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3II3RdI5ZSCDxpVX8duKBt7O8ln/'
CREW_AKTION = CDN + 'b74b4591-d698-4bb0-8c03-b1ed6cbae50f.mp4'  # 3 Monteure: Kick + Speicher
CREW_LOOP = CDN + 'd6213279-2efa-4e62-a74b-60e4285d6e78.mp4'    # Ruhe-Loop
CREW_POSTER = CDN + '2b4f24d1-0712-4117-87b6-0aa2e0e197d7.jpg'
ETA = '<p class="eta">ab 30 Min. vor Ort. Bei Verkehr, Baustellen oder gesperrten Straßen kann es länger dauern.</p>'
LOGO = '<svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#ff5a1f"/><path d="M7 19 20 8l13 11" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 18v14M27 18v14M13 25h14" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/></svg>'

SVC = [  # slug, kurz, kicker, h1, lead, preise, foto, text1, text2, liste, faq, title
 ('gastherme-berlin','Gastherme','Therme und Warmwasser','Gastherme Reparatur und Wartung in Berlin',
  'Kein warmes Wasser, Fehlercode im Display oder der Druck fällt ab? Wir reparieren Ihre Gastherme schnell, in ganz Berlin.',
  ['Thermen-Notdienst ab 149 €','Thermenwartung ab 129 €'],'therme',
  'Unsere Installateur- und Heizungsbauermeister reparieren und warten Gasthermen und Kombithermen aller gängigen Hersteller. Sie sprechen direkt mit dem Betrieb, der auch zu Ihnen kommt, und erfahren den Preis vor Arbeitsbeginn.',
  'Eine jährliche Thermenwartung spart Gas, verhindert Ausfälle im Winter und sichert die Herstellergarantie. Sie bekommen ein Wartungsprotokoll, das Sie auch für Vermieter, Hausverwaltung oder Versicherung nutzen können.',
  ['Thermen-Notdienst rund um die Uhr','Fehlercodes und Störungen beheben','Thermenwartung mit Abgasmessung','Wasserdruck einstellen und nachfüllen','Zündung, Brenner und Pumpe reparieren','Ausdehnungsgefäß prüfen und tauschen','Thermentausch mit Angebot','Protokoll für Vermieter und Hausverwaltung'],
  [('Was kostet eine Thermenwartung in Berlin?','Die Thermenwartung gibt es ab 129 € inklusive Protokoll. Den Gesamtpreis nennen wir vor Arbeitsbeginn.'),
   ('Was kostet der Thermen-Notdienst?','Ab 149 €. An- und Abfahrt berechnen wir wie Arbeitszeit. Mo–Fr ab 18 Uhr kommen 50 % dazu, am Wochenende sowie an Sonn- und Feiertagen 100 %.'),
   ('Wer zahlt die Thermenwartung in der Mietwohnung?','Das regelt der Mietvertrag. Ist sie vereinbart, kann der Vermieter die Wartung als Betriebskosten umlegen. Den Auftrag erteilt in der Regel der Vermieter oder die Hausverwaltung.')],
  'Gastherme Berlin: Notdienst, Reparatur, Wartung','ab 129 €'),
 ('boiler-berlin','Boiler','Boiler und Speicher','Boiler und Warmwasserspeicher in Berlin',
  'Boiler heizt nicht mehr, tropft oder macht Geräusche? Wir reparieren, entkalken oder tauschen Ihren Warmwasserspeicher.',
  ['Boiler entkalken ab 250 €','Boiler tauschen ab 700 € (nur Montage)'],'sanitaer',
  'Ob kleiner Untertischspeicher in der Küche oder großer Wandspeicher im Bad: Wir prüfen Heizstab, Thermostat, Sicherheitsventil und Anode und sagen Ihnen ehrlich, ob sich die Reparatur noch lohnt.',
  'Lohnt sie sich nicht, bekommen Sie ein Angebot für ein neues Gerät mit Montage. Den alten Boiler nehmen wir mit.',
  ['Boiler reparieren','Entkalken und Anode tauschen','Heizstab und Thermostat tauschen','Sicherheitsventil erneuern','Neuen Boiler montieren','Untertischspeicher in Küche und Bad','Altgerät entsorgen','Prüfprotokoll'],
  [('Was kostet ein neuer Boiler mit Montage?','Die Montage kostet ab 700 €, das Gerät kommt dazu. Das Gerät richtet sich nach Größe und Leistung, Sie bekommen vorher ein Angebot.'),
   ('Lohnt sich Entkalken?','Ja, wenn der Boiler noch intakt ist. Kalk kostet Strom und verkürzt die Lebensdauer. Entkalken gibt es ab 250 €.')],
  'Boiler Berlin: Reparatur, Entkalken, Austausch','ab 149 €'),
 ('durchlauferhitzer-berlin','Durchlauferhitzer','Tausch und Reparatur','Durchlauferhitzer tauschen in Berlin',
  'Wasser bleibt kalt, Sicherung fliegt oder der Durchlauferhitzer tropft? Unsere Elektromeister tauschen ihn sauber und sicher.',
  ['Durchlauferhitzer tauschen ab 380 €','Gerät extra'],'durchlauferhitzer',
  'Ein Durchlauferhitzer hängt am Starkstrom. Den Anschluss darf nur ein eingetragener Elektrofachbetrieb machen. Wir sind Elektro-Meisterbetrieb und prüfen Leitung, Absicherung und Anschluss, bevor das neue Gerät läuft.',
  'Der Austausch kostet ab 380 € für Montage und Prüfung an einem vorhandenen, intakten Anschluss. Den Gesamtpreis nennen wir vor Arbeitsbeginn. Das Gerät besorgen wir auf Wunsch gleich mit oder montieren Ihres.',
  ['Durchlauferhitzer austauschen','Fehlersuche und Reparatur','Elektronischen Durchlauferhitzer nachrüsten','Gas-Durchlauferhitzer (Gastherme) reparieren','Starkstromanschluss prüfen','Absicherung und Leitung prüfen','Altgerät entsorgen','Prüfprotokoll für Vermieter'],
  [('Was kostet der Austausch eines Durchlauferhitzers?','Ab 380 € für Montage und Prüfung an einem vorhandenen, intakten Anschluss mit bis zu 60 Minuten Arbeitszeit. An- und Abfahrt rechnen wir wie Arbeitszeit. Das Gerät kommt dazu. Muss Leitung oder Absicherung erneuert werden, nennen wir den Preis vorher.'),
   ('Darf ich den Durchlauferhitzer selbst anschließen?','Nein. Der Anschluss an Starkstrom ist Sache eines eingetragenen Elektrofachbetriebs. Sonst riskieren Sie Brand und Versicherungsschutz.'),
   ('Bringen Sie das Gerät mit?','Auf Wunsch ja. Wir empfehlen ein elektronisch geregeltes Gerät, das spart Strom.')],
  'Durchlauferhitzer Berlin: Austausch ab 380 €','ab 380 €'),
 ('heizung-berlin','Heizung','Heizkörper und Anlage','Heizung reparieren in Berlin',
  'Heizung kalt, Heizkörper gluckern oder Druck weg? Wir bringen Ihre Heizung schnell wieder zum Laufen.',
  ['Heizungsnotdienst ab 149 €','Wartung ab 129 €'],'heizung',
  'Wir reparieren Gas-, Öl- und Brennwertheizungen aller gängigen Hersteller sowie Heizkörper, Thermostate und Pumpen. Im Notdienst kommen wir sofort, sonst am selben oder nächsten Tag.',
  'Jeder Einsatz wird mit Fotos und Bericht dokumentiert. Das hilft Ihnen gegenüber Vermieter, Hausverwaltung und Versicherung.',
  ['Heizungsnotdienst rund um die Uhr','Störungen und Fehlercodes beheben','Heizungswartung mit Protokoll','Heizkörper entlüften und Druck einstellen','Thermostate, Ventile und Pumpen tauschen','Hydraulischer Abgleich','Heizkörper versetzen oder tauschen','Gutachten bei Heizungsschäden'],
  [('Was kostet der Heizungsnotdienst?','Ab 149 €. An- und Abfahrt berechnen wir wie Arbeitszeit. Mo–Fr ab 18 Uhr kommen 50 % dazu, am Wochenende sowie an Sonn- und Feiertagen 100 %. Den Gesamtpreis erfahren Sie vor Arbeitsbeginn.'),
   ('Welche Heizungen reparieren Sie?','Gas-, Öl- und Brennwertheizungen, Gasthermen, Heizkörper und Warmwasserbereiter.')],
  'Heizung reparieren Berlin, Notdienst ab 149 €','ab 149 €'),
 ('ofen-berlin','Öfen','Öfen und Elektroheizung','Nachtspeicher und Öfen in Berlin',
  'Der Nachtspeicher wird nicht warm oder der Gasofen geht aus? Wir reparieren, prüfen und tauschen Ihre Öfen.',
  ['Nachtspeicher und Öfen ab 399 €','Preis auf Anfrage, je nach Modell'],'ofen',
  'In vielen Berliner Altbauwohnungen heizen noch Nachtspeicheröfen oder Gas-Außenwandheizer. Wir reparieren Laderegler, Heizelemente und Thermostate und prüfen die Sicherheit.',
  'Wenn sich die Reparatur nicht mehr lohnt, beraten wir Sie zu sparsamen Alternativen wie modernen Elektro-Speicherheizungen oder Infrarotheizungen und bauen sie ein.',
  ['Nachtspeicherofen reparieren','Laderegler und Heizelemente tauschen','Gasofen und Außenwandheizer reparieren','Sicherheitsprüfung mit Protokoll','Austausch gegen moderne Elektroheizung','Infrarotheizung montieren','Altgeräte fachgerecht entsorgen','Beratung für Vermieter'],
  [('Was kostet die Reparatur eines Nachtspeicherofens?','Preis auf Anfrage, je nach Modell ab 399 €. Den Gesamtpreis nennen wir vor Arbeitsbeginn.'),
   ('Enthalten alte Nachtspeicheröfen Asbest?','Geräte bis etwa 1984 können Asbest enthalten. Dann öffnen wir sie nicht und beraten Sie zum fachgerechten Ausbau durch eine zugelassene Fachfirma.')],
  'Nachtspeicherofen und Gasofen Berlin: Reparatur','ab 399 €'),
]
ETA_FAQ = ('Wie schnell sind Sie da?','Im Notfall sind wir ab 30 Minuten vor Ort. Bei Verkehr, Baustellen oder gesperrten Straßen kann es länger dauern.')
THEMEN = ['Gastherme','Boiler','Durchlauferhitzer','Heizung','Öfen','Notdienst oder Schaden','Anfrage als Hausverwaltung','Gewerbe oder Bauprojekt']

def ph(img, alt=''):
    return f'<div class="ph"><img src="/assets/img/{img}.webp" alt="{html.escape(alt)}" loading="lazy" onerror="this.remove()"></div>'


# Leistungskarten: neues Foto + kurzes Loop-Video (Video nur Desktop, per JS geladen)
CM_BASE = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3II3RdI5ZSCDxpVX8duKBt7O8ln/'  # später auf /assets/img + /assets/video umstellen
CARD_MEDIA = {  # slug: (bild_url, video_url), liegen auf dem eigenen Server (api/videos-holen.php)
    'gastherme-berlin': ('/assets/video/karte-gastherme.jpg', '/assets/video/karte-gastherme.mp4'),
    'boiler-berlin': ('/assets/video/karte-boiler.jpg', '/assets/video/karte-boiler.mp4'),
    'durchlauferhitzer-berlin': ('/assets/video/karte-durchlauferhitzer.jpg', '/assets/video/karte-durchlauferhitzer.mp4'),
    'heizung-berlin': ('/assets/video/karte-heizung.jpg', '/assets/video/karte-heizung.mp4'),
    'ofen-berlin': ('/assets/video/karte-ofen.jpg', '/assets/video/karte-ofen.mp4'),
}
def card_ph(slug, img, alt=''):
    m = CARD_MEDIA.get(slug)
    if not m: return ph(img, alt)
    return f'<div class="ph"><img src="{m[0]}" alt="{html.escape(alt)}" loading="lazy"><video muted loop playsinline preload="none" aria-hidden="true" data-src="{m[1]}"></video></div>'

import hashlib as _h
VER = _h.md5((open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','css','site.css'),'rb').read()+open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','js','site.js'),'rb').read()+open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','js','consent.js'),'rb').read())).hexdigest()[:8]

def page(path, title, desc, body, active='', noindex=False, schema=None):
    nav = [('/#leistungen','Leistungen'),('/preise','Preise'),('/fehlercode','Fehlercode'),('/termin','Termin')]
    navh = ''.join(f'<a href="{h}"{" aria-current=page" if h==active else ""}>{t}</a>' for h,t in nav)
    canon = DOMAIN + ('/' if path=='index' else '/'+path)
    sch = f'<script type="application/ld+json">{json.dumps(schema, ensure_ascii=False)}</script>' if schema else ''
    svc_links = ''.join(f'<a href="/{s[0]}">{s[1]}</a>' for s in SVC)
    return f'''<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{html.escape(title)} | Thermendienst</title><meta name="description" content="{html.escape(desc)}">
{'<meta name="robots" content="noindex">' if noindex else f'<link rel="canonical" href="{canon}">'}
<meta property="og:title" content="{html.escape(title)}"><meta property="og:description" content="{html.escape(desc)}"><meta property="og:image" content="{DOMAIN}/img/og.jpg"><meta property="og:locale" content="de_DE">
<meta name="theme-color" content="#121418"><link rel="icon" href="/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/css/site.css?v={VER}">{sch}
</head><body>
<header class="top"><div class="wrap"><a class="logo" href="/">{LOGO}<span>Thermendienst<small>Meisterbetrieb · Berlin</small></span></a>
<nav class="nav">{navh}</nav><a class="hcall" href="{TEL}">{TELH}</a><button class="menu" aria-label="Menü öffnen" aria-expanded="false" aria-controls="drawer"><span></span><span></span><span></span></button></div></header>
<div class="drawer" id="drawer" hidden><div class="dr-in" role="dialog" aria-label="Menü"><button class="dr-x" aria-label="Menü schließen">×</button>
<div class="dr-g"><h3>Leistungen</h3>{svc_links}<a href="/wartung">Wartung</a><a href="/hausverwaltungen">Hausverwaltungen</a></div>
<div class="dr-g"><h3>Online erledigen</h3><a href="/fehlercode">Fehlercode-Finder</a><a href="/foto-diagnose">Foto-Diagnose</a><a href="/termin">Termin buchen</a><a href="/status">Auftrag verfolgen</a><a href="/wartungsabo">Wartungs-Abo</a></div>
<div class="dr-g"><h3>Über uns</h3><a href="/preise">Preise und Stundensätze</a><a href="/ueber-uns">Warum wir</a><a href="/fragen">Häufige Fragen</a><a href="/einsatzgebiet">Einsatzgebiet</a><a href="/kontakt">Kontakt</a></div>
<div class="dr-c"><a class="btn btn-fire" href="{TEL}">Anrufen {TELH}</a><a class="btn btn-wa" href="{WA}">WhatsApp</a></div></div></div>
<main>{body}</main>
<footer><div class="wrap fcfoot"><form class="ff" id="fcf" autocomplete="off">
<div class="ff-h"><p class="kick">Fehlercode erkennen</p><h3>Was zeigt Ihr Display?</h3></div>
<label><span><b>1</b> Gerät wählen</span><select id="fcf-b"><option value="">Marke</option></select></label>
<label><span><b>2</b> Serie</span><select id="fcf-s"><option value="">Alle Serien</option></select></label>
<label><span><b>3</b> Fehlercode schreiben</span><input id="fcf-c" list="fcf-l" placeholder="z. B. F.28" maxlength="12"><datalist id="fcf-l"></datalist></label>
<div class="ff-btn"><button class="btn btn-fire" type="submit">Code prüfen</button><a class="btn btn-wa" id="fcf-w" href="{WA}">Per WhatsApp an uns</a><button class="btn btn-line" type="button" id="fcf-x">Ich weiß es nicht</button></div>
<p class="ff-r" aria-live="polite">Marke wählen, Code eintippen, Bedeutung sehen. Oder direkt per WhatsApp an {WAH} senden.</p>
</form></div><div class="wrap">
<div><a class="logo" href="/" style="color:#fff">{LOGO}<span>Thermendienst</span></a><p style="margin-top:12px">Thermendienst ist eine Marke der {FIRMA}, {ADR}. Meisterbetrieb für Heizung, Sanitär und Elektro. Standort: {STANDORT}. Berlin, alle 12 Bezirke.</p></div>
<div><h3>Leistungen</h3>{svc_links}<a href="/wartung">Wartung</a><a href="/hausverwaltungen">Hausverwaltungen</a></div>
<div><h3>Service</h3><a href="/fehlercode">Fehlercode-Finder</a><a href="/termin">Termin buchen</a><a href="/status">Auftrag verfolgen</a><a href="/wartungsabo">Wartungs-Abo</a><a href="/preise">Preise</a><a href="/fragen">Häufige Fragen</a></div>
<div><h3>Kontakt</h3><a href="{TEL}">{TELH}</a><a href="{WA}">WhatsApp {WAH}</a><a href="mailto:{MAIL}">{MAIL}</a><a href="/kontakt">Anfrage senden</a></div>
<div class="legal"><span>© {FIRMA}</span><a href="/impressum">Impressum</a><a href="/datenschutz">Datenschutz</a><a href="/agb">AGB</a><a href="/widerruf">Widerruf</a><a href="/kuendigen">Verträge hier kündigen</a></div>
</div></footer>
<nav class="bar" aria-label="Schnellkontakt"><a class="c" href="{TEL}">Anrufen<small>24/7 Sofortdienst</small></a><a class="w" href="{WA}">WhatsApp<small>Foto senden</small></a><a href="/termin">Termin<small>online buchen</small></a></nav>
<script src="/js/site.js?v={VER}" defer></script>
<script src="/js/consent.js?v={VER}" defer></script>
</body></html>
'''

def form(title='Jetzt Anfrage senden', thema='', intro=''):
    opts = ''.join(f'<option{" selected" if t==thema else ""}>{t}</option>' for t in THEMEN)
    return f'''<section class="band" id="anfrage"><div class="wrap split">
<div><p class="kick">Anfrage</p><h2>{title}</h2><p class="lead" style="margin-top:14px">{intro or 'Wir melden uns schnellstmöglich. Sie bekommen sofort einen Auftragscode, mit dem Sie den Status live verfolgen.'}</p>
<p>Im Notfall bitte direkt anrufen: <a href="{TEL}"><b>{TELH}</b></a><br>Fotos vom Schaden? Am schnellsten per <a href="{WA}">WhatsApp an {WAH}</a>.</p></div>
<form class="f" data-send action="/api/anfrage.php" method="post">
<label>Name<input name="name" autocomplete="name" required></label><label>Telefon<input name="telefon" type="tel" autocomplete="tel" required></label>
<label>E-Mail (optional)<input name="email" type="email" autocomplete="email"></label><label>PLZ<input name="plz" inputmode="numeric" autocomplete="postal-code" maxlength="5"></label>
<label class="full">Worum geht es?<select name="thema">{'' if thema else '<option value="">Bitte wählen</option>'}{opts}</select></label>
<label class="full">Ihre Nachricht<textarea name="nachricht" rows="4" placeholder="Gerät, Marke, Fehlercode, was ist passiert?"></textarea></label>
<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<label class="chk full"><input type="checkbox" name="datenschutz" value="1" required><span>Ich bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage gespeichert werden. Mehr in der <a href="/datenschutz">Datenschutzerklärung</a>.</span></label>
<button class="btn btn-fire full" type="submit">Anfrage senden</button><div class="msg" hidden></div>
</form></div></section>'''

FC_BRANDS = ['Vaillant','Junkers / Bosch','Viessmann','Buderus','Wolf','Brötje','Remeha','Stiebel Eltron','AEG','Clage','Andere']
def fc_form(marke='', code='', title='Fehlercode an uns senden'):
    bo = ''.join(f'<option{" selected" if b==marke else ""}>{b}</option>' for b in FC_BRANDS)
    return f'''<section class="band" id="fc-anfrage"><div class="wrap split">
<div><p class="kick">Code-Check vom Meister</p><h2>{title}</h2><p class="lead" style="margin-top:14px">Marke, Serie und Fehlercode eintragen. Ein Meister schaut drauf und meldet sich mit Einschätzung und Preis. Kostenlos und unverbindlich.</p>
<ul class="ticks"><li>Serie steht vorne auf dem Gerät oder auf dem Typenschild, z. B. ecoTEC plus, Cerapur, Vitodens</li><li>Den Code genau so abschreiben, wie er im Display steht, z. B. F.28 oder 6A</li><li>Foto vom Display? Einfach per WhatsApp senden</li></ul></div>
<form class="f" data-send data-fc action="/api/anfrage.php" method="post">
<label>Marke<select name="marke" required><option value="">Bitte wählen</option>{bo}</select></label>
<label>Serie / Modell<input name="modell" placeholder="z. B. ecoTEC plus VCW 246" autocomplete="off"></label>
<label>Fehlercode im Display<input name="fehlercode" value="{code}" placeholder="z. B. F.28" autocomplete="off" required></label>
<label>PLZ<input name="plz" inputmode="numeric" autocomplete="postal-code" maxlength="5"></label>
<label>Name<input name="name" autocomplete="name" required></label><label>Telefon<input name="telefon" type="tel" autocomplete="tel" required></label>
<label class="full">Was passiert genau? (optional)<textarea name="nachricht" rows="3" placeholder="z. B. kein warmes Wasser, Heizung kalt, Code kommt nach Entstören wieder"></textarea></label>
<input type="hidden" name="thema" value="Fehlercode">
<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<label class="chk full"><input type="checkbox" name="datenschutz" value="1" required><span>Ich bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage gespeichert werden. Mehr in der <a href="/datenschutz">Datenschutzerklärung</a>.</span></label>
<button class="btn btn-fire" type="submit">Code an Meister senden</button><a class="btn btn-wa fc-wa" href="{WA}">Per WhatsApp senden</a><div class="msg" hidden></div>
</form></div></section>'''

CTA = f'''<section class="band" style="padding-top:0"><div class="wrap"><div class="cta"><div><h2>Problem jetzt lösen lassen</h2><p>Rund um die Uhr erreichbar, ab 30 Min. vor Ort.</p></div>
<div class="btns"><a class="btn btn-white" href="{TEL}">Anrufen {TELH}</a><a class="btn btn-line" href="/termin">Termin buchen</a></div></div></div></section>'''

JULIA_IMG = '/assets/video/julia.jpg'
JULIA_VID = '/assets/video/julia.mp4'
CTA_TOP = f'''<section class="band ctatop"><div class="wrap"><div class="cta jcta"><div class="jl"><span class="jav"><img src="{JULIA_IMG}" alt="Julia, digitale Assistentin" width="120" height="120"><video muted loop playsinline preload="none" aria-hidden="true" data-src="{JULIA_VID}"></video><i class="jdot" aria-hidden="true"></i></span>
<div><small class="jn">Julia · digitale Assistentin</small><h2>Problem jetzt lösen lassen</h2><p>Julia hilft Ihnen sofort weiter. Rund um die Uhr erreichbar, ab 30 Min. vor Ort.</p></div></div>
<div class="btns"><a class="btn btn-white" href="{TEL}">Anrufen {TELH}</a><a class="btn btn-line" href="{WA}">WhatsApp</a></div></div></div></section>'''

def faq(items):
    return ''.join(f'<details{" open" if i==0 else ""}><summary>{q}</summary><p>{a}</p></details>' for i,(q,a) in enumerate(items))

def faq_schema(items):
    return {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in items]}

BUSINESS = {"@context":"https://schema.org","@type":"HVACBusiness","name":"Thermendienst","url":DOMAIN,"telephone":"+49 30 82690221","priceRange":"€€","areaServed":"Berlin","openingHours":"Mo-Su 00:00-23:59","address":{"@type":"PostalAddress","streetAddress":"Frankfurter Allee 65","postalCode":"10247","addressLocality":"Berlin","addressCountry":"DE"},"parentOrganization":{"@type":"Organization","name":FIRMA}}

TRUST = '''<section class="band dark"><div class="wrap">
<div class="head"><div><p class="kick">Warum wir</p><h2 style="color:#fff">Prüfen Sie uns, bevor Sie uns reinlassen</h2></div><p style="color:#b9b5ae">Ein echter Meisterbetrieb mit Eintrag bei der Handwerkskammer, festen Preisen und Nachweisen zu jedem Einsatz. Keine Vermittlung, kein Callcenter.</p></div>
<div class="facts"><div><b>Meister</b><span>Elektro, Heizung, Sanitär im eigenen Betrieb</span></div><div><b>Preis vorab</b><span>Gesamtpreis vor Arbeitsbeginn, schriftlich</span></div><div><b>24/7</b><span>Notdienst, ab 30 Min. vor Ort</span></div><div><b>12</b><span>Berliner Bezirke, ohne Ausnahme</span></div></div>
<div class="proof">
<div><h3>Eingetragen bei der HWK Berlin</h3><p>Elektrotechnikermeister sowie Installateur- und Heizungsbauermeister. Den Meisterbrief zeigen wir Ihnen vor Ort.</p></div>
<div><h3>Bericht und Fotos zu jedem Einsatz</h3><p>Sie bekommen Rechnung, Fotos und Protokoll digital. Das hilft bei Vermieter, Hausverwaltung und Versicherung.</p></div>
<div><h3>Eingetragen für Gas und Wasser</h3><p>Wir stehen im Installateurverzeichnis der Netzbetreiber: bei der NBB für Gas und bei den Berliner Wasserbetrieben für Trinkwasser. Nur eingetragene Betriebe dürfen an diese Leitungen.</p></div>
<div><h3>Nach geltenden Regeln</h3><p>Gas nach DVGW-Regelwerk (TRGI), Trinkwasser nach TRWI und DIN 1988, Strom nach VDE. Jede Arbeit mit Prüfung und Protokoll.</p></div>
</div>
<div class="reviews"><span class="stars">★★★★★</span><div><b data-g="rating"></b> von 5 bei Google · <span data-g="count"></span> Bewertungen</div><a class="btn btn-line" style="margin-left:auto;color:#fff" href="#">Bewertungen lesen</a></div>
</div></section>'''

PRICE_BLOCK = '''<section class="band mist" id="preise"><div class="wrap split">
<div><p class="kick">Preisgarantie</p><h2>Sie kennen den Preis, bevor wir anfangen</h2>
<p class="lead" style="margin-top:14px">Ab-Preise sind Mindestpreise für den beschriebenen Umfang. Alles darüber rechnen wir nach tatsächlicher Arbeitszeit ab und nennen Ihnen den Gesamtpreis vor Arbeitsbeginn. Wird es teurer, fragen wir vorher.</p>
<ul class="ticks"><li>Thermen- und Heizungsnotdienst ab 149 €</li><li>Thermenwartung ab 129 €</li><li>Durchlauferhitzer tauschen ab 380 €</li><li>Boiler entkalken ab 250 €, tauschen ab 700 € (nur Montage)</li><li>Öfen und Nachtspeicher: Preis auf Anfrage, je nach Modell ab 399 €</li></ul>
<p style="font-size:15px;color:var(--mut);margin-top:16px">Alle Preise inkl. 19 % MwSt. An- und Abfahrt berechnen wir wie Arbeitszeit. Außerhalb der regulären Zeiten kommen Zuschläge dazu. Geräte und Material extra.</p><div class="rates"><h3>Stundensätze und Zuschläge</h3><table><tr><th></th><th>netto</th><th>inkl. 19 % MwSt.</th></tr><tr><td>Monteur</td><td>89,00 €</td><td>105,91 €</td></tr><tr><td>Meister</td><td>159,00 €</td><td>189,21 €</td></tr><tr><td>Ingenieur</td><td>189,00 €</td><td>224,91 €</td></tr></table><p>Pro Person und Stunde. Reguläre Zeiten: Mo–Fr 7–18 Uhr. An- und Abfahrt berechnen wir wie Arbeitszeit.</p><ul><li>Mo–Fr ab 18 Uhr: +50 %</li><li>Samstag, Sonntag und Feiertage: +100 %</li></ul></div></div>
<div class="bill desk"><span class="stamp">Musterrechnung</span><h3 style="margin-bottom:10px">Durchlauferhitzer tauschen</h3><table>
<tr><td>Montage und Prüfung am vorhandenen Anschluss (bis 60 Min.)</td><td>319,33 €</td></tr><tr><td>Netto</td><td>319,33 €</td></tr><tr><td>19 % MwSt.</td><td>60,67 €</td></tr><tr class="sum"><td>Gesamt ab</td><td>380,00 €</td></tr></table>
<p style="font-size:14px;color:var(--mut);margin:12px 0 0">Gerät nach Wahl und An- und Abfahrt (wie Arbeitszeit) kommen dazu.</p></div>
</div></section>'''

FOTO_SEC = '''<section class="band"><div class="wrap split">
<div><p class="kick">Foto-Diagnose</p><h2>Foto schicken, Antwort bekommen</h2><p class="lead" style="margin-top:14px">Sie wissen nicht, was kaputt ist? Schicken Sie uns per WhatsApp ein Foto. Ein Meister schaut drauf und sagt Ihnen kostenlos, was es ist und was es kostet.</p>
<a class="btn btn-wa" href="'''+WA+'''?text=Hallo%2C%20hier%20ein%20Foto%20von%20meinem%20Ger%C3%A4t%3A">Foto per WhatsApp senden</a></div>
<div class="steps"><div><h3>Display oder Gerät fotografieren</h3><p>Fehlercode, tropfende Stelle oder das ganze Gerät.</p></div><div><h3>Typenschild fotografieren</h3><p>Damit wissen wir Marke, Modell und Baujahr.</p></div><div><h3>Antwort mit Preis</h3><p>Meist in wenigen Minuten, im Notfall rufen wir zurück.</p></div></div>
</div></section>
'''

def build():
    out = {}
    # Startseite
    cards = ''.join(f'<a class="card" href="/{s[0]}">{card_ph(s[0], s[6], s[1])}<div class="in"><h3>{s[1]}</h3><p>{s[2]}</p><span class="pr">{s[12]}</span></div></a>' for s in SVC)
    home_faq = [('Was kostet eine Thermenwartung?','Ab 129 € inklusive Protokoll.'),
        ('Meine Therme zeigt einen Fehlercode. Was tun?','Code im <a href="/fehlercode">Fehlercode-Finder</a> eingeben oder ein Foto per WhatsApp schicken. Wir sagen Ihnen kostenlos, was los ist.'),
        ('Dürfen Sie Durchlauferhitzer anschließen?','Ja. Als eingetragener Elektro-Meisterbetrieb schließen wir Starkstromgeräte an und prüfen Leitung und Absicherung.'),
        ETA_FAQ]
    body = f'''<section class="hero h4"><div class="hgrid">
<div class="htxt"><p class="pill">Meisterbetrieb · Berlin · 24/7</p><h1><span class="nw">Therme kaputt?</span> <em>Richtpreis in <span class="nw">10 Sekunden.</span></em></h1>
<p class="lead">Gasthermen, Boiler, Durchlauferhitzer, Heizung und Öfen. Reparatur, Wartung und Austausch vom Meisterbetrieb in ganz Berlin.</p>
<div class="hbtns"><a class="btn btn-fire" href="#calc">Preis berechnen</a><a class="btn btn-line" href="{TEL}"><span class="dot"></span>{TELH}</a></div>
<a class="hwa" href="{WA}">Oder Foto per WhatsApp schicken <span aria-hidden="true">→</span></a>
<ul class="claims"><li>Gas- &amp; Elektromeister</li><li>Preis vor Arbeitsbeginn</li><li>Ab 30 Min. vor Ort</li><li>Kein Callcenter</li></ul></div>
<figure class="stage"><div class="frame"><video class="v1" muted playsinline autoplay preload="auto" poster="{CREW_POSTER}" aria-label="Drei Meister mit Durchlauferhitzer, Gastherme und Warmwasserspeicher"><source src="/assets/video/hero-aktion.mp4" type="video/mp4"><source src="{CREW_AKTION}" type="video/mp4"></video><video class="v2" muted playsinline loop preload="auto" aria-hidden="true"><source src="/assets/video/hero-loop.mp4" type="video/mp4"><source src="{CREW_LOOP}" type="video/mp4"></video></div>
<a class="ptag l" href="/durchlauferhitzer-berlin"><small>Durchlauferhitzer tauschen</small><b>ab 380 €</b></a>
<a class="ptag r" href="/wartung"><small>Thermenwartung</small><b>ab 129 €</b></a></figure>
</div>
<script>(()=>{{const f=document.querySelector('.stage'),a=f.querySelector('.v1'),b=f.querySelector('.v2');if(matchMedia('(prefers-reduced-motion: reduce)').matches){{a.removeAttribute('autoplay');a.pause();return}}a.addEventListener('ended',()=>{{b.currentTime=0;b.play().then(()=>f.classList.add('looping')).catch(()=>{{}})}});}})()</script></section>
{CTA_TOP}<section class="band calcband"><div class="wrap"><div class="calc" id="calc"><h2>Was kostet meine Reparatur?</h2><p class="sub">Drei Klicks, ehrlicher Richtpreis inkl. MwSt.</p>
<div class="step"><b>Gerät</b><div class="opts" id="c-dev"></div></div>
<div class="step" id="s-iss"><b>Problem</b><div class="opts" id="c-iss"></div></div>
<div class="step"><b>Wann?</b><div class="opts" id="c-when"></div></div>
<div class="result" hidden><div class="price"></div><p></p><div class="btns"><a class="btn btn-fire go-call" href="{TEL}">Jetzt anrufen</a><a class="btn btn-fire go-termin" href="/termin">Termin buchen</a><a class="btn btn-wa" href="{WA}">WhatsApp</a></div></div>
</div></div></section>
<div class="brands desk"><div class="wrap"><span>Wir reparieren alle gängigen Marken</span><div class="bl"><b>Vaillant</b><b>Junkers</b><b>Bosch</b><b>Viessmann</b><b>Buderus</b><b>Wolf</b><b>Brötje</b><b>Stiebel Eltron</b><b>AEG</b><b>Clage</b></div></div></div>
<section class="band" id="leistungen"><div class="wrap"><div class="head"><div><p class="kick">Leistungen</p><h2>Gas und Strom aus einer Hand</h2></div><p>Heizungsbauer und Elektromeister arbeiten im selben Betrieb. Sie brauchen nur eine Nummer.</p></div>
<div class="svc">{cards}</div></div></section>
<section class="band dark"><div class="wrap"><div class="head"><div><p class="kick">Warum wir</p><h2 style="color:#fff">Echter Meisterbetrieb, klarer Preis</h2></div><p style="color:#b9b5ae">Keine Vermittlung. Preis vor Arbeitsbeginn. <a href="/ueber-uns" style="color:#ff7a3d">Mehr über uns →</a></p></div>
<div class="facts"><div><b>Meister</b><span>Elektro, Heizung, Sanitär im eigenen Betrieb</span></div><div><b>Preis vorab</b><span>Gesamtpreis vor Arbeitsbeginn, schriftlich</span></div><div><b>24/7</b><span>Notdienst, ab 30 Min. vor Ort</span></div><div><b>12</b><span>Berliner Bezirke, <a href="/einsatzgebiet" style="color:inherit">alle ansehen</a></span></div></div><ul class="regs"><li><b>Handwerkskammer Berlin</b><span>Meisterbetrieb eingetragen</span></li><li><b>Gas</b><span>Installateurverzeichnis der NBB</span></li><li><b>Trinkwasser</b><span>Installateurverzeichnis der Berliner Wasserbetriebe</span></li><li><b>Regelwerk</b><span>DVGW (TRGI), TRWI und VDE</span></li></ul></div></section>
<section class="band desk"><div class="wrap">
<div class="dk-h"><p class="kick">Selbst erledigen</p><h2>Online, ohne Warteschleife</h2><p>Fehlercode eintippen, Termin wählen, Auftrag verfolgen. Rund um die Uhr.</p></div>
<form class="fcs" data-fcs role="search" autocomplete="off" action="/fehlercode">
<div class="fcs-bar"><svg class="fcs-i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
<input name="q" type="search" placeholder="Fehlercode suchen, z. B. Vaillant F.28" aria-label="Fehlercode oder Gerät suchen" role="combobox" aria-expanded="false" aria-controls="fcs-list" aria-autocomplete="list" enterkeyhint="search">
<button class="fcs-go" type="submit">Suchen</button></div>
<ul class="fcs-list" id="fcs-list" role="listbox" hidden></ul>
<div class="fcs-chips"><span>Häufig:</span><button type="button" data-q="Vaillant F.28">Vaillant F.28</button><button type="button" data-q="Junkers EA">Junkers EA</button><button type="button" data-q="Viessmann F4">Viessmann F4</button><button type="button" data-q="Buderus 6A">Buderus 6A</button><button type="button" data-q="Wolf 4">Wolf 4</button><a href="/termin" class="dunno">Code unklar? Monteur beauftragen →</a></div>
</form>
<div class="tools2">
<a class="t2" href="/fehlercode"><span class="t2i"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17.5v.01"/></svg></span><span><b>Fehlercode-Finder</b><small>Marke, Serie, Code: Bedeutung sofort</small></span></a>
<a class="t2" href="/termin"><span class="t2i"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></span><span><b>Termin buchen</b><small>Tag und Zeitfenster wählen</small></span></a>
<a class="t2" href="/status"><span class="t2i"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg></span><span><b>Auftrag verfolgen</b><small>Live sehen, wann der Monteur kommt</small></span></a>
<a class="t2" href="/wartungsabo"><span class="t2i"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4 6v6c0 4.6 3.4 8.3 8 9 4.6-.7 8-4.4 8-9V6l-8-3z"/><path d="m9 12 2 2 4-4"/></svg></span><span><b>Wartungs-Abo</b><small>ab 12,90 € mtl., Vorrang im Notdienst</small></span></a>
</div></div></section>'''
    more_faq = home_faq + [
        ('Was kostet ein Durchlauferhitzer-Tausch?','Ab 380 € inklusive Montage und Prüfung. Das Gerät kommt dazu, An- und Abfahrt berechnen wir wie Arbeitszeit.'),
        ('Was kostet es, einen Boiler zu entkalken oder zu tauschen?','Entkalken ab 250 €. Tauschen ab 700 € nur Montage, das Gerät kommt dazu.'),
        ('Wie hoch sind Ihre Stundensätze?','Monteur 105,91 €, Meister 189,21 €, Ingenieur 224,91 € pro Person und Stunde inkl. MwSt. Mo–Fr ab 18 Uhr +50 %, am Wochenende und an Feiertagen +100 %. <a href="/preise">Alle Preise</a>'),
        ('Wie kann ich bezahlen?','Per Überweisung nach Rechnung. Die Rechnung kommt digital mit Fotos und Protokoll.'),
        ('Arbeiten Sie auch für Hausverwaltungen?','Ja, mit Rahmenvertrag, festen Preisen und Bericht pro Wohnung. <a href="/hausverwaltungen">Mehr erfahren</a>')]
    out['preise'] = page('preise','Preise und Stundensätze','Thermenwartung ab 129 €, Notdienst ab 149 €, Durchlauferhitzer ab 380 €. Stundensätze, Zuschläge und Musterrechnung vom Meisterbetrieb.', '<section class="ph-head"><div class="wrap"><div><p class="kick">Preise</p><h1>Ehrliche Preise, vorher genannt</h1><p class="lead">Ab-Preise, Stundensätze und Zuschläge auf einen Blick. Den Gesamtpreis bekommen Sie vor Arbeitsbeginn.</p><div class="btns" style="margin-top:20px"><a class="btn btn-fire" href="/#calc">Richtpreis berechnen</a></div></div></div></section>' + PRICE_BLOCK + CTA, active='/preise')
    out['ueber-uns'] = page('ueber-uns','Warum wir: Meisterbetrieb in Berlin','Eingetragener Meisterbetrieb für Heizung, Sanitär und Elektro in Berlin. Preis vorab, Bericht und Fotos zu jedem Einsatz.', '<section class="ph-head"><div class="wrap"><div><p class="kick">Über uns</p><h1>Ein Meisterbetrieb für Gas und Strom</h1><p class="lead">Ein echter Meisterbetrieb mit Eintrag bei der Handwerkskammer, festen Preisen und Nachweisen zu jedem Einsatz.</p></div></div></section>' + TRUST + CTA)
    out['foto-diagnose'] = page('foto-diagnose','Foto-Diagnose per WhatsApp','Foto vom Gerät per WhatsApp schicken: Ein Meister sagt Ihnen kostenlos, was kaputt ist und was es kostet.', f''''''+FOTO_SEC.replace('<h2>Foto schicken, Antwort bekommen</h2>','<h1 style="font-size:clamp(32px,4vw,48px)">Foto schicken, Antwort bekommen</h1>')+f'''''' + CTA)
    out['fragen'] = page('fragen','Häufige Fragen','Antworten zu Preisen, Fehlercodes, Durchlauferhitzern, Boilern und Notdienst in Berlin.', f'<section class="ph-head"><div class="wrap"><div><p class="kick">Fragen</p><h1>Kurz beantwortet</h1><p class="lead">Nicht dabei? Rufen Sie an unter <a href="{TEL}" style="color:#fff">{TELH}</a>.</p></div></div></section><section class="band"><div class="wrap" style="max-width:820px">{faq(more_faq)}</div></section>' + CTA, schema=[faq_schema([(q, a.split('<')[0]) for q,a in more_faq])])
    out['index'] = page('index','Thermen-Notdienst Berlin: Richtpreis in 10 Sekunden','Gastherme, Boiler, Durchlauferhitzer, Heizung und Öfen in Berlin. Meisterbetrieb, Preis vor Arbeitsbeginn, 24/7 Notdienst ab 30 Min. vor Ort. Durchlauferhitzer-Tausch ab 380 €.', body, schema=[BUSINESS])

    # Leistungsseiten
    for s in SVC:
        slug,kurz,kick,h1,lead,prices,img,t1,t2,liste,fq,title,_ = s
        fq = fq + [ETA_FAQ]
        others = ''.join(f'<a class="card" href="/{o[0]}">{ph(o[6], o[1])}<div class="in"><h3>{o[1]}</h3><span class="pr">{o[12]}</span></div></a>' for o in SVC if o[0]!=slug)
        body = f'''<section class="ph-head"><div class="wrap"><div><p class="kick">{kick}</p><h1>{h1}</h1><p class="lead">{lead}</p>
<div class="btns"><a class="btn btn-fire" href="{TEL}">Sofort anrufen {TELH}</a><a class="btn btn-line" href="/termin?thema={kurz}">Termin buchen</a></div>
<ul class="pills">{''.join(f'<li>{p}</li>' for p in prices)}</ul>{ETA}</div>{ph(img, h1)}</div></section>
<section class="band"><div class="wrap split"><div><p class="kick">Meisterbetrieb</p><h2>{kurz} vom Meisterbetrieb</h2><p class="lead" style="margin-top:14px">{t1}</p><p>{t2}</p>
<ul class="ticks"><li>Geprüfte Monteure, ein Meister verantwortet jeden Einsatz</li><li>Preis vor Arbeitsbeginn</li><li>Bericht, Fotos und Rechnung digital</li></ul></div>
<div><h3 style="font-size:22px;margin-bottom:16px">Das erledigen wir</h3><ul class="ticks two">{''.join(f'<li>{x}</li>' for x in liste)}</ul></div></div></section>
<section class="band mist"><div class="wrap split"><div><p class="kick">Fragen</p><h2>Häufige Fragen zum Thema {kurz}</h2></div><div>{faq(fq)}</div></div></section>
{form(f'{kurz}: jetzt Anfrage senden', 'Öfen' if kurz=='Öfen' else kurz)}
<section class="band desk" style="padding-top:0"><div class="wrap"><h2 style="font-size:24px;margin-bottom:16px">Weitere Leistungen</h2><div class="svc" style="grid-template-columns:repeat(4,minmax(0,1fr))">{others}</div></div></section>{CTA}'''
        out[slug] = page(slug, title, lead, body, schema=[BUSINESS, faq_schema(fq)])

    # Wartung
    wfaq = [('Was kostet eine Thermenwartung?','Die Thermenwartung gibt es ab 129 € inklusive Protokoll.'),('Wie oft sollte gewartet werden?','Thermen und Heizungen einmal im Jahr, Boiler je nach Wasserhärte alle ein bis zwei Jahre.'),('Erinnern Sie mich an den nächsten Termin?','Ja. Mit dem <a href="/wartungsabo">Wartungs-Abo</a> melden wir uns rechtzeitig und schlagen einen Termin vor.'),('Bieten Sie Wartungsverträge für Hausverwaltungen an?','Ja. Für alle Objekte zu festen Preisen, mit Protokollen pro Objekt und Wohnung.')]
    body = f'''<section class="ph-head"><div class="wrap"><div><p class="kick">Wartung und Prüfung</p><h1>Thermenwartung in Berlin</h1><p class="lead">Regelmäßig gewartet heißt: weniger Ausfälle, sichere Anlagen und alle Nachweise griffbereit. Für Privatkunden, Hausverwaltungen und Gewerbe.</p>
<div class="btns"><a class="btn btn-fire" href="/termin?thema=Wartung">Wartung buchen</a><a class="btn btn-line" href="/wartungsabo">Wartungs-Abo</a></div><ul class="pills"><li>Thermenwartung ab 129 €</li><li>Boiler entkalken ab 250 €</li></ul></div>{ph('technikraum','Wartung')}</div></section>
<section class="band"><div class="wrap"><div class="head"><div><p class="kick">Leistungen</p><h2>Was wir regelmäßig für Sie prüfen</h2></div><p>Alle Preise inkl. 19 % MwSt.</p></div>
<div class="tools"><div class="tool"><h3>Thermenwartung</h3><p>Gastherme reinigen, Brenner und Zündung einstellen, Abgas und Dichtheit prüfen, Wartungsprotokoll. Einmal im Jahr, am besten vor dem Winter.</p></div>
<div class="tool"><h3>Heizungswartung</h3><p>Gas-, Öl- und Brennwertheizungen: Reinigung, Einstellung, Sicherheitsprüfung und Protokoll.</p></div>
<div class="tool"><h3>Boiler und Speicher</h3><p>Entkalken, Anode und Sicherheitsventil prüfen, damit der Speicher lange hält und weniger Strom braucht.</p></div>
<div class="tool"><h3>Durchlauferhitzer und Öfen</h3><p>Anschluss, Absicherung und Funktion prüfen, mit Prüfprotokoll als Nachweis für Vermieter und Versicherung.</p></div></div></div></section>
<section class="band mist"><div class="wrap split"><div><p class="kick">Warum Wartung?</p><h2>Fünf Gründe, warum sich Wartung lohnt</h2></div>
<ul class="ticks"><li><b>Weniger Ausfälle:</b> Die Heizung fällt nicht im Januar aus, sondern wird im Herbst geprüft.</li><li><b>Nachweise:</b> Protokolle für Vermieter, Hausverwaltung, Versicherung und Hersteller-Garantie.</li><li><b>Sicherheit:</b> Gas, Strom und Abgase werden fachgerecht geprüft.</li><li><b>Planbare Kosten:</b> fester Preis je Wartung, Termin kommt automatisch.</li><li><b>Für Vermieter:</b> Die Thermenwartung ist umlagefähig, wenn der Mietvertrag es vorsieht.</li></ul></div></section>
<section class="band"><div class="wrap split"><div><p class="kick">Fragen</p><h2>Häufige Fragen zur Wartung</h2></div><div>{faq(wfaq)}</div></div></section>{form('Wartung anfragen','Gastherme')}{CTA}'''
    out['wartung'] = page('wartung','Thermenwartung Berlin ab 129 €','Thermenwartung, Heizungswartung, Boiler entkalken in Berlin. Mit Protokoll für Vermieter und Versicherung. Ab 129 €.', body, schema=[BUSINESS, faq_schema([(q,a.split('<')[0]) for q,a in wfaq])])

    # Hausverwaltungen
    hfaq = [('Bieten Sie Rahmenverträge an?','Ja. Sie bekommen feste Preise pro Leistung, feste Reaktionszeiten und einen festen Ansprechpartner für alle Objekte.'),('Wie bekommen wir die Dokumente?','Digital pro Objekt und Wohnung: Einsatzbericht, Fotos, Prüfprotokolle und Rechnung.'),('Stimmen Sie Termine mit den Mietern ab?','Ja. Wir rufen die Mieter direkt an und melden Ihnen nur das Ergebnis.'),('Welche Kosten sind auf Mieter umlagefähig?','Zum Beispiel die Thermen- und Heizungswartung, wenn der Mietvertrag es vorsieht. Wir weisen umlagefähige Positionen auf der Rechnung getrennt aus.')]
    body = f'''<section class="ph-head"><div class="wrap"><div><p class="kick">Für Hausverwaltungen</p><h1>Warmwasser und Heizung für alle Objekte</h1><p class="lead">Wir erledigen die Technik in Ihren Objekten und liefern die Dokumente gleich mit. Ein Partner statt fünf Handwerksfirmen.</p>
<div class="btns"><a class="btn btn-fire" href="#anfrage">Rahmenvertrag anfragen</a><a class="btn btn-line" href="{TEL}">{TELH}</a></div>{ETA}</div>{ph('verwaltung','Hausverwaltung')}</div></section>
<section class="band"><div class="wrap split"><div><p class="kick">Ihr Vorteil</p><h2>Weniger Telefonate, mehr Nachweise</h2><p class="lead" style="margin-top:14px">Jeder Auftrag bekommt einen Code. Ihre Mieter und Sie sehen den Status live, ohne nachzufragen.</p></div>
<ul class="ticks"><li>Ein Ansprechpartner für Thermen, Boiler, Durchlauferhitzer, Heizung und Öfen</li><li>Rahmenvertrag mit festen Preisen pro Leistung</li><li>Notdienst rund um die Uhr für Ihre Mieter</li><li>Terminabsprache direkt mit den Mietern</li><li>Einsatzbericht, Fotos und Rechnung pro Objekt und Wohnung</li><li>Prüfprotokolle und Wartungspläne für Ihre Nachweise</li><li>Gutachten und Unterlagen für die Gebäudeversicherung</li><li>Umlagefähige Leistungen getrennt ausgewiesen</li></ul></div></section>
<section class="band mist"><div class="wrap split"><div><p class="kick">Fragen</p><h2>Häufige Fragen von Hausverwaltungen</h2></div><div>{faq(hfaq)}</div></div></section>
{form('Gespräch vereinbaren','Anfrage als Hausverwaltung','Nennen Sie uns kurz Ihre Objekte. Wir melden uns mit einem Vorschlag für Ihren Rahmenvertrag.')}'''
    out['hausverwaltungen'] = page('hausverwaltungen','Hausverwaltungen: Thermen und Heizung mit Rahmenvertrag','Rahmenvertrag für Hausverwaltungen in Berlin: Thermen, Boiler, Durchlauferhitzer, Heizung. Feste Preise, Notdienst 24/7, Dokumente pro Wohnung.', body, schema=[BUSINESS, faq_schema(hfaq)])

    # Fehlercode
    body = f'''<section class="ph-head"><div class="wrap"><div><p class="kick">Fehlercode-Finder</p><h1>Was bedeutet der Code an meiner Therme?</h1><p class="lead">Marke wählen, Code eingeben. Sie sehen sofort, was er bedeutet, was Sie selbst prüfen können und wann ein Fachbetrieb ran muss.</p></div></div></section>
<section class="band"><div class="wrap" style="max-width:820px"><form class="fc f" id="fc"><label>Marke<select id="fc-brand"></select></label><label>Serie<select id="fc-serie"><option value="">Alle Serien</option></select></label><p class="fc-where full"></p><label class="full">Code aus der Liste wählen<select id="fc-code"><option value="">Lade Codes …</option></select></label><label class="full">oder Code eintippen<input id="fc-type" placeholder="z. B. F.28" autocomplete="off"></label><div class="fc-res full" hidden></div></form>
<p class="gas"><b>Gasgeruch?</b> Keine Schalter, kein Licht, kein Handy im Raum. Fenster auf, Gashahn zu, Haus verlassen und von draußen 112 anrufen.</p>
<p style="color:var(--mut);font-size:15px">Die Angaben sind allgemeine Hinweise der Hersteller-Codes und ersetzen keine Prüfung vor Ort. Gasgeräte dürfen nur Fachbetriebe öffnen.</p></div></section>{fc_form()}{CTA}'''
    out['fehlercode'] = page('fehlercode','Fehlercode Therme: Vaillant, Junkers, Viessmann, Buderus, Wolf','Fehlercode Ihrer Gastherme eingeben und sofort sehen, was er bedeutet: Vaillant F.28, Junkers EA, Viessmann F4 und mehr.', body, active='/fehlercode')

    # Termin
    body = f'''<section class="ph-head"><div class="wrap"><div><p class="kick">Termin online</p><h1>Termin buchen in 1 Minute</h1><p class="lead">Tag und Zeitfenster wählen. Wir bestätigen telefonisch. Notfall? Bitte anrufen: <a href="{TEL}" style="color:#fff"><b>{TELH}</b></a></p></div></div></section>
<section class="band"><div class="wrap" style="max-width:860px"><form class="f" id="termin" action="/api/anfrage.php" method="post" style="display:block">
<fieldset><legend>1. Tag wählen</legend><div class="days"></div></fieldset>
<fieldset><legend>2. Zeitfenster</legend><div class="slots"></div></fieldset>
<fieldset><legend>3. Ihre Daten</legend><div class="f" style="display:grid"><label>Name<input name="name" autocomplete="name" required></label><label>Telefon<input name="telefon" type="tel" autocomplete="tel" required></label>
<label>Straße und Hausnummer<input name="adresse" autocomplete="street-address"></label><label>PLZ<input name="plz" inputmode="numeric" maxlength="5" autocomplete="postal-code"></label>
<label class="full">Worum geht es?<textarea name="nachricht" rows="3" placeholder="Gerät, Marke, Problem"></textarea></label>
<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<label class="chk full"><input type="checkbox" name="datenschutz" value="1" required><span>Ich bin einverstanden, dass meine Angaben zur Bearbeitung gespeichert werden (<a href="/datenschutz">Datenschutz</a>).</span></label>
<button class="btn btn-fire full" type="submit">Termin anfragen</button><div class="msg" hidden></div></div></fieldset></form></div></section>'''
    out['termin'] = page('termin','Termin online buchen','Termin für Therme, Boiler, Durchlauferhitzer, Heizung oder Ofen in Berlin online buchen. Tag und Zeitfenster wählen.', body, active='/termin')

    # Status
    body = f'''<section class="ph-head"><div class="wrap"><div><p class="kick">Live-Status</p><h1>Wo ist mein Monteur?</h1><p class="lead">Geben Sie Ihren Auftragscode ein. Sie finden ihn nach der Anfrage auf dem Bildschirm und in unserer SMS oder E-Mail.</p></div></div></section>
<section class="band"><div class="wrap" style="max-width:720px"><form class="f" id="status"><label class="full">Auftragscode<input name="code" maxlength="6" placeholder="z. B. K7M2QX" style="text-transform:uppercase;font:800 24px Archivo;letter-spacing:.12em" autocomplete="off"></label><button class="btn btn-fire full" type="submit">Status anzeigen</button></form>
<div class="st-out" hidden style="margin-top:24px"></div></div></section>'''
    out['status'] = page('status','Auftrag live verfolgen','Mit Ihrem Auftragscode sehen Sie live, wann der Monteur kommt.', body, active='/status', noindex=True)

    # Monteur
    body = '''<section class="band"><div class="wrap" style="max-width:900px" id="monteur"><h1 style="font-size:34px;margin-bottom:20px">Monteur-Bereich</h1>
<form class="f" id="m-login"><label class="full">Zugangsschlüssel<input name="key" type="password" autocomplete="current-password" required></label><button class="btn btn-fire full" type="submit">Anmelden</button></form>
<div id="m-app" hidden><h2 style="font-size:22px;margin:10px 0">Telefonauftrag anlegen</h2><form class="f" id="m-new" style="margin-bottom:28px"><label>Name<input name="name" required></label><label>Telefon<input name="telefon"></label><label>PLZ<input name="plz"></label><label>Thema<input name="thema"></label><label class="full">Termin<input name="termin"></label><button class="btn btn-fire full" type="submit">Anlegen</button></form>
<h2 style="font-size:22px;margin:10px 0">Aufträge</h2><div id="m-list"></div></div></div></section>'''
    out['monteur'] = page('monteur','Monteur','', body, noindex=True)

    # Wartungs-Abo
    plans = [('Basis','12,90',['Jährliche Wartung einer Therme oder Heizung','Wartungsprotokoll','Erinnerung an den Termin']),
             ('Plus','19,90',['Alles aus Basis','Vorrang im Notdienst','Keine Anfahrtskosten bei Reparaturen','10 % auf Arbeitszeit bei Reparaturen']),
             ('Komplett','29,90',['Alles aus Plus','Zusätzlich Boiler oder Durchlauferhitzer prüfen','Notdienst ohne Nacht- und Wochenendzuschlag (Arbeitszeit)'])]
    ph_ = ''.join(f'''<div class="plan{' hot' if n=='Plus' else ''}">{'<span class="tag">Beliebt</span>' if n=='Plus' else ''}<h3>{n}</h3><div class="price">{p} €<small> / Monat</small></div><ul>{''.join(f'<li>{x}</li>' for x in l)}</ul><button class="btn {'btn-fire' if n=='Plus' else 'btn-line'}" data-plan="{n} ({p} € mtl.)">{n} wählen</button></div>''' for n,p,l in plans)
    body = f'''<section class="ph-head"><div class="wrap"><div><p class="kick">Wartungs-Abo</p><h1>Nie wieder im Januar ohne Warmwasser</h1><p class="lead">Ihre Therme wird jedes Jahr gewartet, ohne dass Sie daran denken müssen. Dazu Vorrang im Notdienst.</p></div>{ph('therme','Wartung')}</div></section>
<section class="band"><div class="wrap"><div class="plans">{ph_}</div>
<p style="font-size:15px;color:var(--mut);margin-top:18px">Preise inkl. 19 % MwSt. Mindestlaufzeit 12 Monate, danach monatlich kündbar. Ersatzteile und Material werden gesondert berechnet. Details in den <a href="/agb">AGB</a>. Kündigen geht jederzeit online: <a href="/kuendigen">Verträge hier kündigen</a>.</p>
<form class="f" id="abo-form" data-send action="/api/anfrage.php" method="post" hidden style="margin-top:36px;background:#fff;border:1px solid var(--line);border-radius:18px;padding:24px">
<h2 class="full" style="font-size:26px">Abo abschließen</h2><label class="full">Tarif<input name="tarif" readonly></label>
<label>Name<input name="name" autocomplete="name" required></label><label>Telefon<input name="telefon" type="tel" autocomplete="tel" required></label>
<label>E-Mail<input name="email" type="email" autocomplete="email" required></label><label>PLZ<input name="plz" inputmode="numeric" maxlength="5"></label>
<label class="full">Straße und Hausnummer<input name="adresse" autocomplete="street-address" required></label>
<label class="full">Gerät (Marke, Typ)<input name="nachricht" placeholder="z. B. Vaillant ecoTEC plus"></label>
<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<label class="chk full"><input type="checkbox" name="agb" value="1" required><span>Ich akzeptiere die <a href="/agb">AGB</a> und habe die <a href="/widerruf">Widerrufsbelehrung</a> gelesen.</span></label>
<label class="chk full"><input type="checkbox" name="datenschutz" value="1" required><span>Ich bin einverstanden, dass meine Angaben zur Vertragsabwicklung gespeichert werden (<a href="/datenschutz">Datenschutz</a>).</span></label>
<button class="btn btn-fire full" type="submit">Zahlungspflichtig bestellen</button><p class="full" style="font-size:14px;color:var(--mut);margin:0">Der Vertrag kommt zustande, wenn wir Ihre Bestellung schriftlich bestätigen. Wir melden uns zum ersten Wartungstermin.</p><div class="msg" hidden></div></form></div></section>
<section class="band mist"><div class="wrap split"><div><p class="kick">Fragen</p><h2>Zum Wartungs-Abo</h2></div><div>{faq([('Wie kündige ich?','Nach 12 Monaten jederzeit zum Monatsende, online über <a href="/kuendigen">Verträge hier kündigen</a>, per E-Mail oder Telefon.'),('Was ist nicht enthalten?','Ersatzteile, Material und neue Geräte. Die Preise dafür nennen wir vor Arbeitsbeginn.'),('Gilt das Abo für Mietwohnungen?','Ja. Wenn der Vermieter die Wartung beauftragt, sprechen Sie bitte vorher mit ihm.')])}</div></div></section>'''
    out['wartungsabo'] = page('wartungsabo','Wartungs-Abo für Gasthermen ab 12,90 € im Monat','Jährliche Thermenwartung im Abo, Vorrang im Notdienst. Ab 12,90 € im Monat, nach 12 Monaten monatlich kündbar.', body, active='/wartungsabo')

    # Kontakt, Danke, 404, Kündigen
    out['kontakt'] = page('kontakt','Kontakt und Anfrage','Anfrage an den Thermendienst: Telefon, WhatsApp oder Formular.', form('Anfrage senden') + CTA)
    out['danke'] = page('danke','Danke','', f'''<section class="band"><div class="wrap" style="max-width:720px"><h1 style="font-size:40px">Danke, Ihre Anfrage ist da.</h1><p class="lead" style="margin-top:14px">Wir melden uns schnellstmöglich. Im Notfall bitte anrufen: <a href="{TEL}">{TELH}</a></p><p>Mit Ihrem Auftragscode können Sie den <a href="/status">Status live verfolgen</a>.</p><a class="btn btn-fire" href="/">Zur Startseite</a></div></section>''', noindex=True)
    out['404'] = page('404','Seite nicht gefunden','', f'''<section class="band"><div class="wrap" style="max-width:720px"><h1 style="font-size:40px">Diese Seite gibt es nicht.</h1><p class="lead" style="margin-top:14px">Vielleicht hilft das hier:</p><div class="btns"><a class="btn btn-fire" href="/">Startseite</a><a class="btn btn-line" href="{TEL}">Anrufen</a></div></div></section>''', noindex=True)
    out['kuendigen'] = page('kuendigen','Verträge hier kündigen','Wartungs-Abo online kündigen.', f'''<section class="band"><div class="wrap" style="max-width:820px"><h1 style="font-size:40px;margin-bottom:12px">Vertrag kündigen</h1><p class="lead">Hier kündigen Sie Ihr Wartungs-Abo. Sie bekommen eine Bestätigung per E-Mail.</p>
<form class="f" data-send action="/api/anfrage.php" method="post"><input type="hidden" name="thema" value="Kündigung Wartungs-Abo">
<label>Name<input name="name" autocomplete="name" required></label><label>Telefon<input name="telefon" type="tel" autocomplete="tel" required></label>
<label>E-Mail für die Bestätigung<input name="email" type="email" autocomplete="email" required></label><label>Auftrags- oder Kundennummer (falls zur Hand)<input name="plz"></label>
<label class="full">Adresse der Wartung<input name="adresse" autocomplete="street-address"></label>
<label class="full">Kündigung zum<select name="termin"><option>Nächstmöglicher Zeitpunkt</option><option>Außerordentlich (Grund unten angeben)</option></select></label>
<label class="full">Grund (freiwillig)<textarea name="nachricht" rows="3"></textarea></label>
<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<label class="chk full"><input type="checkbox" name="datenschutz" value="1" required><span>Meine Angaben dürfen zur Bearbeitung der Kündigung gespeichert werden.</span></label>
<button class="btn btn-fire full" type="submit">Jetzt kündigen</button><div class="msg" hidden></div></form></div></section>''', noindex=True)

    # Rechtstexte
    def legal(slug, title, inner):
        out[slug] = page(slug, title, title, f'<section class="band"><div class="wrap text"><h1 style="font-size:40px">{title}</h1>{inner}</div></section>', noindex=slug in ('impressum','datenschutz'))
    legal('impressum','Impressum', f'''<h2>Angaben gemäß § 5 DDG</h2><p>Thermendienst ist eine Marke der<br>{FIRMA}<br>Landhausstraße 31<br>10717 Berlin<br>Die Umfirmierung in Hauptstadt Haustechniker GmbH ist in Vorbereitung.</p><p>Standort: {STANDORT}</p>
<h2>Vertreten durch</h2><p>Geschäftsführer: Ubeydullah Tabu</p><h2>Kontakt</h2><p>Telefon: {TELH}<br>E-Mail: {MAIL}</p>
<h2>Registereintrag</h2><p>Registergericht: Amtsgericht Charlottenburg<br>Registernummer: HRB 267639 B<br>Umsatzsteuer-Identifikationsnummer gemäß § 27 a UStG: DE450479811</p>
<h2>Aufsichtsbehörde und Berufsrecht</h2><p>Meisterbetrieb, eingetragen in die Handwerksrolle der Handwerkskammer Berlin, Blücherstraße 68, 10961 Berlin. Berufsbezeichnungen: Elektrotechnikermeister sowie Installateur- und Heizungsbauermeister, verliehen in Deutschland. Berufsrechtliche Regelung: Handwerksordnung (HwO). Berufshaftpflichtversicherung: LVM Landwirtschaftlicher Versicherungsverein Münster a.G., Kolde-Ring 21, 48126 Münster, Geltungsraum: Deutschland.</p>
<h2>Verbraucherstreitbeilegung</h2><p>Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>''')
    legal('datenschutz','Datenschutzerklärung', f'''<h2>Verantwortlicher</h2><p>{FIRMA}, {ADR}. Telefon {TELH}, E-Mail {MAIL}.</p>
<h2>Hosting und Aufruf der Website</h2><p>Die Website liegt bei der ALL-INKL.COM – Neue Medien Münnich, Friedersdorf (Deutschland). Beim Aufruf speichert der Server technisch notwendige Daten wie IP-Adresse, Datum, Uhrzeit und aufgerufene Seite, um die Website sicher und stabil bereitzustellen (Art. 6 Abs. 1 lit. f DSGVO). Die Daten werden nach spätestens 14 Tagen gelöscht. Mit dem Hoster besteht ein Vertrag zur Auftragsverarbeitung.</p>
<h2>Schriftarten</h2><p>Die Schriftarten werden von unserem eigenen Server geladen. Es findet keine Verbindung zu Google oder anderen Anbietern statt.</p>
<h2>Anfrage, Termin, Wartungs-Abo, Telefon, E-Mail und WhatsApp</h2><p>Wenn Sie uns kontaktieren, verarbeiten wir Ihre Angaben, um Ihre Anfrage zu bearbeiten und den Auftrag durchzuführen (Art. 6 Abs. 1 lit. b DSGVO). Anfragen aus den Formularen speichern wir mit einem Auftragscode auf unserem Server und senden sie per E-Mail an unseren Betrieb. Zur Auftragsplanung nutzen wir unser Auftragssystem (Celebit). Über den Auftragscode sind nur Status, Termin, Vorname des Monteurs und ungefähre Ankunftszeit abrufbar, keine Namen oder Adressen. WhatsApp-Nachrichten an 030 7566 6759 empfangen wir über den Dienst Twilio (Twilio Inc., USA) und verteilen sie über Make (Celonis SE) an unser Team. Die Übermittlung in die USA erfolgt auf Grundlage des EU-US Data Privacy Framework bzw. von EU-Standardvertragsklauseln. Bei WhatsApp gelten zusätzlich die Datenschutzbestimmungen von WhatsApp. Wir löschen die Daten, sobald sie nicht mehr benötigt werden und keine gesetzlichen Aufbewahrungsfristen bestehen.</p>
<h2 id="cookies">Cookies und Google Ads</h2><p>Google Ads Conversion-Messung (nur mit Einwilligung): Wenn Sie im Hinweisfenster „Akzeptieren“ wählen, laden wir das Google-Tag der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Damit messen wir, ob ein Anruf-Klick, ein WhatsApp-Klick oder eine Anfrage über unsere Google-Werbung zustande kam. Dabei werden Cookies gesetzt und u. a. IP-Adresse, Geräte- und Browserdaten, Zeitpunkt und aufgerufene Seiten an Google übermittelt, ggf. auch in die USA (EU-US Data Privacy Framework). Personalisierte Werbung schalten wir darüber nicht. Rechtsgrundlage: Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Ohne Einwilligung wird das Google-Tag nicht geladen. Ihre Wahl speichern wir in Ihrem Browser (localStorage), damit das Fenster nicht erneut erscheint. Sie können die Einwilligung jederzeit widerrufen: <a href="#cookies" onclick="window.tdCookies&amp;&amp;tdCookies();return false">Cookie-Einstellungen öffnen</a>. Datenschutzhinweise von Google: policies.google.com/privacy.</p><p>Darüber hinaus setzt diese Website keine Cookies und keine Analyse-Werkzeuge ein.</p>
<h2>Ihre Rechte</h2><p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Außerdem können Sie sich bei der Berliner Beauftragten für Datenschutz und Informationsfreiheit beschweren.</p>''')
    legal('agb','Allgemeine Geschäftsbedingungen', f'''<p>Stand: Dezember 2026. Anbieter: {FIRMA}, {ADR} („wir“).</p>
<h2>1. Geltung</h2><p>Diese AGB gelten für Reparatur-, Wartungs- und Montageaufträge sowie für das Wartungs-Abo, die über diese Website, telefonisch oder per WhatsApp vereinbart werden.</p>
<h2>2. Preise</h2><p>Alle Preise sind Endpreise inkl. 19 % MwSt. Ab-Preise gelten für den beschriebenen Umfang. Alle anderen Arbeiten berechnen wir nach tatsächlicher Arbeitszeit vor Ort. Stundensätze netto pro Person: Monteur 89 €, Meister 159 €, Ingenieur 189 € (brutto 105,91 €, 189,21 €, 224,91 €). Reguläre Zeiten sind Mo–Fr 7–18 Uhr. An- und Abfahrt berechnen wir wie Arbeitszeit. Mo–Fr ab 18 Uhr kommt ein Zuschlag von 50 % dazu, an Samstagen, Sonntagen und Feiertagen 100 %. Material, Ersatzteile und Geräte berechnen wir gesondert. Den voraussichtlichen Gesamtpreis nennen wir vor Arbeitsbeginn. Wird absehbar, dass er überschritten wird, holen wir vorher Ihre Zustimmung ein.</p>
<h2>3. Wartungs-Abo</h2><p>(1) Das Abo umfasst die im gewählten Tarif genannten Leistungen für ein Gerät an einer Adresse in Berlin. Basis 12,90 €, Plus 19,90 €, Komplett 29,90 € pro Monat.<br>(2) Der Vertrag kommt zustande, wenn wir Ihre Bestellung schriftlich oder per E-Mail bestätigen.<br>(3) Die Mindestlaufzeit beträgt 12 Monate ab Vertragsbeginn. Danach läuft der Vertrag auf unbestimmte Zeit und ist mit einer Frist von einem Monat kündbar. Das Recht zur außerordentlichen Kündigung bleibt unberührt.<br>(4) Kündigen können Sie in Textform (E-Mail), telefonisch bestätigt oder online über die Schaltfläche „<a href="/kuendigen">Verträge hier kündigen</a>“.<br>(5) Der Beitrag wird monatlich im Voraus fällig. Die Zahlungsweise vereinbaren wir bei der Bestätigung.<br>(6) Nicht abgerufene Wartungen verfallen nicht innerhalb der Laufzeit, werden aber nicht erstattet.<br>(7) Ist eine Anlage nicht mehr sicher wartbar, informieren wir Sie. Beide Seiten können das Abo dann für dieses Gerät außerordentlich kündigen.</p>
<h2>4. Termine</h2><p>Online gebuchte Termine sind Anfragen. Verbindlich werden sie mit unserer Bestätigung. Angaben „ab 30 Min. vor Ort“ sind Erfahrungswerte und keine Zusage.</p>
<h2>5. Zahlung</h2><p>Rechnungen sind ohne Abzug sofort fällig, soweit nichts anderes vereinbart ist.</p>
<h2>6. Gewährleistung und Haftung</h2><p>Es gelten die gesetzlichen Vorschriften. Wir haften unbeschränkt bei Vorsatz, grober Fahrlässigkeit und bei Verletzung von Leben, Körper oder Gesundheit. Im Übrigen haften wir nur für die Verletzung wesentlicher Vertragspflichten, begrenzt auf den vorhersehbaren, vertragstypischen Schaden.</p>
<h2>7. Widerrufsrecht</h2><p>Verbraucher haben bei Verträgen, die über die Website, per Telefon, E-Mail oder WhatsApp oder außerhalb unserer Geschäftsräume geschlossen werden, ein Widerrufsrecht. Einzelheiten in der <a href="/widerruf">Widerrufsbelehrung</a>.</p>
<h2>8. Schlussbestimmungen</h2><p>Es gilt deutsches Recht. Bei Verbrauchern gilt diese Rechtswahl nur, soweit dadurch nicht zwingende Schutzvorschriften entzogen werden.</p>''')
    legal('widerruf','Widerrufsbelehrung', f'''<h2>Widerrufsrecht</h2><p>Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.</p>
<p>Um Ihr Widerrufsrecht auszuüben, müssen Sie uns ({FIRMA}, {ADR}, Telefon {TELH}, E-Mail {MAIL}) mittels einer eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren. Sie können dafür das beigefügte Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.</p>
<p>Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung des Widerrufsrechts vor Ablauf der Widerrufsfrist absenden.</p>
<h2>Folgen des Widerrufs</h2><p>Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben, unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über Ihren Widerruf dieses Vertrags bei uns eingegangen ist. Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das Sie bei der ursprünglichen Transaktion eingesetzt haben, es sei denn, mit Ihnen wurde ausdrücklich etwas anderes vereinbart; in keinem Fall werden Ihnen wegen dieser Rückzahlung Entgelte berechnet.</p>
<p>Haben Sie verlangt, dass die Dienstleistungen während der Widerrufsfrist beginnen sollen, so haben Sie uns einen angemessenen Betrag zu zahlen, der dem Anteil der bis zu dem Zeitpunkt, zu dem Sie uns von der Ausübung des Widerrufsrechts hinsichtlich dieses Vertrags unterrichten, bereits erbrachten Dienstleistungen im Vergleich zum Gesamtumfang der im Vertrag vorgesehenen Dienstleistungen entspricht.</p>
<h2>Vorzeitiges Erlöschen</h2><p>Das Widerrufsrecht erlischt bei einem Vertrag über Dienstleistungen, wenn wir die Dienstleistung vollständig erbracht haben und mit der Ausführung erst begonnen haben, nachdem Sie dazu Ihre ausdrückliche Zustimmung gegeben und gleichzeitig Ihre Kenntnis davon bestätigt haben, dass Sie Ihr Widerrufsrecht bei vollständiger Vertragserfüllung verlieren. Bei Verträgen, bei denen Sie uns ausdrücklich zu einem Besuch aufgefordert haben, um dringende Reparatur- oder Instandhaltungsarbeiten vorzunehmen, besteht kein Widerrufsrecht für diese dringenden Arbeiten.</p>
<h2>Muster-Widerrufsformular</h2><p>(Wenn Sie den Vertrag widerrufen wollen, füllen Sie bitte dieses Formular aus und senden Sie es zurück.)</p>
<p>An {FIRMA}, {ADR}, E-Mail {MAIL}:<br>Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über die Erbringung der folgenden Dienstleistung (*)<br>Bestellt am (*) / erhalten am (*)<br>Name des/der Verbraucher(s)<br>Anschrift des/der Verbraucher(s)<br>Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier)<br>Datum<br>(*) Unzutreffendes streichen.</p>''')

    # --- SEO: Fehlercode-Seiten je Marke und Code ---
    import re as _re
    FCJ = json.load(open(os.path.join(ROOT,'_build','fehlercodes.json'),encoding='utf-8'))
    FCD = {b:v['codes'] for b,v in FCJ['brands'].items()}
    def slug(t): return _re.sub(r'[^a-z0-9]+','-',t.lower().replace('ä','ae').replace('ö','oe').replace('ü','ue').replace('ß','ss')).strip('-')
    links = []
    for brand, codes in FCD.items():
        bname = brand; binfo = FCJ['brands'][brand]
        for code,ent in codes.items():
            if isinstance(ent,list): ent={'bedeutung':ent[0],'kunde':ent[1],'gas':ent[2]}
            bed,tun,gas = ent.get('bedeutung',''),ent.get('kunde',''),ent.get('gas',0)
            urs,loe = ent.get('ursachen',[]) or [],ent.get('loesung','')
            bed = bed.rstrip('.')
            base = f'fehlercode-{slug(brand.split()[0])}-{slug(code) or "anzeige"}'; sl, n = base, 2
            while sl in out: sl, n = f'{base}-{n}', n+1
            if isinstance(codes[code],dict): codes[code]['u'] = sl
            links.append((bname,code,sl,bed))
            warn = '<p class="gas"><b>Gasgeruch?</b> Keine Schalter, kein Licht, kein Handy im Raum. Fenster auf, Gashahn zu, Haus verlassen und von draußen 112 anrufen.</p>' if gas else ''
            q = [(f'Was bedeutet {code} bei {bname}?', f'{bed}. {tun}'),
                 (f'Darf ich die {bname}-Therme bei {code} selbst reparieren?', 'Nein. Gasgeräte darf nur ein eingetragener Fachbetrieb öffnen. Entstören und Wasserdruck prüfen dürfen Sie selbst.'),
                 (f'Was kostet die Reparatur bei {code}?', 'Der Notdienst beginnt ab 149 €. Den Gesamtpreis nennen wir vor Arbeitsbeginn. Schicken Sie vorher gern ein Foto vom Display per WhatsApp.'),
                 ETA_FAQ]
            body = f'''<section class="ph-head"><div class="wrap"><div><p class="kick">Fehlercode {bname}</p><h1>{bname} {code}: {bed}</h1><p class="lead">Was der Code {code} an Ihrer {bname}-Therme bedeutet, was Sie selbst prüfen können und wann ein Meister kommen sollte.</p></div><div class="lcd big" aria-hidden="true"><small>{bname}</small><span>{code}</span></div></div></section>
<section class="band"><div class="wrap" style="max-width:820px">
<h2>Was bedeutet {code}?</h2><p>{bed}. Die Therme hat sich zur Sicherheit abgeschaltet oder meldet eine Störung. Das ist kein Grund zur Panik, sollte aber nicht dauerhaft ignoriert werden.</p>
{('<p class="muted">Gilt für: '+', '.join(binfo.get('series',[]))+'. '+binfo.get('where','')+'</p>') if binfo.get('series') or binfo.get('where') else ''}
<h2>Das können Sie selbst prüfen</h2><p>{tun}</p><p>Wichtig: Eine Therme nicht mehr als einmal entstören. Kommt der Code wieder, sucht die Elektronik einen echten Fehler. Mehrfaches Entstören kann Bauteile beschädigen.</p>
{warn}
{('<h2>Mögliche Ursachen</h2><ul class="ticks">'+''.join(f'<li>{u}</li>' for u in urs)+'</ul>') if urs else ''}{('<h2>Was der Meister macht</h2><p>'+loe+'</p>') if loe else ''}
<h2>Wann ein Fachbetrieb ran muss</h2><p>Kommt {code} nach dem Entstören zurück, bleibt die Heizung kalt oder fehlt warmes Wasser, kommen wir in ganz Berlin ab 30 Minuten vorbei. Unsere Meister kennen {bname}-Geräte und haben gängige Ersatzteile im Wagen.</p>
<div class="btns" style="margin:22px 0"><a class="btn btn-fire" href="{TEL}">Meister anrufen</a><a class="btn btn-wa" href="{WA}?text=Fehlercode%20{code}%20bei%20{bname}">Foto vom Display senden</a></div>
<h2>Häufige Fragen</h2>{faq(q)}
<p style="margin-top:24px"><a href="/fehlercode">Anderen Code prüfen →</a></p></div></section>{fc_form(bname, code, f'{bname} {code}: Meister fragen')}{CTA}'''
            out[sl] = page(sl, f'{bname} Fehler {code}: {bed}', f'{bname}-Therme zeigt {code}? Bedeutung: {bed}. Was Sie selbst prüfen können und wann ein Meister in Berlin kommt.', body, active='/fehlercode', schema=[BUSINESS, faq_schema(q)])
    from itertools import groupby
    with open(os.path.join(ROOT,'js','fehlercodes.json'),'w',encoding='utf-8') as f: json.dump(FCJ,f,ensure_ascii=False,separators=(',',':'))
    lst = ''.join(f'<details class="cbrand"><summary>{b} <small>{len(g2)} Codes</small></summary><ul class="codes">'+''.join(f'<li><a href="/{sl}"><b>{c}</b> {d}</a></li>' for _,c,sl,d in g2)+'</ul></details>' for b,g2 in ((b,list(g)) for b,g in groupby(links,key=lambda x:x[0])))
    out['fehlercode'] = out['fehlercode'].replace('</div></section><section class="band" style="padding-top:0"><div class="wrap"><div class="cta">', f'<h2 style="margin-top:36px">Alle Codes nach Marke</h2>{lst}</div></section><section class="band" style="padding-top:0"><div class="wrap"><div class="cta">',1)

    # --- SEO: Bezirksseiten ---
    BEZ = [('mitte','Mitte','Mitte, Moabit, Wedding und Gesundbrunnen','viele Altbauten mit Gasetagenheizung'),
      ('friedrichshain-kreuzberg','Friedrichshain-Kreuzberg','Friedrichshain und Kreuzberg','Gründerzeit-Altbauten mit Gasthermen in der Küche oder im Bad'),
      ('pankow','Pankow','Prenzlauer Berg, Pankow, Weißensee und Buch','sanierte Altbauten und Neubauten mit Brennwertthermen'),
      ('charlottenburg-wilmersdorf','Charlottenburg-Wilmersdorf','Charlottenburg, Wilmersdorf, Westend und Halensee','große Altbauwohnungen mit Gasetagenheizung und Durchlauferhitzern'),
      ('spandau','Spandau','Spandau, Siemensstadt, Staaken und Kladow','Mehrfamilienhäuser mit Boilern und Durchlauferhitzern'),
      ('steglitz-zehlendorf','Steglitz-Zehlendorf','Steglitz, Lichterfelde, Zehlendorf und Dahlem','Einfamilienhäuser mit Gas-Zentralheizung'),
      ('tempelhof-schoeneberg','Tempelhof-Schöneberg','Schöneberg, Tempelhof, Friedenau und Mariendorf','Altbauten mit Gasthermen und Nachtspeicheröfen'),
      ('neukoelln','Neukölln','Neukölln, Britz, Buckow und Rudow','Altbauten mit Gasetagenheizung und Mietwohnungen mit Durchlauferhitzern'),
      ('treptow-koepenick','Treptow-Köpenick','Treptow, Köpenick, Adlershof und Johannisthal','Einfamilienhäuser und Mehrfamilienhäuser mit Gasthermen'),
      ('marzahn-hellersdorf','Marzahn-Hellersdorf','Marzahn, Hellersdorf, Kaulsdorf und Mahlsdorf','Plattenbauten mit Durchlauferhitzern und Siedlungshäuser mit Gasheizung'),
      ('lichtenberg','Lichtenberg','Lichtenberg, Friedrichsfelde, Karlshorst und Hohenschönhausen','Plattenbauten mit Durchlauferhitzern und Altbauten mit Gasthermen'),
      ('reinickendorf','Reinickendorf','Reinickendorf, Tegel, Frohnau und Wittenau','Einfamilienhäuser und Wohnanlagen mit Gasthermen und Boilern')]
    bl = []
    for sl0, name, teile, typ in BEZ:
        sl = f'thermen-notdienst-{sl0}'; bl.append((sl,name))
        q = [(f'Wie schnell sind Sie in {name}?', f'Im Notfall sind wir in {name} ab 30 Minuten vor Ort. Bei Verkehr, Baustellen oder gesperrten Straßen kann es länger dauern.'),
             (f'Was kostet der Thermen-Notdienst in {name}?', 'Ab 149 €. Den Gesamtpreis nennen wir vor Arbeitsbeginn.'),
             ('Kommen Sie auch für Hausverwaltungen?', f'Ja. Für Verwaltungen in {name} gibt es Rahmenverträge mit Bericht und Fotos pro Wohnung.')]
        body = f'''<section class="ph-head"><div class="wrap"><div><p class="kick">Berlin-{name}</p><h1>Thermen-Notdienst {name}</h1><p class="lead">Gastherme aus, kein warmes Wasser oder Boiler defekt? Unsere Meister sind in {teile} unterwegs, rund um die Uhr.</p>
<div class="btns" style="margin-top:20px"><a class="btn btn-fire" href="{TEL}">Jetzt anrufen</a><a class="btn btn-line" href="/#calc">Richtpreis berechnen</a></div></div></div></section>
<section class="band"><div class="wrap" style="max-width:820px">
<h2>Thermen, Boiler und Durchlauferhitzer in {name}</h2><p>In {name} finden wir oft {typ}. Wir reparieren und warten Gasthermen aller gängigen Marken, entkalken und tauschen Boiler und schließen Durchlauferhitzer als eingetragener Elektro-Meisterbetrieb an.</p>
<ul class="ticks"><li>Thermen- und Heizungsnotdienst ab 149 €</li><li>Thermenwartung ab 129 €</li><li>Durchlauferhitzer tauschen ab 380 €</li><li>Boiler entkalken ab 250 €</li></ul>
<h2>So läuft es ab</h2><p>Sie rufen an oder schicken ein Foto per WhatsApp. Wir nennen Ihnen den Preis vor Arbeitsbeginn, kommen nach {name} und schicken Rechnung, Fotos und Protokoll digital.</p>
<h2>Häufige Fragen</h2>{faq(q)}</div></section>{CTA}'''
        out[sl] = page(sl, f'Thermen-Notdienst {name}: Gastherme, Boiler, Durchlauferhitzer', f'Thermen-Notdienst in Berlin-{name}: Gastherme, Boiler und Durchlauferhitzer vom Meisterbetrieb. Preis vor Arbeitsbeginn, ab 30 Min. vor Ort.', body, schema=[BUSINESS, faq_schema(q)])
    bez_html = '<section class="band"><div class="wrap"><p class="kick">Einsatzgebiet</p><h2>In allen 12 Bezirken</h2><div class="areas">' + ''.join(f'<a href="/{sl}">{n}</a>' for sl,n in bl) + '</div></div></section>'
    out['einsatzgebiet'] = page('einsatzgebiet','Einsatzgebiet: alle 12 Berliner Bezirke','Thermen-Notdienst in allen 12 Berliner Bezirken, ab 30 Min. vor Ort.', '<section class="ph-head"><div class="wrap"><div><p class="kick">Einsatzgebiet</p><h1>Ganz Berlin, alle 12 Bezirke</h1><p class="lead">Im Notfall ab 30 Minuten vor Ort. Wählen Sie Ihren Bezirk.</p></div></div></section>' + bez_html.replace('<p class="kick">Einsatzgebiet</p><h2>In allen 12 Bezirken</h2>','') + CTA)

    for k, v in out.items():
        with open(os.path.join(ROOT, k + '.html'), 'w', encoding='utf-8') as f:
            f.write(v)
    urls = [k for k in out if k not in ('404','danke','monteur','status','kuendigen','impressum','datenschutz')]
    with open(os.path.join(ROOT, 'sitemap.xml'), 'w') as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>{DOMAIN}{"/" if u=="index" else "/"+u}</loc></url>\n' for u in urls) + '</urlset>\n')
    print(len(out), 'Seiten gebaut')

build()
