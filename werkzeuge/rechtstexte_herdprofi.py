#!/usr/bin/env python3
"""Erzeugt Impressum, Datenschutz und Widerrufsbelehrung für herdprofi-berlin.de.
Firmenwechsel (z. B. Hauptstadt Haustechniker GmbH): nur den Block FIRMA anpassen
und ausführen:  python3 werkzeuge/rechtstexte_herdprofi.py
Kopf und Fuß der Seiten werden aus der bestehenden impressum.html übernommen."""
import pathlib, re

FIRMA = {
    "name": "BeDeWo Plus UG (haftungsbeschränkt)",
    "zusatz": "Die Umfirmierung in Hauptstadt Haustechniker GmbH ist in Vorbereitung.",
    "strasse": "Landhausstraße 31", "ort": "10717 Berlin",
    "standort": "Frankfurter Allee 65, 10247 Berlin",
    "gf": "Ubeydullah Tabu",
    "register": "Amtsgericht Charlottenburg, HRB 267639 B",
    "ustid": "DE450479811",
    "tel": "030 8269 2202", "tel_link": "+493082692202",
    "mail": "info@herdprofi-berlin.de",
    "betrieb": "Meister- und Ingenieurbetrieb",
    "titel": "Elektrotechnikermeister sowie Installateur- und Heizungsbauermeister (verliehen in der Bundesrepublik Deutschland)",
}
MARKE = "Herdprofi Berlin"
DOMAIN = "https://www.herdprofi-berlin.de"
STAND = "15.12.2026"

SITE = pathlib.Path(__file__).resolve().parent.parent / "sites" / "herdprofi-berlin.de"
f = FIRMA

def anschrift():
    return f"<b>{f['name']}</b><br>{f['strasse']}<br>{f['ort']}"

IMPRESSUM = f"""<h1>Impressum</h1>
<p>Angaben gemäß § 5 DDG. {MARKE} ist eine Marke der</p>
<p>{anschrift()}</p>
<p>{f['zusatz']}</p>
<p>Vertreten durch den Geschäftsführer: {f['gf']}<br>Registergericht: {f['register']}<br>Umsatzsteuer-Identifikationsnummer gemäß § 27 a UStG: {f['ustid']}</p>
<p>Telefon: <a href="tel:{f['tel_link']}">{f['tel']}</a><br>E-Mail: <a href="mailto:{f['mail']}">{f['mail']}</a><br>Standort: {f['standort']}</p>
<h2>Aufsichtsbehörde und Berufsrecht</h2>
<p>{f['betrieb']}, eingetragen in die Handwerksrolle der Handwerkskammer Berlin, Blücherstraße 68, 10961 Berlin.<br>Gesetzliche Berufsbezeichnung: {f['titel']}.<br>Berufsrechtliche Regelung: Handwerksordnung (HwO), einsehbar unter <a href="https://www.gesetze-im-internet.de/hwo/" rel="noopener">gesetze-im-internet.de/hwo</a>.<br>Eintragung im Installateurverzeichnis Gas des Netzbetreibers NBB Netzgesellschaft Berlin-Brandenburg mbH &amp; Co. KG (GASAG-Gruppe).</p>
<h2>Berufshaftpflichtversicherung</h2>
<p>LVM Landwirtschaftlicher Versicherungsverein Münster a.G., Kolde-Ring 21, 48126 Münster. Geltungsraum: Deutschland.</p>
<h2>Verbraucherstreitbeilegung</h2>
<p>Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
<h2>Haftung für Inhalte</h2>
<p>Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Pflichten zur Entfernung oder Sperrung nach den allgemeinen Gesetzen bleiben unberührt; eine Haftung ist erst ab Kenntnis einer konkreten Rechtsverletzung möglich. Entsprechende Inhalte entfernen wir dann umgehend.</p>
<h2>Haftung für Links</h2>
<p>Für Inhalte verlinkter Seiten Dritter ist stets deren Anbieter verantwortlich. Bei Bekanntwerden von Rechtsverletzungen entfernen wir solche Links umgehend.</p>
<h2>Urheberrecht</h2>
<p>Texte, Bilder und Videos dieser Website unterliegen dem deutschen Urheberrecht. Jede Verwertung außerhalb der Grenzen des Urheberrechts bedarf unserer schriftlichen Zustimmung.</p>
<p><small>Stand: {STAND}</small></p>"""

