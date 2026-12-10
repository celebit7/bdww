<?php
// Einmal-Skript: legt anfrage-config.php mit zufälligem Webhook-Schlüssel an, zeigt ihn einmal und löscht sich selbst.
if (($_GET['t'] ?? '') !== '075d5b9b8fc4e167fef9df70') { http_response_code(404); exit; }
header('Content-Type: text/plain; charset=utf-8');
$f = __DIR__.'/anfrage-config.php';
if (is_file($f)) { echo "schon vorhanden\n"; @unlink(__FILE__); exit; }
$k = bin2hex(random_bytes(24));
$ok = file_put_contents($f, "<?php\nreturn ['hook_url' => 'https://hook.eu1.make.com/7ptc94nafjxnqeul5xhveoz10lm6wbxb', 'hook_key' => '".$k."'];\n", LOCK_EX);
@chmod($f, 0640);
echo $ok ? "KEY=$k\n" : "FEHLER beim Schreiben\n";
@unlink(__FILE__);
