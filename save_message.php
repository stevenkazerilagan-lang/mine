<?php
// save_message.php - the AJAX way: it answers with JSON, not a whole page
header('Content-Type: application/json');
date_default_timezone_set('Asia/Manila');

$name    = trim($_POST['name'] ?? '');
$email   = trim($_POST['email'] ?? '');
$message = trim($_POST['message'] ?? '');

if ($name === '' || $email === '' || $message === '') {
    echo json_encode(['ok' => false, 'reply' => 'Please fill in all the fields.']);
    exit;
}

$file = 'data/messages.json';
$messages = [];
if (file_exists($file)) {
    $messages = json_decode(file_get_contents($file), true) ?: [];
}
$messages[] = [
    'name'    => $name,
    'email'   => $email,
    'message' => $message,
    'time'    => date('M j, h:i A')
];
file_put_contents($file, json_encode($messages, JSON_PRETTY_PRINT), LOCK_EX);

echo json_encode(['ok' => true, 'reply' => "Thank you, $name! Your message was saved."]);