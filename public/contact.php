<?php
declare(strict_types=1);

use PHPMailer\PHPMailer\Exception as MailException;
use PHPMailer\PHPMailer\PHPMailer;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, string $message): void
{
    http_response_code($status);
    echo json_encode(
        [
            'success' => $status >= 200 && $status < 300,
            'message' => $message,
        ],
        JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE
    );
    exit;
}

function postString(string $key, int $maxLength): string
{
    $value = $_POST[$key] ?? '';
    if (!is_string($value)) {
        respond(422, 'Invalid form submission.');
    }

    $value = trim($value);
    if (strlen($value) > $maxLength) {
        respond(422, 'One or more fields exceed the allowed length.');
    }

    return $value;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, 'Method not allowed.');
}

if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 16000) {
    respond(413, 'The submitted message is too large.');
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$hostHeader = $_SERVER['HTTP_HOST'] ?? '';
if ($origin !== '' && $hostHeader !== '') {
    $originHost = parse_url($origin, PHP_URL_HOST);
    $requestHost = parse_url('https://' . $hostHeader, PHP_URL_HOST);
    if (
        !is_string($originHost)
        || !is_string($requestHost)
        || strtolower($originHost) !== strtolower($requestHost)
    ) {
        respond(403, 'Invalid request origin.');
    }
}

if (postString('website', 120) !== '') {
    respond(422, 'Invalid form submission.');
}

$name = postString('name', 120);
$company = postString('company', 160);
$email = postString('email', 254);
$phone = postString('phone', 40);
$service = postString('service', 80);
$message = postString('message', 5000);

if ($name === '' || $email === '' || $message === '') {
    respond(422, 'Please complete all required fields.');
}

if (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    respond(422, 'Enter a valid email address.');
}

$allowedServices = ['', 'Oil & Gas Services', 'Construction', 'Procurement & Supply', 'Other'];
if (!in_array($service, $allowedServices, true)) {
    respond(422, 'Select a valid service.');
}

$autoload = __DIR__ . '/vendor/autoload.php';
if (!is_file($autoload)) {
    error_log('Mondi contact form unavailable: PHPMailer dependencies are missing.');
    respond(503, 'Email delivery is not configured.');
}
require_once $autoload;

$smtpHost = trim((string) getenv('SMTP_HOST'));
$smtpUsername = trim((string) getenv('SMTP_USERNAME'));
$smtpPassword = (string) getenv('SMTP_PASSWORD');
$recipient = trim((string) (getenv('CONTACT_TO') ?: 'admin@mondienterprises.com'));
$from = trim((string) (getenv('SMTP_FROM') ?: $smtpUsername));
$portValue = getenv('SMTP_PORT');
$port = filter_var(
    $portValue === false || $portValue === '' ? '587' : $portValue,
    FILTER_VALIDATE_INT,
    ['options' => ['min_range' => 1, 'max_range' => 65535]]
);
$encryption = strtolower(trim((string) (getenv('SMTP_ENCRYPTION') ?: 'tls')));

if (
    $smtpHost === ''
    || $smtpUsername === ''
    || $smtpPassword === ''
    || $port === false
    || !in_array($encryption, ['tls', 'ssl'], true)
    || filter_var($recipient, FILTER_VALIDATE_EMAIL) === false
    || filter_var($from, FILTER_VALIDATE_EMAIL) === false
) {
    error_log('Mondi contact form unavailable: SMTP settings are incomplete or invalid.');
    respond(503, 'Email delivery is not configured.');
}

$mail = new PHPMailer(true);
$mail->isSMTP();
$mail->Host = $smtpHost;
$mail->SMTPAuth = true;
$mail->Username = $smtpUsername;
$mail->Password = $smtpPassword;
$mail->Port = $port;
$mail->SMTPSecure = $encryption === 'ssl'
    ? PHPMailer::ENCRYPTION_SMTPS
    : PHPMailer::ENCRYPTION_STARTTLS;
$mail->CharSet = PHPMailer::CHARSET_UTF8;
$mail->Timeout = 15;
$mail->setFrom($from, 'Mondi Nigeria Enterprises');
$mail->addAddress($recipient);
$mail->addReplyTo($email, $name);
$mail->isHTML(false);
$mail->Subject = 'Website enquiry: ' . ($service !== '' ? $service : 'General enquiry');
$mail->Body = implode("\r\n", [
    'New message from the Mondi Nigeria Enterprises website.',
    '',
    'Name: ' . $name,
    'Company: ' . ($company !== '' ? $company : 'Not provided'),
    'Email: ' . $email,
    'Phone: ' . ($phone !== '' ? $phone : 'Not provided'),
    'Service: ' . ($service !== '' ? $service : 'Not specified'),
    '',
    'Message:',
    $message,
]);

try {
    $mail->send();
} catch (MailException $exception) {
    error_log('Mondi contact email delivery failed: ' . $exception->getMessage());
    respond(502, 'Message delivery failed.');
}

respond(200, 'Your message has been sent.');
