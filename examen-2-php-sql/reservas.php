<?php
require "conexion.php";

$sql = "SELECT r.id, c.nombre, h.numero, r.fecha_entrada, r.fecha_salida, r.numero_personas
        FROM reservas r
        JOIN clientes c ON r.cliente_id = c.id
        JOIN habitaciones h ON r.habitacion_id = h.id
        ORDER BY r.fecha_entrada;";
$reservas = $pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);
?>
<!DOCTYPE html>
<html lang="es">

<head>
  <meta charset="UTF-8">
  <title>Hotel Mirador · Reservas</title>
</head>

<body>
  <h1>Reservas</h1>
  <table>
    <tr>
      <th>Cliente</th>
      <th>Habitacion</th>
      <th>Entrada</th>
      <th>Salida</th>
      <th>Personas</th>
    </tr>
    <?php foreach ($reservas as $r): ?>
      <tr>
        <td><?= htmlspecialchars($r["nombre"]) ?></td>
        <td><?= $r["numero"] ?></td>
        <td><?= $r["fecha_entrada"] ?></td>
        <td><?= $r["fecha_salida"] ?></td>
        <td><?= $r["numero_personas"] ?></td>
      </tr>
    <?php endforeach; ?>
  </table>
  <p><a href="nueva_reserva.html">Nueva reserva</a></p>
</body>

</html>