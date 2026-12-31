<?php
/**
 * Gradova International — Secure Dual-Mode Form Mail Handler
 * Ready for cPanel / Shared / VPS PHP hosting.
 * Returns strict JSON responses to js/forms.js.
 *
 * NOTE: On Vercel static hosting, /mail.php is not executed;
 * js/forms.js gracefully detects that and presents a 1-click
 * pre-filled WhatsApp handoff with zero 404/405 errors.
 */

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

// ---------- CONFIGURE BEFORE PHP HOSTING LAUNCH ----------
$TO_EMAIL   = '[Official Gradova Email e.g. admissions@gradovainternational.com]';
$FROM_EMAIL = '[No-Reply Domain Email e.g. noreply@gradovainternational.com]';
$SITE_NAME  = 'Gradova International';
// ----------------------------------------------------------

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'status'  => 'error',
        'message' => 'Method not allowed. Please submit via POST.'
    ]);
    exit;
}

// Parse JSON body or standard form-data
$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
if (stripos($contentType, 'application/json') !== false) {
    $raw = file_get_contents('php://input');
    $input = json_decode($raw, true);
    if (!is_array($input)) {
        $input = [];
    }
} else {
    $input = $_POST;
}

// Silent honeypot anti-spam check
$honeypot = trim((string)($input['website_url'] ?? ''));
if ($honeypot !== '') {
    echo json_encode([
        'status'  => 'success',
        'message' => 'Thank you. Your inquiry has been received.'
    ]);
    exit;
}

function clean_text($val) {
    $s = trim((string)$val);
    return htmlspecialchars($s, ENT_QUOTES, 'UTF-8');
}

function strip_newlines($val) {
    return str_replace(["\r", "\n"], ' ', trim((string)$val));
}

$formType      = strip_newlines($input['form_type'] ?? 'Website Inquiry');
$fullName      = clean_text($input['full_name'] ?? '');
$whatsapp      = clean_text($input['whatsapp'] ?? '');
$emailRaw      = strip_newlines($input['email'] ?? '');
$city          = clean_text($input['city'] ?? '');
$qualification = clean_text($input['qualification'] ?? '');
$country       = clean_text($input['preferred_country'] ?? '');
$intake        = clean_text($input['intake'] ?? '');
$budget        = clean_text($input['budget_pkr'] ?? '');
$pktSlot       = clean_text($input['pkt_slot'] ?? '');
$notes         = clean_text($input['notes'] ?? '');

if ($fullName === '' || $whatsapp === '') {
    http_response_code(422);
    echo json_encode([
        'status'  => 'error',
        'message' => 'Please provide both your full name and WhatsApp number.'
    ]);
    exit;
}

$validEmail = '';
if ($emailRaw !== '') {
    if (!filter_var($emailRaw, FILTER_VALIDATE_EMAIL)) {
        http_response_code(422);
        echo json_encode([
            'status'  => 'error',
            'message' => 'Please provide a valid email address.'
        ]);
        exit;
    }
    $validEmail = $emailRaw;
}

$subject = strip_newlines("[{$SITE_NAME}] {$formType} — {$fullName}");

$rows = [
    'Form Type'         => clean_text($formType),
    'Full Name'         => $fullName,
    'WhatsApp / Phone'  => $whatsapp,
    'Email'             => $validEmail !== '' ? clean_text($validEmail) : 'Not provided',
    'City'              => $city !== '' ? $city : 'Not provided',
    'Qualification'     => $qualification !== '' ? $qualification : 'Not provided',
    'Preferred Country' => $country !== '' ? $country : 'Not specified',
    'Target Intake'     => $intake !== '' ? $intake : 'Not specified',
    'Annual Budget'     => $budget !== '' ? $budget : 'Not specified',
    'PKT Slot'          => $pktSlot !== '' ? $pktSlot : 'Not specified',
    'Notes'             => $notes !== '' ? nl2br($notes) : 'None',
];

$tableRowsHtml = '';
foreach ($rows as $label => $value) {
    $tableRowsHtml .= '<tr>'
        . '<td style="padding:10px 14px;border:1px solid #E2E8F0;background:#FBF8F1;font-weight:700;color:#062849;width:36%;">' . $label . '</td>'
        . '<td style="padding:10px 14px;border:1px solid #E2E8F0;color:#2A3441;">' . $value . '</td>'
        . '</tr>';
}

$bodyHtml = '<!DOCTYPE html><html><body style="font-family:Arial,sans-serif;background:#F8FAFC;padding:24px;color:#2A3441;">'
    . '<div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;overflow:hidden;">'
    . '<div style="background:#062849;color:#FFFFFF;padding:18px 22px;">'
    . '<h2 style="margin:0;font-size:18px;">' . $SITE_NAME . ' — New Lead</h2>'
    . '</div>'
    . '<div style="padding:20px;">'
    . '<table style="width:100%;border-collapse:collapse;font-size:14px;">' . $tableRowsHtml . '</table>'
    . '</div>'
    . '<div style="padding:12px 22px;background:#F8FAFC;font-size:12px;color:#5C6773;">Submitted at ' . date('Y-m-d H:i:s T') . '</div>'
    . '</div></body></html>';

/*
 * ---------- OPTIONAL: PHPMailer SMTP CONFIGURATION ----------
 * Uncomment below after uploading PHPMailer via Composer:
 *
 * require __DIR__ . '/vendor/autoload.php';
 * $mail = new PHPMailer\PHPMailer\PHPMailer(true);
 * try {
 *     $mail->isSMTP();
 *     $mail->Host       = 'smtp.yourdomain.com';
 *     $mail->SMTPAuth   = true;
 *     $mail->Username   = $FROM_EMAIL;
 *     $mail->Password   = 'YOUR_SMTP_PASSWORD';
 *     $mail->SMTPSecure = PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
 *     $mail->Port       = 587;
 *     $mail->setFrom($FROM_EMAIL, $SITE_NAME);
 *     $mail->addAddress($TO_EMAIL);
 *     if ($validEmail !== '') { $mail->addReplyTo($validEmail, strip_newlines($input['full_name'])); }
 *     $mail->isHTML(true);
 *     $mail->Subject = $subject;
 *     $mail->Body    = $bodyHtml;
 *     $mail->send();
 *     echo json_encode(['status' => 'success', 'message' => 'Thank you! An advisor will contact you during office hours (10:00–19:00 PKT).']);
 *     exit;
 * } catch (Exception $e) {
 *     http_response_code(500);
 *     echo json_encode(['status' => 'error', 'message' => 'Unable to send email right now. Please use WhatsApp below.']);
 *     exit;
 * }
 */

// Default standard PHP mail() fallback
$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset=UTF-8',
    'From: ' . $SITE_NAME . ' <' . strip_newlines($FROM_EMAIL) . '>',
];
if ($validEmail !== '') {
    $headers[] = 'Reply-To: ' . $validEmail;
}

$sent = @mail($TO_EMAIL, $subject, $bodyHtml, implode("\r\n", $headers));

if ($sent) {
    echo json_encode([
        'status'  => 'success',
        'message' => 'Thank you! Your request has been sent. Our team responds during Mon–Sat, 10:00–19:00 PKT.'
    ]);
} else {
    echo json_encode([
        'status'  => 'error',
        'message' => 'Email delivery is not configured yet on this server. Please send your pre-filled details via WhatsApp below.'
    ]);
}
