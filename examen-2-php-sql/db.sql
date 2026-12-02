-- MARK: 1
CREATE DATABASE hotel_mirador CHARACTER SET utf8mb4 COLLATE utf8mb4_spanish_ci;
USE hotel_mirador;

CREATE TABLE clientes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  telefono VARCHAR(9)
);

CREATE TABLE habitaciones (
  id INT AUTO_INCREMENT PRIMARY KEY,
  numero INT NOT NULL UNIQUE,
  tipo ENUM('individual', 'doble', 'suite') NOT NULL,
  precio DECIMAL(10,2) NOT NULL
);

CREATE TABLE reservas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cliente_id INT NOT NULL,
  habitacion_id INT NOT NULL,
  fecha_entrada DATE NOT NULL,
  fecha_salida DATE NOT NULL,
  numero_personas INT NOT NULL,
  FOREIGN KEY (cliente_id) REFERENCES clientes(id),
  FOREIGN KEY (habitacion_id) REFERENCES habitaciones(id)
);


-- MARK: 2
INSERT INTO clientes (nombre, email, telefono) VALUES
('Lucía Martín', 'lucia@correo.com', '600111222'),
('Javier Ruiz', 'javier@correo.com', '600333444');

INSERT INTO habitaciones (numero, tipo, precio) VALUES
(101, 'individual', 55.00),
(102, 'doble', 80.00),
(201, 'suite', 150.00);

INSERT INTO reservas (cliente_id, habitacion_id, fecha_entrada, fecha_salida, numero_personas) VALUES
(1, 2, '2026-12-05', '2026-12-08', 2),
(2, 3, '2026-12-20', '2026-12-22', 2);

-- subir precio 10% a las habitaciones tipo suite
UPDATE habitaciones SET precio = precio * 1.10 WHERE tipo = 'suite';

-- a) número y precio de las habitaciones dobles ordenadas por precio ascendente
SELECT numero, precio FROM habitaciones WHERE tipo = 'doble' ORDER BY precio ASC;

-- b) todas las reservas con el nombre del cliente, el numero de habitacion, las fechas y las personas, ordenadas por fecha de entrada
SELECT r.id, c.nombre, h.numero, r.fecha_entrada, r.fecha_salida, r.numero_personas
FROM reservas r
JOIN clientes c ON r.cliente_id = c.id
JOIN habitaciones h ON r.habitacion_id = h.id
ORDER BY r.fecha_entrada;

-- c) nombre de cada cliente y cuantas reservas tiene
SELECT c.nombre, COUNT(r.id) AS total_reservas
FROM clientes c
LEFT JOIN reservas r ON r.cliente_id = c.id
GROUP BY c.id, c.nombre;
