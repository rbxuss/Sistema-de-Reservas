# Modelo de Base de Datos — Sistema de Reservas (MySQL)

Base de datos relacional. Convenciones:
- `id` BIGINT UNSIGNED AUTO_INCREMENT en todas las tablas.
- `created_at`, `updated_at` TIMESTAMP en todas.
- `deleted_at TIMESTAMP NULL` para soft-delete en tablas que requieren auditoría.
- Estados como ENUM o FK a tablas de catálogo.

---

## 1. Seguridad y usuarios

### roles
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| nombre | VARCHAR(50) | admin, recepcion, limpieza, mantenimiento, cocina, analista |
| descripcion | VARCHAR(255) | |
| created_at / updated_at | TIMESTAMP | |

### permisos
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| rol_id | FK roles | |
| modulo | VARCHAR(50) | ej. `habitaciones`, `pagos` |
| accion | ENUM('ver','crear','editar','eliminar','aprobar') | |
| UNIQUE (rol_id, modulo, accion) | | |

### usuarios
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| rol_id | FK roles | |
| nombre | VARCHAR(100) | |
| email | VARCHAR(150) UNIQUE | |
| password_hash | VARCHAR(255) | bcrypt |
| telefono | VARCHAR(30) | |
| activo | BOOLEAN | |
| ultimo_login | DATETIME | |
| created_at / updated_at / deleted_at | | |

---

## 2. Huéspedes

### huespedes
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| nombre | VARCHAR(100) | |
| apellido | VARCHAR(100) | |
| documento | VARCHAR(30) | cédula/pasaporte |
| tipo_documento | ENUM | |
| email | VARCHAR(150) | |
| telefono | VARCHAR(30) | |
| direccion | VARCHAR(255) | |
| nacionalidad | VARCHAR(50) | |
| observaciones | TEXT | |
| created_at / updated_at / deleted_at | | |

### historial_huespedes (estadías)
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| huesped_id | FK huespedes | |
| reserva_id | FK reservas | |
| fecha_entrada / fecha_salida | DATETIME | |
| habitacion_id | FK habitaciones | |
| usada | BOOLEAN | |

---

## 3. Habitaciones

### tipos_habitacion
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | suite, doble, familiar, etc. |
| nombre | VARCHAR(80) | |
| descripcion | TEXT | |
| capacidad_maxima | INT | |
| creado / actualizado | TIMESTAMP | |

### habitaciones
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| numero | VARCHAR(10) UNIQUE | |
| piso | INT | |
| tipo_habitacion_id | FK tipos_habitacion | |
| estado | ENUM('disponible','ocupada','en_limpieza','mantenimiento','reservada','fuera_servicio') | |
| descripcion | TEXT | |
| created_at / updated_at / deleted_at | | |

### tarifas
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| tipo_habitacion_id | FK tipos_habitacion | |
| nombre | VARCHAR(80) | tarifa normal, fin de semana, temporada |
| precio_por_noche | DECIMAL(10,2) | |
| vigencia_desde / vigencia_hasta | DATE | |
| activa | BOOLEAN | |

---

## 4. Reservas

### reservas
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| huesped_id | FK huespedes | o NULL si aún no registrado |
| habitacion_id | FK habitaciones | |
| tarifa_id | FK tarifas | |
| fecha_entrada / fecha_salida | DATE | |
| numero_personas | INT | |
| estado | ENUM('pendiente','confirmada','check_in','check_out','cancelada','no_show','completada') | |
| medio_reserva | ENUM('web','recepcion','telefono','aplicacion') | |
| notas | TEXT | |
| creado_por | FK usuarios | auditoría |
| created_at / updated_at | TIMESTAMP | |

> Validación de disponibilidad: índices sobre `fecha_entrada`, `fecha_salida`, `habitacion_id`.

### cancelaciones
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| reserva_id | FK reservas | |
| motivo | VARCHAR(255) | |
| fecha_cancelacion | DATETIME | |
| cancelado_por | FK usuarios | |
| cargo_aplicado | DECIMAL(10,2) | política de cancelación |

---

