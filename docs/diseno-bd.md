# Diseño de Base de Datos - SmartBooking Solutions

## Entidades Principales
- **usuario**: `id` (PK), `nombre`, `email` (UNIQUE), `password_hash`, `rol` (`ADMIN` | `USER`), `activo`, `creado_en`.
- **sala**: `id` (PK), `nombre` (UNIQUE), `capacidad` (> 0), `descripcion`, `estado` (`DISPONIBLE` | `MANTENIMIENTO` | `INACTIVA`), `creado_en`.
- **reserva**: `id` (PK), `usuario_id` (FK -> `usuario.id`), `sala_id` (FK -> `sala.id`), `fecha`, `hora_inicio`, `hora_fin`, `estado` (`CONFIRMADA` | `CANCELADA` | `COMPLETADA`), `motivo`, `creado_en`.

## Reglas de Negocio Clave
- **Control de roles**: `ADMIN` gestiona salas y reservas generales; `USER` consulta disponibilidad y administra sus propias reservas.
- **Rango horario válido**: `hora_fin > hora_inicio` en la misma `fecha`.
- **Anti-solapamiento temporal**: para una misma `sala_id` y `fecha` (sobre reservas activas/confirmadas), no puede registrarse un intervalo `[nueva_inicio, nueva_fin]` que cruce con `[existente_inicio, existente_fin]`. La condición de solapamiento es `nueva_inicio < existente_fin` AND `nueva_fin > existente_inicio`.
