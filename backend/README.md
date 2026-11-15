# API REST — Sistema de Reservas Online

Backend en **Node.js + Express + MySQL** para gestionar la base de datos `hotel_reservas`.

El frontend (React + Vite) puede consumir la API mediante el proxy de desarrollo `/api`
configurado en `vite.config.js`.

## Requisitos

- Node.js 20 o superior (probado con Node 24).
- MySQL 8 (o MariaDB compatible).
- Dependencias ya incluidas en el `package.json` raíz: `express`, `cors`, `mysql2`.

## Puesta en marcha

### 1. Crear la base de datos e importar el esquema

```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS hotel_reservas CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

PowerShell (la redirección `<` no funciona directamente):

```powershell
Get-Content hotel_reservas.sql | mysql -u root -p hotel_reservas
```

CMD:

```bat
mysql -u root -p hotel_reservas < hotel_reservas.sql
```

### 2. Configurar variables de entorno

```powershell
Copy-Item backend\.env.example backend\.env
```

Edita `backend/.env` con tus credenciales:

```env
PORT=3001
CORS_ORIGIN=http://localhost:5173
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=hotel_reservas
```

### 3. Arrancar el servidor

```bash
npm run server
```

Modo desarrollo con recarga automática:

```bash
npm run server:dev
```

La API queda disponible en `http://localhost:3001/api`.

### 4. Arrancar el frontend

```bash
npm run dev
```

Las peticiones a `/api/...` desde React se reenvían automáticamente a
`http://localhost:3001`.

## Convenciones

- Respuestas correctas: `{ "data": ... }`, `{ "mensaje": "...", "data": ... }`.
- Errores: `{ "error": "mensaje", "details": ... }` con el código HTTP correspondiente.
- Fechas: `YYYY-MM-DD`.
- Listados paginados con `?page=1&limit=20` (máximo `limit=100`):

```json
{
  "data": [],
  "paginacion": {
    "pagina": 1,
    "limite": 20,
    "total": 0,
    "total_paginas": 0
  }
}
```

- Filtros de búsqueda: `?search=texto`.
- Los importes se manejan como números decimales.

## Endpoints

### Salud

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api` | Información general de la API |
| GET | `/api/health` | Estado del servidor y de MySQL |

### Usuarios

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/usuarios` | Listar (`rol`, `search`, `page`, `limit`) |
| GET | `/api/usuarios/:id` | Obtener por ID |
| POST | `/api/usuarios` | Crear usuario |
| POST | `/api/usuarios/registro` | Registro público (fuerza rol `cliente`) |
| POST | `/api/usuarios/login` | Validar email y contraseña |
| PUT / PATCH | `/api/usuarios/:id` | Actualizar usuario |
| DELETE | `/api/usuarios/:id` | Eliminar usuario |

Cuerpo para crear/registrar:

```json
{
  "nombre": "Juan",
  "apellido": "Pérez",
  "email": "juan@correo.com",
  "telefono": "+57 300 123 4567",
  "contrasena": "Secreta123"
}
```

La contraseña se almacena con `scrypt` (Node.js `crypto`), nunca en texto plano.

### Habitaciones

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/habitaciones` | Listar (`tipo`, `estado`, `capacidad_min`, `search`) |
| GET | `/api/habitaciones/disponibles` | Disponibles entre fechas |
| GET | `/api/habitaciones/:id` | Obtener por ID |
| POST | `/api/habitaciones` | Crear |
| PUT / PATCH | `/api/habitaciones/:id` | Actualizar |
| PATCH | `/api/habitaciones/:id/estado` | Cambiar solo el estado |
| DELETE | `/api/habitaciones/:id` | Eliminar |

Disponibilidad:

```http
GET /api/habitaciones/disponibles?fecha_inicio=2026-06-10&fecha_fin=2026-06-14&capacidad_min=2
```

Cuerpo para crear:

```json
{
  "numero_habitacion": "101",
  "tipo": "doble",
  "descripcion": "Habitación con vista al mar",
  "precio_noche": 120.5,
  "estado": "disponible",
  "capacidad": 2
}
```

Valores permitidos:

- `tipo`: `individual`, `doble`, `suite`, `familiar`
- `estado`: `disponible`, `ocupada`, `mantenimiento`

### Reservas

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/reservas` | Listar (`estado`, `id_usuario`, `id_habitacion`, `desde`, `hasta`, `search`) |
| GET | `/api/reservas/:id` | Detalle con servicios, pagos y totales |
| POST | `/api/reservas` | Crear (valida disponibilidad) |
| PUT / PATCH | `/api/reservas/:id` | Actualizar |
| PATCH | `/api/reservas/:id/estado` | Cambiar estado |
| DELETE | `/api/reservas/:id` | Eliminar |
| DELETE | `/api/reservas/:id?force=true` | Eliminar junto con pagos y servicios |
| GET | `/api/reservas/:id/servicios` | Servicios asociados |
| POST | `/api/reservas/:id/servicios` | Agregar servicio |
| DELETE | `/api/reservas/:id/servicios/:idServicio` | Quitar servicio |

