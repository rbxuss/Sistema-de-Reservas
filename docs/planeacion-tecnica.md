# Sistema de Reservas Online — Planeación Técnica

> Documento de arquitectura. Se define la construcción completa del sistema antes de programar. Stack elegido: **React + Node/Express + MySQL** (base de datos relacional).

---

## 3. Planeación técnica

### 3.1 Stack tecnológico

| Capa | Tecnología | Justificación |
|------|-----------|---------------|
| Frontend | React 19 + Vite + React Router + TailwindCSS | Ya existe en el repo, SPA rápida, ecosistema maduro |
| Backend | Node.js + Express 5 | Mismo lenguaje que el frontend, REST API limpia |
| Base de datos | MySQL (relacional) | Transaccional, ideal para pagos/reportes/stock. Coincide con `hotel_reservas.sql` |
| ORM/Query | Sequelize (opcional) | Migraciones y modelos tipados |
| Autenticación | JWT (access + refresh) con bcrypt | Sesiones sin estado, roles en el token |
| Validación | express-validator (backend) + hook propio (frontend) | Doble capa de validación |
| Documentación API | Swagger / OpenAPI | Contrato claro del backend |
| Hosting | Backend: Render/Railway/AWS EC2 · Frontend: Vercel/Netlify | Servicio escalable y económico |
| Base de datos alojada | Amazon RDS / Railway / Hosting compartido con MySQL | Alta disponibilidad y backups gestionados |
| Copias de seguridad | Automática diaria + retención 30 días + Snapshot semanal | Recuperación ante desastres |
| Almacenamiento archivos | S3 / Cloudinary (facturas, fotos, comprobantes) | Escalable y separado del backend |
| Monitorización | Logs estructurados + salud de endpoints `/health` | Detección temprana de fallos |

### 3.2 Estructura de carpetas (monorepo)

```
sistema-reservas/
├── client/                    # Frontend React
│   ├── src/
│   │   ├── components/        # UI reutilizable
│   │   ├── pages/             # Vistas por rol
│   │   ├── services/          # Llamadas a la API (axios)
│   │   ├── hooks/             # Lógica reutilizable
│   │   ├── context/           # Auth, tema, notificaciones
│   │   ├── utils/             # Formateo, helpers
│   │   └── assets/
│   └── vite.config.js
├── server/                    # Backend Node/Express
│   ├── src/
│   │   ├── config/            # DB, env, cors
│   │   ├── models/            # Modelos Sequelize
│   │   ├── controllers/       # Lógica por recurso
│   │   ├── routes/            # Definición de endpoints
│   │   ├── middlewares/       # Auth, roles, validación, errores
│   │   ├── services/          # Lógica de negocio
│   │   └── utils/             # JWT, bcrypt, respuestas
│   └── index.js
├── database/                  # Migraciones + seeders + SQL
├── docs/                      # Esta documentación
└── package.json
```

### 3.3 API REST — convenciones

- Base URL: `/api/v1`
- Respuesta uniforme:
```json
{ "ok": true, "data": {...}, "error": null }
{ "ok": false, "data": null, "error": { "code": 401, "message": "..." } }
```
- Recursos principales (uno por módulo):
  - `/auth` — login, refresh, recuperar contraseña
  - `/usuarios`, `/roles`
  - `/huespedes`
  - `/habitaciones`, `/tipos-habitacion`, `/tarifas`
  - `/reservas`
  - `/limpieza`
  - `/mantenimiento`
  - `/solicitudes`
  - `/consumos`, `/alimentos`
  - `/pagos`, `/facturas`
  - `/trabajadores`, `/turnos`
  - `/calidad`, `/inspecciones`
  - `/inventario`, `/movimientos-inventario`
  - `/notificaciones`
  - `/reportes`, `/estadisticas`
  - `/auditoria`
  - `/configuracion`

### 3.4 Autenticación y permisos

- Login con email + contraseña → devuelve **access token** (corta duración) y **refresh token**.
- Contraseñas con **bcrypt** (salt 10+).
- Middleware `authenticate` verifica el JWT.
- Middleware `authorize(roles)` restringe por rol.
- Permisos por **rol** (ver matriz en sección de roles).
- Sesión segura, HTTPS obligatorio, tokens no expuestos en logs.

### 3.5 Seguridad

- HTTPS en producción (TLS).
- Encriptación de contraseñas con bcrypt.
- Validación de entrada en backend (express-validator) — evita inyección SQL (Sequelize parametriza).
- Protección CSRF para endpoints de mutación (opcional con tokens).
- Rate limiting en login (evita fuerza bruta).
- Headers de seguridad (helmet).
- CORS restringido a orígenes permitidos.
- **Principio de menor privilegio**: cada rol solo accede a lo que necesita.
- Auditoría de acciones sensibles (ver módulo 19).

### 3.6 Copias de seguridad y recuperación

- Backup automático diario de MySQL (mysqldump) → almacenado 30 días.
- Snapshot semanal de la instancia.
- Restauración probada trimestralmente.
- Historial de versiones de código (git) permite rollback.
- Variables sensibles (JWT secret, DB password) en variables de entorno, jamás en el repo.

