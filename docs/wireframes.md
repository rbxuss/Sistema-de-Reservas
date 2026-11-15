# Wireframes y Flujos de Pantalla

Mapa de navegación y descripción de cada pantalla por rol. Textual (se convierte en mockups UI al iniciar el frontend).

## Acceso público (sin login)

### 1. Landing / Inicio
```
[Header: Logo | Inicio Hotel Habitaciones Galeria Contacto | Reservar | Iniciar sesión]
[Hero slider con fotos del hotel + CTA "Reservar ahora"]
[Buscador rápido: fechas + huéspedes + tipo habitación → Botón buscar]
[Secciones: Habitaciones destacadas · Servicios · Opiniones · Ubicación/Mapa]
[Footer: contacto | enlaces | horarios | redes]
```

### 2. Login
```
[Card centrada: Email · Contraseña · "¿Olvidaste tu contraseña?" · Botón Entrar]
[Enlace: "¿No tienes cuenta? Regístrate"]
```

### 3. Registro (huésped)
```
[Card: Nombre, Apellido, Documento, Email, Teléfono, Contraseña, Confirmar]
[Botón Crear cuenta → redirige a Login o Dashboard huésped]
```

---

## Panel autenticado — layout común

```
[Sidebar: módulos según rol]
[Topbar: búsqueda global, notificaciones 🔔, usuario ▾]
[Contenido: vista activa]
```
Responsive: sidebar se colapsa a menú hamburguesa en móvil.

### Dashboard (por rol)
- Admin/Analista: KPIs ocupación, ingresos, reservas hoy, llegadas/salidas, solicitudes pendientes, pagos pendientes, gráfico ocupación 30 días.
- Limpieza: tareas pendientes, habitaciones sucias/asignadas.
- Mantenimiento: solicitudes por prioridad/estado.
- Cocina: consumos del día, inventario crítico.

---

## Módulos principales (wireframes)

### 4. Habitaciones — listado
```
[Filtros: estado | tipo | piso | buscar número]
[Tabla: N.º | Tipo | Piso | Estado | Tarifa/noche | Acciones]
[Botón + Nueva habitación → Modal]
Estado con color: disponible 🟢 ocupada 🔴 en_limpieza 🟡 mantenimiento 🟠 reservada 🔵
```

### 5. Reservas — listado + creación
```
[Filtros: estado | fecha entrada | fecha salida | huésped | buscar]
[Tabla: Código | Huésped | Habitación | Entrada | Salida | Estado | Total | Acciones]
[Botón + Nueva reserva → Wizard de 3 pasos:
   1. Seleccionar fechas + huéspedes (buscar/crear huésped)
   2. Elegir habitación con disponibilidad en verde (valida conflicto)
   3. Tarifa + datos + confirmar → estado pendiente/confirmada]
Acciones por fila: Confirmar · Check-in · Check-out · Modificar · Cancelar · Facturar
```

### 6. Huéspedes
```
[Buscar por nombre/documento]
[Tabla: Nombre | Documento | Teléfono | Email | Estadías | Acciones]
[Detalle ampliable: historial de estadías, consumos, saldos, solicitudes]
```

### 7. Check-in / Check-out
- **Check-in**: lista de reservas confirmadas hoy → confirmar huésped, asignar/confirmar habitación, estado → ocupada. Genera apertura de factura.
- **Check-out**: lista ocupadas → liquidar consumos, registrar pagos, saldo, generar factura, habitación → en_limpieza.

### 8. Limpieza
```
[Vista tipo tablero Kanban: Pendiente | En proceso | Lista]
[Asignar: habitación + trabajador + fecha]
[Cambiar estado con un clic · Comentarios]
```

### 9. Mantenimiento
```
[Tabla/kanban: Pendiente | En proceso | Solucionado]
[+ Nueva solicitud: habitación, prioridad, descripción]
[Asignar responsable · registrar observaciones · finalizar]
```

### 10. Solicitudes de huéspedes
```
[Cola: Pendiente | En proceso | Atendida]
[Crear desde huésped o habitación] [Asignar responsable] [Marcar atendida]
```

### 11. Consumos / Alimentos
```
[Registro rápido: habitación + producto + cantidad → carga a factura]
[Tabla de consumos por reserva] [Catálogo de alimentos/bebidas CRUD]
```

### 12. Pagos y facturación
```
[Reserva → Estado de cuenta: cargos (noches + consumos), pagos, saldo]
[+ Registrar pago: método, monto, referencia]
[Imprimir/exportar comprobante]
```

### 13. Trabajadores y turnos
```
[Tabla trabajadores + cargo | CRUD]
[Vista de calendario semanal: trabajadores × turnos]
[Asignar/modificar turnos · registrar ausencias]
```

### 14. Calidad
```
[Estándares CRUD] [+ Inspección: área, estándar, cumple/incumple, observaciones]
[Incumplimientos → Acciones correctivas con responsable y fecha límite]
```

### 15. Inventario
```
[Tabla productos: stock, mínimo, estado de alerta]
[+ Movimiento: entrada/salida, cantidad, motivo]
[Alerta visual: stock < mínimo en rojo]
```

### 16. Reportes / Estadísticas
```
[Selector de range de fechas + tipo de reporte]
[Gráficos: ocupación %, ingresos por mes, reservas, pagos, solicitudes]
[Exportar → Excel/PDF | Imprimir]
```

### 17. Auditoría
```
[Filtros: módulo | usuario | acción | fecha]
[Tabla: Fecha | Usuario | Acción | Módulo | Entidad | Detalle (antes/después)]
```

### 18. Configuración
```
[Tabs: Establecimiento | Tarifas | Métodos de pago | Estados | Roles/Permisos | Parámetros]
```

---

## Flujo de usuario crítico (reserva completa)

```
Cliente en web → busca disponibilidad → elige habitación → crea/identifica cuenta → confirma reserva (pendiente)
Recepción → valida y confirma → asigna habitación
Día de llegada → Check-in (registra huésped, habitación ocupada, abre factura)
Durante estadía → consumos + solicitudes + limpieza + mantenimiento
Salida → Check-out → liquidación → pago → factura → habitación a limpieza
Limpieza → asigna → limpia → lista
```

---

## Notas de UX

- Estados siempre visibles con colores consistentes (verde/rojo/ámbar/azul).
- Confirmación antes de acciones destructivas (cancelar, eliminar).
- Feedback inmediato (toasts) tras cada acción.
- Disesñado mobile-first; las tablas se convierten en tarjetas en móvil.
- Filtros de fecha presentes en reportes, reservas y movimientos.