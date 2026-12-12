<?php
require "db.php";

$data = json_decode(file_get_contents("php://input"), true);
$email = $data["email"] ?? "";
$password = $data["password"] ?? "";

if (!$email || !$password) {
  echo json_encode(["success" => false, "message" => "All fields required"]);
  exit;
}

$stmt = $conn->prepare("SELECT id, name, email, password FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();
$user = $result->fetch_assoc();

if ($user && password_verify($password, $user["password"])) {
  echo json_encode(["success" => true, "message" => "Login successful", "user" => ["id" => $user["id"], "name" => $user["name"], "email" => $user["email"]]]);
} else {
  echo json_encode(["success" => false, "message" => "Invalid email or password"]);
}
?>