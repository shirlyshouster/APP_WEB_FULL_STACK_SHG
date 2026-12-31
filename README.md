# SHG Full-Stack — Guía de instalación y ejecución

Plataforma web full-stack para **SHG – Infraestructura, Redes y Ciberseguridad**. Integra un portal comercial público (HTML5, CSS3, Bootstrap 5 y JavaScript ES6), un panel administrativo reactivo en Vue.js 3, una API REST en Node.js + Express con MySQL y el módulo operativo **SmartField 5.0** en Python con SQLite.

## 1. Qué tiene el proyecto

### Arquitectura y módulos

- **Portal comercial:** `Frontend/index.html`, `nosotros.html`, `servicios.html`, `proyectos.html`, `contacto.html` y `terminos.html`.
- **Panel administrativo (Vue.js 3):** `Frontend/admin-vue.html` con autenticación JWT (`Authorization: Bearer <token>`) y CRUD de servicios y solicitudes.
- **Backend principal:** Node.js + Express (`http://localhost:3000/api`) conectado a MySQL (`shg_db`) mediante `mysql2`, con rutas protegidas con `Authorization: Bearer <token>` y contraseñas cifradas con `bcryptjs`.
- **Módulo operativo inteligente (SmartField 5.0):** `Frontend/shg-smartfield/` con servicio Python (`http://127.0.0.1:8000`) y persistencia en SQLite (`shg_smartfield.db`).
- **Aseguramiento de calidad (QA):** Colección de Postman (`backend/postman/SHG_API.postman_collection.json`) con **11 peticiones y 22 aserciones**, además de **4 pruebas unitarias en Jest** (`backend/tests/validaciones.test.js`).

## 2. Programas requeridos

1. Visual Studio Code.
2. Node.js LTS (incluye `npm`): [https://nodejs.org/](https://nodejs.org/)
3. MySQL Server y MySQL Workbench: [https://dev.mysql.com/downloads/](https://dev.mysql.com/downloads/)
4. Extensión Live Server en Visual Studio Code.
5. Python 3.x con soporte para entorno virtual (`venv`).
6. Postman: [https://www.postman.com/downloads/](https://www.postman.com/downloads/)

## 3. Cómo abrir el proyecto

1. Clona o descomprime el repositorio `APP_WEB_FULL_STACK_SHG`.
2. En Visual Studio Code ve a **Archivo > Abrir carpeta** y selecciona la raíz del proyecto.
3. Abre una terminal integrada desde **Terminal > Nueva terminal**.

## 4. Preparar la base de datos MySQL

1. Verifica que el servicio de MySQL esté encendido en tu equipo.
2. Abre MySQL Workbench e ingresa con tu conexión local.
3. Abre el archivo `backend/database/schema.sql` y ejecútalo completo.
4. Confirma que se haya creado la base de datos `shg_db` con las tablas `servicios`, `solicitudes` y `usuarios`.

## 5. Instalación y ejecución por módulo

### A. Backend principal (Node.js + Express)

```bash
cd backend
npm install
copy .env.example .env
# Configura DB_HOST, DB_USER, DB_PASSWORD, DB_NAME y JWT_SECRET en .env
npm run dev
```

El servidor quedará escuchando en `http://localhost:3000`.

### B. Módulo operativo SmartField 5.0 (Python + SQLite)

Abre una segunda terminal en Visual Studio Code desde la raíz del proyecto y ejecuta:

```bash
cd Frontend/shg-smartfield
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

El servicio operativo quedará disponible en `http://127.0.0.1:8000` (documentación interactiva en `http://127.0.0.1:8000/docs`).

### C. Frontend (Portal web y Panel Vue.js 3)

1. Con la extensión Live Server activa en Visual Studio Code, abre `Frontend/index.html`.
2. Haz clic derecho y selecciona **Open with Live Server**.
3. El portal se abrirá en `http://127.0.0.1:5500/Frontend/index.html`.
4. Para ingresar al panel administrativo, abre `http://127.0.0.1:5500/Frontend/admin-vue.html`.

## 6. Comandos de validación y pruebas (QA)

### Pruebas unitarias con Jest

En la terminal, dentro de la carpeta `backend`:

```bash
npm test
```

Valida las **4 pruebas unitarias** de reglas de negocio (`validaciones.test.js`): aceptación de correo válido, rechazo de correo inválido, estados permitidos (`nueva`, `en_revision`, `atendida`, `cerrada`) y longitud mínima de detalle (10 caracteres).

### Pruebas de API REST con Postman

1. Importa la colección ubicada en `backend/postman/SHG_API.postman_collection.json`.
2. Configura la variable `{{baseUrl}}` con el valor `http://localhost:3000`.
3. Ejecuta el **Collection Runner** para validar las **11 peticiones CRUD y de seguridad** con **22 aserciones (`pm.test`)** sobre códigos HTTP (`200`, `201`, `204`, `400`, `401`, `404` y `500`).

### Verificación rápida de servidores

- **Estado API Node.js + MySQL:** `http://localhost:3000/api/health`
- **Catálogo de servicios:** `http://localhost:3000/api/servicios`
- **Documentación SmartField (Python):** `http://127.0.0.1:8000/docs`

## 7. Ecosistema tecnológico y seguridad

- **Frontend:** HTML5, CSS3, Bootstrap 5, JavaScript ES6 y **Vue.js 3** (arquitectura modular por componentes y servicios sin recarga de página).
- **Backend y seguridad:** **Node.js + Express.js** estructurado por rutas, controladores y middlewares; las rutas administrativas están protegidas con `Authorization: Bearer <token>` mediante JWT y contraseñas cifradas con `bcryptjs`.
- **Persistencia dual:** **MySQL (`mysql2`)** mediante consultas SQL parametrizadas y **SQLite (`shg_smartfield.db`)** para el control operativo en campo.
- **Protección de credenciales:** Variables sensibles gestionadas en `.env` y excluidas del repositorio mediante `.gitignore` (`**/.env`).

## 8. Trazabilidad ágil y enlaces del proyecto

- **Repositorio GitHub:** [https://github.com/shirlyshouster/APP_WEB_FULL_STACK_SHG](https://github.com/shirlyshouster/APP_WEB_FULL_STACK_SHG)
- **Tablero Jira (Smart Commits `SHG-1` a `SHG-5`):** [https://shirleyshouster16.atlassian.net/jira/software/projects/SHG/boards/1](https://shirleyshouster16.atlassian.net/jira/software/projects/SHG/boards/1)
- **Video de sustentación (YouTube):** Agregar enlace del video.

- validación de pruebas como ejem
