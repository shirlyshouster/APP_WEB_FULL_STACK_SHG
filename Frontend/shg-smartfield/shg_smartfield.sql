//**  */PROYECTO WEB - FULL-STACK - SHG - Infraestructura, Redes y Ciberseguridad */
//** SHIRLY SHOUSTER 2026  */


CREATE DATABASE IF NOT EXISTS shg_mer_completo;
USE shg_mer_completo;

-- 1. Tablas del Portal Comercial y Panel Vue 3
CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  correo VARCHAR(120) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  rol VARCHAR(30) DEFAULT 'admin'
);

CREATE TABLE servicios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  descripcion TEXT,
  categoria VARCHAR(80),
  activo TINYINT(1) DEFAULT 1
);

CREATE TABLE solicitudes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  servicio_id INT NOT NULL,
  nombre_empresa VARCHAR(120) NOT NULL,
  correo VARCHAR(120) NOT NULL,
  telefono VARCHAR(20),
  detalle TEXT NOT NULL,
  estado ENUM('nueva','en_revision','atendida','cerrada') DEFAULT 'nueva',
  FOREIGN KEY (servicio_id) REFERENCES servicios(id)
);

-- 2. Tablas del Control Operativo Inteligente (SmartField IA - Python)
CREATE TABLE inventory (
  id INT AUTO_INCREMENT PRIMARY KEY,
  codigo_qr VARCHAR(60) UNIQUE NOT NULL,
  equipo_insumo VARCHAR(120) NOT NULL,
  linea_servicio VARCHAR(80),
  stock_actual INT NOT NULL,
  stock_minimo INT NOT NULL,
  sede VARCHAR(60) DEFAULT 'Bogotá'
);

CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  solicitud_id INT,
  tecnico_asignado VARCHAR(100) NOT NULL,
  ruta_gps VARCHAR(150),
  prioridad_ia VARCHAR(30),
  estado_operativo ENUM('pendiente','en_ruta','ejecutando','finalizada') DEFAULT 'pendiente',
  FOREIGN KEY (solicitud_id) REFERENCES solicitudes(id)
);

CREATE TABLE scan_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  inventory_id INT NOT NULL,
  cantidad_usada INT DEFAULT 1,
  fecha_escaneo TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (inventory_id) REFERENCES inventory(id)
);