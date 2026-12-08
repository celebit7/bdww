<?php
// Einmalig 2026-12-08 (vom Inhaber freigegeben): WhatsApp auf Twilio 030 7566 6759. Mit Sicherung, wird danach geloescht.
header('Content-Type: text/plain; charset=utf-8');
if (($_GET['t'] ?? '') !== 'c2396185b84b281f564ba96f') { http_response_code(404); exit; }
$map = ['4915161279874'=>'493075666759','0151 6127 9874'=>'030 7566 6759','0151 61279874'=>'030 75666759','4915754481414'=>'493075666759','0157 5448 1414'=>'030 7566 6759','0157 54481414'=>'030 75666759'];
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
