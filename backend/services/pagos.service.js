import { PagoModel } from "../models/pago.model.js";
import * as pagosRepository from "../repositories/pagos.repository.js";
import * as reservasRepository from "../repositories/reservas.repository.js";
import { HttpError } from "../utils/httpError.js";
import {
  parseDecimal,
  parseEnum,
  parseId,
  parsePagination,
} from "../utils/validate.js";

async function asegurarReserva(id) {
  const reserva = await reservasRepository.findById(id);
  if (!reserva) {
    throw new HttpError(400, `La reserva ${id} no existe`);
  }
}

function normalizar(body, { parcial = false } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new HttpError(400, "El cuerpo de la petición debe ser un objeto JSON");
  }

  const data = {};
  const errores = [];
  const tiene = (campo) => Object.prototype.hasOwnProperty.call(body, campo);

  if (tiene("id_reserva")) {
    data.id_reserva = parseId(body.id_reserva, "id_reserva");
  } else if (!parcial) {
    errores.push("id_reserva es obligatorio");
  }

  if (tiene("monto")) {
    data.monto = parseDecimal(body.monto, "monto", { min: 0.01 });
  } else if (!parcial) {
    errores.push("monto es obligatorio");
  }

  if (tiene("metodo_pago")) {
    data.metodo_pago = parseEnum(
      body.metodo_pago,
      PagoModel.metodos,
      "metodo_pago"
    );
  } else if (!parcial) {
    errores.push("metodo_pago es obligatorio");
  }

  if (tiene("estado")) {
    data.estado = parseEnum(body.estado, PagoModel.estados, "estado");
  }

  if (errores.length) {
    throw new HttpError(400, "Datos de pago inválidos", errores);
  }

  return data;
}

export async function listar(query = {}) {
  const { page, limit, offset } = parsePagination(query);

  const { rows, total } = await pagosRepository.findAll({
    estado:
      query.estado !== undefined
        ? parseEnum(query.estado, PagoModel.estados, "estado")
        : undefined,
    metodoPago:
      query.metodo_pago !== undefined
        ? parseEnum(query.metodo_pago, PagoModel.metodos, "metodo_pago")
        : undefined,
    idReserva:
      query.id_reserva !== undefined
        ? parseId(query.id_reserva, "id_reserva")
        : undefined,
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

export async function resumen() {
  return pagosRepository.resumen();
}

export async function obtener(idParam) {
  const id = parseId(idParam, "id_pago");
  const pago = await pagosRepository.findById(id);

  if (!pago) {
    throw new HttpError(404, "Pago no encontrado");
  }

  return pago;
}

export async function crear(body) {
  const datos = normalizar(body);
  await asegurarReserva(datos.id_reserva);

  return pagosRepository.create(datos);
}

export async function actualizar(idParam, body) {
  const id = parseId(idParam, "id_pago");
  const actual = await pagosRepository.findById(id);

  if (!actual) {
    throw new HttpError(404, "Pago no encontrado");
  }

  const datos = normalizar(body, { parcial: true });
  const cambios = {};

  for (const campo of PagoModel.updatableFields) {
    if (datos[campo] !== undefined) cambios[campo] = datos[campo];
  }

  if (!Object.keys(cambios).length) {
    throw new HttpError(400, "No hay campos para actualizar");
  }

  if (datos.id_reserva !== undefined) {
    await asegurarReserva(datos.id_reserva);
  }

  return pagosRepository.update(id, cambios);
}

export async function cambiarEstado(idParam, body) {
  const id = parseId(idParam, "id_pago");
  const actual = await pagosRepository.findById(id);

  if (!actual) {
    throw new HttpError(404, "Pago no encontrado");
  }

  const estado = parseEnum(body?.estado, PagoModel.estados, "estado");
  return pagosRepository.updateEstado(id, estado);
}

export async function eliminar(idParam) {
  const id = parseId(idParam, "id_pago");
  const actual = await pagosRepository.findById(id);

  if (!actual) {
    throw new HttpError(404, "Pago no encontrado");
  }

  await pagosRepository.remove(id);
  return { id };
}
