<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

$email = $data['user_email'] ?? $data['email'] ?? '';
$name  = $data['customer_name'] ?? $data['name'] ?? '';
$phone = $data['phone'] ?? '';
$city  = $data['city'] ?? '';
$address = $data['address'] ?? '';
$items = $data['items'] ?? [];

$sql = "INSERT INTO orders (user_email, customer_name, phone, city, address, status) 
        VALUES ('$email', '$name', '$phone', '$city', '$address', 'Pending')";

if(!$conn->query($sql)){
  echo json_encode(["success"=>false, "message"=>$conn->error]); exit;
}

$order_id = $conn->insert_id;

foreach($items as $item){
  $title = $item['product_title'] ?? $item['title'] ?? $item['name'] ?? '';
  $code  = $item['product_code'] ?? $item['code'] ?? '';
  $img   = $item['product_img'] ?? $item['img'] ?? $item['image'] ?? '';
  $qty   = $item['qty'] ?? $item['quantity'] ?? 1;

  $conn->query("INSERT INTO order_items (order_id, product_title, product_code, product_img, qty) 
                VALUES ('$order_id', '$title', '$code', '$img', '$qty')");
}

echo json_encode(["success"=>true, "order_id"=>$order_id]);
?>