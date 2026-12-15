<?php
/* Einmalige Einrichtung: legt den KI-Schlüssel außerhalb der Webseiten ab.
   Sobald eingerichtet, nimmt diese Seite nichts mehr an. Ändern nur am Server. */
declare(strict_types=1);
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store');
$GEHEIM = dirname(__DIR__, 2) . '/_geheim';
$DATEI = $GEHEIM . '/rhetorik.php';
$meldung = '';
$fertig = is_file($DATEI);

if (!$fertig && $_SERVER['REQUEST_METHOD'] === 'POST') {
  $s = trim((string)($_POST['schluessel'] ?? ''));
  $z = trim((string)($_POST['zugang'] ?? ''));
  if (!preg_match('/^sk-ant-[A-Za-z0-9_\-]{20,}$/', $s)) {
    $meldung = 'Das sieht nicht wie ein Anthropic-Schlüssel aus (beginnt mit sk-ant-).';
  } elseif ($z !== '' && mb_strlen($z) < 4) {
    $meldung = 'Zugangscode bitte mit mindestens 4 Zeichen oder leer lassen.';
  } else {
    if (!is_dir($GEHEIM)) @mkdir($GEHEIM, 0700, true);
    @file_put_contents($GEHEIM . '/.htaccess', "Require all denied\nDeny from all\n");
    $ok = file_put_contents($DATEI, "<?php\nreturn " . var_export(['schluessel' => $s, 'zugang' => $z, 'modell' => 'claude-sonnet-5-5'], true) . ";\n", LOCK_EX);
    @chmod($DATEI, 0600);
    $fertig = $ok !== false;
    $meldung = $fertig ? 'Gespeichert. Die Seite ist eingerichtet.' : 'Speichern fehlgeschlagen.';
  }
}
?><!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Rhetorik-Trainer einrichten</title>
<style>body{font:16px/1.5 system-ui,sans-serif;max-width:520px;margin:40px auto;padding:0 18px}input,button{font:inherit;font-size:16px;width:100%;min-height:44px;margin:6px 0 14px;padding:0 12px;border-radius:10px;border:1px solid #999}button{background:#ff4a1c;color:#fff;border:0;font-weight:600}p.m{font-weight:600;color:#c8371e}</style>
</head><body>
<h1>Rhetorik-Trainer einrichten</h1>
<?php if ($meldung): ?><p class="m"><?= htmlspecialchars($meldung) ?></p><?php endif; ?>
<?php if ($fertig): ?>
<p>Fertig eingerichtet. Diese Seite nimmt keine Änderungen mehr an.</p>
<p><a href="./">Zum Rhetorik-Trainer</a></p>
<?php else: ?>
<form method="post" autocomplete="off">
<label>Anthropic-API-Schlüssel (von console.anthropic.com)<input name="schluessel" type="password" required></label>
<label>Zugangscode für Tester (optional, schützt vor fremden Kosten)<input name="zugang" type="text"></label>
<button>Speichern</button>
</form>
<p>Der Schlüssel wird außerhalb der Webseite gespeichert und nirgends angezeigt.</p>
<?php endif; ?>
</body></html>
