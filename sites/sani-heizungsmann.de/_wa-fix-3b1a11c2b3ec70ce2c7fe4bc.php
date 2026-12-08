<?php
// Einmalig 2026-12-08 (vom Inhaber freigegeben): WhatsApp-Nummer auf Twilio 030 7566 6759 umstellen. Wird danach wieder geloescht.
header('Content-Type: text/plain; charset=utf-8');
if (($_GET['t'] ?? '') !== '3b1a11c2b3ec70ce2c7fe4bc') { http_response_code(404); exit; }
$map = ['491795210640'=>'493075666759','0179 5210640'=>'030 75666759','0179 521 0640'=>'030 7566 6759'];
$root = __DIR__; $bak = $root . '/_backup-wa-20261208'; @mkdir($bak, 0755);
file_put_contents($bak . '/.htaccess', "Require all denied\n");
$it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($root, FilesystemIterator::SKIP_DOTS));
$n = 0;
foreach ($it as $f) {
  $p = $f->getPathname();
  if (strpos($p, '/_backup-wa-') !== false || $p === __FILE__) continue;
  if (!preg_match('/\.(html?|js|php|json|txt|xml|webmanifest)$/i', $p)) continue;
  $s = file_get_contents($p); $neu = strtr($s, $map);
  if ($neu !== $s) {
    $rel = substr($p, strlen($root) + 1);
    @mkdir(dirname($bak . '/' . $rel), 0755, true);
    copy($p, $bak . '/' . $rel);
    file_put_contents($p, $neu); $n++;
    echo "geaendert: $rel\n";
  }
}
echo "fertig: $n Dateien\n";
