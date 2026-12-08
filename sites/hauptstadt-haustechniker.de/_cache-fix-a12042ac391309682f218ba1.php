<?php
// Einmalig 2026-12-08: neuer Dateiname fuer das Haupt-Skript, damit Browser nicht die alte Fassung mit 0157 5448 1414 aus dem Zwischenspeicher zeigen. Mit Sicherung.
header('Content-Type: text/plain; charset=utf-8');
if (($_GET['t'] ?? '') !== 'a12042ac391309682f218ba1') { http_response_code(404); exit; }
$root = __DIR__; $bak = $root . '/_backup-wa-20261208';
if (!file_exists($root . '/assets/index-W20261208.js')) { copy($root . '/assets/index-NTzZl8Qy.js', $root . '/assets/index-W20261208.js'); echo "kopiert: assets/index-W20261208.js\n"; }
$it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($root, FilesystemIterator::SKIP_DOTS));
$n = 0;
foreach ($it as $f) {
  $p = $f->getPathname();
  if (strpos($p, '/_backup-wa-') !== false || $p === __FILE__) continue;
  if (!preg_match('/\.(html?|js)$/i', $p)) continue;
  $s = file_get_contents($p); $neu = str_replace('index-NTzZl8Qy.js', 'index-W20261208.js', $s);
  if ($neu !== $s) {
    $rel = substr($p, strlen($root) + 1);
    @mkdir(dirname($bak . '/cache-' . $rel), 0755, true);
    copy($p, $bak . '/cache-' . $rel);
    file_put_contents($p, $neu); $n++; echo "geaendert: $rel\n";
  }
}
echo "fertig: $n Dateien\n";