Cuerpo para crear (los servicios son opcionales):

```json
{
  "id_usuario": 1,
  "id_habitacion": 2,
  "fecha_inicio": "2026-06-10",
  "fecha_fin": "2026-06-14",
  "estado": "pendiente",
  "servicios": [
    { "id_servicio": 1, "cantidad": 2 }
  ]
}
```

Estados: `pendiente`, `confirmada`, `cancelada`, `finalizada`.

La API rechaza con `409` las reservas que se solapen con otra reserva
`pendiente` o `confirmada` de la misma habitación.

### Pagos

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/pagos` | Listar (`estado`, `metodo_pago`, `id_reserva`) |
| GET | `/api/pagos/resumen` | Totales agrupados por estado |
| GET | `/api/pagos/:id` | Obtener por ID |
| POST | `/api/pagos` | Registrar pago |
| PUT / PATCH | `/api/pagos/:id` | Actualizar |
| PATCH | `/api/pagos/:id/estado` | Cambiar estado |
| DELETE | `/api/pagos/:id` | Eliminar |

```json
{
  "id_reserva": 1,
  "monto": 250.0,
  "metodo_pago": "tarjeta",
  "estado": "pagado"
}
```

Valores permitidos:

- `metodo_pago`: `tarjeta`, `efectivo`, `transferencia`
- `estado`: `pendiente`, `pagado`, `fallido`

### Servicios adicionales

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/servicios` | Listar (`search`) |
| GET | `/api/servicios/:id` | Obtener por ID |
| POST | `/api/servicios` | Crear |
| PUT / PATCH | `/api/servicios/:id` | Actualizar |
| DELETE | `/api/servicios/:id` | Eliminar |

```json
{
  "nombre_servicio": "Desayuno buffet",
  "descripcion": "Desayuno para una persona",
  "precio": 15.0
}
```

### Dashboard

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/dashboard` | Totales de usuarios, habitaciones, reservas, pagos y próximas reservas |

## Ejemplos rápidos

PowerShell usa `curl.exe` para evitar el alias de `Invoke-WebRequest`:

```powershell
# Estado de la API
curl.exe http://localhost:3001/api/health

# Listar usuarios
curl.exe "http://localhost:3001/api/usuarios?page=1&limit=10"

# Consultar disponibilidad
curl.exe "http://localhost:3001/api/habitaciones/disponibles?fecha_inicio=2026-06-10&fecha_fin=2026-06-14"
```

Para enviar JSON desde PowerShell es más cómodo `Invoke-RestMethod`:

```powershell
$body = @{
  numero_habitacion = "101"
  tipo              = "doble"
  precio_noche      = 120
  capacidad         = 2
} | ConvertTo-Json

Invoke-RestMethod -Uri http://localhost:3001/api/habitaciones `
  -Method Post `
  -ContentType "application/json" `
  -Body $body
```

Con `curl.exe` (CMD o Bash):

```bash
curl -X POST http://localhost:3001/api/habitaciones \
  -H "Content-Type: application/json" \
  -d '{"numero_habitacion":"101","tipo":"doble","precio_noche":120,"capacidad":2}'
