import * as usuariosService from "../services/usuarios.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
//import jwt from "jsonwebtoken";
//import { jwt_secret } from "../config/env.js";

//const token = jwt.sign({id : usuario.id}, jwt_secret, { expiresIn: "15m" });

export const listar = asyncHandler(async (req, res) => {
  res.json(await usuariosService.listar(req.query));
});

export const obtener = asyncHandler(async (req, res) => {
  const usuario = await usuariosService.obtener(req.params.id);
  res.json({ data: usuario });
});

export const crear = asyncHandler(async (req, res) => {
  const usuario = await usuariosService.crear(req.body);
  res.status(201).json({
    mensaje: "Usuario creado correctamente",
    data: usuario,
  });
});

export const registrar = asyncHandler(async (req, res) => {
  const usuario = await usuariosService.registrar(req.body);
  res.status(201).json({
    mensaje: "Usuario registrado correctamente",
    data: usuario,
  });
});

export const login = asyncHandler(async (req, res) => {
  const usuario = await usuariosService.login(req.body);
  res.json({
    mensaje: "Inicio de sesión correcto",
    data: usuario,
  });
});

export const actualizar = asyncHandler(async (req, res) => {
  const usuario = await usuariosService.actualizar(req.params.id, req.body);
  res.json({
    mensaje: "Usuario actualizado correctamente",
    data: usuario,
  });
});

export const eliminar = asyncHandler(async (req, res) => {
  await usuariosService.eliminar(req.params.id);
  res.json({ mensaje: "Usuario eliminado correctamente" });
});
