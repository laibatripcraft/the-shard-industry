<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
include "db.php";

$res = $conn->query("SELECT * FROM gallery_images ORDER BY id DESC");
$gallery = [];
while($row = $res->fetch_assoc()){
  $gallery[] = [
    "product_id" => (int)$row['product_id'],
    "img" => $row['img'],
    "code" => $row['code']
  ];
}
echo json_encode(["success"=>true, "gallery"=>$gallery]);
?>