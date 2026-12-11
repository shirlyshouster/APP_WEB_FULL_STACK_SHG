# SHG Full-Stack — Guía de instalación y ejecución

Proyecto web full-stack de SHG (frontend en HTML/CSS/JS, backend en Node.js + Express y base de datos en MySQL).

## 1. Qué tiene el proyecto

- Páginas del sitio: Inicio, Nosotros, Servicios, Proyectos, Contacto y Términos.
- Carga de servicios desde la API y envío de solicitudes desde el formulario de contacto hacia MySQL.
- API REST con Node.js y Express para manejar servicios y solicitudes  - con login de administrador usando JWT .
- Panel `admin.html` para revisar solicitudes y cambiar su estado.
- Pruebas con Postman y Jest.

## 2. Programas Instalados

1. Visual Studio Code.
2. Node.js LTS (viene con `npm`): [https://nodejs.org/](https://nodejs.org/)
3. MySQL Server y MySQL Workbench: [https://dev.mysql.com/downloads/](https://dev.mysql.com/downloads/)
4. Extensión Live Server en VS Code.
5. Postman: [https://www.postman.com/downloads/](https://www.postman.com/downloads/)

## 3. Cómo abrir el proyecto

1. Descomprimir el archivo ZIP.
2. En VS Code ve a **Archivo > Abrir carpeta** y abre `APP WEB FULL STACK - SHG`.
3. Abre una terminal desde **Terminal > Nueva terminal**.

## 4. Preparar la base de datos D.B

1. primero se asegura de que el servicio de MySQL esté encendido.
2. Se entra a MySQL Workbench con mi conexión local.
3. Se abre `backend/database/schema.sql` y se ejecuta de forma grl con el rayo
4. Revisar que la D.B. estè creada `shg_db` y las tablas `servicios`, `solicitudes` y `usuarios`.

## 5. Configurar el backend

En VS Code, entrar a `backend` se instala las dependencias:

```bash

cd backend

npm install

## 6
//   Se deja un marcador por buena práctica En package json



## Arquitectura y Aseguramiento de Calidad (QA)
* **Arquitectura Cliente-Servidor:** Comunicación vía API RESTful sobre protocolo HTTP con autenticación mediante tokens JWT (`Bearer Token`) y persistencia relacional en **MySQL**.
* **Suite de Pruebas Automatizadas:** Validación integral de 9 endpoints CRUD (`GET`, `POST`, `PUT`, `DELETE`) y manejo de errores (`400`, `401`) en **Postman** (`backend/postman/SHG_API.postman_collection.json`), junto con pruebas unitarias en **Jest** (`backend/tests/validaciones.test.js`).
