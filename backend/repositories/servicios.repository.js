import { pool } from "../config/db.js";
import { ServicioModel } from "../models/servicio.model.js";

const TABLE = ServicioModel.table;
const PK = ServicioModel.primaryKey;

export async function findById(id) {
  const [rows] = await pool.query(
    `SELECT * FROM ${TABLE} WHERE ${PK} = ? LIMIT 1`,
    [id]
  );
  return rows[0] ?? null;
}

export async function findAll({ search, limit, offset }) {
  const where = [];
  const params = [];

  if (search) {
    const like = `%${search}%`;
    where.push("(nombre_servicio LIKE ? OR descripcion LIKE ?)");
    params.push(like, like);
  }

  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";

  const [[{ total }]] = await pool.query(
    `SELECT COUNT(*) AS total FROM ${TABLE} ${whereSql}`,
    params
  );

  const [rows] = await pool.query(
    `SELECT * FROM ${TABLE}
     ${whereSql}
     ORDER BY nombre_servicio ASC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );

  return { rows, total };
}

export async function create(data) {
  const [resultado] = await pool.query(
    `INSERT INTO ${TABLE} (nombre_servicio, descripcion, precio)
     VALUES (?, ?, ?)`,
    [data.nombre_servicio, data.descripcion ?? null, data.precio]
  );

  return findById(resultado.insertId);
}

export async function update(id, data) {
  const columnas = Object.keys(data).filter((columna) =>
    ServicioModel.updatableFields.includes(columna)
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