DATENSCHUTZ = f"""<h1>Datenschutzerklärung</h1>
<p>Hier erfahren Sie, welche personenbezogenen Daten wir auf {DOMAIN.replace('https://','')} und bei Anfragen verarbeiten, wofür und auf welcher Rechtsgrundlage. Stand: {STAND}.</p>
<h2>1. Verantwortlicher</h2>
<p>{anschrift()}<br>vertreten durch den Geschäftsführer {f['gf']}<br>Telefon: {f['tel']} · E-Mail: <a href="mailto:{f['mail']}">{f['mail']}</a><br>Impressum: <a href="impressum.html">{DOMAIN}/impressum.html</a></p>
<h2>2. Überblick</h2>
<p>Wir verarbeiten Nutzungs- und Protokolldaten (z. B. IP-Adresse, Zeitpunkt, aufgerufene Seite, Browser) sowie bei Anfragen Kontakt-, Adress- und Inhaltsdaten. Betroffen sind Besucher dieser Website und Kunden bzw. Interessenten. Zwecke: Bereitstellung der Website, Sicherheit, Bearbeitung von Anfragen, Terminvergabe und Auftragsdurchführung.</p>
<h2>3. Rechtsgrundlagen</h2>
<ul><li>Einwilligung (Art. 6 Abs. 1 lit. a DSGVO)</li><li>Vertrag und vorvertragliche Anfragen (Art. 6 Abs. 1 lit. b DSGVO)</li><li>Rechtliche Pflichten, z. B. Aufbewahrung (Art. 6 Abs. 1 lit. c DSGVO)</li><li>Berechtigte Interessen (Art. 6 Abs. 1 lit. f DSGVO)</li></ul>
<p>Ergänzend gelten das Bundesdatenschutzgesetz (BDSG) sowie § 25 TDDDG.</p>
<h2>4. Sicherheit</h2>
<p>Wir treffen technische und organisatorische Maßnahmen nach dem Stand der Technik. Alle Verbindungen zu dieser Website sind per TLS (HTTPS) verschlüsselt.</p>
<h2>5. Hosting und Server-Logfiles</h2>
<p>Diese Website liegt bei ALL-INKL.COM – Neue Medien Münnich, Inhaber René Münnich, Hauptstraße 68, 02742 Friedersdorf, Deutschland. Beim Aufruf werden technisch notwendige Daten (IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, übertragene Datenmenge, Referrer, Browser und Betriebssystem) in Server-Logfiles verarbeitet, um die Seite auszuliefern und die Sicherheit zu gewährleisten (Art. 6 Abs. 1 lit. f DSGVO). Logfiles werden nach höchstens 30 Tagen gelöscht oder anonymisiert, sofern sie nicht zur Aufklärung eines Vorfalls benötigt werden. Mit ALL-INKL besteht ein Vertrag zur Auftragsverarbeitung.</p>
<h2 id="cookies">6. Schriften, Cookies und Google Ads</h2>
<p>Die Schriften liegen auf unserem eigenen Server; es werden dafür keine Daten an Google oder andere Anbieter übertragen.</p>
<p><b>Google Ads Conversion-Messung (nur mit Einwilligung):</b> Wenn Sie im Hinweisfenster „Akzeptieren“ wählen, laden wir das Google-Tag der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Damit messen wir, ob ein Anruf-Klick oder eine Anfrage über unsere Google-Werbung zustande kam. Dabei werden Cookies gesetzt und u. a. IP-Adresse, Geräte- und Browserdaten, Zeitpunkt und aufgerufene Seiten an Google übermittelt, ggf. auch in die USA (EU-US Data Privacy Framework). Personalisierte Werbung schalten wir darüber nicht. Rechtsgrundlage: Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Ohne Einwilligung wird das Google-Tag nicht geladen. Ihre Wahl speichern wir in Ihrem Browser (localStorage), damit das Fenster nicht erneut erscheint. Sie können die Einwilligung jederzeit widerrufen: <a href="javascript:hpCookies()">Cookie-Einstellungen öffnen</a>. Datenschutzhinweise von Google: <a href="https://policies.google.com/privacy" rel="noopener">policies.google.com/privacy</a>.</p>
<h2>7. Videos</h2>
<p>Unsere Erklärvideos werden über das Auslieferungsnetz Amazon CloudFront (Amazon Web Services EMEA SARL, 38 Avenue John F. Kennedy, L-1855 Luxemburg) geladen. Dabei wird Ihre IP-Adresse an diesen Anbieter übermittelt, damit das Video abgespielt werden kann (Art. 6 Abs. 1 lit. f DSGVO). Eine Übermittlung in die USA ist möglich; sie erfolgt auf Grundlage des EU-US Data Privacy Framework bzw. von EU-Standardvertragsklauseln.</p>
<h2>8. Anfrage- und Buchungsformular</h2>
<p>Wenn Sie uns über das Formular eine Anfrage senden oder einen Termin buchen, verarbeiten wir Ihre Angaben (Name, Telefon, E-Mail, Adresse, PLZ, Ort, gewünschte Leistung, Wunschtermin und Zeitfenster, Nachricht) zur Bearbeitung der Anfrage, Terminvergabe und Auftragsdurchführung (Art. 6 Abs. 1 lit. b DSGVO). Die Angaben gehen per E-Mail an unser Postfach bei ALL-INKL und werden in unsere Auftragsverwaltung „Celebit“ übernommen, die bei den Anbietern Supabase Inc. und Vercel Inc. (USA) betrieben wird. Die Übermittlung erfolgt auf Grundlage des EU-US Data Privacy Framework bzw. von EU-Standardvertragsklauseln; mit den Anbietern bestehen Verträge zur Auftragsverarbeitung. Anfragen ohne Auftrag löschen wir spätestens nach 6 Monaten. Pflichtfelder sind gekennzeichnet; ohne sie können wir die Anfrage nicht bearbeiten.</p>
<h2>9. Telefon, KI-Telefonassistenz und Benachrichtigungen</h2>
<p>Anrufe nimmt außerhalb der Besetzungszeiten bzw. bei Auslastung eine KI-Telefonassistenz an (Anbieter: Vapi Inc. und Twilio Inc., USA). Dabei werden Ihre Rufnummer und der Gesprächsinhalt zur Erfassung des Anliegens und zur Terminvergabe verarbeitet (Art. 6 Abs. 1 lit. b DSGVO). Zu Beginn des Gesprächs weisen wir auf die KI-Assistenz hin. Kann ein Anliegen nicht abschließend bearbeitet werden, wird eine kurze Zusammenfassung intern per WhatsApp (Meta Platforms Ireland Ltd.) an die zuständige Stelle weitergeleitet. Die Übermittlung in die USA erfolgt auf Grundlage des EU-US Data Privacy Framework bzw. von EU-Standardvertragsklauseln.</p>
<h2>10. Auftragsdurchführung</h2>
<p>Für Angebote, Termine, Rechnungen und Gewährleistung verarbeiten wir die nötigen Kundendaten (Art. 6 Abs. 1 lit. b und c DSGVO). Soweit erforderlich, geben wir Daten an ausführende Monteure, den Netzbetreiber (z. B. bei Gasanschlüssen) sowie an Steuerberater weiter.</p>
<h2>11. Speicherdauer</h2>
<p>Wir löschen Daten, sobald sie für den Zweck nicht mehr nötig sind und keine Aufbewahrungspflicht besteht. Gesetzliche Fristen: 10 Jahre für Bücher und Jahresabschlüsse, 8 Jahre für Buchungsbelege wie Rechnungen (§ 147 AO, § 257 HGB), 6 Jahre für sonstige Geschäftsbriefe; Daten zu möglichen Gewährleistungsansprüchen bis zu 3 Jahre (§§ 195, 199 BGB) bzw. 5 Jahre bei Bauleistungen (§ 634a BGB).</p>
<h2>12. Ihre Rechte</h2>
<p>Sie haben das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerruf erteilter Einwilligungen mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO). <b>Widerspruchsrecht:</b> Sie können Verarbeitungen auf Grundlage berechtigter Interessen jederzeit aus Gründen Ihrer besonderen Situation widersprechen (Art. 21 DSGVO). Eine formlose Nachricht an {f['mail']} genügt. Sie können sich außerdem bei einer Aufsichtsbehörde beschweren, z. B. bei der Berliner Beauftragten für Datenschutz und Informationsfreiheit, Alt-Moabit 59–61, 10555 Berlin.</p>
<h2>13. Änderungen</h2>
<p>Wir passen diese Erklärung an, sobald sich unsere Datenverarbeitung ändert.</p>"""

