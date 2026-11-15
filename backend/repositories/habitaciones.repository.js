import { pool } from "../config/db.js";
import { HabitacionModel } from "../models/habitacion.model.js";

const TABLE = HabitacionModel.table;
const PK = HabitacionModel.primaryKey;

export async function findById(id) {
  const [rows] = await pool.query(
    `SELECT * FROM ${TABLE} WHERE ${PK} = ? LIMIT 1`,
    [id]
  );
  return rows[0] ?? null;
}

export async function findAll({
  tipo,
  estado,
  capacidadMin,
  search,
  limit,
  offset,
}) {
  const where = [];
  const params = [];

  if (tipo) {
    where.push("tipo = ?");
    params.push(tipo);
  }

  if (estado) {
    where.push("estado = ?");
    params.push(estado);
  }

  if (capacidadMin !== undefined) {
    where.push("capacidad >= ?");
    params.push(capacidadMin);
  }

  if (search) {
    const like = `%${search}%`;
    where.push("(numero_habitacion LIKE ? OR tipo LIKE ? OR descripcion LIKE ?)");
    params.push(like, like, like);
  }

  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";

  const [[{ total }]] = await pool.query(
    `SELECT COUNT(*) AS total FROM ${TABLE} ${whereSql}`,
    params
  );

  const [rows] = await pool.query(
    `SELECT * FROM ${TABLE}
     ${whereSql}
     ORDER BY numero_habitacion ASC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );

  return { rows, total };
}

export async function findDisponibles({
  fechaInicio,
  fechaFin,
  tipo,
  capacidadMin,
}) {
  const where = [
    "h.estado <> 'mantenimiento'",
    `NOT EXISTS (
      SELECT 1
      FROM reservas r
      WHERE r.id_habitacion = h.id_habitacion
        AND r.estado IN ('pendiente', 'confirmada')
        AND r.fecha_inicio < ?
        AND r.fecha_fin > ?
    )`,
  ];
  const params = [fechaFin, fechaInicio];

  if (tipo) {
    where.push("h.tipo = ?");
    params.push(tipo);
  }

  if (capacidadMin !== undefined) {
    where.push("h.capacidad >= ?");
    params.push(capacidadMin);
  }

  const [rows] = await pool.query(
    `SELECT h.*
     FROM ${TABLE} h
     WHERE ${where.join(" AND ")}
     ORDER BY h.numero_habitacion ASC`,
    params
  );

  return rows;
}

export async function create(data) {
  const [resultado] = await pool.query(
    `INSERT INTO ${TABLE}
       (numero_habitacion, tipo, descripcion, precio_noche, estado, capacidad)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      data.numero_habitacion,
      data.tipo,
      data.descripcion ?? null,
      data.precio_noche,
      data.estado ?? HabitacionModel.defaults.estado,
      data.capacidad,
    ]
  );

  return findById(resultado.insertId);
}

export async function update(id, data) {
  const columnas = Object.keys(data).filter((columna) =>
    HabitacionModel.updatableFields.includes(columna)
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

export async function updateEstado(id, estado) {
  await pool.query(`UPDATE ${TABLE} SET estado = ? WHERE ${PK} = ?`, [estado, id]);
  return findById(id);
}

export async function remove(id) {
  const [resultado] = await pool.query(`DELETE FROM ${TABLE} WHERE ${PK} = ?`, [id]);
  return resultado.affectedRows > 0;
}
