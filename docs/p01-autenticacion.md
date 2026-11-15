# P01 — Autenticación (diseño en capas + módulos)

Alcance funcional de este módulo:
- Iniciar sesión (con control de intentos y bloqueo)
- Registrar cuenta
- Recuperar y restablecer contraseña (token por correo)
- Cerrar sesión
- Validar sesión en cada petición
- Autorización por roles y permisos

Principio rector: cada proceso se desglosa en **paso → componente necesario → responsabilidad → capa**, igual que el diagrama de flujo original.

---

## 1. Tabla puente por caso de uso

### Caso de uso A — Iniciar sesión

| Paso de tu proceso | Componente necesario | Responsabilidad | Capa |
|---|---|---|---|
| Ingresar correo y contraseña | LoginUI | Capturar datos, validar formato básico, enviar POST /login | Presentación |
| Recibir solicitud | AuthController | Validar payload, invocar caso de uso, devolver respuesta HTTP | Aplicación |
| Buscar cuenta por correo | UsuarioRepository | Consultar usuario en BD | Infraestructura |
| ¿Existe la cuenta? | IniciarSesion (caso de uso) | Orquestar pasos; si no existe → error "credenciales inválidas" genérico | Aplicación |
| ¿Está bloqueada? | PoliticaBloqueo (dominio) | Evaluar regla: bloqueada si intentos ≥ 5 | Dominio |
| Verificar contraseña | PasswordService | Comparar hash almacenado con lo ingresado (bcrypt/argon2id) | Infraestructura |
| ¿Contraseña correcta? | IniciarSesion (caso de uso) | Rama sí/no del flujo | Aplicación |
| Registrar intento fallido | LoginAttemptService | Confirmar incremento; si llega a 5 → bloquear | Aplicación |
| Bloquear cuenta | Cuenta (entidad) | Aplicar regla: cambiar estado a bloqueada, registrar fecha | Dominio |
| Crear sesión | SessionService | Generar token de acceso (JWT) + refrescar sesión | Aplicación/Infraestructura |
| Registrar auditoría | AuditService | Guardar quién, qué, cuándo, sobre qué, resultado | Infraestructura |
| Devolver resultado | AuthController | Responder token + datos de usuario y permisos | Aplicación |
| Mostrar respuesta | LoginUI → AuthContext | Guardar sesión en el frontend, navegar a la vista según rol | Presentación |

### Caso de uso B — Registrar cuenta

| Paso de tu proceso | Componente necesario | Responsabilidad | Capa |
|---|---|---|---|
| Completar formulario | RegistroUI | Capturar datos, validar formato (email, contraseña fuerte) | Presentación |
| Recibir solicitud | AuthController | Validar payload, invocar caso de uso | Aplicación |
| ¿El correo ya existe? | UsuarioRepository | Consultar por email | Infraestructura |
| Verificar unicidad | RegistrarUsuario (caso de uso) | Si existe → error; si no → continuar | Aplicación |
| Crear hash de contraseña | PasswordService | Generar hash seguro | Infraestructura |
| Crear cuenta | Cuenta (entidad) | Construir usuario con estado inicial "activo" | Dominio |
| Persistir usuario | UsuarioRepository | Insertar en BD | Infraestructura |
| Asignar rol inicial | Autorizacion | Rol por defecto según tipo (cliente/trabajador) | Aplicación/Dominio |
| Registrar auditoría | AuditService | Guardar acción de alta | Infraestructura |
| Devolver resultado | AuthController | Respuesta de éxito; redirigir a login | Aplicación |
| Mostrar confirmación | RegistroUI | Mostrar "cuenta creada" y enlazar a login | Presentación |

### Caso de uso C — Solicitar recuperación de contraseña

| Paso de tu proceso | Componente necesario | Responsabilidad | Capa |
|---|---|---|---|
| Pedir recuperación | RecuperacionUI | Capturar correo, enviar POST /auth/recuperar | Presentación |
| Recibir solicitud | AuthController | Validar email, invocar caso de uso | Aplicación |
| Buscar cuenta | UsuarioRepository | Consultar por correo | Infraestructura |
| Generar token de recuperación | TokenService | Crear token aleatorio con expiración (ej. 30 min) | Dominio/Infraestructura |
| Guardar token | TokenRecuperacionRepository | Persistir token + usuario + expiración + "no usado" | Infraestructura |
| Enviar correo con enlace | EmailService | Enviar enlace seguro con token al proveedor | Infraestructura |
| Registrar auditoría | AuditService | Guardar solicitud de recuperación | Infraestructura |
| Devolver respuesta | AuthController | Responder siempre "si el correo existe, se envió" (anti-enumeración) | Aplicación |
| Mostrar mensaje | RecuperacionUI | Mostrar confirmación genérica | Presentación |

