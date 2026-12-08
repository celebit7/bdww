<?php
// Einmalig 2026-12-08 (vom Inhaber freigegeben): Webex 030 4597 7067 -> Nadine 030 8379 9963. Mit Sicherung, wird danach geloescht.
header('Content-Type: text/plain; charset=utf-8');
if (($_GET['t'] ?? '') !== 'a6b5039970187b333a940829') { http_response_code(404); exit; }
$map = ['+493045977067'=>'+493083799963','493045977067'=>'493083799963','030 4597 7067'=>'030 8379 9963','030 45977067'=>'030 83799963','+49 30 45977067'=>'+49 30 83799963','+49 30 4597 7067'=>'+49 30 8379 9963'];
$root = __DIR__; $bak = $root . '/_backup-webex-20261208'; @mkdir($bak, 0755);
file_put_contents($bak . '/.htaccess', "Require all denied\n");
$it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($root, FilesystemIterator::SKIP_DOTS));
$n = 0;
foreach ($it as $f) {
  $p = $f->getPathname();
  if (strpos($p, '/_backup-') !== false || $p === __FILE__) continue;
  if (!preg_match('/\.(html?|js|json|xml|txt|php)$/i', $p)) continue;
  $s = file_get_contents($p); if ($s === false) continue;
  $t = strtr($s, $map);
  if ($t !== $s) {
    $rel = substr($p, strlen($root) + 1);
    @mkdir(dirname($bak . '/' . $rel), 0755, true);
    copy($p, $bak . '/' . $rel);
    file_put_contents($p, $t); $n++; echo "geaendert: $rel\n";
  }
}
echo "Fertig: $n Dateien\n";
