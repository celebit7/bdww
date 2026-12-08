<?php
// Einmalig 2026-12-08: Umbenennung des Haupt-Skripts rueckgaengig (alte Browser-Zwischenspeicher brachen die Seite).
header('Content-Type: text/plain; charset=utf-8');
if (($_GET['t'] ?? '') !== 'c1628c7a1ffaeb574f6178ec') { http_response_code(404); exit; }
$root = __DIR__; $n = 0;
$it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($root, FilesystemIterator::SKIP_DOTS));
foreach ($it as $f) {
  $p = $f->getPathname();
  if (strpos($p, '/_backup-wa-') !== false || $p === __FILE__) continue;
  if (!preg_match('/\.(html?|js)$/i', $p)) continue;
  $s = file_get_contents($p); $neu = str_replace('index-W20261208.js', 'index-NTzZl8Qy.js', $s);
  if ($neu !== $s) { file_put_contents($p, $neu); $n++; echo "zurueck: " . substr($p, strlen($root) + 1) . "\n"; }
}
echo "fertig: $n Dateien\n";
