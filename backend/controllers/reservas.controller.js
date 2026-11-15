import * as reservasService from "../services/reservas.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listar = asyncHandler(async (req, res) => {
  res.json(await reservasService.listar(req.query));
});

export const obtener = asyncHandler(async (req, res) => {
  const reserva = await reservasService.obtener(req.params.id);
  res.json({ data: reserva });
});

export const crear = asyncHandler(async (req, res) => {
  const reserva = await reservasService.crear(req.body);
  res.status(201).json({
    mensaje: "Reserva creada correctamente",
    data: reserva,
  });
});

export const actualizar = asyncHandler(async (req, res) => {
  const reserva = await reservasService.actualizar(req.params.id, req.body);
  res.json({
    mensaje: "Reserva actualizada correctamente",
    data: reserva,
  });
});

export const cambiarEstado = asyncHandler(async (req, res) => {
  const reserva = await reservasService.cambiarEstado(
    req.params.id,
    req.body
  );
  res.json({
    mensaje: "Estado de la reserva actualizado",
    data: reserva,
  });
});

export const eliminar = asyncHandler(async (req, res) => {
  const { forzado } = await reservasService.eliminar(req.params.id, req.query);
  res.json({
    mensaje: forzado
      ? "Reserva y registros asociados eliminados correctamente"
      : "Reserva eliminada correctamente",
  });
});

export const listarServicios = asyncHandler(async (req, res) => {
  const servicios = await reservasService.listarServicios(req.params.id);
  res.json({ data: servicios });
});

export const agregarServicio = asyncHandler(async (req, res) => {
  const servicio = await reservasService.agregarServicio(
    req.params.id,
    req.body
  );
  res.status(201).json({
    mensaje: "Servicio agregado a la reserva",
    data: servicio,
  });
});

export const quitarServicio = asyncHandler(async (req, res) => {
  await reservasService.quitarServicio(
    req.params.id,
    req.params.idServicio
  );
  res.json({ mensaje: "Servicio eliminado de la reserva" });
});
