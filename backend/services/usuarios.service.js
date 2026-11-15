import { UsuarioModel } from "../models/usuario.model.js";
import * as usuariosRepository from "../repositories/usuarios.repository.js";
import { HttpError } from "../utils/httpError.js";
import { hashPassword, verifyPassword } from "../utils/password.js";
import {
  cleanString,
  isEmail,
  isPhone,
  parseEnum,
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

  const texto = (campo, { obligatorio = false, max = 255 } = {}) => {
    if (!tiene(campo)) {
      if (obligatorio && !parcial) errores.push(`${campo} es obligatorio`);
      return;
    }

    const valor = cleanString(body[campo]);
    if (!valor && obligatorio) {
      errores.push(`${campo} es obligatorio`);
      return;
    }
    if (valor.length > max) {
      errores.push(`${campo} no puede superar ${max} caracteres`);
      return;
    }
    data[campo] = valor || null;
  };

  texto("nombre", { obligatorio: true, max: 100 });
  texto("apellido", { obligatorio: true, max: 100 });
  texto("email", { obligatorio: true, max: 100 });
  texto("telefono", { max: 20 });

  if (data.email && !isEmail(data.email)) {
    errores.push("El email no es válido");
  }
  if (data.telefono && !isPhone(data.telefono)) {
    errores.push("El teléfono no es válido");
  }

  const contrasena = body.contrasena ?? body.password;
  if (contrasena !== undefined) {
    if (typeof contrasena !== "string" || contrasena.length < 6) {
      errores.push("La contraseña debe tener al menos 6 caracteres");
    } else if (contrasena.length > 128) {
      errores.push("La contraseña no puede superar 128 caracteres");
    } else {
      data.contrasena = contrasena;
    }
  } else if (!parcial) {
    errores.push("La contraseña es obligatoria");
  }

  if (tiene("rol")) {
    data.rol = parseEnum(body.rol, UsuarioModel.roles, "rol");
  }

  if (errores.length) {
    throw new HttpError(400, "Datos de usuario inválidos", errores);
  }

  return data;
}

export async function listar(query = {}) {
  const { page, limit, offset } = parsePagination(query);
  const rol =
    query.rol !== undefined
      ? parseEnum(query.rol, UsuarioModel.roles, "rol")
      : undefined;
  const search = cleanString(query.search);

  const { rows, total } = await usuariosRepository.findAll({
    rol,
    search,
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
  const id = parseId(idParam, "id_usuario");
  const usuario = await usuariosRepository.findById(id);

  if (!usuario) {
    throw new HttpError(404, "Usuario no encontrado");
  }

  return UsuarioModel.toPublic(usuario);
}

export async function crear(body) {
  const datos = normalizar(body);

  const existente = await usuariosRepository.findByEmail(datos.email);
  if (existente) {
    throw new HttpError(409, "Ya existe un usuario con ese email");
  }

  const usuario = await usuariosRepository.create({
    nombre: datos.nombre,
    apellido: datos.apellido,
    email: datos.email,
    telefono: datos.telefono ?? null,
    contrasena: await hashPassword(datos.contrasena),
    rol: datos.rol ?? UsuarioModel.defaults.rol,
  });

  return UsuarioModel.toPublic(usuario);
}

export async function registrar(body) {
  return crear({ ...body, rol: UsuarioModel.defaults.rol });
}

export async function login(body = {}) {
  const email = cleanString(body.email);
  const password = body.contrasena ?? body.password;

  if (!email || typeof password !== "string" || !password) {
    throw new HttpError(400, "Email y contraseña son obligatorios");
  }

  const usuario = await usuariosRepository.findByEmailWithPassword(email);
  const valida = usuario
    ? await verifyPassword(password, usuario.contrasena)
    : false;

  if (!valida) {
    throw new HttpError(401, "Credenciales inválidas");
  }

  return UsuarioModel.toPublic(usuario);
}

export async function actualizar(idParam, body) {
  const id = parseId(idParam, "id_usuario");
  const actual = await usuariosRepository.findById(id);

  if (!actual) {
    throw new HttpError(404, "Usuario no encontrado");
  }

  const datos = normalizar(body, { parcial: true });
  const cambios = {};

  for (const campo of ["nombre", "apellido", "email", "telefono", "rol"]) {
    if (datos[campo] !== undefined) cambios[campo] = datos[campo];
  }

  if (datos.contrasena !== undefined) {
    cambios.contrasena = await hashPassword(datos.contrasena);
  }

  if (!Object.keys(cambios).length) {
    throw new HttpError(400, "No hay campos para actualizar");
  }

  if (datos.email && datos.email !== actual.email) {
    const existente = await usuariosRepository.findByEmail(datos.email);
    if (existente && Number(existente.id_usuario) !== id) {
      throw new HttpError(409, "Ya existe un usuario con ese email");
    }
  }

  const usuario = await usuariosRepository.update(id, cambios);
  return UsuarioModel.toPublic(usuario);
}

export async function eliminar(idParam) {
  const id = parseId(idParam, "id_usuario");
  const actual = await usuariosRepository.findById(id);

  if (!actual) {
    throw new HttpError(404, "Usuario no encontrado");
  }

  await usuariosRepository.remove(id);
  return { id };
}
