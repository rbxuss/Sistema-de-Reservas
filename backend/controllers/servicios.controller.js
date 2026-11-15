import * as serviciosService from "../services/servicios.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listar = asyncHandler(async (req, res) => {
  res.json(await serviciosService.listar(req.query));
});

export const obtener = asyncHandler(async (req, res) => {
  const servicio = await serviciosService.obtener(req.params.id);
  res.json({ data: servicio });
});

export const crear = asyncHandler(async (req, res) => {
  const servicio = await serviciosService.crear(req.body);
  res.status(201).json({
    mensaje: "Servicio adicional creado correctamente",
    data: servicio,
  });
});

export const actualizar = asyncHandler(async (req, res) => {
  const servicio = await serviciosService.actualizar(
    req.params.id,
    req.body
  );
  res.json({
    mensaje: "Servicio adicional actualizado correctamente",
    data: servicio,
  });
});

export const eliminar = asyncHandler(async (req, res) => {
  await serviciosService.eliminar(req.params.id);
  res.json({ mensaje: "Servicio adicional eliminado correctamente" });
});
