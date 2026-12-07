<?php
// Öffentlicher Live-Status per Auftragscode (nur unkritische Felder)
require __DIR__.'/_lib.php';
$c = strtoupper(preg_replace('/[^A-Za-z0-9]/','', $_GET['code'] ?? ''));
if (strlen($c)!==6) out(['ok'=>false],404);
try { $s=db()->prepare('SELECT code,status,monteur,eta,termin,thema,updated_at FROM auftraege WHERE code=?'); $s->execute([$c]); $r=$s->fetch(PDO::FETCH_ASSOC); }
catch (Throwable $e) { out(['ok'=>false],500); }
if (!$r) out(['ok'=>false],404);
$r['monteur'] = $r['monteur'] ? explode(' ', $r['monteur'])[0] : ''; // nur Vorname
out(['ok'=>true]+$r);
