# SmartBooking Solutions

Sistema web para la gestión de reservas de un espacio de coworking (etapa inicial con sala principal, gestión de usuarios con roles `ADMIN` y `USER`, y control de disponibilidad sin solapamiento horario).

## Tecnologías Utilizadas
- **Backend:** Python 3.13.6, Django, Django REST Framework
- **Base de Datos:** MySQL 8.0 (`smartbooking_solutions`)
- **Frontend:** Angular (Node.js v24.14.1)
- **Control de Versiones y Gestión:** Git, GitHub (`main` y `develop` / `feature/*`), GitHub Issues, Milestones, Projects (Kanban) y Wiki

## Estructura del Proyecto
- `database/schema.sql`: Script de creación de base de datos, tablas, restricciones y datos iniciales.
- `docs/diseno-bd.md`: Documento de diseño de base de datos y reglas de negocio.
- `docs/diagramas/`: Diagramas exportados (DER, Modelo Relacional y Diagrama de Clases).
- `backend/`: API REST con Django y Django REST Framework.
- `frontend/`: Aplicación SPA en Angular.

## Instalación y Puesta en Marcha (En desarrollo)
1. Ejecutar `database/schema.sql` en MySQL 8.0 para crear la base `smartbooking_solutions` y los datos base.
2. Configurar el entorno virtual de Python y las dependencias del backend en `backend/`.
3. Instalar dependencias y levantar el servidor de desarrollo de Angular en `frontend/`.