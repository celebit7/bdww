<?php
// Einmalig 2026-12-08 (vom Inhaber freigegeben): JS-Dateien neu benennen (-b2), damit alle Browser die neuen Nummern laden. Alte Dateien bleiben, HTML mit Sicherung.
header('Content-Type: text/plain; charset=utf-8');
if (($_GET['t'] ?? '') !== '355be8bd1d78a2bd38a48a77') { http_response_code(404); exit; }
$root = __DIR__; $assets = $root . '/assets';
$map = [];
foreach (glob($assets . '/*.js') as $p) {
  $b = basename($p);
  if (preg_match('/-b2\.js$/', $b)) continue;
  $map[$b] = substr($b, 0, -3) . '-b2.js';
}
uksort($map, function($a, $b) { return strlen($b) - strlen($a); });
if (isset($_GET['dry'])) { print_r($map); exit; }
// 1) neue JS-Kopien mit umgeschriebenen Verweisen
foreach ($map as $alt => $neu) {
  $s = file_get_contents("$assets/$alt");
  file_put_contents("$assets/$neu", strtr($s, $map));
  echo "js: $alt -> $neu\n";
}
// 2) HTML umschreiben (mit Sicherung)
$bak = $root . '/_backup-cachebust-20261208'; @mkdir($bak, 0755);
file_put_contents($bak . '/.htaccess', "Require all denied\n");
$it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($root, FilesystemIterator::SKIP_DOTS));
$n = 0;
foreach ($it as $f) {
  $p = $f->getPathname();
  if (strpos($p, '/_backup-') !== false || strpos($p, '/assets/') !== false) continue;
  if (!preg_match('/\.html?$/i', $p)) continue;
  $s = file_get_contents($p); $t = strtr($s, $map);
  if ($t !== $s) {
    $rel = substr($p, strlen($root) + 1);
    @mkdir(dirname($bak . '/' . $rel), 0755, true);
    copy($p, $bak . '/' . $rel);
    file_put_contents($p, $t); $n++; echo "html: $rel\n";
  }
}
echo "Fertig: " . count($map) . " JS, $n HTML\n";
