<?php
// contact.php - the OLD way: the whole page is replaced after sending
date_default_timezone_set('Asia/Manila');

$name    = trim($_POST['name'] ?? '');
$email   = trim($_POST['email'] ?? '');
$message = trim($_POST['message'] ?? '');

if ($name === '' || $email === '' || $message === '') {
    $reply = "Please fill in all the fields.";
} else {
    $file = 'data/messages.json';
    $messages = [];
    if (file_exists($file)) {
        $messages = json_decode(file_get_contents($file), true) ?: [];   // read the list
    }
    $messages[] = [                                              // add one message
        'name'    => $name,
        'email'   => $email,
        'message' => $message,
        'time'    => date('M j, h:i A')
    ];
    file_put_contents($file, json_encode($messages, JSON_PRETTY_PRINT), LOCK_EX);  // save
    $reply = "Thank you, " . htmlspecialchars($name) . "! Your message was saved.";
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Message Sent</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <section class="hero">
    <h2><?php echo $reply; ?></h2>
    <p class="loaded">Page loaded at: <strong><?php echo date('h:i:s A'); ?></strong></p>
    <a class="btn-primary" href="main.php#contacts">Back to my portfolio</a>
  </section>
</body>
</html>