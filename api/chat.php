<?php
/* Proxy voor de Chat-app: de Gemini-sleutel blijft op de server.
   De browser stuurt { system, contents } en krijgt de SSE-stream van Gemini terug. */
declare(strict_types=1);

const MAX_PER_HOUR = 30;      // berichten per bezoeker per uur
const MAX_BODY     = 60000;   // bytes die de browser mag sturen
const MAX_PER_DAY  = 400;     // berichten voor alle bezoekers samen per dag, zodat niemand de sleutel leeg kan gebruiken

function fail(int $code, string $msg): void {
  http_response_code($code);
  header('Content-Type: application/json; charset=utf-8');
  echo json_encode(['error' => ['message' => $msg]]);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail(405, 'Alleen POST.');

/* alleen aanvragen vanaf de eigen site */
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host   = $_SERVER['HTTP_HOST'] ?? '';
if ($origin === '' || parse_url($origin, PHP_URL_HOST) !== $host) fail(403, 'Niet toegestaan.');

/* sleutel: eerst buiten de webroot, anders naast dit bestand */
$cfg = null;
foreach ([__DIR__ . '/../../qb-private/config.php', __DIR__ . '/config.php'] as $f) {
  if (is_file($f)) { $cfg = require $f; break; }
}
if (!is_array($cfg) || empty($cfg['key'])) fail(500, 'De chat is nog niet ingesteld: er ontbreekt een API-sleutel op de server.');

/* eenvoudige limiet per IP */
$ip   = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . 'qb');
$file = sys_get_temp_dir() . '/qbchat_' . $ip;
$now  = time();
$hits = is_file($file) ? array_filter(array_map('intval', explode(',', (string)file_get_contents($file))), fn($t) => $now - $t < 3600) : [];
if (count($hits) >= MAX_PER_HOUR) fail(429, 'Je hebt het maximum van ' . MAX_PER_HOUR . ' berichten per uur bereikt. Probeer het straks opnieuw.');
$hits[] = $now;
file_put_contents($file, implode(',', $hits), LOCK_EX);

/* limiet voor alle bezoekers samen */
$dayFile = sys_get_temp_dir() . '/qbchat_dag_' . date('Ymd');
$day     = (int)@file_get_contents($dayFile);
if ($day >= MAX_PER_DAY) fail(429, 'De chat heeft vandaag zijn limiet bereikt. Probeer het morgen opnieuw.');
file_put_contents($dayFile, (string)($day + 1), LOCK_EX);

$raw = file_get_contents('php://input', false, null, 0, MAX_BODY + 1);
if ($raw === false || strlen($raw) > MAX_BODY) fail(413, 'Het gesprek is te lang. Begin een nieuw gesprek.');
$in = json_decode($raw, true);
if (!is_array($in) || !isset($in['contents']) || !is_array($in['contents'])) fail(400, 'Ongeldige aanvraag.');

$payload = json_encode([
  'systemInstruction' => ['parts' => [['text' => mb_substr((string)($in['system'] ?? ''), 0, 8000)]]],
  'contents'          => array_slice($in['contents'], -16),
  'generationConfig'  => ['maxOutputTokens' => 8192],
]);

$models = array_values(array_unique(['gemini-flash-lite-latest', $cfg['model'] ?? 'gemini-flash-lite-latest']));

@ini_set('zlib.output_compression', '0');
while (ob_get_level()) ob_end_flush();

foreach ($models as $i => $model) {
  $last   = $i === count($models) - 1;
  $status = 0; $started = false; $errBody = '';
  $ch = curl_init('https://generativelanguage.googleapis.com/v1beta/models/' . rawurlencode($model) . ':streamGenerateContent?alt=sse');
  curl_setopt_array($ch, [
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => $payload,
    CURLOPT_HTTPHEADER     => ['Content-Type: application/json', 'x-goog-api-key: ' . $cfg['key']],
    CURLOPT_TIMEOUT        => 120,
    CURLOPT_HEADERFUNCTION => function ($ch, $h) use (&$status) {
      if (preg_match('#^HTTP/\S+\s+(\d+)#', $h, $m)) $status = (int)$m[1];
      return strlen($h);
    },
    CURLOPT_WRITEFUNCTION  => function ($ch, $chunk) use (&$status, &$started, &$errBody) {
      if ($status === 200) {
        if (!$started) {
          $started = true;
          header('Content-Type: text/event-stream; charset=utf-8');
          header('Cache-Control: no-cache');
          header('X-Accel-Buffering: no');
        }
        echo $chunk; flush();
      } else {
        $errBody .= $chunk;
      }
      return strlen($chunk);
    },
  ]);
  $ok = curl_exec($ch);
  curl_close($ch);
  if ($started) exit;
  if (!$ok && $status === 0) fail(502, 'Geen verbinding met de AI.');
  if (!$last && in_array($status, [429, 404, 503], true)) continue;
  $j = json_decode($errBody, true);
  if (isset($j[0])) $j = $j[0];
  $msg = $j['error']['message'] ?? '';
  if ($status === 429) fail(429, 'De gratis limiet van de AI is even bereikt. Probeer het over een minuutje opnieuw.');
  if ($status === 400 || $status === 403) fail(502, 'De API-sleutel op de server werkt niet. ' . $msg);
  fail(502, 'Er ging iets mis (' . $status . '). ' . $msg);
}
