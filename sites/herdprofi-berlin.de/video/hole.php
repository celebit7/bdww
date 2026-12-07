<?php
// Einmal-Helfer: Ruhe-Video (H.264) auf den Server laden. Wird danach wieder geleert.
header('Content-Type: text/plain; charset=utf-8');
$u = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3II3RdI5ZSCDxpVX8duKBt7O8ln/950a1393-061f-4fd7-b303-56e04f31adf5.mp4';
$ziel = __DIR__ . '/ruhe.mp4';
$ch = curl_init($u); $fp = fopen($ziel . '.tmp', 'wb');
curl_setopt_array($ch, [CURLOPT_FILE => $fp, CURLOPT_FOLLOWLOCATION => true, CURLOPT_TIMEOUT => 120]);
$ok = curl_exec($ch); $code = curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch); fclose($fp);
if ($ok && $code == 200 && filesize($ziel . '.tmp') > 100000) { rename($ziel . '.tmp', $ziel); echo "ruhe.mp4 ok " . filesize($ziel) . "\n"; }
else { @unlink($ziel . '.tmp'); echo "FEHLER $code\n"; }
