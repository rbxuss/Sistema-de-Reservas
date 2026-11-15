# Ruta metodológica — cómo construir el sistema paso a paso

Guía concreta desde los requisitos hasta la BD y la implementación.
Regla de oro: **la BD se diseña al final, como consecuencia de los casos de uso, nunca al principio.**

```
REQUISITOS → CASOS DE USO → ENTIDADES DE DOMINIO → MODELO RELACIONAL (BD) → ARQUITECTURA → CÓDIGO
```

---

## Paso 1 — Inventario de procesos (ya hecho)

De los 21 módulos que definiste, ya tienes la lista de procesos. Solo agrupa tu sistema en módulos de construcción (P01, P02, ...):

| Módulo | Procesos | Estado |
|--------|----------|--------|
| P01 Autenticación | login, registro, recuperación, roles | ✅ hecho |
| P02 Reservas | crear, modificar, cancelar, confirmar... | pendiente |
| P03 Habitaciones | estados, asignación, tarifas, disponibilidad | pendiente |
| P04 Huéspedes | registro, historial, check-in/out | pendiente |
| ... | (todos los demás) | pendiente |

> Orden de construcción sugerido: P01 → P04 (huéspedes) → P03 (habitaciones) → P02 (reservas) → el resto.

---

## Paso 2 — Casos de uso (lo que tienes que hacer ahora)

**Método elegido:** ficha de caso de uso estilo Cockburn (ligero), la misma lógica que ya usaste en autenticación.

### Cómo identificar QUÉ casos de uso necesitas (no es adivinar)

Combinar estos 4 métodos:

1. **Actor-Objetivo (Cockburn, el principal)** — por cada actor pregunta *"¿qué objetivos persigue?"*. Cada objetivo = un caso de uso.
2. **CRUD + ciclo de vida** — por cada entidad: crear/consultar/editar/desactivar + **cada cambio de estado es un caso de uso** (Reserva: crear → confirmar → check-in → check-out → facturar · cancelar · no-show).
3. **Basado en eventos** — cada evento del hotel genera un caso de uso: llegada, pago, falta stock, falla reportada, objeto perdido...
4. **Los 21 módulos ya listan procesos** — son tus casos de uso candidatos; el método solo los formaliza.

**Verificación de completitud (todo debe cumplirse):**
- Todos los actores tienen ≥ 1 caso de uso
- Todo requisito funcional mapea a ≥ 1 caso de uso
- Todo cambio de estado de entidad es un caso de uso
- Todo evento del hotel tiene su caso de uso

### Cómo se hace (plantilla por proceso)

```
CASO DE USO: <verbo + objeto>
Actor principal: <quién inicia>
Precondición: <qué debe existir antes de empezar>

FLUJO NORMAL (pasos numerados):
1. ...
2. ...

FLUJOS ALTERNATIVOS (qué pasa cuando algo falla):
- <n>a. <situación de error o variante> → <qué hace el sistema>

REGLAS DE NEGOCIO (las "leyes" del hotel, aunque no se digan):
- <regla 1>
- <regla 2>
```

### Ejemplo completo (modelo a seguir)

```
CASO DE USO: Crear reserva
Actor principal: Recepcionista (o Cliente desde la web)
Precondición: existe el huésped (o se puede registrar) y hay habitaciones

FLUJO NORMAL:
1. El usuario introduce fechas de entrada y salida + número de personas
2. El sistema consulta habitaciones disponibles en ese rango
3. El usuario elige una habitación y su tarifa
4. El usuario selecciona el huésped (existente) o lo registra (nuevo)
5. El sistema valida que no haya conflicto de fechas
6. El sistema crea la reserva con estado inicial
7. El sistema registra la auditoría (quién, qué, cuándo)
8. El sistema confirma la reserva en pantalla

FLUJOS ALTERNATIVOS:
- 2a. No hay disponibilidad → el sistema sugiere fechas u otras habitaciones
- 4a. El huésped ya existe → se busca y selecciona en vez de crear
- 5a. Hay conflicto → el sistema rechaza y pide cambiar fechas/habitación
- 6a. El huésped no paga aún → la reserva queda "pendiente" en vez de "confirmada"

REGLAS DE NEGOCIO:
- Una habitación no puede tener dos reservas con fechas solapadas
- La reserva desde web inicia en "pendiente"; desde recepción puede iniciar "confirmada"
- Max 3 noches de tolerancia para confirmar sin pago
```

### Trucos para escribir buenos flujos

- **Escribe el flujo normal como si fueras el usuario** ("el usuario introduce fechas", no "el sistema muestra un form").
- **Todo paso que necesite guardar datos marca una entidad** (Reserva, Habitación, Huésped, Tarifa, Pago). Anótala al margen.
- **Cada "y si..." es un flujo alternativo**, no lo mezcles en el flujo normal.
- **Las reglas de negocio salen del objetivo del hotel**: mira tu documento "Definir el objetivo".
- Si un paso no sabe qué hace el hotel en ese caso, es que falta una regla → **pregúntalo** (eso es análisis, no bloqueo).

### Qué NO debes hacer aquí

