<?php
// Rückruf-Formular der Startseite: E-Mail an das Büro, von dort automatisch nach Celebit (Make „Webseiten-Formulare“).
$json = strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'json') !== false;
function fertig(bool $ok, int $code, bool $json): void {
  http_response_code($code);
  if ($json) { header('Content-Type: application/json; charset=utf-8'); echo json_encode(['ok' => $ok]); exit; }
  header('Content-Type: text/html; charset=utf-8');
  echo '<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Rückruf</title><body style="font-family:sans-serif;max-width:32rem;margin:3rem auto;padding:0 16px"><p>'
    . ($ok ? 'Danke! Ihre Anfrage ist angekommen. Wir melden uns bei Ihnen.' : 'Das hat leider nicht geklappt. Bitte rufen Sie uns an: <a href="tel:+493025559736">030 25559736</a>.')
    . '</p><p><a href="/">Zurück zur Startseite</a></p></body></html>';
  exit;
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Location: /#kontakt'); exit; }
if (!empty($_POST['website'])) fertig(true, 200, $json); // Spam-Falle
$zeile = function (string $k, int $max): string { $v = $_POST[$k] ?? ''; return is_string($v) ? trim(mb_substr(preg_replace('/\s+/u', ' ', strip_tags($v)) ?? '', 0, $max)) : ''; };
$name = $zeile('name', 120); $tel = $zeile('telefon', 60); $thema = $zeile('thema', 80);
$text = is_string($_POST['nachricht'] ?? '') ? trim(mb_substr(strip_tags($_POST['nachricht'] ?? ''), 0, 3000)) : '';
if ($name === '' || strlen(preg_replace('/\D/', '', $tel)) < 6 || empty($_POST['datenschutz'])) fertig(false, 422, $json);
$betreff = '=?UTF-8?B?' . base64_encode("Webanfrage Sani Heizungsmann: $thema") . '?=';
$inhalt = "Webanfrage Sani Heizungsmann (Rückruf)\n\nName: $name\nTelefon: $tel\nThema: $thema\n\nNachricht:\n$text\n\nZeit: " . date('d.m.Y H:i');
$kopf = "From: Sani Heizungsmann Webseite <info@sani-heizungsmann.de>\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n";
$ok = @mail('info@bdw-plus.de', $betreff, $inhalt, $kopf, '-finfo@sani-heizungsmann.de');
fertig((bool)$ok, $ok ? 200 : 500, $json);
