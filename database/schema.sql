CREATE DATABASE IF NOT EXISTS smartbooking_solutions
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE smartbooking_solutions;

CREATE TABLE IF NOT EXISTS usuario (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  rol VARCHAR(10) NOT NULL DEFAULT 'USER',
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_usuario_email (email),
  CONSTRAINT chk_usuario_rol CHECK (rol IN ('ADMIN', 'USER'))
);

CREATE TABLE IF NOT EXISTS sala (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(120) NOT NULL,
  capacidad INT UNSIGNED NOT NULL,
  descripcion VARCHAR(255) NULL,
  estado VARCHAR(15) NOT NULL DEFAULT 'DISPONIBLE',
  creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_sala_nombre (nombre),
  CONSTRAINT chk_sala_capacidad CHECK (capacidad > 0),
  CONSTRAINT chk_sala_estado CHECK (estado IN ('DISPONIBLE', 'MANTENIMIENTO', 'INACTIVA'))
);

CREATE TABLE IF NOT EXISTS reserva (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  usuario_id INT UNSIGNED NOT NULL,
  sala_id INT UNSIGNED NOT NULL,
  fecha DATE NOT NULL,
  hora_inicio TIME NOT NULL,
  hora_fin TIME NOT NULL,
  estado VARCHAR(15) NOT NULL DEFAULT 'CONFIRMADA',
  motivo VARCHAR(200) NULL,
  creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  CONSTRAINT fk_reserva_usuario FOREIGN KEY (usuario_id)
    REFERENCES usuario (id) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_reserva_sala FOREIGN KEY (sala_id)
    REFERENCES sala (id) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT chk_reserva_estado CHECK (estado IN ('CONFIRMADA', 'CANCELADA', 'COMPLETADA')),
  CONSTRAINT chk_reserva_rango_horario CHECK (hora_fin > hora_inicio)
);

-- Datos iniciales: 1 sala única para el coworking y usuarios de prueba
INSERT INTO sala (nombre, capacidad, descripcion, estado)
VALUES ('Sala Principal Coworking', 16, 'Sala compartida inicial con Wi-Fi y proyectores', 'DISPONIBLE')
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);

INSERT INTO usuario (nombre, email, password_hash, rol, activo)
VALUES
  ('Administrador Sistema', 'admin@smartbooking.local', 'hash_pendiente_django', 'ADMIN', TRUE),
  ('Usuario Demo', 'usuario@smartbooking.local', 'hash_pendiente_django', 'USER', TRUE)
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);
