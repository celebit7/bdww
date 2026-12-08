<?php
// Einmalig 2026-12-08: Alle Skript-Dateien bekommen neue Namen (Endung -w8), damit Browser mit altem Zwischenspeicher sofort die neue WhatsApp-Nummer sehen.
// Alte Dateien bleiben liegen, damit alte Seiten-Kopien weiter funktionieren. ?m=test erzeugt nur /_wa-test.html, ?m=live stellt alle Seiten um.
header('Content-Type: text/plain; charset=utf-8');
if (($_GET['t'] ?? '') !== 'c81884a61ff7532e2d9d62db') { http_response_code(404); exit; }
$root = __DIR__; $mode = $_GET['m'] ?? 'test';
$map = [];
foreach (glob($root . '/assets/*.js') as $f) {
  $b = basename($f);
  if (preg_match('/-w8\.js$/', $b)) continue;
  $map[$b] = preg_replace('/\.js$/', '-w8.js', $b);
}
// neue Skript-Dateien erzeugen (Verweise untereinander auf neue Namen)
foreach ($map as $alt => $neu) {
  $s = file_get_contents($root . '/assets/' . $alt);
  file_put_contents($root . '/assets/' . $neu, strtr($s, $map));
}
echo count($map) . " Skript-Dateien neu angelegt\n";
if ($mode === 'test') {
  $s = file_get_contents($root . '/kontakt/index.html');
  file_put_contents($root . '/_wa-test.html', strtr($s, $map));
  echo "Test-Seite: /_wa-test.html\n"; exit;
}
$bak = $root . '/_backup-wa-20261208'; $n = 0;
$it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($root, FilesystemIterator::SKIP_DOTS));
foreach ($it as $f) {
  $p = $f->getPathname();
  if (strpos($p, '/_backup-wa-') !== false || strpos($p, '/assets/') !== false || $p === __FILE__) continue;
  if (!preg_match('/\.html?$/i', $p)) continue;
  $s = file_get_contents($p); $neu = strtr($s, $map);
  if ($neu !== $s) {
    $rel = substr($p, strlen($root) + 1);
    @mkdir(dirname($bak . '/cache2-' . $rel), 0755, true);
    copy($p, $bak . '/cache2-' . $rel);
    file_put_contents($p, $neu); $n++; echo "umgestellt: $rel\n";
  }
}
@unlink($root . '/_wa-test.html');
echo "fertig: $n Seiten\n";
