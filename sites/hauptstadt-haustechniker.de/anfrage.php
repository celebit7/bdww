<?php
// Anfrage-Formular der Hauptstadt Haustechniker GmbH (läuft auf all-inkl.com).
header('Content-Type: application/json; charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo '{"ok":false}'; exit; }
if (!empty($_POST['website'])) { echo '{"ok":true}'; exit; }
$f = function ($k, $max = 2000) { return trim(mb_substr(strip_tags($_POST[$k] ?? ''), 0, $max)); };
$name = $f('name', 120); $tel = $f('telefon', 60); $mail = $f('email', 160);
$plz = $f('plz', 10); $thema = $f('thema', 80); $text = $f('nachricht', 4000);
if ($name === '' || $tel === '' || $text === '' || empty($_POST['datenschutz'])) { http_response_code(422); echo '{"ok":false}'; exit; }
if ($mail !== '' && !filter_var($mail, FILTER_VALIDATE_EMAIL)) { $mail = ''; }
$to = 'service@hauptstadt-haustechniker.de, info@bdw-plus.de';
$subject = '=?UTF-8?B?' . base64_encode("Neue Anfrage: $thema ($plz)") . '?=';
$body = "Name: $name\nTelefon: $tel\nE-Mail: $mail\nPLZ: $plz\nThema: $thema\n\n$text\n\nGesendet: " . date('d.m.Y H:i');
$headers = "From: Website <website@hauptstadt-haustechniker.de>\r\nContent-Type: text/plain; charset=UTF-8\r\n";
if ($mail !== '') { $headers .= "Reply-To: $mail\r\n"; }
$ok = mail($to, $subject, $body, $headers);
echo json_encode(['ok' => (bool)$ok]);