```

## Estructura

El backend sigue una arquitectura por capas. Cada petición recorre:

```
routes → controllers → services → repositories → models → MySQL
```

| Capa | Responsabilidad |
|---|---|
| `routes` | Define los endpoints y asocia cada ruta con un controlador. |
| `controllers` | Recibe la petición HTTP, llama al servicio y devuelve la respuesta. No contiene SQL ni reglas de negocio. |
| `services` | Valida los datos, aplica reglas de negocio y coordina uno o varios repositorios. Lanza `HttpError`. |
| `repositories` | Único lugar donde se ejecuta SQL sobre MySQL. Devuelve filas o resultados. |
| `models` | Metadatos de cada entidad: tabla, clave primaria, enums, campos actualizables y valores por defecto. |
| `config` | Carga de variables de entorno y pool de conexiones MySQL. |
| `middleware` | Manejo centralizado de errores y rutas no encontradas. |
| `utils` | Utilidades compartidas: `asyncHandler`, `HttpError`, hash de contraseñas y validaciones. |

```
backend/
├── index.js                    # Arranque de Express
├── config/
│   ├── env.js                  # Carga de variables de entorno
│   └── db.js                   # Pool de conexiones MySQL
├── models/                     # Metadatos de las entidades
│   ├── usuario.model.js
│   ├── habitacion.model.js
│   ├── reserva.model.js
│   ├── pago.model.js
│   └── servicio.model.js
├── repositories/               # Acceso a MySQL (SQL)
│   ├── usuarios.repository.js
│   ├── habitaciones.repository.js
│   ├── reservas.repository.js
│   ├── pagos.repository.js
│   ├── servicios.repository.js
│   └── dashboard.repository.js
├── services/                   # Validaciones y reglas de negocio
│   ├── usuarios.service.js
│   ├── habitaciones.service.js
│   ├── reservas.service.js
│   ├── pagos.service.js
│   ├── servicios.service.js
│   └── dashboard.service.js
├── controllers/                # Capa HTTP (sin SQL)
│   ├── usuarios.controller.js
│   ├── habitaciones.controller.js
│   ├── reservas.controller.js
│   ├── pagos.controller.js
│   ├── servicios.controller.js
│   └── dashboard.controller.js
├── middleware/
│   ├── errorHandler.js         # Manejo centralizado de errores
│   └── notFound.js             # Rutas no encontradas
├── routes/                     # Definición de endpoints
│   ├── index.js
│   ├── usuarios.routes.js
│   ├── habitaciones.routes.js
│   ├── reservas.routes.js
│   ├── pagos.routes.js
│   ├── servicios.routes.js
│   └── dashboard.routes.js
├── utils/
│   ├── asyncHandler.js
│   ├── httpError.js
│   ├── password.js             # Hash scrypt
│   └── validate.js             # Validaciones y paginación
├── .env.example
└── README.md
```

### Ejemplo de flujo

Para `POST /api/reservas`:

1. `routes/reservas.routes.js` dirige la petición a `crear` del controlador.
2. `controllers/reservas.controller.js` llama a `reservasService.crear`.
3. `services/reservas.service.js` valida fechas, comprueba usuario, habitación y
   solapamientos, y llama a los repositorios.
4. `repositories/reservas.repository.js` ejecuta las consultas `INSERT`/`SELECT`
   dentro de una transacción.
5. El controlador responde con `201` y `{ mensaje, data }`.

## Notas

- Los archivos `Conexion.php`, `registrar.php` y el antiguo `backend/index.js`
  (que contenía un componente React) corresponden a una etapa anterior basada en
  Supabase/PHP. La API actual usa MySQL y no depende de ellos.
- Si migras usuarios desde el backend PHP, sus contraseñas estarán cifradas con
  `password_hash` (bcrypt) y no podrán validarse con `scrypt`. Es necesario que
  restablezcan la contraseña o rehashearlas al importarlas.
- `POST /api/usuarios/login` valida credenciales y devuelve los datos del usuario,
  pero **todavía no emite JWT**. La autenticación con sesiones/tokens está descrita
  en `docs/p01-autenticacion.md` como siguiente fase.
- No se ha añadido autorización por roles a los endpoints; actualmente cualquier
  cliente que alcance la API puede gestionar los recursos. Antes de desplegar en
  producción conviene proteger las rutas de administración.