---

## 4. Diseño

### Mapa de navegación general

```
Acceso público (sin login)
├── Landing / Inicio (información del hotel, promociones)
├── Login
└── Registro de huésped

Panel autenticado (por rol)
├── /dashboard                     → Dashboard (resúmenes)
├── /habitaciones                  → Gestión de habitaciones
├── /reservas                      → Gestión de reservas
├── /huespedes                     → Gestión de huéspedes
├── /limpieza                      → Gestión de limpieza
├── /mantenimiento                 → Gestión de mantenimiento
├── /solicitudes                   → Gestión de solicitudes
├── /consumos                      → Alimentos y consumos
├── /pagos                         → Pagos y facturación
├── /trabajadores                  → Trabajadores y turnos
├── /calidad                       → Gestión de calidad
├── /inventario                    → Gestión de inventario
├── /reportes                      → Reportes y estadísticas
├── /auditoria                     → Historial y auditoría
└── /configuracion                 → Configuración del sistema
```

### Flujo de usuario (ejemplo principal: reserva)

```
1. Huésped solicita habitación → recepcionista consulta disponibilidad por fechas
2. Sistema valida conflicto de fechas/habitaciones
3. Se registra reserva (estado: pendiente o confirmada)
4. Se asigna habitación y tarifa
5. Check-in: se registra huésped, habitación pasa a "ocupada"
6. Durante estadía: consumos, solicitudes, limpieza
7. Check-out: se liquidan consumos y pagos, se genera factura
8. Habitación pasa a "en limpieza" → lista
```

### Diseño responsive

- Móvil: menú hamburguesa, tablas → tarjetas, formularios a una columna.
- Tablet: sidebar colapsable, grids de 2 columnas.
- PC: sidebar fijo, tabs de datos, panel de estadísticas.

> Se entrega wireframe textual por pantalla en documento aparte (`docs/wireframes.md`) antes del código.

---

## 5. Base de datos (MySQL)

### Principios

- Cada módulo se modela con su(s) tabla(s).
- Estados representados con `ENUM` o tablas de catálogo configurada.
- Todo registro relevante lleva `created_at`, `updated_at` y `deleted_at` (soft delete) para auditoría.
- Relaciones con claves foráneas e índices en campos de búsqueda (fechas, estado).

### Entidades principales (resumen)

- **usuarios** y **roles** (+ tabla puente permisos)
- **huespedes** (datos personales + historial de estadías)
- **habitaciones**, **tipos_habitacion**, **tarifas**
- **reservas** (+ detalle de fechas, estado, huésped, habitación)
- **limpieza** (asignaciones por habitación/personal y estados)
- **mantenimiento** (solicitudes, responsables, estados, observaciones)
- **solicitudes** (de huéspedes, responsables, resolución)
- **alimentos** y **consumos** (cargos a habitación/huésped)
- **pagos** y **facturas** (métodos, saldos, comprobantes)
- **trabajadores** y **turnos**
- **calidad** e **inspecciones** (estándares, incumplimientos, correctivas)
- **inventario** y **movimientos_inventario** (entradas/salidas, alertas)
- **notificaciones**
- **auditoria** (log de acciones por usuario)
- **configuracion** (datos del establecimiento, parámetros)

> El modelo completo con campos y relaciones se entrega en `docs/database-model.md` y como script SQL.

---

## 6. Plan de trabajo / cronograma

| Fase | Resultado | Entregable |
|------|-----------|-----------|
| Análisis | Requisitos definidos | Documento objetivo + funcionalidades (ya hecho) |
| Diseño | Wireframes y arquitectura | `docs/wireframes.md`, mapa navegación, flujos |
| Base de datos | Modelo y tablas | `database/schema.sql` + seeders de roles/catálogos |
| Backend núcleo | Auth + roles + usuarios | Login, JWT, middleware de permisos |
| Backend módulos | API completa | Endpoints de los 21 módulos |
| Frontend núcleo | Dashboard + layout por rol | Sidebar, rutas protegidas, home panel |
| Frontend módulos | Pantallas | Vistas CRUD de cada módulo |
| Integración | Sistema funcionando | Conexión frontend↔API↔BD |
| Reportes | Estadísticas y exportación | Reportes + Excel/PDF |
| Pruebas | Errores corregidos | Test unitario + de integración + UAT |
| Despliegue | Web publicada | Producción + HTTPS + backups |
| Mantenimiento | Mejoras y soporte | Iteración continua |

---

## 7. Notas de decisión

- **BD**: MySQL relacional por transacciones, reportes y consistencia de stock/pagos.
- **Orden de construcción**: primero **cimientos** (BD + backend + auth + roles), porque ningún módulo puede ser funcional sin esto.
- **Módulo piloto**: huéspedes + habitaciones + reservas (el núcleo hotelero), luego escalar a limpieza, mantenimiento, pagos, etc.
- **Frontend actual**: sirve como base de la landing pública; el panel admin real se construye a partir del esqueleto existente.
