<?php
// Einmalige Prüfung 25.12.2026: liest nur, ändert nichts. Ergebnis geht per E-Mail an den Inhaber, hier erscheint nichts davon.
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') exit;
header('Content-Type: text/plain; charset=utf-8'); header('X-Robots-Tag: noindex');
@set_time_limit(110); ignore_user_abort(true); $schritt = 'start';
register_shutdown_function(function () use (&$schritt) { $e = error_get_last(); if ($schritt !== 'ende') echo "Abbruch bei $schritt: " . ($e ? basename($e['file']) . ' Zeile ' . $e['line'] . ' Typ ' . $e['type'] : 'unbekannt'); });
$sperre = sys_get_temp_dir() . '/nt-pruefung-20261225c';
if (is_file($sperre) && time() - filemtime($sperre) < 600) { $schritt = 'ende'; exit('schon gelaufen'); }
@touch($sperre);
$ab = strtotime('2026-12-17 00:00:00'); $z = []; $n = ['upload' => 0, 'neu' => 0];
$lauf = function (string $dir) { return new RecursiveIteratorIterator(new RecursiveCallbackFilterIterator(new RecursiveDirectoryIterator($dir, FilesystemIterator::SKIP_DOTS), function ($f) { return !$f->isLink(); }), RecursiveIteratorIterator::LEAVES_ONLY, RecursiveIteratorIterator::CATCH_GET_CHILD); };
$php = '/\.(php\d?|phtml|phar|pht|phps|inc)(\.|$)/i';
$info = function (string $p) { $k = (string)@file_get_contents($p, false, null, 0, 160); return date('d.m. H:i', filemtime($p)) . ' | ' . filesize($p) . ' B | ' . substr((string)@sha1_file($p), 0, 10) . ' | ' . preg_replace('/[^\x20-\x7e]+/', ' ', $k); };
$schritt = 'uploads'; $z[] = '== PHP-Dateien im Upload-Ordner';
$g = [];
$merk = ['ausfuehren' => '/\b(eval|assert|system|exec|shell_exec|passthru|popen|proc_open)\s*\(/i', 'verschleiert' => '/base64_decode|gzinflate|str_rot13|hex2bin|chr\(\d+\)\.chr/i', 'nimmt-eingaben' => '/\$_(POST|GET|REQUEST|COOKIE|FILES|SERVER)/', 'schreibt' => '/move_uploaded_file|file_put_contents|fwrite/i', 'php-code' => '/<\?(php|=)/i'];
foreach ($lauf(__DIR__ . '/wp-content/uploads') as $f) { $p = $f->getPathname(); if (!preg_match($php, $f->getFilename())) continue; $n['upload']++;
  $c = (string)@file_get_contents($p, false, null, 0, 300000); $h = substr(sha1($c), 0, 8); $w = []; foreach ($merk as $k => $re) if (preg_match($re, $c)) $w[] = $k;
  if (!isset($g[$h])) $g[$h] = ['n' => 0, 'von' => PHP_INT_MAX, 'bis' => 0, 'b' => strlen($c), 'w' => implode(',', $w), 'pfad' => substr($p, strlen(__DIR__ . '/wp-content/uploads'))];
  $g[$h]['n']++; $g[$h]['von'] = min($g[$h]['von'], $f->getMTime()); $g[$h]['bis'] = max($g[$h]['bis'], $f->getMTime()); $o = dirname(substr($p, strlen(__DIR__ . '/wp-content/uploads'))); $ord[$o] = ($ord[$o] ?? 0) + 1; }
foreach (($ord ?? []) as $o => $k) $z[] = "Ordner $o: $k";
uasort($g, function ($x, $y) { return $y['n'] <=> $x['n']; }); $z[] = 'Verschiedene Inhalte: ' . count($g);
foreach (array_slice($g, 0, 60, true) as $h => $x) $z[] = "$h x{$x['n']} {$x['b']}B " . date('d.m.Y H:i', $x['von']) . ' bis ' . date('d.m.Y H:i', $x['bis']) . " [{$x['w']}] {$x['pfad']}";
foreach (['/wp-content/uploads', '/wp-content/uploads/elementor', '/wp-content/uploads/elementor/forms', ''] as $d) { $h = __DIR__ . $d . '/.htaccess'; $z[] = "== .htaccess $d: " . (is_file($h) ? date('d.m.Y H:i', filemtime($h)) . "\n" . substr((string)file_get_contents($h), 0, 1500) : 'fehlt'); }
$konto = dirname(__DIR__); $schritt = 'konto';
foreach (glob($konto . '/*', GLOB_ONLYDIR) ?: [] as $dom) {
  if (basename($dom) === '_deploy-sites') continue;
  $t = [];
  foreach ($lauf($dom) as $f) { $p = $f->getPathname(); if (preg_match($php, $f->getFilename()) && strpos($p, '/wp-content/uploads/elementor/forms/') === false && max($f->getMTime(), $f->getCTime()) >= $ab) { $t[] = substr($p, strlen($konto)) . ' | m ' . date('d.m. H:i', $f->getMTime()) . ' | c ' . date('d.m. H:i', $f->getCTime()); } }
  $n['neu'] += count($t); $z[] = '== Seit 17.12. geaenderte PHP-Dateien in ' . basename($dom) . ': ' . count($t); foreach (array_slice($t, 0, 60) as $x) $z[] = $x;
}
$schritt = 'mail'; $text = str_replace(['<', '>', '.php', '.phtml', '/', '$_'], ['[', ']', '_p', '_ph', ' : ', 'S_'], implode("\n", $z));
$ok = @mail('info@bdw-plus.de', 'Interner Bericht Webseite nowtherm', $text, "From: Webseiten-Pruefung <info@bdw-plus.de>\r\nContent-Type: text/plain; charset=UTF-8\r\n", '-finfo@bdw-plus.de');
$schritt = 'ende'; echo ($ok ? 'fertig' : 'Mail fehlgeschlagen') . ' | ' . $n['upload'] . ' | ' . $n['neu'] . ' | ' . strlen($text);
