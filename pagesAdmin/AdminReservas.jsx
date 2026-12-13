import { FaSearch, FaCheck, FaTimes } from "react-icons/fa";

const reservasMock = [
  { id: 1, huesped: "Juan Pérez", habitacion: "Suite Presidencial", entrada: "2025-06-10", salida: "2025-06-14", estado: "Confirmada" },
  { id: 2, huesped: "María García", habitacion: "Doble Deluxe", entrada: "2025-06-12", salida: "2025-06-15", estado: "Pendiente" },
  { id: 3, huesped: "Carlos López", habitacion: "Familiar", entrada: "2025-06-15", salida: "2025-06-18", estado: "Confirmada" },
  { id: 4, huesped: "Ana Martínez", habitacion: "Ejecutiva", entrada: "2025-06-08", salida: "2025-06-10", estado: "Cancelada" },
];

import SEO from "../components/SEO.jsx";

const AdminReservas = () => {
  return (
    <div>
      <SEO title="Reservas - GranDestino Admin" />
      <div className="layout-flex align-items-center distribute-between margin-bottom-6">
        <div>
          <h1 className="font-display font-size-2xl font-weight-bold text-color-white">Reservas</h1>
          <p className="text-subtle font-size-sm margin-top-1">{reservasMock.length} registradas</p>
        </div>
      </div>

      <div className="position-relative margin-bottom-6">
        <FaSearch className="position-absolute position-left-4 position-top-1-2 move-up-1-2 text-subtle" />
        <input
          type="text"
          aria-label="Buscar reservas"
          placeholder="Buscar reservas..."
          className="width-full padding-left-10 padding-right-4 padding-block-3 background-color-111 border-width-default subtle-border corner-radius-xl on-focus-presentation-ring-2 on-focus-presentation-ring-amber-500 focus-outline-none font-size-sm text-color-white placeholder-text-subtle motion-transition-all"
        />
      </div>

      <div className="admin-table-wrap background-color-111 border-width-default subtle-border corner-radius-2xl content-clipped">
        <table className="width-full font-size-sm">
          <caption className="visually-hidden">Reservas registradas</caption>
          <thead>
            <tr className="border-bottom subtle-border background-color-black-20">
              <th scope="col" className="text-align-left padding-4 font-weight-semibold text-muted">ID</th>
              <th scope="col" className="text-align-left padding-4 font-weight-semibold text-muted">Huésped</th>
              <th scope="col" className="text-align-left padding-4 font-weight-semibold text-muted">Habitación</th>
              <th scope="col" className="text-align-left padding-4 font-weight-semibold text-muted">Entrada</th>
              <th scope="col" className="text-align-left padding-4 font-weight-semibold text-muted">Salida</th>
              <th scope="col" className="text-align-left padding-4 font-weight-semibold text-muted">Estado</th>
              <th scope="col" className="text-align-right padding-4 font-weight-semibold text-muted">Acción</th>
            </tr>
          </thead>
          <tbody>
            {reservasMock.map((r) => (
              <tr key={r.id} className="border-bottom subtle-border on-hover-background-color-white-0-02 motion-transition-colors">
                <td className="padding-4 text-subtle">#{r.id}</td>
                <td className="padding-4 font-weight-medium text-color-white">{r.huesped}</td>
                <td className="padding-4 text-muted">{r.habitacion}</td>
                <td className="padding-4 text-muted">{r.entrada}</td>
                <td className="padding-4 text-muted">{r.salida}</td>
                <td className="padding-4">
                  <span className={`reservation-status reservation-status--${r.estado.toLowerCase()}`}>
                    {r.estado}
                  </span>
                </td>
                <td className="padding-4 text-align-right inline-stack-gap-2">
                  <button className="text-success-400 on-hover-text-success-300" aria-label={`Confirmar reserva ${r.id}`}><FaCheck aria-hidden="true" /></button>
                  <button className="text-danger-400 on-hover-text-danger-300" aria-label={`Cancelar reserva ${r.id}`}><FaTimes aria-hidden="true" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminReservas;
