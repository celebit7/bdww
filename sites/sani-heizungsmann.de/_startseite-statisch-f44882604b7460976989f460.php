<?php
// Einmalig 2026-12-08 (vom Inhaber freigegeben): Startseite aus WordPress als statische index.html ablegen, WhatsApp auf 030 7566 6759. WordPress bleibt unverändert.
header('Content-Type: text/plain; charset=utf-8');
if (($_GET['t'] ?? '') !== 'f44882604b7460976989f460') { http_response_code(404); exit; }
$root = __DIR__;
if (file_exists($root . '/index.html')) { @mkdir($root . '/_backup-wa-20261208', 0755); copy($root . '/index.html', $root . '/_backup-wa-20261208/index.html.vorher'); }
$ctx = stream_context_create(['http' => ['timeout' => 30, 'header' => "User-Agent: Mozilla/5.0 statisch\r\n"]]);
$html = @file_get_contents('https://sani-heizungsmann.de/index.php?statisch=' . time(), false, $ctx);
if (!$html || strlen($html) < 5000 || stripos($html, '</html>') === false) { echo "FEHLER: Startseite nicht geladen (" . strlen((string)$html) . " Bytes)\n"; exit; }
$neu = strtr($html, ['491795210640' => '493075666759', '0179 5210640' => '030 7566 6759', '0179 521 0640' => '030 7566 6759']);
file_put_contents($root . '/index.html', $neu);
echo "fertig: index.html " . strlen($neu) . " Bytes, Ersetzungen: " . (substr_count($neu, '493075666759')) . "\n";
