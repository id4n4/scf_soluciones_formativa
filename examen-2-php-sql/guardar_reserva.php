<?php
require "conexion.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
  header("Location: nueva_reserva.html");
  exit;
}

$cliente_id = $_POST["cliente_id"] ?? "";
$habitacion_id = $_POST["habitacion_id"] ?? "";
$fecha_entrada = $_POST["fecha_entrada"] ?? "";
$fecha_salida = $_POST["fecha_salida"] ?? "";
$numero_personas = $_POST["numero_personas"] ?? "";

if ($cliente_id === "" || $habitacion_id === "" || $fecha_entrada === "" || $fecha_salida === "" || $numero_personas === "") {
  echo "Error: rellena todos los campos.";
  exit;
}

if ($fecha_salida <= $fecha_entrada) {
  echo "Error: la fecha de salida debe ser posterior a la de entrada.";
  exit;
}

$sql = "INSERT INTO reservas (cliente_id, habitacion_id, fecha_entrada, fecha_salida, numero_personas)
        VALUES (:cliente_id, :habitacion_id, :fecha_entrada, :fecha_salida, :numero_personas)";
$stmt = $pdo->prepare($sql);
$stmt->execute([
  ":cliente_id" => $cliente_id,
  ":habitacion_id" => $habitacion_id,
  ":fecha_entrada" => $fecha_entrada,
  ":fecha_salida" => $fecha_salida,
  ":numero_personas" => $numero_personas
]);

header("Location: reservas.php");
exit;
