-- SHG_DB   --  INFRAESTRUCTURA, REDES Y CIBERSEGURIDAD *** --
-- Active: 1780286655624@@127.0.0.1@3306
CREATE DATABASE IF NOT EXISTS shg_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE shg_db;

CREATE TABLE IF NOT EXISTS servicios (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  slug VARCHAR(140) NOT NULL UNIQUE,
  descripcion TEXT NOT NULL,
  categoria VARCHAR(80) NULL,
  imagen VARCHAR(255) NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_actualizacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS solicitudes (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  servicio_id INT UNSIGNED NOT NULL,
  nombre_empresa VARCHAR(150) NOT NULL,
  correo VARCHAR(180) NOT NULL,
  telefono VARCHAR(30) NULL,
  detalle TEXT NOT NULL,
  estado ENUM('nueva','en_revision','atendida','cerrada') NOT NULL DEFAULT 'nueva',
  fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_actualizacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_solicitud_servicio FOREIGN KEY (servicio_id)
    REFERENCES servicios(id) ON UPDATE CASCADE ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS usuarios (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  correo VARCHAR(180) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  rol ENUM('administrador') NOT NULL DEFAULT 'administrador',
  fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT IGNORE INTO servicios (nombre, slug, descripcion, categoria, imagen) VALUES
('Cableado Estructurado','cableado-estructurado','Diseño e instalación de redes de cobre en categorías Cat6, Cat6A y superiores.','Redes','imagenes/servicios/cabled_estruc-img.jpg'),
('Fibra Óptica','fibra-optica','Fusión y tendido de enlaces troncales de fibra óptica monomodo y multimodo.','Conectividad','imagenes/hero_fibra.png'),
('Infraestructura','infraestructura','Montaje y ordenamiento de gabinetes, racks y canalizaciones.','Infraestructura','imagenes/servicios/infraestructura-img.jpg'),
('Redes Inalámbricas Wi-Fi','redes-inalambricas-wifi','Estudios de cobertura e implementación de puntos de acceso empresariales.','Redes','imagenes/servicios/redes_inalambricas-img.jpg'),
('Seguridad Electrónica','seguridad-electronica','Integración de CCTV y sistemas de control de acceso.','Seguridad','imagenes/servicios/seguirdad_electronica-img.jpg'),
('Mantenimiento Técnico e instalación de un cuarto de equipos','mantenimiento-tecnico','Planes correctivos y preventivos, auditoría y certificación de redes.','Soporte','imagenes/servicios/manten_peinado cables-img.jpg');



