<?php
// Quote form handler for Hostinger (PHP). Emails the request (with optional artwork)
// to the sales inbox, then redirects the visitor to /thank-you/.

const TO_EMAIL   = 'sales@printerpluspackaging.com';   // mailbox must exist in Hostinger
const FROM_EMAIL = 'no-reply@printerpluspackaging.com'; // must be on this domain for deliverability
const MAX_BYTES  = 10485760;                            // 10 MB

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: /get-a-quote/', true, 303);
    exit;
}

// Honeypot: bots fill hidden fields, people don't.
if (!empty($_POST['website'])) {
    header('Location: /thank-you/', true, 303);
    exit;
}

function field(string $key, int $max = 200): string {
    $v = isset($_POST[$key]) ? (string) $_POST[$key] : '';
    $v = trim(str_replace(["\r", "\n"], ' ', $v));
    return mb_substr($v, 0, $max);
}

$name     = field('name', 120);
$email    = field('email', 160);
$phone    = field('phone', 40);
$company  = field('company', 160);
$boxType  = field('box_type', 80);
$quantity = field('quantity', 20);
$length   = field('length', 12);
$width    = field('width', 12);
$height   = field('height', 12);
$source   = field('source_page', 80);
$message  = isset($_POST['message']) ? mb_substr(trim((string) $_POST['message']), 0, 3000) : '';

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $boxType === '' || $quantity === '') {
    header('Location: /get-a-quote/#form-error', true, 303);
    exit;
}

$size = trim("$length x $width x $height", ' x');
$body = "New quote request - printerpluspackaging.com\n\n"
      . "Name:      $name\n"
      . "Email:     $email\n"
      . "Phone:     $phone\n"
      . "Company:   $company\n"
      . "Box type:  $boxType\n"
      . "Size (in): $size\n"
      . "Quantity:  $quantity\n"
      . "Page:      $source\n\n"
      . "Details:\n$message\n\n"
      . "IP: " . ($_SERVER['REMOTE_ADDR'] ?? '') . "\n";

$headers = [
    'From: Printer Plus Packaging <' . FROM_EMAIL . '>',
    'Reply-To: ' . $name . ' <' . $email . '>',
    'MIME-Version: 1.0',
];

// Optional artwork: checked for size and extension, attached to the email, never stored on the server.
$allowed = ['ai', 'pdf', 'png', 'jpg', 'jpeg', 'svg', 'eps'];
$file = $_FILES['artwork'] ?? null;
$hasFile = $file
    && $file['error'] === UPLOAD_ERR_OK
    && $file['size'] > 0
    && $file['size'] <= MAX_BYTES
    && in_array(strtolower(pathinfo($file['name'], PATHINFO_EXTENSION)), $allowed, true);

if ($hasFile) {
    $boundary = 'pp_' . bin2hex(random_bytes(12));
    $fname = preg_replace('/[^A-Za-z0-9._-]/', '_', basename($file['name']));
    $headers[] = 'Content-Type: multipart/mixed; boundary="' . $boundary . '"';
    $mailBody = "--$boundary\r\n"
              . "Content-Type: text/plain; charset=UTF-8\r\n\r\n"
              . $body . "\r\n"
              . "--$boundary\r\n"
              . "Content-Type: application/octet-stream; name=\"$fname\"\r\n"
              . "Content-Transfer-Encoding: base64\r\n"
              . "Content-Disposition: attachment; filename=\"$fname\"\r\n\r\n"
              . chunk_split(base64_encode(file_get_contents($file['tmp_name'])))
              . "\r\n--$boundary--";
} else {
    $headers[] = 'Content-Type: text/plain; charset=UTF-8';
    $mailBody = $body;
}

@mail(TO_EMAIL, "Quote request: $boxType x $quantity - $name", $mailBody, implode("\r\n", $headers));

header('Location: /thank-you/', true, 303);
exit;
