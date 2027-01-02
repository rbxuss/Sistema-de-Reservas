import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { HttpError } from "../utils/httpError.js";

export function requireAuth(req, res, next) {
  const authorization = req.get("authorization") || "";
  const match = authorization.match(/^Bearer\s+(.+)$/i);

  if (!match) {
    return next(new HttpError(401, "Se requiere un token de acceso"));
  }

  try {
    const payload = jwt.verify(match[1], env.jwtSecret);
    if (
      typeof payload !== "object" ||
      typeof payload.sub !== "string" ||
      !Number.isFinite(payload.exp)
    ) {
      return next(new HttpError(401, "El token no es válido"));
    }

    req.auth = payload;
    return next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return next(new HttpError(401, "El token es inválido o ha expirado"));
    }
    return next(error);
  }
}
