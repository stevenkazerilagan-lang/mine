<?php
// like.php - GET returns the like count, POST adds 1
header('Content-Type: application/json');

$file = 'data/likes.json';
$likes = [];
if (file_exists($file)) {
    $likes = json_decode(file_get_contents($file), true) ?: [];
}

$id = $_REQUEST['id'] ?? '';

if ($id !== '' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $likes[$id] = ($likes[$id] ?? 0) + 1;
    file_put_contents($file, json_encode($likes), LOCK_EX);
}

echo json_encode(['likes' => $likes[$id] ?? 0]);