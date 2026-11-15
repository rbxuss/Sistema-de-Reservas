import { pool } from "../config/db.js";

export async function getResumen() {
  const [
    [[usuarios]],
    [[habitaciones]],
    [[reservas]],
    [[pagos]],
    [proximas],
  ] = await Promise.all([
    pool.query("SELECT COUNT(*) AS total FROM usuarios"),
    pool.query(
      `SELECT COUNT(*) AS total,
              COALESCE(SUM(estado = 'disponible'), 0) AS disponibles,
              COALESCE(SUM(estado = 'ocupada'), 0) AS ocupadas,
              COALESCE(SUM(estado = 'mantenimiento'), 0) AS mantenimiento
       FROM habitaciones`
    ),
    pool.query(
      `SELECT COUNT(*) AS total,
              COALESCE(SUM(estado = 'pendiente'), 0) AS pendientes,
              COALESCE(SUM(estado = 'confirmada'), 0) AS confirmadas,
              COALESCE(SUM(estado = 'cancelada'), 0) AS canceladas,
              COALESCE(SUM(estado = 'finalizada'), 0) AS finalizadas,
              COALESCE(SUM(fecha_inicio = CURDATE() AND estado IN ('pendiente', 'confirmada')), 0) AS checkins_hoy,
              COALESCE(SUM(fecha_fin = CURDATE() AND estado IN ('pendiente', 'confirmada')), 0) AS checkouts_hoy
       FROM reservas`
    ),
    pool.query(
      `SELECT COALESCE(SUM(CASE WHEN estado = 'pagado' THEN monto ELSE 0 END), 0) AS ingresos_totales,
              COALESCE(SUM(CASE WHEN estado = 'pendiente' THEN monto ELSE 0 END), 0) AS pendiente_cobro
       FROM pagos`
    ),
    pool.query(
      `SELECT r.id_reserva,
              CONCAT(u.nombre, ' ', u.apellido) AS huesped,
              h.numero_habitacion,
              r.fecha_inicio,
              r.fecha_fin,
              r.estado
       FROM reservas r
       JOIN usuarios u ON u.id_usuario = r.id_usuario
       JOIN habitaciones h ON h.id_habitacion = r.id_habitacion
       WHERE r.estado IN ('pendiente', 'confirmada')
         AND r.fecha_fin >= CURDATE()
       ORDER BY r.fecha_inicio ASC
       LIMIT 5`
    ),
  ]);

  return {
    usuarios: usuarios.total,
    habitaciones,
    reservas,
    pagos,
    proximas_reservas: proximas,
  };
}