WIDERRUF = f"""<h1>Widerrufsbelehrung</h1>
<p>Für Verbraucher, die mit uns einen Vertrag außerhalb unserer Geschäftsräume oder ausschließlich per Telefon, E-Mail oder Online-Formular schließen.</p>
<h2>Widerrufsrecht</h2>
<p>Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.</p>
<p>Um Ihr Widerrufsrecht auszuüben, müssen Sie uns ({f['name']}, {f['strasse']}, {f['ort']}, Telefon {f['tel']}, E-Mail {f['mail']}) mittels einer eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren. Sie können dafür das unten stehende Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.</p>
<p>Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung des Widerrufsrechts vor Ablauf der Widerrufsfrist absenden.</p>
<h2>Folgen des Widerrufs</h2>
<p>Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben, einschließlich der Lieferkosten (mit Ausnahme der zusätzlichen Kosten, die sich daraus ergeben, dass Sie eine andere Art der Lieferung als die von uns angebotene, günstigste Standardlieferung gewählt haben), unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über Ihren Widerruf dieses Vertrags bei uns eingegangen ist. Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das Sie bei der ursprünglichen Transaktion eingesetzt haben, es sei denn, mit Ihnen wurde ausdrücklich etwas anderes vereinbart; in keinem Fall werden Ihnen wegen dieser Rückzahlung Entgelte berechnet.</p>
<p>Haben Sie verlangt, dass die Dienstleistungen während der Widerrufsfrist beginnen sollen, so haben Sie uns einen angemessenen Betrag zu zahlen, der dem Anteil der bis zu dem Zeitpunkt, zu dem Sie uns von der Ausübung des Widerrufsrechts hinsichtlich dieses Vertrags unterrichten, bereits erbrachten Dienstleistungen im Vergleich zum Gesamtumfang der im Vertrag vorgesehenen Dienstleistungen entspricht.</p>
<h2>Vorzeitiges Erlöschen</h2>
<p>Das Widerrufsrecht erlischt bei einem Vertrag über die Erbringung von Dienstleistungen, wenn wir die Dienstleistung vollständig erbracht haben und mit der Ausführung erst begonnen haben, nachdem Sie dazu Ihre ausdrückliche Zustimmung gegeben und gleichzeitig Ihre Kenntnis davon bestätigt haben, dass Sie Ihr Widerrufsrecht bei vollständiger Vertragserfüllung durch uns verlieren (§ 356 Abs. 4 BGB). Bei dringenden Reparatur- oder Instandhaltungsarbeiten, zu denen Sie uns ausdrücklich aufgefordert haben, besteht kein Widerrufsrecht (§ 312g Abs. 2 Nr. 11 BGB).</p>
<h2>Muster-Widerrufsformular</h2>
<p>(Wenn Sie den Vertrag widerrufen wollen, dann füllen Sie bitte dieses Formular aus und senden Sie es zurück.)</p>
<p>An {f['name']}, {f['strasse']}, {f['ort']}, E-Mail: {f['mail']}:<br>
– Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über die Erbringung der folgenden Dienstleistung (*)<br>
– Bestellt am (*)<br>– Name des/der Verbraucher(s)<br>– Anschrift des/der Verbraucher(s)<br>– Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier)<br>– Datum<br>(*) Unzutreffendes streichen.</p>
<p><small>Stand: {STAND}</small></p>"""

