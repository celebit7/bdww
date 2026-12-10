<?php
// Anfrage, Termin, Wartungs-Abo, Kündigung: speichern, Code vergeben, E-Mail an den Betrieb, optional Celebit/Webhook
require __DIR__.'/_lib.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: /'); exit; }
$fail = function($m,$c=400){ if (wants_json()) out(['ok'=>false,'error'=>$m],$c); header('Location: /kontakt?fehler=1'); exit; };
if (!empty($_POST['website'])) { wants_json() ? out(['ok'=>true]) : header('Location: /danke'); exit; } // Spam-Falle
$d = [
  'name'=>clean($_POST['name']??''), 'telefon'=>clean($_POST['telefon']??'',40), 'email'=>clean($_POST['email']??'',120),
  'plz'=>clean($_POST['plz']??'',10), 'thema'=>clean($_POST['thema']??'Anfrage',120), 'termin'=>clean($_POST['termin']??'',80),
  'tarif'=>clean($_POST['tarif']??'',40), 'adresse'=>clean($_POST['adresse']??'',160),
  'nachricht'=>mb_substr(trim(strip_tags((string)($_POST['nachricht']??''))),0,3000),
];
$fc = ['marke'=>clean($_POST['marke']??'',60),'modell'=>clean($_POST['modell']??'',100),'fehlercode'=>clean($_POST['fehlercode']??'',30)];
if ($fc['marke']!=='' || $fc['fehlercode']!=='') {
  $d['thema'] = trim("Fehlercode {$fc['marke']} {$fc['fehlercode']}");
  $d['nachricht'] = "Marke: {$fc['marke']}\nSerie/Modell: {$fc['modell']}\nFehlercode: {$fc['fehlercode']}\n".($d['nachricht']!==''?"\n".$d['nachricht']:'');
}
if ($d['name']==='' || $d['telefon']==='') $fail('Name und Telefon fehlen');
if (empty($_POST['datenschutz'])) $fail('Bitte Datenschutz bestätigen');
if ($d['tarif']!=='') { if (empty($_POST['agb'])) $fail('Bitte AGB und Widerrufsbelehrung bestätigen'); $d['thema']='Wartungs-Abo '.$d['tarif']; }
if ($d['adresse']!=='') $d['nachricht'] = "Adresse: {$d['adresse']}\n".$d['nachricht'];
$code = '';
try { $code = create_auftrag($d); } catch (Throwable $e) { error_log('auftrag: '.$e->getMessage()); } // E-Mail geht trotzdem raus
$art = $d['tarif']!=='' ? 'ABO' : (stripos($d['thema'],'Kündigung')!==false ? 'KÜNDIGUNG' : ($d['termin']!=='' ? 'TERMIN' : 'Anfrage'));
$text = "Webanfrage Hauptstadt Thermendienst ($art)\n\nCode: $code\nThema: {$d['thema']}\n".($d['tarif']?"Tarif: {$d['tarif']}\n":'')."Termin: {$d['termin']}\n\nName: {$d['name']}\nTelefon: {$d['telefon']}\nE-Mail: {$d['email']}\nPLZ: {$d['plz']}\n\nNachricht:\n{$d['nachricht']}\n\nZeit: ".date('d.m.Y H:i')."\nStatus ändern: https://www.thermendienst.de/monteur";
$json = ['quelle'=>'thermendienst.de','betrieb'=>'BeDeWo Plus UG (haftungsbeschränkt)','art'=>$art,'code'=>$code,'name'=>$d['name'],'telefon'=>$d['telefon'],'email'=>$d['email'],'plz'=>$d['plz'],'leistung'=>$d['thema'],'marke'=>$fc['marke'],'modell'=>$fc['modell'],'fehlercode'=>$fc['fehlercode'],'termin'=>$d['termin'],'nachricht'=>$d['nachricht'],'zeit'=>date('c')];
$text .= "\n\n--- CELEBIT-DATEN (nicht ändern) ---\n".json_encode($json, JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES)."\n--- ENDE ---";
$from = cfg('mail_from'); $h = "From: Hauptstadt Thermendienst <$from>\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\n";
if (filter_var($d['email'], FILTER_VALIDATE_EMAIL)) $h .= "Reply-To: {$d['email']}\r\n";
$subj = '=?UTF-8?B?'.base64_encode("Thermendienst $art $code: {$d['name']}, {$d['thema']}").'?=';
$sent = @mail(cfg('mail_to'), $subj, $text, $h, "-f$from");
$post = function($url,$body,$hdr=''){ $ctx=stream_context_create(['http'=>['method'=>'POST','header'=>"Content-Type: application/json\r\n".$hdr,'content'=>$body,'timeout'=>5,'ignore_errors'=>true]]); return @file_get_contents($url,false,$ctx); };
if (cfg('hook_url')) $post(cfg('hook_url'), json_encode($json, JSON_UNESCAPED_UNICODE));
if (cfg('celebit_key')) $post(cfg('celebit_url'), json_encode(['key'=>cfg('celebit_key'),'name'=>$d['name'],'phone'=>$d['telefon'],'email'=>$d['email'],'address'=>($d['plz']?$d['plz'].' ':'').'Berlin','concern'=>"[$code] {$d['thema']}".($d['termin']?" | Termin {$d['termin']}":'').($d['nachricht']?' | '.$d['nachricht']:''),'source'=>'website'], JSON_UNESCAPED_UNICODE));
if (!$sent && $code==='') $fail('Server-Fehler',500);
if (wants_json()) out(['ok'=>true,'code'=>$code]);
header('Location: /danke'.($code?'?code='.$code:'')); exit;
