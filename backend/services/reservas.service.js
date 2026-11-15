import { ReservaModel } from "../models/reserva.model.js";
import * as habitacionesRepository from "../repositories/habitaciones.repository.js";
import * as reservasRepository from "../repositories/reservas.repository.js";
import * as serviciosRepository from "../repositories/servicios.repository.js";
import * as usuariosRepository from "../repositories/usuarios.repository.js";
import { HttpError } from "../utils/httpError.js";
import {
  cleanString,
  parseDate,
  parseEnum,
  parseId,
  parseInteger,
  parsePagination,
  requireFields,
} from "../utils/validate.js";

function normalizar(body, { parcial = false } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new HttpError(400, "El cuerpo de la petición debe ser un objeto JSON");
  }

  const data = {};
  const errores = [];
  const tiene = (campo) => Object.prototype.hasOwnProperty.call(body, campo);

  if (tiene("id_usuario")) {
    data.id_usuario = parseId(body.id_usuario, "id_usuario");
  } else if (!parcial) {
    errores.push("id_usuario es obligatorio");
  }

  if (tiene("id_habitacion")) {
    data.id_habitacion = parseId(body.id_habitacion, "id_habitacion");
  } else if (!parcial) {
    errores.push("id_habitacion es obligatorio");
  }

  if (tiene("fecha_inicio")) {
    data.fecha_inicio = parseDate(body.fecha_inicio, "fecha_inicio");
  } else if (!parcial) {
    errores.push("fecha_inicio es obligatoria");
  }

  if (tiene("fecha_fin")) {
    data.fecha_fin = parseDate(body.fecha_fin, "fecha_fin");
  } else if (!parcial) {
    errores.push("fecha_fin es obligatoria");
  }

  if (tiene("estado")) {
    data.estado = parseEnum(body.estado, ReservaModel.estados, "estado");
  }

  if (errores.length) {
    throw new HttpError(400, "Datos de reserva inválidos", errores);
  }

  return data;
}

function validarRango(fechaInicio, fechaFin) {
  if (fechaFin <= fechaInicio) {
    throw new HttpError(400, "fecha_fin debe ser posterior a fecha_inicio");
  }
}

async function asegurarUsuario(id) {
  const usuario = await usuariosRepository.findById(id);
  if (!usuario) {
    throw new HttpError(400, `El usuario ${id} no existe`);
  }
}

async function asegurarHabitacion(id) {
  const habitacion = await habitacionesRepository.findById(id);
  if (!habitacion) {
    throw new HttpError(400, `La habitación ${id} no existe`);
  }
}

async function asegurarReserva(id) {
  const reserva = await reservasRepository.findById(id);
  if (!reserva) {
    throw new HttpError(404, "Reserva no encontrada");
  }
  return reserva;
}

async function normalizarServicios(valor) {
  if (valor === undefined) return [];
  if (!Array.isArray(valor)) {
    throw new HttpError(400, "servicios debe ser un arreglo");
  }

  const servicios = [];

  for (const item of valor) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      throw new HttpError(
        400,
        "Cada servicio debe ser un objeto { id_servicio, cantidad }"
      );
    }

    const idServicio = parseId(item.id_servicio, "id_servicio");
    const cantidad =
      item.cantidad === undefined
        ? 1
        : parseInteger(item.cantidad, "cantidad", { min: 1, max: 999 });

    const servicio = await serviciosRepository.findById(idServicio);
    if (!servicio) {
      throw new HttpError(400, `El servicio ${idServicio} no existe`);
    }

    servicios.push({ id_servicio: idServicio, cantidad });
  }

  return servicios;
}

async function obtenerDetalle(id) {
  const reserva = await reservasRepository.findDetailById(id);
  if (!reserva) return null;

  const [servicios, pagos] = await Promise.all([
    reservasRepository.findServicios(id),
    reservasRepository.findPagos(id),
  ]);

  const totalServicios = servicios.reduce(
    (total, item) => total + Number(item.subtotal),
    0
  );
  const totalPagado = pagos
    .filter((pago) => pago.estado === "pagado")
    .reduce((total, pago) => total + Number(pago.monto), 0);

  return {
    ...reserva,
    servicios,
    pagos,
    totales: {
      servicios: Math.round(totalServicios * 100) / 100,
      pagado: Math.round(totalPagado * 100) / 100,
    },
  };
}

