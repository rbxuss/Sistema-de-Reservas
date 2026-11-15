import { pool } from "../config/db.js";
import { PagoModel } from "../models/pago.model.js";

const TABLE = PagoModel.table;
const PK = PagoModel.primaryKey;

const SELECT_PAGO = `SELECT p.*,
                            r.fecha_inicio,
                            r.fecha_fin,
                            r.estado AS estado_reserva,
                            CONCAT(u.nombre, ' ', u.apellido) AS huesped
                     FROM ${TABLE} p
                     JOIN reservas r ON r.id_reserva = p.id_reserva
                     JOIN usuarios u ON u.id_usuario = r.id_usuario`;

export async function findById(id) {
  const [rows] = await pool.query(
    `${SELECT_PAGO} WHERE p.${PK} = ? LIMIT 1`,
    [id]
  );
  return rows[0] ?? null;
}

export async function findAll({
  estado,
  metodoPago,
  idReserva,
  limit,
  offset,
}) {
  const where = [];
  const params = [];

  if (estado) {
    where.push("p.estado = ?");
    params.push(estado);
  }

  if (metodoPago) {
    where.push("p.metodo_pago = ?");
    params.push(metodoPago);
  }

  if (idReserva !== undefined) {
    where.push("p.id_reserva = ?");
    params.push(idReserva);
  }

  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const joins = `
    FROM ${TABLE} p
    JOIN reservas r ON r.id_reserva = p.id_reserva
    JOIN usuarios u ON u.id_usuario = r.id_usuario`;

  const [[{ total }]] = await pool.query(
    `SELECT COUNT(*) AS total ${joins} ${whereSql}`,
    params
  );

  const [rows] = await pool.query(
    `${SELECT_PAGO}
     ${whereSql}
     ORDER BY p.${PK} DESC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );

  return { rows, total };
}

export async function create({ id_reserva, monto, metodo_pago, estado }) {
  const [resultado] = await pool.query(
    `INSERT INTO ${TABLE} (id_reserva, monto, metodo_pago, estado)
     VALUES (?, ?, ?, ?)`,
    [id_reserva, monto, metodo_pago, estado ?? PagoModel.defaults.estado]
  );

  return findById(resultado.insertId);
}

export async function update(id, data) {
  const columnas = Object.keys(data).filter((columna) =>
    PagoModel.updatableFields.includes(columna)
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

export async function resumen() {
  const [porEstado] = await pool.query(
    `SELECT estado,
            COUNT(*) AS cantidad,
            COALESCE(SUM(monto), 0) AS total
     FROM ${TABLE}
     GROUP BY estado`
  );

  const [[total]] = await pool.query(
    `SELECT COUNT(*) AS cantidad,
            COALESCE(SUM(monto), 0) AS total
     FROM ${TABLE}`
  );

  return { por_estado: porEstado, total };
}
