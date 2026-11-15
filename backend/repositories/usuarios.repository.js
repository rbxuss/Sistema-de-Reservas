import { pool } from "../config/db.js";
import { UsuarioModel } from "../models/usuario.model.js";

const TABLE = UsuarioModel.table;
const PK = UsuarioModel.primaryKey;
const PUBLIC_COLUMNS = UsuarioModel.publicFields.join(", ");

export async function findById(id) {
  const [rows] = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM ${TABLE} WHERE ${PK} = ? LIMIT 1`,
    [id]
  );
  return rows[0] ?? null;
}

export async function findByEmail(email) {
  const [rows] = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM ${TABLE} WHERE email = ? LIMIT 1`,
    [email]
  );
  return rows[0] ?? null;
}

export async function findByEmailWithPassword(email) {
  const [rows] = await pool.query(
    `SELECT ${PUBLIC_COLUMNS}, contrasena FROM ${TABLE} WHERE email = ? LIMIT 1`,
    [email]
  );
  return rows[0] ?? null;
}

export async function findAll({ rol, search, limit, offset }) {
  const where = [];
  const params = [];

  if (rol) {
    where.push("rol = ?");
    params.push(rol);
  }

  if (search) {
    const like = `%${search}%`;
    where.push("(nombre LIKE ? OR apellido LIKE ? OR email LIKE ?)");
    params.push(like, like, like);
  }

  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";

  const [[{ total }]] = await pool.query(
    `SELECT COUNT(*) AS total FROM ${TABLE} ${whereSql}`,
    params
  );

  const [rows] = await pool.query(
    `SELECT ${PUBLIC_COLUMNS}
     FROM ${TABLE}
     ${whereSql}
     ORDER BY ${PK} DESC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );

  return { rows, total };
}

export async function create({
  nombre,
  apellido,
  email,
  telefono,
  contrasena,
  rol,
}) {
  const [resultado] = await pool.query(
    `INSERT INTO ${TABLE} (nombre, apellido, email, telefono, contrasena, rol)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [nombre, apellido, email, telefono ?? null, contrasena, rol]
  );

  return findById(resultado.insertId);
}

export async function update(id, data) {
  const columnas = Object.keys(data).filter((columna) =>
    UsuarioModel.updatableFields.includes(columna)
  );

  if (!columnas.length) return findById(id);

  const sets = columnas.map((columna) => `${columna} = ?`);
  const valores = columnas.map((columna) => data[columna]);
  valores.push(id);

  await pool.query(
    `UPDATE ${TABLE} SET ${sets.join(", ")} WHERE ${PK} = ?`,
    valores
  );

  return findById(id);
}

export async function remove(id) {
  const [resultado] = await pool.query(`DELETE FROM ${TABLE} WHERE ${PK} = ?`, [id]);
  return resultado.affectedRows > 0;
}
