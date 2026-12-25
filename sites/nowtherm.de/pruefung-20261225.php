<?php
// Einmalig 25.12.2026: benennt nur die gleichen Schadprogramme im Formular-Upload-Ordner um (x.php -> x_php.gesperrt). Löscht nichts.
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { http_response_code(404); exit; }
header('Content-Type: text/plain; charset=utf-8');
$d = __DIR__ . '/wp-content/uploads/elementor/forms'; $um = $fehler = $rest = $sonst = 0;
foreach (scandir($d) ?: [] as $f) {
  $p = "$d/$f";
  if (!is_file($p) || is_link($p) || !preg_match('/^(.+)\.(php\d?|phtml|phar|pht)$/i', $f, $m)) continue;
  if (filesize($p) !== 197 || substr((string)sha1_file($p), 0, 8) !== 'a96ea736') { $sonst++; continue; }
  $neu = "$d/{$m[1]}_{$m[2]}.gesperrt";
  if (!file_exists($neu) && @rename($p, $neu)) $um++; else { $fehler++; $rest++; }
}
$ges = 0; foreach (scandir($d) ?: [] as $f) if (substr($f, -9) === '.gesperrt') $ges++;
echo "umbenannt $um | fehler $fehler | andere PHP unberuehrt $sonst | gesperrt gesamt $ges";
