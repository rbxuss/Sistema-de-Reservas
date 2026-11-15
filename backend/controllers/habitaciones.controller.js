import * as habitacionesService from "../services/habitaciones.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listar = asyncHandler(async (req, res) => {
  res.json(await habitacionesService.listar(req.query));
});

export const disponibles = asyncHandler(async (req, res) => {
  res.json(await habitacionesService.disponibles(req.query));
});

export const obtener = asyncHandler(async (req, res) => {
  const habitacion = await habitacionesService.obtener(req.params.id);
  res.json({ data: habitacion });
});

export const crear = asyncHandler(async (req, res) => {
  const habitacion = await habitacionesService.crear(req.body);
  res.status(201).json({
    mensaje: "Habitación creada correctamente",
    data: habitacion,
  });
});

export const actualizar = asyncHandler(async (req, res) => {
  const habitacion = await habitacionesService.actualizar(
    req.params.id,
    req.body
  );
  res.json({
    mensaje: "Habitación actualizada correctamente",
    data: habitacion,
  });
});

export const cambiarEstado = asyncHandler(async (req, res) => {
  const habitacion = await habitacionesService.cambiarEstado(
    req.params.id,
    req.body
  );
  res.json({
    mensaje: "Estado de la habitación actualizado",
    data: habitacion,
  });
});

export const eliminar = asyncHandler(async (req, res) => {
  await habitacionesService.eliminar(req.params.id);
  res.json({ mensaje: "Habitación eliminada correctamente" });
});
