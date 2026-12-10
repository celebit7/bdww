<?php
// Holt die Hero-Videos einmalig von der Higgsfield-CDN auf den eigenen Server.
// Aufruf: https://www.thermendienst.de/api/videos-holen.php  (idempotent, nur feste Quellen)
header('Content-Type: text/plain; charset=utf-8');
$cdn = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3II3RdI5ZSCDxpVX8duKBt7O8ln/';
$files = [
  'hero-aktion.mp4' => 'b74b4591-d698-4bb0-8c03-b1ed6cbae50f.mp4',
  'hero-loop.mp4'   => 'd6213279-2efa-4e62-a74b-60e4285d6e78.mp4',
  'hero-poster.jpg' => '2b4f24d1-0712-4117-87b6-0aa2e0e197d7.jpg',
  'karte-gastherme.jpg' => '566d010c-f9bf-488d-adc2-f7001d88c93f.jpg',
  'karte-gastherme.mp4' => '653bfe8a-96bb-4da3-8e17-3977fbba5570.mp4',
  'karte-boiler.jpg' => '258157c1-88c1-4851-bcb7-c8730ef5ef52.jpg',
  'karte-boiler.mp4' => 'bc419615-b705-4546-b30a-0252aa7d8760.mp4',
  'karte-durchlauferhitzer.jpg' => 'a105ca3c-3890-4735-a59c-24b935c0f8ff.jpg',
  'karte-durchlauferhitzer.mp4' => '9a0267e6-8f5a-423c-a7bf-d058b823dc86.mp4',
  'karte-heizung.jpg' => 'b96ba15b-1be5-47ac-835a-1b289105f95a.jpg',
  'karte-heizung.mp4' => '79e3f2f6-14f6-40aa-a88d-11ae182fa23a.mp4',
  'karte-ofen.jpg' => '2a63d803-f039-450f-b4e7-72964fbc48a3.jpg',
  'karte-ofen.mp4' => '57931034-da29-479c-935d-a208ba57a849.mp4',
  'julia.jpg' => 'c909c5f3-366c-4383-bf51-8cdcfd3d677a.jpg',
  'julia.mp4' => 'a0acd7eb-5c32-43b2-95c1-d8cbccfb8050.mp4',
];
$dir = dirname(__DIR__) . '/assets/video/';
if (!is_dir($dir)) mkdir($dir, 0755, true);
foreach ($files as $name => $src) {
  $dest = $dir . $name;
  if (is_file($dest) && filesize($dest) > 2000) { echo "$name: schon da (" . filesize($dest) . " Bytes)\n"; continue; }
  $ctx = stream_context_create(['http' => ['timeout' => 60]]);
  $data = @file_get_contents($cdn . $src, false, $ctx);
  if ($data === false || strlen($data) < 2000) { http_response_code(502); echo "$name: FEHLER beim Laden\n"; continue; }
  file_put_contents($dest, $data);
  echo "$name: geladen (" . strlen($data) . " Bytes)\n";
}
