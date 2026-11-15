import { HttpError } from "./httpError.js";

export function cleanString(value) {
  return typeof value === "string" ? value.trim() : "";
}

export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function isPhone(value) {
  return /^\+?[0-9\s()-]{7,20}$/.test(value);
}

export function parseId(value, field = "id") {
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new HttpError(400, `${field} debe ser un entero positivo`);
  }
  return parsed;
}

export function parseInteger(value, field, { min, max } = {}) {
  const parsed = Number(value);
  const valid =
    Number.isInteger(parsed) &&
    (min === undefined || parsed >= min) &&
    (max === undefined || parsed <= max);

  if (!valid) {
    const rango = min !== undefined && max !== undefined ? ` entre ${min} y ${max}` : "";
    throw new HttpError(400, `${field} debe ser un número entero${rango}`);
  }

  return parsed;
}

export function parseDecimal(value, field, { min = 0 } = {}) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < min) {
    throw new HttpError(400, `${field} debe ser un número mayor o igual a ${min}`);
  }
  return Math.round(parsed * 100) / 100;
}

export function parseEnum(value, allowed, field) {
  const parsed = cleanString(value).toLowerCase();
  if (!allowed.includes(parsed)) {
    throw new HttpError(
      400,
      `${field} inválido. Valores permitidos: ${allowed.join(", ")}`
    );
  }
  return parsed;
}

export function parseDate(value, field) {
  const raw = typeof value === "string" ? value.trim() : "";
  const date = raw.slice(0, 10);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new HttpError(400, `${field} debe tener formato YYYY-MM-DD`);
  }

  const parsed = new Date(`${date}T00:00:00.000Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
    throw new HttpError(400, `${field} no es una fecha válida`);
  }

  return date;
}

export function requireFields(body, fields) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new HttpError(400, "El cuerpo de la petición debe ser un objeto JSON");
  }

  const missing = fields.filter(
    (field) => body[field] === undefined || body[field] === null || body[field] === ""
  );

  if (missing.length) {
    throw new HttpError(400, "Faltan campos obligatorios", missing);
  }
}

export function parsePagination(query = {}) {
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, Number.parseInt(query.limit, 10) || 20));

  return { page, limit, offset: (page - 1) * limit };
}
