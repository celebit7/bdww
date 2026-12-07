<?php
// Monteur-Bereich: Aufträge auflisten, anlegen, Status setzen. Schutz: monteur_key aus config.php
require __DIR__.'/_lib.php';
$in = json_decode(file_get_contents('php://input'), true) ?: [];
$key = cfg('monteur_key');
if (strlen($key) < 16 || !hash_equals($key, (string)($in['key'] ?? ''))) { usleep(400000); out(['ok'=>false,'error'=>'Kein Zugriff'],403); }
$ST = ['eingegangen','eingeplant','unterwegs','vor_ort','erledigt'];
$a = $in['action'] ?? '';
if ($a==='list') { $r=db()->query("SELECT code,name,telefon,plz,thema,termin,status,monteur,eta,notiz,created_at FROM auftraege WHERE status!='erledigt' OR updated_at > datetime('now','-2 days') ORDER BY id DESC LIMIT 100")->fetchAll(PDO::FETCH_ASSOC); out(['ok'=>true,'items'=>$r]); }
if ($a==='create') { $d=['name'=>clean($in['name']??''),'telefon'=>clean($in['telefon']??'',40),'email'=>'','plz'=>clean($in['plz']??'',10),'thema'=>clean($in['thema']??'Auftrag',120),'termin'=>clean($in['termin']??'',80),'nachricht'=>'Telefonauftrag']; if($d['name']==='') out(['ok'=>false,'error'=>'Name fehlt'],400); out(['ok'=>true,'code'=>create_auftrag($d)]); }
if ($a==='update') {
  $st = in_array($in['status'] ?? '', $ST, true) ? $in['status'] : 'eingegangen';
  db()->prepare('UPDATE auftraege SET status=?, monteur=?, eta=?, notiz=?, updated_at=? WHERE code=?')->execute([$st, clean($in['monteur']??'',60), clean($in['eta']??'',20), clean($in['notiz']??'',300), date('c'), strtoupper(clean($in['code']??'',6))]);
  out(['ok'=>true]);
}
out(['ok'=>false,'error'=>'Unbekannte Aktion'],400);
