import { HabitacionModel } from "../models/habitacion.model.js";
import * as habitacionesRepository from "../repositories/habitaciones.repository.js";
import { HttpError } from "../utils/httpError.js";
import {
  cleanString,
  parseDate,
  parseDecimal,
  parseEnum,
  parseId,
  parseInteger,
  parsePagination,
} from "../utils/validate.js";

function normalizar(body, { parcial = false } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new HttpError(400, "El cuerpo de la petición debe ser un objeto JSON");
  }

  const data = {};
  const errores = [];
  const tiene = (campo) => Object.prototype.hasOwnProperty.call(body, campo);

  if (!parcial || tiene("numero_habitacion")) {
    const numero = cleanString(body.numero_habitacion);
    if (!numero) {
      if (!parcial) errores.push("El número de habitación es obligatorio");
    } else if (numero.length > 10) {
      errores.push("El número de habitación no puede superar 10 caracteres");
    } else {
      data.numero_habitacion = numero;
    }
  }

  if (!parcial || tiene("tipo")) {
    if (!tiene("tipo")) errores.push("El tipo de habitación es obligatorio");
    else data.tipo = parseEnum(body.tipo, HabitacionModel.tipos, "tipo");
  }

  if (!parcial || tiene("precio_noche")) {
    if (!tiene("precio_noche")) {
      errores.push("El precio por noche es obligatorio");
    } else {
      data.precio_noche = parseDecimal(body.precio_noche, "precio_noche", {
        min: 0,
      });
    }
  }

  if (!parcial || tiene("capacidad")) {
    if (!tiene("capacidad")) {
      errores.push("La capacidad es obligatoria");
    } else {
      data.capacidad = parseInteger(body.capacidad, "capacidad", {
        min: 1,
        max: 100,
      });
    }
  }

  if (tiene("descripcion")) {
    const descripcion =
      typeof body.descripcion === "string" ? body.descripcion.trim() : "";
    if (descripcion.length > 5000) {
      errores.push("La descripción no puede superar 5000 caracteres");
    } else {
      data.descripcion = descripcion || null;
    }
  }

  if (tiene("estado")) {
    data.estado = parseEnum(body.estado, HabitacionModel.estados, "estado");
  }

  if (errores.length) {
    throw new HttpError(400, "Datos de habitación inválidos", errores);
  }

  return data;
}

function filtros(query = {}) {
  return {
    tipo:
      query.tipo !== undefined
        ? parseEnum(query.tipo, HabitacionModel.tipos, "tipo")
        : undefined,
    estado:
      query.estado !== undefined
        ? parseEnum(query.estado, HabitacionModel.estados, "estado")
        : undefined,
    capacidadMin:
      query.capacidad_min !== undefined
        ? parseInteger(query.capacidad_min, "capacidad_min", { min: 1 })
        : undefined,
    search: cleanString(query.search),
  };
}

export async function listar(query = {}) {
  const { page, limit, offset } = parsePagination(query);
  const { rows, total } = await habitacionesRepository.findAll({
    ...filtros(query),
    limit,
    offset,
  });

  return {
    data: rows,
    paginacion: {
      pagina: page,
      limite: limit,
      total,
      total_paginas: Math.ceil(total / limit),
    },
  };
}

export async function disponibles(query = {}) {
  const fechaInicio = parseDate(query.fecha_inicio, "fecha_inicio");
  const fechaFin = parseDate(query.fecha_fin, "fecha_fin");

  if (fechaFin <= fechaInicio) {
    throw new HttpError(400, "fecha_fin debe ser posterior a fecha_inicio");
  }

  const { tipo, capacidadMin } = filtros(query);
  const data = await habitacionesRepository.findDisponibles({
    fechaInicio,
    fechaFin,
    tipo,
    capacidadMin,
  });

  return {
    data,
    filtros: { fecha_inicio: fechaInicio, fecha_fin: fechaFin },
  };
}

export async function obtener(idParam) {
  const id = parseId(idParam, "id_habitacion");
  const habitacion = await habitacionesRepository.findById(id);

  if (!habitacion) {
    throw new HttpError(404, "Habitación no encontrada");
  }

  return habitacion;
}

export async function crear(body) {
  const datos = normalizar(body);
  return habitacionesRepository.create(datos);
}

export async function actualizar(idParam, body) {
  const id = parseId(idParam, "id_habitacion");
  const actual = await habitacionesRepository.findById(id);

  if (!actual) {
    throw new HttpError(404, "Habitación no encontrada");
  }

  const datos = normalizar(body, { parcial: true });
  if (!Object.keys(datos).length) {
    throw new HttpError(400, "No hay campos para actualizar");
  }

  return habitacionesRepository.update(id, datos);
}

export async function cambiarEstado(idParam, body) {
  const id = parseId(idParam, "id_habitacion");
  const actual = await habitacionesRepository.findById(id);

  if (!actual) {
    throw new HttpError(404, "Habitación no encontrada");
  }

  const estado = parseEnum(body?.estado, HabitacionModel.estados, "estado");
  return habitacionesRepository.updateEstado(id, estado);
}

export async function eliminar(idParam) {
  const id = parseId(idParam, "id_habitacion");
  const actual = await habitacionesRepository.findById(id);

  if (!actual) {
    throw new HttpError(404, "Habitación no encontrada");
  }

  await habitacionesRepository.remove(id);
  return { id };
}
