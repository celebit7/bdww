<?php
$i = intval($_GET['i'] ?? 0);
if ($i < 1 || $i > 6) { http_response_code(404); exit; }
header('Access-Control-Allow-Origin: https://appstoreconnect.apple.com');
header('Content-Type: image/png');
readfile(__DIR__ . "/i$i.png");
