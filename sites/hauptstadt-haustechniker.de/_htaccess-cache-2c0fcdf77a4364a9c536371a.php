<?php
// Einmalig 2026-12-08: Seiten (HTML) nicht mehr im Browser zwischenspeichern, damit Aenderungen sofort sichtbar sind. Mit Sicherung und Selbsttest.
header('Content-Type: text/plain; charset=utf-8');
if (($_GET['t'] ?? '') !== '2c0fcdf77a4364a9c536371a') { http_response_code(404); exit; }
$h = __DIR__ . '/.htaccess';
$alt = file_exists($h) ? file_get_contents($h) : '';
if (strpos($alt, 'WA-CACHE-20261208') !== false) { echo "schon vorhanden\n"; exit; }
@mkdir(__DIR__ . '/_backup-wa-20261208', 0755);
file_put_contents(__DIR__ . '/_backup-wa-20261208/htaccess.vorher', $alt);
$block = "\n# WA-CACHE-20261208: HTML immer frisch laden\n<IfModule mod_headers.c>\n<FilesMatch \"\\.(html?)$\">\nHeader set Cache-Control \"no-cache, must-revalidate\"\n</FilesMatch>\n</IfModule>\n";
file_put_contents($h, $alt . $block);
$ctx = stream_context_create(['http' => ['timeout' => 15, 'ignore_errors' => true]]);
$r = @file_get_contents('https://hauptstadt-haustechniker.de/kontakt/?selbsttest=' . time(), false, $ctx);
$status = isset($http_response_header[0]) ? $http_response_header[0] : 'keine Antwort';
$cc = ''; foreach (($http_response_header ?? []) as $l) if (stripos($l, 'cache-control') === 0) $cc = $l;
if (strpos($status, '200') === false || strlen((string)$r) < 2000) { file_put_contents($h, $alt); echo "FEHLER ($status) – alte .htaccess wiederhergestellt\n"; exit; }
echo "ok: $status | $cc\n";
