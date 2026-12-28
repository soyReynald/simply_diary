<?php
session_start();

## Creating a JSON database on intenert for us to be able to use in the future
// Send a response back to JavaScript
$data = file_get_contents('php://input');
print_r($data);

//echo json_encode(["status" => "received", "user" => $username, "encrypted_pw" => $encrypted_pw], JSON_PRETTY_PRINT);
// $myJSON = json_encode($myObj, JSON_PRETTY_PRINT);



?>