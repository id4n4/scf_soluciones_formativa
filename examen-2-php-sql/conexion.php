<?php
$host = "localhost";
$bd = "hotel_mirador";
$usuario = "root";
$clave = "";

$pdo = new PDO("mysql:host=$host;dbname=$bd;charset=utf8mb4", $usuario, $clave);
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
