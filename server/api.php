<?php
// Damas 33: ob-havo keshi va nomerlar ro'yxati
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8'); header('Cache-Control: no-store'); header('X-Content-Type-Options: nosniff');
$dir = '/var/lib/damas33';
function out(array $a, int $c = 200): never { http_response_code($c); echo json_encode($a, JSON_UNESCAPED_UNICODE); exit; }
$a = $_GET['a'] ?? '';
if ($a === 'wx') {
    $f = "$dir/obhavo.json"; $old = is_file($f) ? file_get_contents($f) : '';
    if ($old === '' || filemtime($f) < time() - 900) {
        @touch($f); // bir vaqtda faqat bitta so'rov ketsin
        $r = @file_get_contents('https://api.open-meteo.com/v1/forecast?latitude=40.78&longitude=72.34&current=temperature_2m,weather_code,snow_depth,is_day', false, stream_context_create(['http' => ['timeout' => 6, 'user_agent' => 'damas33-game']]));
        $c = $r ? (json_decode($r, true)['current'] ?? null) : null;
        if ($c) { $old = json_encode(['code' => (int)$c['weather_code'], 'temp' => (float)$c['temperature_2m'], 'snow' => (float)($c['snow_depth'] ?? 0), 'at' => $c['time']]); file_put_contents($f, $old, LOCK_EX); }
    }
    if ($old === '' || $old === false) out(['error' => 'obhavo'], 503);
    echo $old; exit;
}
if ($a !== 'plate' && $a !== 'take') out(['error' => 'nomaʼlum'], 404);
$p = $_GET['p'] ?? ''; $id = $_GET['id'] ?? '';
if (!is_string($p) || !is_string($id) || !preg_match('/^60 [A-Z] (?!000)\d{3} [A-Z]{2}\z/', $p) || !preg_match('/^[a-z0-9]{10,40}\z/', $id)) out(['error' => "Shunday yozing: A 123 BC"], 400);
$db = new PDO("sqlite:$dir/nomer.sqlite"); $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION); $db->exec('PRAGMA busy_timeout=3000');
$db->exec('CREATE TABLE IF NOT EXISTS nomer(p TEXT PRIMARY KEY, kim TEXT NOT NULL, vaqt INTEGER NOT NULL)'); $db->exec('CREATE INDEX IF NOT EXISTS kim ON nomer(kim, vaqt)');
$kim = hash('sha256', $id); // o'yinchi belgisi ochiq saqlanmaydi
$q = $db->prepare('SELECT kim FROM nomer WHERE p=?'); $q->execute([$p]); $own = $q->fetchColumn();
if ($a === 'plate') out(['taken' => $own !== false && $own !== $kim]);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(['error' => 'POST'], 405);
if ($own === $kim) out(['ok' => true]);
if ($own !== false) out(['ok' => false, 'taken' => true]);
$n = $db->prepare('SELECT COUNT(*) FROM nomer WHERE kim=? AND vaqt>?'); $n->execute([$kim, time() - 86400]); if ((int)$n->fetchColumn() >= 20) out(['ok' => false, 'error' => "Bugun ko'p nomer oldingiz"], 429);
$i = $db->prepare('INSERT OR IGNORE INTO nomer VALUES(?,?,?)'); $i->execute([$p, $kim, time()]);
out(['ok' => $i->rowCount() === 1, 'taken' => $i->rowCount() !== 1]);
