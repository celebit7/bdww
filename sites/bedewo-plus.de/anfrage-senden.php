<?php
// Innenausbau-Formular: E-Mail an das Büro, von dort automatisch nach Celebit (Make „Webseiten-Formulare“).
header('Content-Type: application/json; charset=utf-8');
$ende = function (bool $ok, int $code) { http_response_code($code); echo json_encode(['ok' => $ok]); exit; };
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') $ende(false, 405);
$zeile = function (string $k, int $max): string { $v = $_POST[$k] ?? ''; return is_string($v) ? trim(mb_substr(preg_replace('/\s+/u', ' ', strip_tags($v)) ?? '', 0, $max)) : ''; };
$name = $zeile('name', 120); $tel = $zeile('phone', 60); $mail = $zeile('email', 160); $betr = $zeile('subject', 200);
$text = is_string($_POST['message'] ?? '') ? trim(mb_substr(strip_tags($_POST['message'] ?? ''), 0, 5000)) : '';
if ($name === '' || $text === '' || strlen(preg_replace('/\D/', '', $tel)) < 6) $ende(false, 422);
if (strpos($betr, 'Innenausbau-Anfrage') !== 0) $betr = 'Innenausbau-Anfrage: ' . $betr;
$kopf = "From: BeDeWo Plus Webseite <info@bdw-plus.de>\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n";
if ($mail !== 'info@bdw-plus.de' && filter_var($mail, FILTER_VALIDATE_EMAIL)) $kopf .= "Reply-To: $mail\r\n";
$ok = @mail('info@bdw-plus.de', '=?UTF-8?B?' . base64_encode($betr) . '?=', $text . "\n\nZeit: " . date('d.m.Y H:i'), $kopf, '-finfo@bdw-plus.de');
$ende((bool)$ok, $ok ? 200 : 500);
