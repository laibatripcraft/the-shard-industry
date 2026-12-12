<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
include "db.php";

$res = $conn->query("SELECT * FROM orders ORDER BY id DESC");
$orders = [];
while($row = $res->fetch_assoc()){
  $oid = $row['id'];
  $items_res = $conn->query("SELECT * FROM order_items WHERE order_id='$oid'");
  $items = [];
  while($it = $items_res->fetch_assoc()){ $items[] = $it; }
  $row['items'] = $items;
  $orders[] = $row;
}
echo json_encode(["success"=>true, "orders"=>$orders]);
?>