import { HttpError } from "../utils/httpError.js";

const MYSQL_ERRORS = {
  ER_DUP_ENTRY: [409, "Ya existe un registro con esos datos"],
  ER_NO_REFERENCED_ROW_2: [409, "El registro hace referencia a datos que no existen"],
  ER_ROW_IS_REFERENCED_2: [409, "El registro está en uso y no se puede eliminar"],
  ER_ACCESS_DENIED_ERROR: [503, "Credenciales de base de datos inválidas"],
  ER_BAD_DB_ERROR: [503, "La base de datos configurada no existe"],
  ECONNREFUSED: [503, "No se pudo conectar con el servidor MySQL"],
  PROTOCOL_CONNECTION_LOST: [503, "Se perdió la conexión con MySQL"],
};

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error instanceof HttpError) {
    return res.status(error.status).json({
      error: error.message,
      ...(error.details !== undefined ? { details: error.details } : {}),
    });
  }

  if (error instanceof SyntaxError && error.type === "entity.parse.failed") {
    return res.status(400).json({ error: "El cuerpo de la petición no es un JSON válido" });
  }

  const mapped = MYSQL_ERRORS[error.code];
  if (mapped) {
    const [status, message] = mapped;
    if (status >= 500) console.error("[API]", error);
    return res.status(status).json({ error: message });
  }

  console.error("[API]", error);
  return res.status(500).json({ error: "Error interno del servidor" });
}
