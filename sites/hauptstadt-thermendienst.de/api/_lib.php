<?php
// Gemeinsame Funktionen: Konfiguration, Datenbank (SQLite), JSON-Antwort
function cfg($k){ static $c=null; if($c===null){ $f=__DIR__.'/config.php'; $c = is_file($f) ? (include $f) : (include __DIR__.'/config.sample.php'); } return $c[$k] ?? ''; }
function db(){
  static $p=null; if($p) return $p;
  $p = new PDO('sqlite:'.dirname(__DIR__).'/data/auftraege.sqlite');
  $p->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
  $p->exec("CREATE TABLE IF NOT EXISTS auftraege(id INTEGER PRIMARY KEY, code TEXT UNIQUE, created_at TEXT, updated_at TEXT, name TEXT, telefon TEXT, email TEXT, plz TEXT, thema TEXT, termin TEXT, nachricht TEXT, status TEXT DEFAULT 'eingegangen', monteur TEXT, eta TEXT, notiz TEXT)");
  return $p;
}
function new_code(){ $a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; for($t=0;$t<10;$t++){ $c=''; for($i=0;$i<6;$i++) $c.=$a[random_int(0,strlen($a)-1)]; $s=db()->prepare('SELECT 1 FROM auftraege WHERE code=?'); $s->execute([$c]); if(!$s->fetch()) return $c; } throw new Exception('code'); }
function create_auftrag($d){ $c=new_code(); $n=date('c'); db()->prepare('INSERT INTO auftraege(code,created_at,updated_at,name,telefon,email,plz,thema,termin,nachricht) VALUES(?,?,?,?,?,?,?,?,?,?)')->execute([$c,$n,$n,$d['name'],$d['telefon'],$d['email'],$d['plz'],$d['thema'],$d['termin'],$d['nachricht']]); return $c; }
function wants_json(){ return stripos($_SERVER['HTTP_ACCEPT'] ?? '', 'json') !== false; }
function out($a,$code=200){ http_response_code($code); header('Content-Type: application/json; charset=utf-8'); header('Cache-Control: no-store'); echo json_encode($a, JSON_UNESCAPED_UNICODE); exit; }
function clean($v,$max=200){ return mb_substr(trim(str_replace(["\r","\n"],' ', strip_tags((string)$v))),0,$max); }
