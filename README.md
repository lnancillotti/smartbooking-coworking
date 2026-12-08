# SmartBooking Solutions

Aplicación web para gestionar reservas de espacios de coworking evitando que se pisen los horarios, desarrollada como proyecto integrador de la **Tecnicatura Superior en Desarrollo Web y Aplicaciones Digitales (ISPC)**.

## ¿De qué se trata?

El sistema permite organizar el uso de una sala de coworking de forma simple y ordenada:
* Los usuarios pueden registrarse o iniciar sesión, consultar qué horarios ya están ocupados en una fecha y crear o cancelar sus reservas.
* El backend valida que la hora de fin sea mayor que la hora de inicio y bloquea reservas confirmadas que se superpongan en la misma sala y fecha.
* El rol `ADMIN` puede ver todas las reservas, cancelar cualquiera y administrar usuarios y roles, mientras que el rol `USER` ve y gestiona solo sus propias reservas.

## Tecnologías utilizadas

* **Backend:** Python 3.13+, Django 5.2+, Django REST Framework (`TokenAuthentication` y permisos por rol).
* **Base de datos:** MySQL 8.0 (`smartbooking_solutions`).
* **Frontend:** Angular 19+ (SPA con formularios reactivos, servicios HTTP, rutas y guards).
* **Control de versiones:** Git y GitHub (`main`, `develop` y ramas `feature/*`).

## Estructura del repositorio

* `backend/`: proyecto Django (`config`, `usuarios` y `reservas`).
* `frontend/smartbooking-app/`: aplicación web en Angular.
* `database/`: script SQL de referencia (`schema.sql`).
* `docs/`: documentación y diagramas del proyecto.

## Cómo instalar y probar en tu computadora

### 1. Clonar el repositorio

```bash
git clone https://github.com/lnancillotti/smartbooking-coworking.git
cd smartbooking-coworking

### 2. Preparar la base de datos en MySQL
Asegurate de tener el servidor de MySQL encendido y creá la base de datos smartbooking_solutions (podés guiarte con database/schema.sql). Revisá en backend/config/settings.py que el usuario, la contraseña y el puerto (3306) coincidan con tu instalación local de MySQL.

### 3.Levantar el backend 
Entrá a la carpeta backend, creá y activá un entorno virtual, instalá las dependencias
cd backend
python -m venv venv

Para activar el entorno virtual segun tu sistema
Windows PowerShell
.\venv\Scripts\Activate.ps1
Linux / macOS:
source venv/bin/activate

Luego instalá paquetes, aplicá migraciones y levantá el servidor:
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
(El backend queda corriendo en http://127.0.0.1:8000/)

### 4. Levantar el frontend
En otra terminal, entrá a la carpeta de Angular, instalá las dependencias y levantá la app
cd frontend/smartbooking-app
npm install
ng serve
Después abrí http://localhost:4200/ en el navegador.

Usuarios de prueba
Administrador (ADMIN): usuario admin / contraseña admin1234

Usuario común (USER): usuario usuario_demo / contraseña usuario1234

Documentación y diagramas
En la Wiki del repositorio en GitHub y en la carpeta docs/ están los diagramas de base de datos y clases del proyecto.