## 5. Limpieza

### limpieza_asignaciones
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| habitacion_id | FK habitaciones | |
| trabajador_id | FK trabajadores | personal de limpieza |
| fecha | DATE | |
| estado | ENUM('pendiente','en_proceso','completada') | |
| observaciones | TEXT | |
| completada_por | FK usuarios | |
| created_at / updated_at | | |

### estados_limpieza_habitacion
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| habitacion_id | FK habitaciones | |
| estado | ENUM('sucia','en_limpieza','lista','inspectada') | |
| registrado_por | FK usuarios | |
| fecha | DATETIME | |

---

## 6. Mantenimiento

### solicitudes_mantenimiento
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| habitacion_id | FK habitaciones | opcional |
| descripcion | TEXT | problema reportado |
| prioridad | ENUM('baja','media','alta','urgente') | |
| estado | ENUM('pendiente','en_proceso','solucionado','rechazado') | |
| asignado_a | FK trabajadores | |
| costo_estimado | DECIMAL(10,2) | |
| observaciones | TEXT | |
| creado_por | FK usuarios | |
| resuelto_por | FK usuarios | |
| created_at / updated_at | | |

---

## 7. Solicitudes de huéspedes

### solicitudes_huesped
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| reserva_id | FK reservas | |
| huesped_id | FK huespedes | |
| tipo_solicitud | ENUM('toalla','amenity','mascota','ruido','otro') | configurable |
| descripcion | TEXT | |
| estado | ENUM('pendiente','en_proceso','atendida','rechazada') | |
| asignado_a | FK trabajadores | |
| atendido_por | FK usuarios | |
| fecha_atencion | DATETIME | |
| created_at / updated_at | | |

---

## 8. Alimentos, bebidas y consumos

### alimentos_bebidas
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| nombre | VARCHAR(100) | |
| categoria | ENUM('alimento','bebida','otro') | |
| precio | DECIMAL(10,2) | |
| disponible | BOOLEAN | |
| created_at / updated_at | | |

### consumos
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| reserva_id | FK reservas | cargo a habitación/huésped |
| producto_id | FK alimentos_bebidas | |
| cantidad | INT | |
| precio_unitario | DECIMAL(10,2) | snapshot del precio |
| total | DECIMAL(10,2) | |
| registrado_por | FK usuarios | |
| fecha | DATETIME | |

---

## 9. Pagos y facturación

### pagos
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| reserva_id | FK reservas | |
| metodo | ENUM('efectivo','tarjeta','transferencia','otro') | configurable |
| monto | DECIMAL(10,2) | |
| estado | ENUM('pagado','pendiente','reembolsado') | |
| referencia | VARCHAR(100) | n.º de transacción |
| recibido_por | FK usuarios | |
| fecha | DATETIME | |

### facturas
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| reserva_id | FK reservas | |
| numero_comprobante | VARCHAR(30) UNIQUE | |
| subtotal | DECIMAL(10,2) | habitación + consumos |
| impuestos | DECIMAL(10,2) | |
| total | DECIMAL(10,2) | |
| saldo_pendiente | DECIMAL(10,2) | |
| estado | ENUM('abierta','pagada','anulada') | |
| emitida_por | FK usuarios | |
| created_at / updated_at | | |

### detalle_factura
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| factura_id | FK facturas | |
| concepto | VARCHAR(150) | ej. "Noche 1", "Consumo x2" |
| cantidad | INT | |
| precio | DECIMAL(10,2) | |

---

## 10. Trabajadores y turnos

### trabajadores
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| usuario_id | FK usuarios | opcional (si tiene cuenta) |
| nombre | VARCHAR(100) | |
| cargo | ENUM('recepcion','limpieza','mantenimiento','cocina','admin','analista') | |
| telefono | VARCHAR(30) | |
| activo | BOOLEAN | |
| created_at / updated_at / deleted_at | | |

### turnos
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| nombre | VARCHAR(50) | mañana, tarde, noche |
| hora_inicio / hora_fin | TIME | |