export async function listar(query = {}) {
  const { page, limit, offset } = parsePagination(query);

  const { rows, total } = await reservasRepository.findAll({
    estado:
      query.estado !== undefined
        ? parseEnum(query.estado, ReservaModel.estados, "estado")
        : undefined,
    idUsuario:
      query.id_usuario !== undefined
        ? parseId(query.id_usuario, "id_usuario")
        : undefined,
    idHabitacion:
      query.id_habitacion !== undefined
        ? parseId(query.id_habitacion, "id_habitacion")
        : undefined,
    desde:
      query.desde !== undefined ? parseDate(query.desde, "desde") : undefined,
    hasta:
      query.hasta !== undefined ? parseDate(query.hasta, "hasta") : undefined,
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
  const id = parseId(idParam, "id_reserva");
  const reserva = await obtenerDetalle(id);

  if (!reserva) {
    throw new HttpError(404, "Reserva no encontrada");
  }

  return reserva;
}

export async function crear(body) {
  requireFields(body, [
    "id_usuario",
    "id_habitacion",
    "fecha_inicio",
    "fecha_fin",
  ]);

  const datos = normalizar(body);
  validarRango(datos.fecha_inicio, datos.fecha_fin);

  await asegurarUsuario(datos.id_usuario);
  await asegurarHabitacion(datos.id_habitacion);

  const disponible = await reservasRepository.isHabitacionDisponible(
    datos.id_habitacion,
    datos.fecha_inicio,
    datos.fecha_fin
  );
  if (!disponible) {
    throw new HttpError(409, "La habitación no está disponible en esas fechas");
  }

  const servicios = await normalizarServicios(body.servicios);
  const id = await reservasRepository.createWithServicios({
    reserva: datos,
    servicios,
  });

  return obtenerDetalle(id);
}

export async function actualizar(idParam, body) {
  const id = parseId(idParam, "id_reserva");
  const actual = await asegurarReserva(id);
  const datos = normalizar(body, { parcial: true });

  const cambios = {};
  for (const campo of ReservaModel.updatableFields) {
    if (datos[campo] !== undefined) cambios[campo] = datos[campo];
  }

  if (!Object.keys(cambios).length) {
    throw new HttpError(400, "No hay campos para actualizar");
  }

  if (datos.id_usuario !== undefined) {
    await asegurarUsuario(datos.id_usuario);
  }
  if (datos.id_habitacion !== undefined) {
    await asegurarHabitacion(datos.id_habitacion);
  }

  const nuevo = { ...actual, ...datos };
  validarRango(nuevo.fecha_inicio, nuevo.fecha_fin);

  const estadoActivo = ReservaModel.estadosActivos.includes(nuevo.estado);
  const cambioFechasOHabitacion =
    datos.fecha_inicio !== undefined ||
    datos.fecha_fin !== undefined ||
    datos.id_habitacion !== undefined;
  const pasaAActivo =
    estadoActivo && !ReservaModel.estadosActivos.includes(actual.estado);

  if (estadoActivo && (cambioFechasOHabitacion || pasaAActivo)) {
    const disponible = await reservasRepository.isHabitacionDisponible(
      nuevo.id_habitacion,
      nuevo.fecha_inicio,
      nuevo.fecha_fin,
      id
    );
    if (!disponible) {
      throw new HttpError(
        409,
        "La habitación no está disponible en esas fechas"
      );
    }
  }

  await reservasRepository.update(id, cambios);
  return obtenerDetalle(id);
}

export async function cambiarEstado(idParam, body) {
  const id = parseId(idParam, "id_reserva");
  const actual = await asegurarReserva(id);
  const estado = parseEnum(body?.estado, ReservaModel.estados, "estado");

  if (
    ReservaModel.estadosActivos.includes(estado) &&
    !ReservaModel.estadosActivos.includes(actual.estado)
  ) {
    const disponible = await reservasRepository.isHabitacionDisponible(
      actual.id_habitacion,
      actual.fecha_inicio,
      actual.fecha_fin,
      id
    );
    if (!disponible) {
      throw new HttpError(
        409,
        "No se puede activar la reserva porque la habitación ya está ocupada en esas fechas"
      );
    }
  }

  await reservasRepository.updateEstado(id, estado);
  return obtenerDetalle(id);
}

export async function eliminar(idParam, query = {}) {
  const id = parseId(idParam, "id_reserva");
  await asegurarReserva(id);

  const forzado = query.force === "true";

  if (!forzado) {
    const { pagos, servicios } = await reservasRepository.countDependencias(id);

    if (pagos > 0 || servicios > 0) {
      throw new HttpError(
        409,
        "La reserva tiene pagos o servicios asociados. Use ?force=true para eliminarla junto con sus registros"
      );
    }

    await reservasRepository.remove(id);
  } else {
    await reservasRepository.removeCascade(id);
  }

  return { id, forzado };
}

export async function listarServicios(idParam) {
  const id = parseId(idParam, "id_reserva");
  await asegurarReserva(id);
  return reservasRepository.findServicios(id);
}

export async function agregarServicio(idParam, body) {
  const id = parseId(idParam, "id_reserva");
  await asegurarReserva(id);

  requireFields(body, ["id_servicio"]);
  const idServicio = parseId(body.id_servicio, "id_servicio");
  const cantidad =
    body.cantidad === undefined
      ? 1
      : parseInteger(body.cantidad, "cantidad", { min: 1, max: 999 });

  const servicio = await serviciosRepository.findById(idServicio);
  if (!servicio) {
    throw new HttpError(404, "Servicio adicional no encontrado");
  }

  await reservasRepository.addServicio(id, idServicio, cantidad);
  return reservasRepository.findServicioAsociado(id, idServicio);
}

export async function quitarServicio(idParam, idServicioParam) {
  const id = parseId(idParam, "id_reserva");
  const idServicio = parseId(idServicioParam, "id_servicio");
  await asegurarReserva(id);

  const eliminado = await reservasRepository.removeServicio(id, idServicio);
  if (!eliminado) {
    throw new HttpError(404, "El servicio no está asociado a esta reserva");
  }

  return { id, id_servicio: idServicio };
}
