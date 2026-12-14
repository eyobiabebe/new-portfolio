<?php
header('Content-Type: application/json; charset=utf-8');

$to   = 'eyobabebe721@gmail.com';
$from = 'eyobi@eyabtech.com';

function respond($code, $body) {
    http_response_code($code);
    echo json_encode($body);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['error' => 'Method not allowed.']);
}

if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) {
    respond(415, ['error' => 'Invalid request.']);
}

$data = json_decode(file_get_contents('php://input'), true);
if (!is_array($data)) {
    respond(400, ['error' => 'Invalid request.']);
}

$name    = trim(str_replace(["\r", "\n"], ' ', (string)($data['name'] ?? '')));
$email   = trim((string)($data['email'] ?? ''));
$message = trim((string)($data['message'] ?? ''));

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(400, ['error' => 'Please fill in all fields with a valid email.']);
}

if (strlen($name) > 200 || strlen($message) > 5000) {
    respond(400, ['error' => 'Your message is too long.']);
}

$subject = '=?UTF-8?B?' . base64_encode("Portfolio message from $name") . '?=';
$body    = "Name: $name\nEmail: $email\n\n$message";
$headers = implode("\r\n", [
    "From: Portfolio <$from>",
    "Reply-To: $email",
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
]);

if (!mail($to, $subject, $body, $headers, "-f$from")) {
    respond(500, ['error' => 'Unable to send your message. Please try again.']);
}

respond(200, ['success' => true]);