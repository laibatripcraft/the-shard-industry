<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
include "db.php";

$product_id = $_POST['product_id'];
$code = $_POST['code'];

if(!isset($_FILES['image'])){
  echo json_encode(["success"=>false, "message"=>"Pic select karo"]);
  exit;
}
if(!file_exists("uploads")) mkdir("uploads");
$name = time()."_".basename($_FILES['image']['name']);
$target = "uploads/".$name;

if(move_uploaded_file($_FILES['image']['tmp_name'], $target)){
  $imgUrl = "http://localhost/shard_api/uploads/".$name;
  $stmt = $conn->prepare("INSERT INTO gallery_images (product_id, img, code) VALUES (?,?,?)");
  $stmt->bind_param("iss", $product_id, $imgUrl, $code);
  $stmt->execute();
  echo json_encode(["success"=>true, "message"=>"Gallery me pic upload ho gayi!"]);
} else {
  echo json_encode(["success"=>false, "message"=>"Upload fail"]);
}
?>