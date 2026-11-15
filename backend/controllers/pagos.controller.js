import * as pagosService from "../services/pagos.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listar = asyncHandler(async (req, res) => {
  res.json(await pagosService.listar(req.query));
});

export const resumen = asyncHandler(async (req, res) => {
  res.json({ data: await pagosService.resumen() });
});

export const obtener = asyncHandler(async (req, res) => {
  const pago = await pagosService.obtener(req.params.id);
  res.json({ data: pago });
});

export const crear = asyncHandler(async (req, res) => {
  const pago = await pagosService.crear(req.body);
  res.status(201).json({
    mensaje: "Pago registrado correctamente",
    data: pago,
  });
});

export const actualizar = asyncHandler(async (req, res) => {
  const pago = await pagosService.actualizar(req.params.id, req.body);
  res.json({
    mensaje: "Pago actualizado correctamente",
    data: pago,
  });
});

export const cambiarEstado = asyncHandler(async (req, res) => {
  const pago = await pagosService.cambiarEstado(req.params.id, req.body);
  res.json({
    mensaje: "Estado del pago actualizado",
    data: pago,
  });
});

export const eliminar = asyncHandler(async (req, res) => {
  await pagosService.eliminar(req.params.id);
  res.json({ mensaje: "Pago eliminado correctamente" });
});
