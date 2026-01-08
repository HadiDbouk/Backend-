<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "ketabkhana", 3307);

if ($conn->connect_error) {
  echo json_encode(["success" => false, "message" => "DB connection failed"]);
  exit;
}

$data = json_decode(file_get_contents("php://input"), true);
$email = trim($data["email"] ?? "");
$password = trim($data["password"] ?? "");

if ($email === "" || $password === "") {
  echo json_encode(["success" => false, "message" => "Email and password required"]);
  exit;
}

$stmt = $conn->prepare("SELECT Password FROM clients WHERE Email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
  echo json_encode(["success" => false, "message" => "Email does not exist"]);
  exit;
}

$row = $result->fetch_assoc();

// Plain-text check (works now)
if ($password === $row["Password"]) {
  echo json_encode(["success" => true, "message" => "Login successful"]);
} else {
  echo json_encode(["success" => false, "message" => "Wrong password"]);
}

$stmt->close();
$conn->close();
