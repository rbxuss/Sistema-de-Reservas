# Índice de Planeación — trazabilidad

Mapa que conecta los 21 módulos funcionales con el modelo de BD, los endpoints de API, las pantallas y los roles. Verifica que nada quede suelto.

| # | Módulo funcional | Tablas BD | Endpoint API | Pantalla | Rol principal |
|---|------------------|-----------|--------------|----------|---------------|
| 1 | Dashboard | (consultas agregadas) | GET /reportes/dashboard | Dashboard | Admin, Analista |
| 2 | Registro e inicio de sesión | `usuarios` | POST /auth/login, /auth/register, /auth/refresh | Login, Registro | Todos |
| 3 | Gestión de usuarios y roles | `usuarios`, `roles`, `permisos` | CRUD /usuarios, /roles | Usuarios | Admin |
| 4 | Gestión de huéspedes | `huespedes`, `historial_huespedes` | CRUD /huespedes | Huéspedes | Admin, Recepción |
| 5 | Gestión de habitaciones | `habitaciones`, `tipos_habitacion`, `tarifas` | CRUD /habitaciones, /tarifas | Habitaciones | Admin, Recepción |
| 6 | Gestión de reservas | `reservas`, `cancelaciones` | CRUD /reservas (+ disponibilidad) | Reservas | Admin, Recepción, Cliente |
| 7 | Gestión de limpieza | `limpieza_asignaciones`, `estados_limpieza_habitacion` | CRUD /limpieza | Limpieza | Limpieza, Admin |
| 8 | Gestión de mantenimiento | `solicitudes_mantenimiento` | CRUD /mantenimiento | Mantenimiento | Mantenimiento, Admin |
| 9 | Gestión de solicitudes | `solicitudes_huesped` | CRUD /solicitudes | Solicitudes | Recepción, todos |
| 10 | Alimentos y consumos | `alimentos_bebidas`, `consumos` | CRUD /consumos, /alimentos | Consumos | Cocina, Recepción |
| 11 | Pagos y facturación | `pagos`, `facturas`, `detalle_factura` | CRUD /pagos, /facturas | Pagos | Admin, Recepción |
| 12 | Trabajadores y turnos | `trabajadores`, `turnos`, `asignacion_turnos` | CRUD /trabajadores, /turnos | Trabajadores | Admin |
| 13 | Gestión de calidad | `estandares_calidad`, `inspecciones`, `acciones_correctivas` | CRUD /calidad | Calidad | Admin |
| 14 | Gestión de inventario | `productos_inventario`, `movimientos_inventario` | CRUD /inventario | Inventario | Admin, Cocina |
| 15 | Búsqueda, filtros y consultas | (query params en todos los listados) | query params | Todas las listas | Todos |
| 16 | Estados y seguimiento | (enums de estado en cada tabla) | filtros por estado | Todas | Todos |
| 17 | Notificaciones y alertas | `notificaciones` | GET/PUT /notificaciones | Topbar 🔔 | Todos |
| 18 | Reportes y estadísticas | (agregaciones sobre tablas) | GET /reportes/* | Reportes | Admin, Analista |
| 19 | Historial y auditoría | `auditoria` | GET /auditoria | Auditoría | Admin, Analista |
| 20 | Exportación | (derivado de reportes) | GET /reportes/*/exportar | Reportes | Admin, Analista |
| 21 | Configuración | `configuracion` | GET/PUT /configuracion | Configuración | Admin |

## Cobertura de actores

| Actor | Módulos accesibles | Permiso base |
|-------|--------------------|--------------|
| Cliente | 2, 4 (propio), 6 (propias), 9 (crear), 11 (pagar) | Portal web |
| Desarrollador | Todos (despliegue y mantenimiento técnico) | Acceso repo/hosting |
| Limpieza | 7, 9 (asignadas), 17 | Tareas asignadas |
| Mantenimiento | 8, 9 (asignadas) | Tareas asignadas |
| Cocina | 10, 14 (cocina), 9 (asignadas) | Área cocina |
| Administrador | Todos | Total |
| Trabajador (genérico) | Según cargo + 17 | Acotado |
| Analista | 1, 18, 19, 20 (solo lectura) | Solo lectura |

## Checklist de construcción (guion)

- [ ] Establecer supuestos en `config` (BD, JWT, CORS)
- [ ] Crear `database/schema.sql` completo + seeders (roles, estados, tarifas)
- [ ] Backend: middleware auth + roles → CRUD del módulo piloto (huéspedes, habitaciones, reservas)
- [ ] Frontend: layout del panel + rutas protegidas por rol → primeros módulos CRUD
- [ ] Integrar módulos restantes siguiendo el orden del cronograma
- [ ] Reportes/exportación → pruebas → despliegue

## Decisiones pendientes de confirmar

1. ¿El huésped reserva pagando online o solo presenta reserva y paga en recepción? (afecta `pagos.estado` y flujos)
2. ¿Estado inicial de una reserva web: `pendiente` o `confirmada`?
3. ¿Moneda principal (COP/USD) e impuesto para `facturas`? (está en `configuracion`)
4. ¿El cliente necesita cuenta antes de reservar o se permite crear en el paso 3 del wizard?
5. ¿Exportación necesita PDF además de Excel desde el inicio?