<?php
/* Contactformulier: valideert, stuurt een mail naar Quinte en antwoordt met JSON (met JavaScript)
   of stuurt terug naar /contact (zonder JavaScript). */
declare(strict_types=1);

const TO          = 'quintebelmans@gmail.com';
const MAX_PER_DAY = 10; // berichten per bezoeker per dag
const MAX_ALL_DAY = 50; // berichten van alle bezoekers samen per dag (tegen spam)
const FROM        = 'no-reply@quintedev.be'; // afzender op je eigen domein, anders komt de mail in spam

$wantsJson = str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json');

function answer(int $code, array $body, string $redirect): void {
  global $wantsJson;
  if ($wantsJson) {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($body);
  } else {
    header('Location: ' . $redirect, true, 303);
  }
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') answer(405, ['ok' => false, 'message' => 'Gebruik het formulier om een bericht te sturen.'], '/contact');

$naam    = trim((string)($_POST['naam'] ?? ''));
$email   = trim((string)($_POST['email'] ?? ''));
$bericht = trim((string)($_POST['bericht'] ?? ''));
$val     = trim((string)($_POST['website'] ?? '')); // honeypot: mensen laten dit leeg

if ($val !== '') answer(200, ['ok' => true], '/contact#verstuurd');

$fouten = [];
if ($naam === '' || mb_strlen($naam) > 100) $fouten['naam'] = 'Vul je naam in.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $fouten['email'] = 'Vul een geldig e-mailadres in, bijvoorbeeld jij@voorbeeld.be.';
if (mb_strlen($bericht) < 10) $fouten['bericht'] = 'Schrijf een bericht van minstens 10 tekens.';
if (mb_strlen($bericht) > 5000) $fouten['bericht'] = 'Je bericht is te lang (maximaal 5000 tekens).';
if ($fouten) answer(422, ['ok' => false, 'errors' => $fouten, 'message' => 'Controleer de velden in het rood.'], '/contact#fout');

$ip   = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . 'qbmail');
$file = sys_get_temp_dir() . '/qbmail_' . $ip;
$now  = time();
$hits = is_file($file) ? array_filter(array_map('intval', explode(',', (string)file_get_contents($file))), fn($t) => $now - $t < 86400) : [];
$dayFile = sys_get_temp_dir() . '/qbmail_dag_' . date('Ymd');
$day     = (int)@file_get_contents($dayFile);
if (count($hits) >= MAX_PER_DAY || $day >= MAX_ALL_DAY) answer(429, ['ok' => false, 'message' => 'Je stuurde vandaag al veel berichten. Mail rechtstreeks naar ' . TO . '.'], '/contact#fout');

$schoon  = fn(string $s) => str_replace(["\r", "\n"], ' ', $s);
$onder   = 'Portfolio: bericht van ' . $schoon($naam);
$tekst   = "Naam: $naam\nE-mail: $email\n\n$bericht\n";
$headers = implode("\r\n", [
  'From: Portfolio <' . FROM . '>',
  'Reply-To: ' . $schoon($naam) . ' <' . $email . '>',
  'Content-Type: text/plain; charset=utf-8',
]);

if (!mail(TO, '=?UTF-8?B?' . base64_encode($onder) . '?=', $tekst, $headers, '-f' . FROM)) {
  answer(502, ['ok' => false, 'message' => 'Versturen lukte niet. Probeer het opnieuw of mail naar ' . TO . '.'], '/contact#fout');
}
$hits[] = $now;
file_put_contents($file, implode(',', $hits), LOCK_EX);
file_put_contents($dayFile, (string)($day + 1), LOCK_EX);
answer(200, ['ok' => true, 'message' => 'Bedankt! Je bericht is verstuurd. Ik antwoord zo snel mogelijk.'], '/contact#verstuurd');
