import { ServicioModel } from "../models/servicio.model.js";
import * as serviciosRepository from "../repositories/servicios.repository.js";
import { HttpError } from "../utils/httpError.js";
import {
  cleanString,
  parseDecimal,
  parseId,
  parsePagination,
} from "../utils/validate.js";

function normalizar(body, { parcial = false } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new HttpError(400, "El cuerpo de la petición debe ser un objeto JSON");
  }

  const data = {};
  const errores = [];
  const tiene = (campo) => Object.prototype.hasOwnProperty.call(body, campo);

  if (!parcial || tiene("nombre_servicio")) {
    const nombre = cleanString(body.nombre_servicio);
    if (!nombre) {
      if (!parcial) errores.push("El nombre del servicio es obligatorio");
    } else if (nombre.length > 100) {
      errores.push("El nombre del servicio no puede superar 100 caracteres");
    } else {
      data.nombre_servicio = nombre;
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

  if (tiene("precio")) {
    data.precio = parseDecimal(body.precio, "precio", { min: 0 });
  } else if (!parcial) {
    errores.push("El precio es obligatorio");
  }

  if (errores.length) {
    throw new HttpError(400, "Datos del servicio inválidos", errores);
  }

  return data;
}

export async function listar(query = {}) {
  const { page, limit, offset } = parsePagination(query);
  const { rows, total } = await serviciosRepository.findAll({
    search: cleanString(query.search),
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

export async function obtener(idParam) {
  const id = parseId(idParam, "id_servicio");
  const servicio = await serviciosRepository.findById(id);

  if (!servicio) {
    throw new HttpError(404, "Servicio adicional no encontrado");
  }

  return servicio;
}

export async function crear(body) {
  const datos = normalizar(body);
  return serviciosRepository.create(datos);
}

export async function actualizar(idParam, body) {
  const id = parseId(idParam, "id_servicio");
  const actual = await serviciosRepository.findById(id);

  if (!actual) {
    throw new HttpError(404, "Servicio adicional no encontrado");
  }

  const datos = normalizar(body, { parcial: true });
  const cambios = {};

  for (const campo of ServicioModel.updatableFields) {
    if (datos[campo] !== undefined) cambios[campo] = datos[campo];
  }

  if (!Object.keys(cambios).length) {
    throw new HttpError(400, "No hay campos para actualizar");
  }

  return serviciosRepository.update(id, cambios);
}

export async function eliminar(idParam) {
  const id = parseId(idParam, "id_servicio");
  const actual = await serviciosRepository.findById(id);

  if (!actual) {
    throw new HttpError(404, "Servicio adicional no encontrado");
  }

  await serviciosRepository.remove(id);
  return { id };
}
