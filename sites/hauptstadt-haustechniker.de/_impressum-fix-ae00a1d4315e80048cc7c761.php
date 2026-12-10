<?php
// Einmalig 2026-12-10 (vom Inhaber freigegeben): Impressum auf BeDeWo Plus UG, Kundenadresse Tuebinger Str. entfernt. Mit Sicherung, wird danach geloescht.
header('Content-Type: text/plain; charset=utf-8');
if (($_GET['t'] ?? '') !== 'ae00a1d4315e80048cc7c761') { http_response_code(404); exit; }
$map = [
 'Hauptstadt Haustechniker GmbH'=>'BeDeWo Plus UG (haftungsbeschränkt)',
 'Tübinger Straße 4a'=>'Landhausstraße 31',
 '10715 Berlin'=>'10717 Berlin',
 '"postalCode":"10715"'=>'"postalCode":"10717"',
 'postalCode:`10715`'=>'postalCode:`10717`',
 'Die Registerdaten werden nach Eintragung der Gesellschaft ergänzt.'=>'Die Umfirmierung in Hauptstadt Haustechniker GmbH ist in Vorbereitung.',
 'Geschäftsführung: wird ergänzt'=>'Geschäftsführerin: Fatma Celebi',
 'Registernummer: wird ergänzt'=>'Registernummer: HRB 267639',
 '§ 27a UStG: wird ergänzt'=>'§ 27a UStG: DE450479811',
 'Versicherer und Geltungsraum: wird ergänzt'=>'LVM Landwirtschaftlicher Versicherungsverein Münster a.G., Kolde-Ring 21, 48126 Münster, Geltungsraum: Deutschland',
];
$root = __DIR__; $bak = $root . '/_backup-impressum-20261210'; @mkdir($bak, 0755);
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
