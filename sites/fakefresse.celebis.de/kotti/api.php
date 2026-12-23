<?php
/* Kotti Penner: Bestenliste und Räume zum Gegeneinanderspielen.
   Daten liegen außerhalb der Webseiten in <Konto>/_geheim/kotti. Keine Konten, keine E-Mails. */
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
function raus(array $d, int $c = 200): void { http_response_code($c); echo json_encode($d, JSON_UNESCAPED_UNICODE); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') raus(['fehler' => 'Nur POST.'], 405);
$ok = parse_url((string)($_SERVER['HTTP_ORIGIN'] ?? ''), PHP_URL_HOST);
if ($ok && $ok !== parse_url('http://' . ($_SERVER['HTTP_HOST'] ?? ''), PHP_URL_HOST)) raus(['fehler' => 'Falsche Seite.'], 403);
$in = json_decode((string)file_get_contents('php://input', false, null, 0, 4000), true);
if (!is_array($in)) raus(['fehler' => 'Ungültig.'], 400);
$D = dirname(__DIR__, 2) . '/_geheim/kotti';
foreach ([$D, "$D/raum", "$D/rl"] as $o) if (!is_dir($o)) @mkdir($o, 0700, true);
if (!is_writable($D)) raus(['fehler' => 'Speicher fehlt.'], 503);
$ip = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . date('Ymd') . 'kotti');
$jetzt = (int)floor(microtime(true) * 1000);

function limit(string $D, string $ip, string $was, int $max, int $sek): void {
  $f = "$D/rl/" . $was . '_' . substr($ip, 0, 24) . '_' . intdiv(time(), $sek);
  $h = fopen($f, 'c+'); if (!$h) return; flock($h, LOCK_EX); $n = (int)stream_get_contents($h) + 1;
  ftruncate($h, 0); rewind($h); fwrite($h, (string)$n); fclose($h);
  if ($n > $max) raus(['fehler' => 'Zu schnell, kurz warten.'], 429);
}
/* Datei lesen, ändern, schreiben: immer mit Sperre */
function mit(string $f, callable $fn, bool $neu = false) {
  if (!$neu && !is_file($f)) return null;
  $h = fopen($f, 'c+'); if (!$h) return null; flock($h, LOCK_EX);
  $d = json_decode((string)stream_get_contents($h), true); if (!is_array($d)) $d = [];
  $r = $fn($d); ftruncate($h, 0); rewind($h); fwrite($h, json_encode($d, JSON_UNESCAPED_UNICODE)); fflush($h); fclose($h);
  return $r;
}
function name($n): string {
  $n = trim((string)preg_replace('/[^\p{L}\p{N} _.\-]/u', '', (string)$n)); $n = (string)preg_replace('/\s+/u', ' ', $n);
  $n = mb_substr($n, 0, 14);
  $k = strtr(mb_strtolower((string)preg_replace('/[^\p{L}\p{N}]/u', '', $n)), ['0' => 'o', '1' => 'i', '3' => 'e', '4' => 'a', '5' => 's']);
  foreach (['hitler', 'nazi', 'heil', 'neger', 'nigger', 'kanak', 'jude', 'fotz', 'hure', 'fick', 'wichs', 'vergewalt', 'schwuchtel', 'nutte', 'penis', 'porno', 'missgeburt', 'orospu', 'siktir'] as $b) if (str_contains($k, $b)) return 'Pfandpirat';
  return mb_strlen($n) < 2 ? 'Penner' : $n;
}
function vergeben(array $l, string $k, string $th): bool { foreach (['tor', 'kotti'] as $x) foreach ($l[$x] ?? [] as $e) if (mb_strtolower($e['n']) === $k && ($e['t'] ?? '') !== $th) return true; return false; }
function held($h): string { return in_array($h, ['s', 'n', 'u', 'k'], true) ? $h : 's'; }
function sicht(array $r, string $ich): array {
  global $jetzt; $l = [];
  foreach ($r['l'] as $id => $s) $l[] = ['i' => $s['i'], 'ich' => hash_equals((string)$id, $ich), 'n' => $s['n'], 'h' => $s['h'], 'y' => $s['y'], 'x' => $s['x'], 'z' => $s['z'], 'f' => $s['f'], 'w' => $s['w'], 'wz' => $s['wz'], 'da' => $jetzt - $s['t'] < 9000];
  return ['ok' => 1, 'jetzt' => $jetzt, 'start' => $r['start'], 'runde' => $r['runde'], 'saat' => $r['saat'], 'l' => $l];
}
$a = (string)($in['a'] ?? '');
$code = strtoupper((string)preg_replace('/[^A-Za-z0-9]/', '', (string)($in['code'] ?? '')));
$id = (string)preg_replace('/[^a-f0-9]/', '', (string)($in['id'] ?? ''));
$rf = "$D/raum/$code.json";
if ($a !== 'stand' && random_int(1, 25) === 1) {
  foreach (glob("$D/raum/*.json") ?: [] as $f) if (filemtime($f) < time() - 7200) @unlink($f);
  foreach (glob("$D/rl/*") ?: [] as $f) if (filemtime($f) < time() - 90000) @unlink($f);
}
$spieler = fn(int $i) => ['i' => $i, 'n' => name($in['name'] ?? ''), 'h' => held($in['held'] ?? 's'), 'y' => 0, 'x' => 500, 'z' => '', 'f' => 0, 'w' => 0, 'wz' => -1, 't' => $jetzt];