### Caso de uso D — Restablecer contraseña (con token)

| Paso de tu proceso | Componente necesario | Responsabilidad | Capa |
|---|---|---|---|
| Abrir enlace con token | RestablecerUI (ruta pública) | Capturar token de la URL, mostrar formulario | Presentación |
| Validar token | RestablecerContrasena (caso de uso) | Verificar existencia, vigencia y que no esté usado | Aplicación |
| Consultar token | TokenRecuperacionRepository | Obtener token y asociar usuario | Infraestructura |
| ¿Token válido y vigente? | PoliticaToken (dominio) | Regla: no expirado, no usado | Dominio |
| Ingresar nueva contraseña | RestablecerUI | Capturar y confirmar nueva contraseña | Presentación |
| Crear nuevo hash | PasswordService | Hash de la nueva contraseña | Infraestructura |
| Actualizar contraseña | UsuarioRepository | Persistir nuevo hash | Infraestructura |
| Desbloquear cuenta / resetear intentos | LoginAttemptService | Reiniciar contador de intentos fallidos | Aplicación |
| Marcar token como usado | TokenRecuperacionRepository | Invalidar token (de un solo uso) | Infraestructura |
| Cerrar sesiones anteriores | SessionService | Invalidar sesiones activas del usuario | Aplicación/Infraestructura |
| Registrar auditoría | AuditService | Guardar cambio de contraseña | Infraestructura |
| Redirigir a login | AuthController | Respuesta de éxito | Aplicación |

### Caso de uso E — Cerrar sesión

| Paso de tu proceso | Componente necesario | Responsabilidad | Capa |
|---|---|---|---|
| Pedir cierre de sesión | AuthContext (botón UI) | Enviar POST /auth/logout | Presentación |
| Recibir solicitud | AuthController | Validar sesión actual, invocar caso de uso | Aplicación |
| Invalidar sesión/token | SessionService | Revocar el token/non-en listado | Aplicación/Infraestructura |
| Registrar auditoría | AuditService | Guardar cierre de sesión | Infraestructura |
| Limpiar estado local | AuthContext | Borrar token del frontend, redirigir a login | Presentación |

### Caso de uso F — Validar sesión (cada petición)

| Paso de tu proceso | Componente necesario | Responsabilidad | Capa |
|---|---|---|---|
| Enviar petición con token | Frontend (auth interceptor) | Adjuntar Bearer token en cada request | Presentación |
| Verificar token | AuthMiddleware | Descodificar y validar firma/expiración | Aplicación/Infraestructura |
| Cargar sesión/usuario | SessionService | Identificar usuario de la sesión | Aplicación |
| ¿Sesión válida? | AuthMiddleware | Si expiró → 401 → frontend refresca/redirige a login | Aplicación |
| Continuar petición | AuthMiddleware → next() | Pasa el usuario autenticado al resto de la lógica | Aplicación |

### Caso de uso G — Autorizar acceso (roles y permisos)

| Paso de tu proceso | Componente necesario | Responsabilidad | Capa |
|---|---|---|---|
| El usuario pide acción | Cualquier caso de uso | El recurso declara permisos requeridos | Aplicación |
| Consultar rol y permisos | AutorizacionService | Obtener rol del usuario + permisos del rol | Aplicación/Dominio |
| Verificar permiso | PoliticaAutorizacion (dominio) | Regla: el rol posee módulo+acción requeridos | Dominio |
| ¿Tiene permiso? | AutorizacionMiddleware | Sí → ejecutar; No → 403 | Aplicación |
| Registrar denegación | AuditService | Guardar intento de acceso no autorizado | Infraestructura |

---

## 2. Inventario de componentes por capa

### Presentación (frontend)
| Componente | Responsabilidad |
|---|---|
| LoginUI | Capturar correo/contraseña, mostrar errores |
| RegistroUI | Alta de cuenta |
| RecuperacionUI / RestablecerUI | Solicitar y restablecer contraseña |
| AuthContext | Estado global de la sesión en el cliente |
| AuthInterceptor | Adjuntar token y manejar 401/403 |
| Rutas protegidas | Redirigir según autenticación y rol |

