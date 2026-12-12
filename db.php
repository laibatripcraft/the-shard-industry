<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "shard_db");
if ($conn->connect_error) {
  echo json_encode(["success" => false, "message" => "DB Connection Failed"]);
  exit;
}
?>