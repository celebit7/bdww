<?php
// Vorlage. Auf dem Server als api/config.php speichern (nicht ins Repo!) und Werte eintragen.
return [
  'mail_to'     => 'info@thermendienst.de, info@bdw-plus.de', // Empfänger aller Anfragen (info@ läuft über "Webanfragen" automatisch nach Celebit)
  'mail_from'   => 'service@thermendienst.de',                     // Postfach existiert bei all-inkl
  'hook_url'    => '',  // optional: Make/Celebit-Webhook. Leer = nur E-Mail.
  'celebit_url' => 'https://celebit.de/api/api.php?action=call_intake',
  'celebit_key' => '',  // CELEBIT_KEY, leer = Celebit-Direktweg aus
  'monteur_key' => '',  // Passwort für /monteur (mind. 16 Zeichen), leer = Monteur-Bereich gesperrt
];
