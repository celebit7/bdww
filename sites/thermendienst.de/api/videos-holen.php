<?php
// Holt die Hero-Videos einmalig von der Higgsfield-CDN auf den eigenen Server.
// Aufruf: https://www.thermendienst.de/api/videos-holen.php  (idempotent, nur feste Quellen)
header('Content-Type: text/plain; charset=utf-8');
$cdn = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3II3RdI5ZSCDxpVX8duKBt7O8ln/';
$files = [
  'hero-aktion.mp4' => 'b74b4591-d698-4bb0-8c03-b1ed6cbae50f.mp4',
  'hero-loop.mp4'   => 'd6213279-2efa-4e62-a74b-60e4285d6e78.mp4',
  'hero-poster.jpg' => '2b4f24d1-0712-4117-87b6-0aa2e0e197d7.jpg',
];
$dir = dirname(__DIR__) . '/assets/video/';
if (!is_dir($dir)) mkdir($dir, 0755, true);
foreach ($files as $name => $src) {
  $dest = $dir . $name;
  if (is_file($dest) && filesize($dest) > 10000) { echo "$name: schon da (" . filesize($dest) . " Bytes)\n"; continue; }
  $ctx = stream_context_create(['http' => ['timeout' => 60]]);
  $data = @file_get_contents($cdn . $src, false, $ctx);
  if ($data === false || strlen($data) < 10000) { http_response_code(502); echo "$name: FEHLER beim Laden\n"; continue; }
  file_put_contents($dest, $data);
  echo "$name: geladen (" . strlen($data) . " Bytes)\n";
}
