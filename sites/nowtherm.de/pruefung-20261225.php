<?php
// Einmalige Prüfung 25.12.2026: liest nur, ändert nichts. Ergebnis geht per E-Mail an den Inhaber, hier erscheint nichts davon.
header('Content-Type: text/plain; charset=utf-8'); header('X-Robots-Tag: noindex');
@set_time_limit(110);
$sperre = sys_get_temp_dir() . '/nt-pruefung-20261225';
if (is_file($sperre) && time() - filemtime($sperre) < 600) { exit('schon gelaufen'); }
@touch($sperre);
$ab = strtotime('2026-12-17 00:00:00'); $z = []; $n = ['upload' => 0, 'neu' => 0];
$lauf = function (string $dir) { return new RecursiveIteratorIterator(new RecursiveCallbackFilterIterator(new RecursiveDirectoryIterator($dir, FilesystemIterator::SKIP_DOTS), function ($f) { return !$f->isLink(); }), RecursiveIteratorIterator::LEAVES_ONLY, RecursiveIteratorIterator::CATCH_GET_CHILD); };
$php = '/\.(php\d?|phtml|phar|pht|phps|inc)(\.|$)/i';
$info = function (string $p) { $k = (string)@file_get_contents($p, false, null, 0, 160); return date('d.m. H:i', filemtime($p)) . ' | ' . filesize($p) . ' B | ' . substr((string)@sha1_file($p), 0, 10) . ' | ' . preg_replace('/[^\x20-\x7e]+/', ' ', $k); };
$z[] = '== PHP-Dateien im Upload-Ordner';
foreach ($lauf(__DIR__ . '/wp-content/uploads') as $f) { $p = $f->getPathname(); if (preg_match($php, $f->getFilename())) { $n['upload']++; if ($n['upload'] <= 120) $z[] = substr($p, strlen(__DIR__)) . ' | ' . $info($p); } }
foreach (['/wp-content/uploads', '/wp-content/uploads/elementor', '/wp-content/uploads/elementor/forms', ''] as $d) { $h = __DIR__ . $d . '/.htaccess'; $z[] = "== .htaccess $d: " . (is_file($h) ? date('d.m.Y H:i', filemtime($h)) . "\n" . substr((string)file_get_contents($h), 0, 1500) : 'fehlt'); }
$konto = dirname(__DIR__);
foreach (glob($konto . '/*', GLOB_ONLYDIR) ?: [] as $dom) {
  if (basename($dom) === '_deploy-sites') continue;
  $t = [];
  foreach ($lauf($dom) as $f) { $p = $f->getPathname(); if (preg_match($php, $f->getFilename()) && max($f->getMTime(), $f->getCTime()) >= $ab) { $t[] = substr($p, strlen($konto)) . ' | m ' . date('d.m. H:i', $f->getMTime()) . ' | c ' . date('d.m. H:i', $f->getCTime()); } }
  $n['neu'] += count($t); $z[] = '== Seit 17.12. geaenderte PHP-Dateien in ' . basename($dom) . ': ' . count($t); foreach (array_slice($t, 0, 60) as $x) $z[] = $x;
}
$ok = @mail('info@bdw-plus.de', 'Pruefbericht nowtherm.de 25.12.2026', implode("\n", $z), "From: Webseiten-Pruefung <info@bdw-plus.de>\r\nContent-Type: text/plain; charset=UTF-8\r\n", '-finfo@bdw-plus.de');
echo $ok ? 'fertig' : 'Mail fehlgeschlagen';
