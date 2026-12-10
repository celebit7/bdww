<?php
// Einmalig 2026-12-10 (vom Inhaber beauftragt): Geschäftsführer Ubeydullah Tabu, Betreiber BeDeWo Plus UG, HRB 267639 B. Mit Sicherung, wird danach geloescht.
header('Content-Type: text/plain; charset=utf-8');
if (($_GET['t'] ?? '') !== '36714e50cd1c62a07c7d42be') { http_response_code(404); exit; }
$map = [
 'Die Umfirmierung in Hauptstadt Haustechniker GmbH' => 'Die Umfirmierung in Hauptstadt Haustechniker GmbH',
 'Hauptstadt Haustechniker GmbH' => 'BeDeWo Plus UG (haftungsbeschränkt)',
 'Geschäftsführerin: Fatma Celebi' => 'Geschäftsführer: Ubeydullah Tabu',
 'Geschäftsführerin Fatma Celebi' => 'Geschäftsführer Ubeydullah Tabu',
 'Fatma Celebi' => 'Ubeydullah Tabu',
 'HRB 267639 B' => 'HRB 267639 B',
 'HRB 267639' => 'HRB 267639 B',
 'Tübinger Straße 4a' => 'Landhausstraße 31',
 '10715 Berlin' => '10717 Berlin',
 '"postalCode":"10715"' => '"postalCode":"10717"',
 'postalCode:`10715`' => 'postalCode:`10717`',
 '030 4597 7067' => '030 8379 9963',
 '+493045977067' => '+493083799963',
];
$root = __DIR__; $bak = $root . '/_backup-impressum-20261210b'; @mkdir($bak, 0755);
file_put_contents($bak . '/.htaccess', "Require all denied\n");
$it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($root, FilesystemIterator::SKIP_DOTS));
$n = 0;
foreach ($it as $f) {
  $p = $f->getPathname();
  if (strpos($p, '/_backup-') !== false || $p === __FILE__) continue;
  if (!preg_match('/\.(html?|js|json|xml|txt)$/i', $p)) continue;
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