src = (SITE / "impressum.html").read_text(encoding="utf-8")
kopf, rest = src.split('<section><div class="wrap" style="max-width:800px">', 1)
fuss = rest.split("</div></section>", 1)[1]

def seite(datei, titel, inhalt):
    k = kopf.replace("<title>Impressum</title>", f"<title>{titel} | {MARKE}</title>")
    k = re.sub(r'content="Impressum"', f'content="{titel}"', k)
    k = k.replace(f"{DOMAIN}/impressum.html", f"{DOMAIN}/{datei}")
    fu = re.sub(r"<p>Herdanschluss Elektro &amp; Gas vom Meisterbetrieb\..*?</p>",
                f"<p>Herdanschluss Elektro &amp; Gas vom {f['betrieb']}. {MARKE} ist eine Marke der {f['name']}, {f['strasse']}, {f['ort']}.</p>", fuss, flags=re.S)
    fu = fu.replace('<a href="impressum.html">Impressum</a> · <a href="datenschutz.html">Datenschutz</a>',
                    '<a href="impressum.html">Impressum</a> · <a href="datenschutz.html">Datenschutz</a> · <a href="widerruf.html">Widerruf</a>')
    (SITE / datei).write_text(k + '<section><div class="wrap" style="max-width:800px">' + inhalt + "</div></section>" + fu, encoding="utf-8")

seite("impressum.html", "Impressum", IMPRESSUM)
seite("datenschutz.html", "Datenschutz", DATENSCHUTZ)
seite("widerruf.html", "Widerrufsbelehrung", WIDERRUF)
print("ok")