- ❌ Pensar en tablas, FKs ni tipos de dato → eso es del Paso 6.
- ❌ Escribir SQL.
- ❌ Decidir tecnología (Express, JWT...) → eso es del Paso 7.

El caso de uso dice **QUÉ debe pasar**, no **CÓMO** se implementa.

---

## Paso 3 — Diagrama de casos de uso (UML) — resumen visual

Después de las fichas, dibuja un diagrama por módulo (o uno global) con:
- **Actores** (muñecos): Cliente, Recepcionista, Limpieza, Mantenimiento, Cocina, Analista, Administrador.
- **Casos de uso** (óvalos): cada proceso del Paso 2.
- **Relaciones**: línea simple (el actor participa), `«include»` (ej. "Verificar disponibilidad" incluido en "Crear reserva"), `«extend»` (variantes).

Herramientas: draw.io (gratis y online), StarUML, Lucidchart.
Propósito: vista rápida para tu entregable, no reemplaza a las fichas.

---

## Paso 4 — Extraer entidades de dominio (puente caso de uso → BD)

De todas las fichas, **marca los sustantivos que hay que guardar**. Ejemplo con "Crear reserva":

| Sustantivo que aparece | Entidad de dominio |
|---|---|
| reserva | **Reserva** |
| habitación | **Habitación** |
| huésped | **Huésped** |
| tarifa | **Tarifa** |
| persona que reserva | **Usuario** |
| "confirmar/Crear" | acción de **Auditoría** |

Haz esto para **todos los casos de uso** de todos los módulos y agrupa los sustantivos repetidos:

1. Haz una lista única de entidades (sin duplicados).
2. Para cada entidad anota los **datos** ("fechas, número, personas" → campos) y sus **estados** ("pendiente, confirmada, cancelada"...).
3. Anota las **relaciones** entre entidades ("una reserva tiene una habitación", "un huésped tiene varias reservas").

> Esto te da el **modelo de dominio**, que ya está esbozado en `docs/database-model.md`. Verás que coincide: porque la BD correcta SIEMPRE sale de aquí.

---

## Paso 5 — Modelo relacional (la BD, por fin)

Ahora sí, con las entidades claras:

1. **Cada entidad = una tabla.**
2. **Cada relación** = clave foránea (FK) + notas de cardinalidad (1:N, N:M).
3. **Tipos** por campo: texto, número, fecha, decimal (montos), booleano.
4. **Estados** = ENUM o tabla de catálogo.
5. **Índices** en campos de búsqueda frecuente (fecha de reserva, email, número de habitación).
6. **Normalización** hasta 3FN (evitar repetir datos: los precios van en la tarifa, no en cada reserva).

Entregable: `database/schema.sql` + el modelo actualizado en `docs/database-model.md`.

---

## Paso 6 — Arquitectura en capas y módulos

Ya tienes los flujos (Paso 2) → convierte **cada caso de uso en su tabla de componentes**, como hiciste en `docs/p01-autenticacion.md`: *paso → componente → capa*.

- Interfaz → **Presentación**
- Orquestación del flujo → **Aplicación** (caso de uso + controlador)
- Reglas y estados → **Dominio**
- BD, correo, hash, JWT → **Infraestructura**

Resultado: estructura de carpetas por módulo (no una lista aplanada de controllers/services).

---

## Paso 7 — Construcción (ya con todo definido)

```
1. Script SQL (BD) + seeders (roles, catálogos)
2. Backend: P01 autenticación (auth + roles) primero
3. Backend: resto de módulos (P04 → P03 → P02 → ...)
4. Frontend: layout panel + rutas protegidas por rol
5. Módulos CRUD en pantalla
6. Reportes / exportación
7. Pruebas → despliegue → mantenimiento
```

---

## Plan de trabajo sugerido (horas estimadas)

| Etapa | Qué | Entregable | Horas |
|-------|-----|-----------|-------|
| 1 | Inventario de procesos | Lista por módulo | 2h (hecho) |
| 2 | Fichas de casos de uso | 1 doc por módulo (P02, P03, P04...) | 4–6h por módulo |
| 3 | Diagrama UML | diagrama draw.io | 2h |
| 4 | Modelo de dominio | entidades + estados + relaciones | 4h |
| 5 | Modelo relacional | schema.sql | 4h |
| 6 | Arquitectura | estructura por capas/módulos | 3h |
| 7 | Backend | API + BD + auth | 20–30h |
| 8 | Frontend | pantallas | 30–40h |
| 9 | Pruebas + despliegue | sistema en línea | 10h |

---

## Reglas que evitan "no saber por dónde seguir"

1. **BD al final, nunca al inicio.** Si la diseñas ahora, cambiará cuando escribas los casos de uso.
2. **Un caso de uso = un objetivo de un actor.** Si un proceso hace 3 cosas, son 3 casos de uso.
3. **No mezcles análisis con implementación.** Los casos de uso no mencionan tablas ni tecnologías.
4. **El momento de la BD es el Paso 5**, y su fuente es el Paso 4, no tu intuición.
5. **Cada vez que dudes**, vuelve a la pregunta del objetivo: *"¿qué necesita el proceso para completarse?"*
6. **Un caso de uso por ficha.** La tabla puente (paso → componente → capa) se hace DESPUÉS, cuando ya está la ficha.