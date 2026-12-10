<?php
// ===== EINSTELLUNGEN =====
$EMPFAENGER = 'info@herdprofi-berlin.de';    // Postfach bei all-inkl: hier kommen alle Anfragen/Buchungen an
$ABSENDER   = 'service@herdprofi-berlin.de'; // Postfach bei all-inkl: Absender der Formular-Mails
// Webhook-Adresse + Schlüssel stehen NUR auf dem Server in anfrage-config.php (nicht im Repo, siehe .gitignore).
$CFG = is_file(__DIR__.'/anfrage-config.php') ? (include __DIR__.'/anfrage-config.php') : [];
$CELEBIT_HOOK = is_array($CFG) ? ($CFG['hook_url'] ?? '') : '';   // leer = nur E-Mail (dann übernimmt "Webanfragen" die Mail nach Celebit)
$HOOK_KEY     = is_array($CFG) ? ($CFG['hook_key'] ?? '') : '';
// =========================
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: index.html'); exit; }
if (!empty($_POST['website'])) { header('Location: danke.html'); exit; } // Spam-Falle
function f($k){ return trim(str_replace(["\r","\n"],' ', strip_tags($_POST[$k] ?? ''))); }
$name=f('name'); $tel=f('telefon'); $mail=f('email'); $stadt=f('stadt'); $plz=f('plz'); $leist=f('leistung'); $typ=f('typ') ?: 'Anfrage'; $tag=f('termin_tag'); $slot=f('zeitfenster'); $adr=f('adresse');
$msg = trim(strip_tags($_POST['nachricht'] ?? ''));
if ($name==='' || $tel==='' || empty($_POST['dsgvo'])) { header('Location: index.html#anfrage'); exit; }
$text = "$typ Herdanschluss\n\nTERMIN: $tag $slot\nAdresse: $adr\n\nName: $name\nTelefon: $tel\nE-Mail: $mail\nStadt: $stadt  PLZ: $plz\nLeistung: $leist\n\nNachricht:\n$msg\n\nZeit: ".date('d.m.Y H:i')."\nIP: ".$_SERVER['REMOTE_ADDR'];
$text .= "\n\n--- CELEBIT-DATEN (nicht ändern) ---\n".json_encode(['quelle'=>'herdprofi-berlin.de','betrieb'=>'BeDeWo Plus UG','art'=>($tag?'Buchung':'Anfrage'),'name'=>$name,'telefon'=>$tel,'email'=>$mail,'adresse'=>$adr,'plz'=>$plz,'stadt'=>$stadt,'leistung'=>$leist,'termin_tag'=>$tag,'zeitfenster'=>$slot,'nachricht'=>$msg,'zeit'=>date('c')], JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES)."\n--- ENDE ---";
if ($CELEBIT_HOOK !== '' && $HOOK_KEY !== '') { // zuerst direkt an Make → Celebit + WhatsApp; Fehler hier stoppen die E-Mail nicht
  $j = substr($text, strpos($text, '{')); $j = substr($j, 0, strrpos($j, '}')+1);
  $ctx = stream_context_create(['http'=>['method'=>'POST','header'=>"Content-Type: application/json\r\nx-herdprofi-key: $HOOK_KEY\r\n",'content'=>$j,'timeout'=>8,'ignore_errors'=>true]]);
  $antwort = @file_get_contents($CELEBIT_HOOK, false, $ctx);
  // Nur wenn Make mit "ok" bestätigt, ist die Anfrage schon in Celebit – dann überspringt "Webanfragen" die Mail (keine Doppel-Aufträge).
  if (trim((string)$antwort) === 'ok') $text .= "\n--- PER WEBHOOK UEBERTRAGEN ---";
}
$b = md5(uniqid('', true));
$h = "From: Herdprofi Berlin Webseite <$ABSENDER>\r\n";
if (filter_var($mail, FILTER_VALIDATE_EMAIL)) $h .= "Reply-To: $mail\r\n";
$h .= "MIME-Version: 1.0\r\nContent-Type: multipart/mixed; boundary=\"$b\"\r\n";
$body = "--$b\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n$text\r\n";
if (!empty($_FILES['fotos']['name'][0])) {
  $total = 0;
  foreach ($_FILES['fotos']['tmp_name'] as $i => $tmp) {
    if ($i >= 5 || !is_uploaded_file($tmp)) continue;
    $size = $_FILES['fotos']['size'][$i]; $total += $size;
    if ($size > 8*1024*1024 || $total > 20*1024*1024) continue;
    $type = mime_content_type($tmp);
    if (strpos($type, 'image/') !== 0) continue;
    $fn = preg_replace('/[^A-Za-z0-9._-]/', '_', basename($_FILES['fotos']['name'][$i]));
    $body .= "--$b\r\nContent-Type: $type; name=\"$fn\"\r\nContent-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"$fn\"\r\n\r\n".chunk_split(base64_encode(file_get_contents($tmp)))."\r\n";
  }
}
$body .= "--$b--";
$subj = '=?UTF-8?B?'.base64_encode(($tag ? "Webanfrage Herdprofi – BUCHUNG $tag $slot: " : "Webanfrage Herdprofi: ")."$name, $leist").'?=';
@mail($EMPFAENGER, $subj, $body, $h, "-f$ABSENDER");
header('Location: danke.html'); exit;
