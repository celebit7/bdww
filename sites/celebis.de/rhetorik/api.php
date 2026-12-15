<?php
/* Rhetorik-Trainer – Bewertung über die Anthropic-API.
   Schlüssel und Zugangscode liegen NICHT hier, sondern außerhalb der Webseiten
   in <Konto>/_geheim/rhetorik.php (einmalig über einrichten.php angelegt). */
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function raus(array $d, int $code = 200): void { http_response_code($code); echo json_encode($d, JSON_UNESCAPED_UNICODE); exit; }

$GEHEIM = dirname(__DIR__, 2) . '/_geheim';
$CFG = is_file($GEHEIM . '/rhetorik.php') ? (include $GEHEIM . '/rhetorik.php') : null;
if (!is_array($CFG) || empty($CFG['schluessel'])) raus(['fehler' => 'Die Seite ist noch nicht eingerichtet.'], 503);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') raus(['fehler' => 'Nur POST.'], 405);

$in = json_decode((string)file_get_contents('php://input', false, null, 0, 200000), true);
if (!is_array($in)) raus(['fehler' => 'Ungültige Anfrage.'], 400);

if (!empty($CFG['zugang']) && !hash_equals((string)$CFG['zugang'], (string)($in['zugang'] ?? ''))) {
  raus(['fehler' => 'Zugangscode fehlt oder ist falsch.'], 401);
}

/* Begrenzung: höchstens 40 Bewertungen pro Stunde und Gerät/Anschluss */
$rl = $GEHEIM . '/rl';
if (!is_dir($rl)) @mkdir($rl, 0700, true);
$f = $rl . '/' . hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . date('YmdH'));
$n = is_file($f) ? (int)file_get_contents($f) : 0;
if ($n >= 40) raus(['fehler' => 'Stundenlimit erreicht. Bitte später weitermachen.'], 429);
@file_put_contents($f, (string)($n + 1), LOCK_EX);
foreach (glob($rl . '/*') ?: [] as $alt) { if (filemtime($alt) < time() - 7200) @unlink($alt); }

$text = trim((string)($in['text'] ?? ''));
$modus = (string)($in['modus'] ?? 'frei');
$aufgabe = mb_substr(trim((string)($in['aufgabe'] ?? '')), 0, 400);
if (mb_strlen($text) < 15) raus(['fehler' => 'Bitte etwas mehr Text eingeben.'], 400);
$text = mb_substr($text, 0, 40000);

$ctx = $modus === 'uebung' ? 'Der Nutzer beantwortet diese Übungsaufgabe: ' . $aufgabe
  : ($modus === 'gespraech' ? 'Das ist ein Gesprächstranskript mit mehreren Sprechern. Analysiere alle Sprecher und gib Tipps für den Nutzer (meist den Gesprächspartner, der Abwehr braucht).'
  : 'Der Nutzer lässt einen eigenen Text oder eine Rede bewerten.');

$prompt = "Du bist ein strenger, fairer Rhetorik-Trainer. Antworte auf Deutsch, klar, ohne Fachjargon.
Definitionen: weiß = fair, sachlich, transparent überzeugen. grau = taktisch, Grenzbereich (z. B. Ankern, Verknappung, selektive Betonung). schwarz = manipulativ, unfair (z. B. Totschlagargument, Schuldumkehr, Drohung, Lüge, Strohmann, Gaslighting).
Bei schwarzer Rhetorik erklärst du nur, wie man sie erkennt und abwehrt, nie, wie man sie gezielt einsetzt.
$ctx

TEXT:
\"\"\"$text\"\"\"

Gib NUR gültiges JSON zurück, ohne Erklärung davor oder danach:
{\"gesamt\":0-100,\"urteil\":\"ein kurzer Satz\",\"weiss\":Prozent,\"grau\":Prozent,\"schwarz\":Prozent,
\"staerken\":[\"…\"],\"tipps\":[\"konkreter Tipp\"],
\"techniken\":[{\"zitat\":\"wörtlich aus dem Text, kurz\",\"art\":\"weiß|grau|schwarz\",\"technik\":\"Name\",\"wirkung\":\"was sie bewirkt\",\"abwehr\":\"wie man reagiert\"}],
\"bessere_version\":\"die Antwort besser formuliert, gleiche Länge, weiße Rhetorik\"}
weiss+grau+schwarz = 100. Höchstens 6 Techniken, 4 Stärken, 5 Tipps. Bei Gesprächen: \"bessere_version\" = eine starke Antwort des Nutzers auf die schwierigste Stelle.";

$ch = curl_init('https://api.anthropic.com/v1/messages');
curl_setopt_array($ch, [
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_TIMEOUT => 90,
  CURLOPT_POST => true,
  CURLOPT_HTTPHEADER => [
    'content-type: application/json',
    'anthropic-version: 2023-06-01',
    'x-api-key: ' . $CFG['schluessel'],
  ],
  CURLOPT_POSTFIELDS => json_encode([
    'model' => $CFG['modell'] ?? 'claude-sonnet-5-5',
    'max_tokens' => 3000,
    'messages' => [['role' => 'user', 'content' => $prompt]],
  ], JSON_UNESCAPED_UNICODE),
]);
$body = curl_exec($ch);
$code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);
if (!is_string($body) || $code !== 200) raus(['fehler' => 'Die KI ist gerade nicht erreichbar (' . $code . ').'], 502);

$r = json_decode($body, true);
$t = '';
foreach (($r['content'] ?? []) as $c) { if (($c['type'] ?? '') === 'text') $t .= $c['text']; }
$a = strpos($t, '{'); $b = strrpos($t, '}');
$j = ($a !== false && $b !== false) ? json_decode(substr($t, $a, $b - $a + 1), true) : null;
if (!is_array($j)) raus(['fehler' => 'Die KI-Antwort war unvollständig. Bitte noch einmal.'], 502);
raus(['ergebnis' => $j]);