### Aplicación (orquestación)
| Componente | Responsabilidad |
|---|---|
| AuthController | Recibir peticiones, validar payload, delegar en casos de uso, responder |
| IniciarSesion / RegistrarUsuario / RecuperarContrasena / RestablecerContrasena / CerrarSesion | Casos de uso: coordinar servicios y repositorios |
| LoginAttemptService | Registrar intentos fallidos, reiniciar contador, decidir bloqueo |
| SessionService | Crear, validar, consultar, cerrar y expirar sesiones |
| AutorizacionService | Resolver permisos por rol para un usuario |
| AuthMiddleware / AutorizacionMiddleware | Ganchos de la API para validar sesión y permisos |

### Dominio (reglas de negocio)
| Componente | Responsabilidad |
|---|---|
| Cuenta (entidad) | id, correo, contraseña, estado, intentos, fechas; reglas de bloqueo/desbloqueo |
| Sesion (entidad) | Identifica usuario autenticado, expiración, estado |
| TokenRecuperacion (entidad) | Token, expiración, usado; regla de vencimiento y un solo uso |
| Políticas | Regla 5 intentos, expiración de token, contraseña fuerte, errores genéricos |

### Infraestructura (tecnología)
| Componente | Responsabilidad |
|---|---|
| UsuarioRepository | findByEmail, findById, save, update |
| SesionRepository | Persistir/revocar sesiones |
| TokenRecuperacionRepository | Guardar, consultar, marcar usado |
| PasswordService | Hash y verificación (bcrypt o argon2id) |
| EmailService | Enviar enlace de recuperación, confirmaciones, alertas |
| TokenService (JWT) | Generar y firmar access/refresh tokens |
| AuditService | Persistir traza de acciones |
| Configuracion/Secretos | JWT secret, credenciales de correo, BD (variables de entorno) |
| Logs | Registro de errores y eventos |

---

## 3. Modelo conceptual del dominio (no tablas aún)

```
CUENTA
  ├── id
  ├── correo
  ├── contrasena_hash
  ├── estado (activo | bloqueada | desactivada)
  ├── intentos_fallidos
  ├── fecha_bloqueo
  └── rol_id → rol

SESION
  ├── usuario_id
  ├── creada_en
  ├── expira_en
  └── estado (activa | revocada | expirada)

TOKEN_RECUPERACION
  ├── usuario_id
  ├── token
  ├── expira_en
  └── usado (booleano)
```

> Se convierte en tablas/entidades de BD en la fase de modelo de datos, junto con `roles` y `permisos` (ya definidos en `docs/database-model.md`).

---

## 4. Estructura lógica del módulo (capas + dominio)

```
sistema-reservas/
│
└── autenticacion/           ← módulo (no una sola carpeta aplanada)
    ├── presentacion/        LoginUI, RegistroUI, RecuperacionUI, AuthContext
    ├── aplicacion/          AuthController, casos de uso, SessionService, LoginAttempt
    ├── dominio/             Cuenta, Sesion, TokenRecuperacion, Políticas
    └── infraestructura/     Repositorios, PasswordService, EmailService, JWT, Auditoría
```

Mismo patrón que se repetirá para RESERVAS, HABITACIONES, LIMPIEZA, MANTENIMIENTO, etc.

---

## 5. Decisiones pendientes (se resuelven antes de codificar)

1. **Algoritmo de hash**: bcrypt o Argon2id (recomendado: Argon2id; bcrypt si se prioriza simplicidad).
2. **Tipo de sesión**: JWT (stateless) vs sesión en servidor (revocable por BD). Para un hotel con auditoría fuerte, conviene sesión revocable o non-en listado.
3. **Contador de intentos**: persistente en BD (elegido) — con caché opcional solo para mitigar fuerza bruta distribuida.
4. **Respuestas de error**: mensajes genéricos ("credenciales inválidas") para no revelar si el correo existe.
5. **Vinculación con `trabajadores`**: la cuenta de trabajador se crea/edita desde gestión de usuarios (admin), no autoregistro.
6. **Tiempos**: expiración del access token / refresh / token de recuperación (sugerido 15 min / 7 días / 30 min).