$tok = (string)($in['tok'] ?? ''); $th = preg_match('/^[a-f0-9]{32}$/', $tok) ? hash('sha256', $tok) : '';
switch ($a) {
  case 'neu':
    limit($D, $ip, 'neu', 30, 3600);
    $abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    for ($v = 0; $v < 30; $v++) { $code = ''; for ($i = 0; $i < 4; $i++) $code .= $abc[random_int(0, 31)]; $rf = "$D/raum/$code.json"; if (!is_file($rf)) break; }
    $id = bin2hex(random_bytes(12));
    mit($rf, function (&$r) use ($id, $spieler) { $r = ['start' => 0, 'runde' => 0, 'saat' => random_int(1, 999999), 'chef' => $id, 'l' => [$id => $spieler(0)]]; }, true);
    raus(['ok' => 1, 'code' => $code, 'id' => $id]);
  case 'rein':
    limit($D, $ip, 'rein', 60, 600);
    $id = bin2hex(random_bytes(12));
    $e = mit($rf, function (&$r) use ($id, $spieler, $jetzt) {
      foreach ($r['l'] as $k => $s) if ($k !== $r['chef'] && $jetzt - $s['t'] > 20000) unset($r['l'][$k]);
      if (count($r['l']) >= 8) return 'Der Raum ist voll.';
      if ($r['start'] && $jetzt < $r['start'] + 90000 && array_filter($r['l'], fn($s) => !$s['f'] && $jetzt - $s['t'] < 9000)) return 'Das Rennen läuft gerade. Gleich nochmal.';
      $frei = array_diff(range(0, 7), array_column($r['l'], 'i')); $r['l'][$id] = $spieler((int)min($frei)); return '';
    });
    if ($e === null) raus(['fehler' => 'Diesen Raum gibt es nicht.'], 404);
    if ($e !== '') raus(['fehler' => $e], 409);
    raus(['ok' => 1, 'code' => $code, 'id' => $id]);
  case 'los':
    $e = mit($rf, function (&$r) use ($id, $jetzt) {
      if ($r['chef'] !== $id) return ['fehler' => 'Nur wer den Raum aufgemacht hat, startet.'];
      $r['start'] = $jetzt + 4500; $r['runde']++; $r['saat'] = random_int(1, 999999);
      foreach ($r['l'] as &$s) { $s['y'] = 0; $s['x'] = 500; $s['z'] = ''; $s['f'] = 0; $s['w'] = 0; } unset($s);
      return sicht($r, $id);
    });
    raus($e ?? ['fehler' => 'Raum weg.'], $e === null ? 404 : 200);
  case 'stand':
    $e = mit($rf, function (&$r) use ($id, $in, $jetzt) {
      if (!isset($r['l'][$id])) return null; $s = &$r['l'][$id]; $s['t'] = $jetzt;
      if ($r['start'] && (int)($in['runde'] ?? -1) === $r['runde']) {
        $s['y'] = max(0, min(9000, (int)($in['y'] ?? 0))); $s['x'] = max(0, min(1000, (int)($in['x'] ?? 500)));
        $s['z'] = mb_substr((string)preg_replace('/[^a-z]/', '', (string)($in['z'] ?? '')), 0, 8);
        $s['w'] = max($s['w'], min(60, (int)($in['w'] ?? 0))); $s['wz'] = max(-1, min(7, (int)($in['wz'] ?? -1)));
        if (!$s['f'] && !empty($in['f'])) $s['f'] = max(18000, min(600000, (int)$in['f']));
      }
      unset($s); return sicht($r, $id);
    });
    if ($e === null) raus(['fehler' => 'Raum weg.'], 404);
    raus($e);
  case 'punkte':
    limit($D, $ip, 'pkt', 40, 3600);
    $art = ($in['art'] ?? '') === 'kotti' ? 'kotti' : 'tor'; $w = (int)($in['wert'] ?? 0);
    if ($art === 'tor' ? ($w < 18000 || $w > 600000) : ($w < 1 || $w > 150)) raus(['fehler' => 'Wert passt nicht.'], 400);
    if ($th === '') raus(['fehler' => 'Kennung fehlt.'], 400);
    $n = name($in['name'] ?? ''); $h = held($in['held'] ?? 's'); $lv = max(1, min(99, (int)($in['lv'] ?? 1)));
    $platz = mit("$D/liste.json", function (&$l) use ($art, $w, $n, $h, $lv, $th) {
      $x = $l[$art] ?? []; $k = mb_strtolower($n); $alt = null;
      if (vergeben($l, $k, $th)) return -1;
      foreach ($x as $i => $e) if (($e['t'] ?? '') === $th) $alt = $i;
      $besser = fn($p, $q) => $art === 'tor' ? $p < $q : $p > $q;
      if ($alt === null || $besser($w, $x[$alt]['w'])) { if ($alt !== null) unset($x[$alt]); $x[] = ['n' => $n, 'w' => $w, 'h' => $h, 'lv' => $lv, 't' => $th, 'd' => date('d.m.')]; }
      usort($x, fn($p, $q) => $art === 'tor' ? $p['w'] <=> $q['w'] : $q['w'] <=> $p['w']); $l[$art] = array_slice($x, 0, 100);
      foreach ($l[$art] as $i => $e) if ($e['t'] === $th) return $i + 1; return 0;
    }, true);
    if ($platz === -1) raus(['fehler' => 'Der Name ist schon vergeben.'], 409);
    raus(['ok' => 1, 'platz' => $platz]);
  case 'frei':
    limit($D, $ip, 'frei', 40, 3600); if ($th === '') raus(['fehler' => 'Kennung fehlt.'], 400);
    $k = mb_strtolower(name($in['name'] ?? ''));
    if (mit("$D/liste.json", fn(&$l) => vergeben($l, $k, $th), true)) raus(['fehler' => 'Der Name ist schon vergeben.'], 409);
    raus(['ok' => 1]);
  case 'weg':
    if ($th === '') raus(['fehler' => 'Kennung fehlt.'], 400);
    mit("$D/liste.json", function (&$l) use ($th) { foreach (['tor', 'kotti'] as $x) $l[$x] = array_values(array_filter($l[$x] ?? [], fn($e) => ($e['t'] ?? '') !== $th)); }, true);
    raus(['ok' => 1]);
  case 'liste':
    $l = is_file("$D/liste.json") ? json_decode((string)file_get_contents("$D/liste.json"), true) : [];
    $o = fn($x) => array_map(function ($e) { unset($e['t']); return $e; }, array_slice($l[$x] ?? [], 0, 30));
    raus(['ok' => 1, 'tor' => $o('tor'), 'kotti' => $o('kotti')]);
}
raus(['fehler' => 'Unbekannt.'], 400);
