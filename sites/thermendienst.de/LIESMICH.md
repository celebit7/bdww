# thermendienst.de (all-inkl, ohne Higgsfield)

Statische Seite + PHP. Ordnerinhalt 1:1 ins Webroot der Domain bei all-inkl.

## Einrichten (einmalig)
1. Domain thermendienst.de bei all-inkl, SSL aktiv, Postfächer info@ und service@ vorhanden (Stand 08.12.).
2. `api/config.sample.php` auf dem Server als `api/config.php` kopieren, Werte eintragen:
   `celebit_key` (CELEBIT_KEY), `monteur_key` (mind. 16 Zeichen). Nie ins Repo.
3. Ordner `data/` muss für PHP beschreibbar sein (SQLite für Auftragscodes).

## Ändern
Texte in `_build/build.py`, dann `python3 _build/build.py`. Fotos als `assets/img/<name>.webp` (liegen schon auf dem Server):
therme, durchlauferhitzer, sanitaer (Boiler), heizung, ofen, technikraum, verwaltung, plus `img/og.jpg` (1200x630).
Fehlt ein Foto, erscheint ein Flammen-Platzhalter.
Google-Bewertungen: in `js/site.js` bei `GOOGLE` Note, Anzahl und Link eintragen, dann wird der Block sichtbar.
Platzhalter in [eckigen Klammern] (Impressum, Datenschutz, AGB, Widerruf) vor Livegang ersetzen.
