# 🛏️ *Sistema de Reservas Online (React + Vite + Node.js)*

Este proyecto consiste en el desarrollo de un sistema de reservas online enfocado en negocios como hoteles, hostales, consultorios o servicios que requieren agendar reservas o citas a través de internet. El sistema está dividido en dos partes: **frontend con React** y **backend con Node.js + Express**, comunicándose mediante una API REST.

---

## 🎯 Objetivo

Construir una aplicación web moderna, modular y funcional, que permita gestionar reservas, habitaciones y clientes.  

---

## 🧩 Características del sistema

- 📅 **Reservas**: Crear, listar y cancelar reservas.
- 🛏️ **Habitaciones**: Crear, editar, eliminar y visualizar estado de habitaciones.
- 👤 **Clientes**: Registro y consulta de historial de huéspedes.
- 💰 **Pagos (opcional)**: Registrar pagos y consultar totales.
- 🌐 **API RESTful** con Node.js + SPA en React + diseño responsivo.

---

## 🛠️ Tecnologías utilizadas

| Tecnología       | Rol                                 |
|------------------|--------------------------------------|
| React            | Interfaz de usuario (frontend)       |
| Vite             | Entorno de desarrollo rápido         |
| React Router     | Navegación entre páginas             |
| Node.js          | Entorno backend                      |
| Express          | API REST backend                     |
| MongoDB / MySQL  | Base de datos (a elección)           |
| Axios / Fetch    | Comunicación HTTP                    |

---

## 📁 Estructura del proyecto

```
sistema-reservas/
├── src/                     # Frontend (React + Vite)
│   ├── components/          # Componentes reutilizables
│   ├── pages/               # Páginas del sistema
│   └── ...
├── backend/                 # API REST (Node.js + Express)
│   ├── config/              # Variables de entorno y pool de MySQL
│   ├── models/              # Metadatos de las entidades
│   ├── repositories/        # Acceso a MySQL (consultas SQL)
│   ├── services/            # Validaciones y reglas de negocio
│   ├── controllers/         # Capa HTTP
│   ├── middleware/          # Manejo de errores y 404
│   ├── routes/              # Definición de endpoints
│   ├── utils/               # Utilidades compartidas
│   ├── index.js             # Punto de entrada del servidor
│   └── README.md            # Documentación de la API
├── docs/                    # Documentación adicional
├── hotel_reservas.sql       # Esquema de la base de datos
├── vite.config.js           # Configuración de Vite y proxy /api
├── package.json             # Configuración general del proyecto
└── README.md                # Documentación del sistema
```

Arquitectura del backend por capas:

```
routes → controllers → services → repositories → models → MySQL
```

---

## ⚙️ Instalación

1. Clona el repositorio:

```bash
git clone https://github.com/tuusuario/sistema-reservas.git
cd sistema-reservas
```

2. Instala dependencias del backend:

```bash
cd server
npm install
```
---
3. Instala dependencias del frontend:

```bash
cd ../client
npm install
```
---

---

## 🔌 API REST (Node.js + Express + MySQL)

El backend de la API está en `backend/` y gestiona la base de datos definida en
`hotel_reservas.sql` (usuarios, habitaciones, reservas, pagos y servicios adicionales).

```bash
# 1. Crear backend/.env a partir del ejemplo y configurar MySQL
Copy-Item backend\.env.example backend\.env

# 2. Arrancar la API (http://localhost:3001/api)
npm run server

# 3. En otra terminal, arrancar el frontend
npm run dev
```

El frontend consume `/api/...` mediante el proxy configurado en `vite.config.js`.
La documentación completa de endpoints está en [`backend/README.md`](backend/README.md).

---

//================construccion del proyecto===================//
```
https://www.figma.com/design/MyTJq6mhkli0nJTazmtlKE/Desarrollo_de_un_Sistema_de_Reservas_Online?t=HMOqd1HZia3I1ZbR-1
```
