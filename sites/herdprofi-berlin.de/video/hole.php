<?php
// Einmal-Helfer: laedt die zwei Hero-Videos auf den eigenen Server. Wird danach wieder entfernt.
header('Content-Type: text/plain; charset=utf-8');
$q = [
  'herd.mp4' => 'https://d2ol7oe51mr4n9.cloudfront.net/user_3II3RdI5ZSCDxpVX8duKBt7O8ln/c706b323-bf15-4eb4-8b95-2c4dc49e2a13.mp4',
  'ruhe.mp4' => 'https://d8j0ntlcm91z4.cloudfront.net/user_3II3RdI5ZSCDxpVX8duKBt7O8ln/hf_20261207_135750_aa80e72b-8058-44f1-ab4b-0fe74b060d04.mp4',
];
foreach ($q as $f => $u) {
  $ziel = __DIR__ . '/' . $f;
  $ch = curl_init($u);
  $fp = fopen($ziel . '.tmp', 'wb');
  curl_setopt_array($ch, [CURLOPT_FILE => $fp, CURLOPT_FOLLOWLOCATION => true, CURLOPT_TIMEOUT => 120]);
  $ok = curl_exec($ch); $code = curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch); fclose($fp);
  if ($ok && $code == 200 && filesize($ziel . '.tmp') > 100000) { rename($ziel . '.tmp', $ziel); echo "$f ok " . filesize($ziel) . "\n"; }
  else { @unlink($ziel . '.tmp'); echo "$f FEHLER $code\n"; }
}
