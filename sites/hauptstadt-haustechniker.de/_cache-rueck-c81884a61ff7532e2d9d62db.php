<?php
// Notfall-Rueckweg 2026-12-08: Seiten aus der Sicherung cache2-* wiederherstellen.
header('Content-Type: text/plain; charset=utf-8');
if (($_GET['t'] ?? '') !== 'c81884a61ff7532e2d9d62db') { http_response_code(404); exit; }
$root = __DIR__; $bak = $root . '/_backup-wa-20261208'; $n = 0;
$it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($bak, FilesystemIterator::SKIP_DOTS));
foreach ($it as $f) {
  $p = $f->getPathname(); $rel = substr($p, strlen($bak) + 1);
  $base = basename($rel);
  if (strpos($base, 'cache2-') !== 0) continue;
  $ziel = $root . '/' . dirname($rel) . '/' . substr($base, 7);
  $ziel = str_replace('/./', '/', $ziel);
  copy($p, $ziel); $n++; echo "zurueck: " . substr($ziel, strlen($root) + 1) . "\n";
}
echo "fertig: $n\n";