### asignacion_turnos
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| trabajador_id | FK trabajadores | |
| turno_id | FK turnos | |
| fecha | DATE | |
| estado | ENUM('programado','confirmado','ausente','reemplazado') | |
| modificado_por | FK usuarios | |

---

## 11. Calidad

### estandares_calidad
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| nombre | VARCHAR(100) | ej. "Bienvenida a huésped" |
| descripcion | TEXT | |
| criterio_medicion | VARCHAR(255) | |
| activo | BOOLEAN | |

### inspecciones
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| estandar_id | FK estandares_calidad | |
| area | ENUM('habitacion','spa','cocina','recepcion','comunes') | |
| inspector_id | FK trabajadores | |
| fecha | DATETIME | |
| cumple | ENUM('cumple','incumple','parcial') | |
| observaciones | TEXT | |

### acciones_correctivas (asociadas a incumplimientos)
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| inspeccion_id | FK inspecciones | |
| descripcion | TEXT | |
| responsable_id | FK trabajadores | |
| estado | ENUM('pendiente','en_proceso','completada') | |
| fecha_limite | DATE | |
| fecha_completada | DATETIME | |

---

## 12. Inventario

### productos_inventario
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| nombre | VARCHAR(100) | |
| categoria | ENUM('limpieza','alimentos','bebidas','amenities','mantenimiento','otros') | |
| unidad_medida | VARCHAR(20) | unidad, kg, litro |
| stock_actual | DECIMAL(10,2) | |
| stock_minimo | DECIMAL(10,2) | alerta de reposición |
| precio_unitario | DECIMAL(10,2) | |
| ubicacion | VARCHAR(100) | |
| active | BOOLEAN | |

### movimientos_inventario
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| producto_id | FK productos_inventario | |
| tipo | ENUM('entrada','salida') | |
| cantidad | DECIMAL(10,2) | |
| motivo | VARCHAR(150) | compra, consumo, merma, ajuste |
| proveedor | VARCHAR(100) | |
| realizadO_por | FK usuarios | |
| fecha | DATETIME | |

---

## 13. Notificaciones

### notificaciones
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| destinatario_id | FK usuarios | |
| tipo | ENUM('reserva','solicitud','limpieza','mantenimiento','pago','turno','inventario','sistema') | |
| titulo | VARCHAR(150) | |
| mensaje | TEXT | |
| leida | BOOLEAN | |
| fecha | DATETIME | |

---

## 14. Auditoría

### auditoria
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| usuario_id | FK usuarios | quién ejecutó |
| accion | VARCHAR(50) | crear, editar, eliminar, login, aprobar |
| modulo | VARCHAR(50) | |
| entidad_id | BIGINT | referencia al registro modificado |
| detalle | JSON | antes/después de los campos |
| ip | VARCHAR(45) | |
| fecha | DATETIME | |

---

## 15. Configuración del sistema

### configuracion
| Campo | Tipo | Notas |
|-------|------|-------|
| id | BIGINT PK | |
| nombre_establecimiento | VARCHAR(150) | |
| direccion | VARCHAR(255) | |
| telefono | VARCHAR(30) | |
| email | VARCHAR(150) | |
| moneda | VARCHAR(10) | USD/COP |
| impuesto | DECIMAL(5,2) | % |
| politica_cancelacion | TEXT | |
| parametros | JSON | opciones generales |
| updated_por | FK usuarios | |

---

## Diagrama de relaciones (resumen)

```
usuarios 1─N permisos (vía roles)
roles 1─N usuarios
tipos_habitacion 1─N habitaciones
tipos_habitacion 1─N tarifas
habitaciones 1─N reservas
huespedes 1─N reservas
reservas 1─N consumos
reservas 1─N solicitudes_huesped
reservas 1─N pagos
reservas 1─ 1 facturas (y facturas 1─N detalle_factura)
trabajadores 1─N limpieza_asignaciones
trabajadores 1─N solicitudes_mantenimiento
trabajadores 1─N asignacion_turnos
turnos 1─N asignacion_turnos
productos_inventario 1─N movimientos_inventario
usuarios 1─N auditoria
usuarios 1─N notificaciones
```