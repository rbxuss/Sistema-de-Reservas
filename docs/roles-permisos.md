# Matriz de Roles y Permisos

Roles definidos a partir de los actores del sistema:

| Rol | Descripción |
|-----|-------------|
| **Administrador** | Acceso total, configuración, usuarios, auditoría |
| **Recepción** | Reservas, huéspedes, check-in/out, pagos, asignación |
| **Limpieza** | Tareas de limpieza y estados de habitaciones |
| **Mantenimiento** | Solicitudes de mantenimiento y su resolución |
| **Cocina** | Alimentos, bebidas, consumos e inventario de cocina |
| **Analista** | Consulta de reportes y estadísticas (solo lectura) |
| **Cliente / Huésped** | Portal web: consulta, reserva, pago, solicitudes propias |

Legenda: ✔ ver · ➕ crear · ✎ editar · 🗑 eliminar · 👁 solo lectura

## Matriz por módulo

| Módulo | Admin | Recepción | Limpieza | Mantenim. | Cocina | Analista | Cliente |
|--------|:-----:|:---------:|:--------:|:---------:|:------:|:--------:|:-------:|
| **Dashboard** | ✔ | ✔ | ✔ (acotado) | ✔ (acotado) | ✔ (acotado) | ✔ | — |
| **Usuarios y roles** | ➕✎🗑 | — | — | — | — | — | — |
| **Huéspedes** | ✔➕✎🗑 | ✔➕✎ | — | — | — | 👁 | ✔ (propio) |
| **Habitaciones** | ✔➕✎🗑 | ✔➕✎ | 👁 | 👁 | — | 👁 | 👁 (disponibilidad) |
| **Tarifas** | ✔➕✎🗑 | 👁 | — | — | — | 👁 | 👁 |
| **Reservas** | ✔➕✎🗑 | ✔➕✎ | — | — | — | 👁 | ✔ (propias) |
| **Cancelaciones** | ✔🗑 | ✔ (propias) | — | — | — | 👁 | ✔ (propias) |
| **Check-in / Check-out** | ✔ | ✔ | — | — | — | 👁 | — |
| **Limpieza** | ✔➕✎ | 👁 | ✔➕✎ | — | — | 👁 | — |
| **Mantenimiento** | ✔➕✎🗑 | ➕ (reportar) | — | ✔➕✎ | — | 👁 | ✔ (reportar) |
| **Solicitudes huésped** | ✔➕✎ | ✔➕✎ | ✔ (asignadas) | ✔ (asignadas) | ✔ (asignadas) | 👁 | ✔ (crear) |
| **Alimentos y consumos** | ✔➕✎🗑 | ✔➕ | — | — | ✔➕✎ | 👁 | ✔ (sus consumos) |
| **Pagos** | ✔➕✎🗑 | ✔➕ | — | — | — | 👁 | ✔ (registrar pago) |
| **Facturación** | ✔➕🗑 | ✔➕ | — | — | — | 👁 | 👁 (consultar) |
| **Trabajadores** | ✔➕✎🗑 | — | — | — | — | 👁 | — |
| **Turnos** | ✔➕✎ | 👁 | 👁 | 👁 | 👁 | 👁 | — |
| **Calidad / inspecciones** | ✔➕✎🗑 | 👁 | 👁 | 👁 | 👁 | 👁 | — |
| **Inventario** | ✔➕✎🗑 | ➕ (solicitar) | ➕ (reportar uso) | ➕ (reportar uso) | ✔➕✎ | 👁 | — |
| **Reportes** | ✔ | 👁 | — | — | — | ✔ (generar) | — |
| **Auditoría** | ✔ (ver) | — | — | — | — | 👁 | — |
| **Configuración** | ✔➕✎ | — | — | — | — | — | — |

## Reglas transversales

1. **Admin** es el único que crea/desactiva usuarios y asigna roles.
2. **Recepción** gestiona todo el ciclo del cliente (reserva → check-in → check-out → pago).
3. **Limpieza/Mantenimiento/Cocina** ven solo sus tareas asignadas e informan avance.
4. **Analista** es de solo lectura sobre reportes y estadísticas.
5. **Cliente** solo accede a sus propias reservas, pagos y también a disponibilidad pública.
6. **Auditoría** registra qué usuario hizo cada acción; solo admin/analista la consultan.
7. El acceso se controla con middleware `authorize(roles)` por recurso + acción.

## Implementación en el token JWT

El token incluirá `{ id, rol, permisos[] }`. El middleware valida:

```
autenticar(request, response, next)  →  verifica JWT
autorizar('recepcion', 'admin')       →  valida rol
autorizarAccion('pagos', 'crear')     →  valida permiso granular
```