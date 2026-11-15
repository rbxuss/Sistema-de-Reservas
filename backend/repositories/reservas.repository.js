import { pool } from "../config/db.js";
import { ReservaModel } from "../models/reserva.model.js";

const TABLE = ReservaModel.table;
const PK = ReservaModel.primaryKey;

export async function findById(id) {
  const [rows] = await pool.query(
    `SELECT * FROM ${TABLE} WHERE ${PK} = ? LIMIT 1`,
    [id]
  );
  return rows[0] ?? null;
}

export async function findDetailById(id) {
  const [rows] = await pool.query(
    `SELECT r.*,
            CONCAT(u.nombre, ' ', u.apellido) AS huesped,
            u.email,
            u.telefono,
            h.numero_habitacion,
            h.tipo,
            h.precio_noche
     FROM ${TABLE} r
     JOIN usuarios u ON u.id_usuario = r.id_usuario
     JOIN habitaciones h ON h.id_habitacion = r.id_habitacion
     WHERE r.${PK} = ?
     LIMIT 1`,
    [id]
  );
  return rows[0] ?? null;
}

export async function findAll({
  estado,
  idUsuario,
  idHabitacion,
  desde,
  hasta,
  search,
  limit,
  offset,
}) {
  const where = [];
  const params = [];

  if (estado) {
    where.push("r.estado = ?");
    params.push(estado);
  }

  if (idUsuario !== undefined) {
    where.push("r.id_usuario = ?");
    params.push(idUsuario);
  }

  if (idHabitacion !== undefined) {
    where.push("r.id_habitacion = ?");
    params.push(idHabitacion);
  }

  if (desde) {
    where.push("r.fecha_fin >= ?");
    params.push(desde);
  }

  if (hasta) {
    where.push("r.fecha_inicio <= ?");
    params.push(hasta);
  }

  if (search) {
    const like = `%${search}%`;
    where.push(
      "(CONCAT(u.nombre, ' ', u.apellido) LIKE ? OR u.email LIKE ? OR h.numero_habitacion LIKE ?)"
    );
    params.push(like, like, like);
  }

  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const joins = `
    FROM ${TABLE} r
    JOIN usuarios u ON u.id_usuario = r.id_usuario
    JOIN habitaciones h ON h.id_habitacion = r.id_habitacion`;

  const [[{ total }]] = await pool.query(
    `SELECT COUNT(*) AS total ${joins} ${whereSql}`,
    params
  );

  const [rows] = await pool.query(
    `SELECT r.*,
            CONCAT(u.nombre, ' ', u.apellido) AS huesped,
            u.email,
            h.numero_habitacion,
            h.tipo
     ${joins}
     ${whereSql}
     ORDER BY r.${PK} DESC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );

  return { rows, total };
}

export async function isHabitacionDisponible(
  idHabitacion,
  fechaInicio,
  fechaFin,
  excluirId = null
) {
  const activos = ReservaModel.estadosActivos;
  const placeholders = activos.map(() => "?").join(", ");
  const params = [idHabitacion, ...activos, fechaFin, fechaInicio];

  let extra = "";
  if (excluirId !== null) {
    extra = `AND ${PK} <> ?`;
    params.push(excluirId);
  }

  const [rows] = await pool.query(
    `SELECT ${PK}
     FROM ${TABLE}
     WHERE id_habitacion = ?
       AND estado IN (${placeholders})
       AND fecha_inicio < ?
       AND fecha_fin > ?
       ${extra}
     LIMIT 1`,
    params
  );

  return rows.length === 0;
}

export async function createWithServicios({ reserva, servicios = [] }) {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [resultado] = await connection.query(
      `INSERT INTO ${TABLE}
         (id_usuario, id_habitacion, fecha_inicio, fecha_fin, estado)
       VALUES (?, ?, ?, ?, ?)`,
      [
        reserva.id_usuario,
        reserva.id_habitacion,
        reserva.fecha_inicio,
        reserva.fecha_fin,
        reserva.estado ?? ReservaModel.defaults.estado,
      ]
    );

    for (const item of servicios) {
      await connection.query(
        `INSERT INTO reserva_servicio (id_reserva, id_servicio, cantidad)
         VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE cantidad = VALUES(cantidad)`,
        [resultado.insertId, item.id_servicio, item.cantidad]
      );
    }

    await connection.commit();
    return resultado.insertId;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function update(id, data) {
  const columnas = Object.keys(data).filter((columna) =>
    ReservaModel.updatableFields.includes(columna)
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

export async function countDependencias(id) {
  const [[pagos]] = await pool.query(
    "SELECT COUNT(*) AS total FROM pagos WHERE id_reserva = ?",
    [id]
  );
  const [[servicios]] = await pool.query(
    "SELECT COUNT(*) AS total FROM reserva_servicio WHERE id_reserva = ?",
    [id]
  );

  return { pagos: pagos.total, servicios: servicios.total };
}

export async function removeCascade(id) {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();
    await connection.query("DELETE FROM reserva_servicio WHERE id_reserva = ?", [id]);
    await connection.query("DELETE FROM pagos WHERE id_reserva = ?", [id]);
    await connection.query(`DELETE FROM ${TABLE} WHERE ${PK} = ?`, [id]);
    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function findServicios(idReserva) {
  const [rows] = await pool.query(
    `SELECT rs.id_servicio,
            s.nombre_servicio,
            s.descripcion,
            s.precio,
            rs.cantidad,
            ROUND(s.precio * rs.cantidad, 2) AS subtotal
     FROM reserva_servicio rs
     JOIN servicios_adicionales s ON s.id_servicio = rs.id_servicio
     WHERE rs.id_reserva = ?
     ORDER BY s.nombre_servicio ASC`,
    [idReserva]
  );

  return rows;
}

export async function findPagos(idReserva) {
  const [rows] = await pool.query(
    `SELECT id_pago, monto, metodo_pago, estado, fecha_pago
     FROM pagos
     WHERE id_reserva = ?
     ORDER BY fecha_pago DESC`,
    [idReserva]
  );

  return rows;
}

export async function addServicio(idReserva, idServicio, cantidad) {
  await pool.query(
    `INSERT INTO reserva_servicio (id_reserva, id_servicio, cantidad)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE cantidad = VALUES(cantidad)`,
    [idReserva, idServicio, cantidad]
  );
}

export async function findServicioAsociado(idReserva, idServicio) {
  const [rows] = await pool.query(
    `SELECT rs.id_servicio,
            s.nombre_servicio,
            s.precio,
            rs.cantidad,
            ROUND(s.precio * rs.cantidad, 2) AS subtotal
     FROM reserva_servicio rs
     JOIN servicios_adicionales s ON s.id_servicio = rs.id_servicio
     WHERE rs.id_reserva = ? AND rs.id_servicio = ?`,
    [idReserva, idServicio]
  );

  return rows[0] ?? null;
}

export async function removeServicio(idReserva, idServicio) {
  const [resultado] = await pool.query(
    "DELETE FROM reserva_servicio WHERE id_reserva = ? AND id_servicio = ?",
    [idReserva, idServicio]
  );

  return resultado.affectedRows > 0;
}
