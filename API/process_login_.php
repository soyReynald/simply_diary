<?php
session_start();
/********
 * Author: Reynald Manuel Rodriguez Ramirez.
 * Asistant: "Gemini".
 * Date: 18/12/2026.
 * PROCESS: LOGIN.
 ********/
$data = file_get_contents('php://input');
print_r($data);


/*
1. Bring forth the encrypted password from clientside... [Proximately in progress]
2. Bring forth the password which IS supposed to be encrypted from MySQL []

*/
exit();
$_SESSION['username'] = $data['username'];
$_SESSION['password'] = $data['password'];

print_r($_SESSION['username']);
$_SESSION['salt'] = $data['salt']; // The salt should be saved as well as USING cookie generation (s).

$encryptedPSW = SHA1($_SESSION['password']).$_SESSION['salt'];

if (isset($encryptedPSW)) {
    // 3. Organize the code so that the code also bring forth an answer to make a redirection [ ⚒️ ].
    
} else {
    // - Call the user info from the database MySQL [ ⚒️ ].
    $insertStatement = `SELECT username_mysql, SHA1(password_mysql) FROM users`;

    // Variables to be overwrited...
    $_SESSION['username_mysql'] = "mySQL_username";
    $_SESSION['password_mysql'] = "mySQL_password";
    $_SESSION['salt_mysql'] = "mySQL_salt";
}

/*
Steps

1. SHOW UP THE JSON in the CLIENT-SIDE - ✔️ - WORKING.

------
SIMULATION of CARBON.io:

$data = file_get_contents('php://input');
print_r($data);

------


2. Compare SAME PASSWORD with A COPY OF IT (AFTER using encryptation and decriptation) ✔️ - TESTING 🧭.
3. Organize the code so that the code also bring forth an answer to make a redirection ✔️ - Check in the clientside [✔️].
4. To place a conditional IN THE BEGININING of the file to test IF it is TO BE from an USER that is approved, tested or permitted.
4.1 PLACING a CONDITIONAL to REDIRECT FROM php THE USER in case that he was GRANTED or ACCESS <permitted class="">

*/
// Read the raw POST data from the request body
$json = file_get_contents('php://input');

// Decode the JSON into a PHP associative array
$data = json_decode($json, true);

// Access your variable
$username = isset($data['username']) ? $data['username'] : "testUser"; 
$userPassword = isset($data['password']) ? $data['password'] :"testPassword";
$passwordFromUser_salt_ = isset($data['salt']) ? $data['salt'] : "720";

$myObj = new stdClass();
$myObj->username = "soyreynald";

$salt = 6*30*4;

$_SESSION['salt'] = $salt;

$myObj->encryptation = $_SESSION['salt'];

$testedSalt = $salt == $passwordFromUser_salt_;
$encrypted_pw = SHA1($userPassword).strval($myObj->encryptation);

/*
SOURCE: Medium.
AUTHOR was: Andropov Ajuatah Ajebua.

require_once 'database.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Input Sanitization (IMPORTANT)
    $username = filter_input(INPUT_POST, 'username', FILTER_SANITIZE_STRING);
    $email = filter_input(INPUT_POST, 'email', FILTER_VALIDATE_EMAIL);
    $password = $_POST['password']; 

    // Password Hashing (ESSENTIAL)
    $password_hash = password_hash($password, PASSWORD_DEFAULT);

    // Prepared statement (SQL Injection Prevention)
    $sql = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("sss", $username, $email, $password_hash);

    if ($stmt->execute()) {
        header("Location: login.html?success=1"); // Redirect to login on success
    } else {
        echo "Error during registration"; 
    }

    $stmt->close();
    $conn->close(); 
}

*/
?>