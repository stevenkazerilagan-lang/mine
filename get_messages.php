<?php
// get_messages.php - sends the messages (newest first) as JSON
header('Content-Type: application/json');

$file = 'data/messages.json';
$messages = [];
if (file_exists($file)) {
    $messages = json_decode(file_get_contents($file), true) ?: [];
}

$public = [];
foreach ($messages as $m) {                  // do NOT send the email addresses
    $public[] = ['name' => $m['name'], 'message' => $m['message'], 'time' => $m['time']];
}
echo json_encode(array_reverse($public));