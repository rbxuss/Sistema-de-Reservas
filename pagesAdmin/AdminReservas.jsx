import { FaSearch, FaCheck, FaTimes } from "react-icons/fa";
import "../styles/modules/sesiones/administracion/tabla-reservas.css";

const reservasMock = [
  { id: 1, huesped: "Juan Pérez", habitacion: "Suite Presidencial", entrada: "2025-06-10", salida: "2025-06-14", estado: "Confirmada" },
  { id: 2, huesped: "María García", habitacion: "Doble Deluxe", entrada: "2025-06-12", salida: "2025-06-15", estado: "Pendiente" },
  { id: 3, huesped: "Carlos López", habitacion: "Familiar", entrada: "2025-06-15", salida: "2025-06-18", estado: "Confirmada" },
  { id: 4, huesped: "Ana Martínez", habitacion: "Ejecutiva", entrada: "2025-06-08", salida: "2025-06-10", estado: "Cancelada" },
];

import SEO from "../components/SEO.jsx";

const AdminReservas = () => {
  return (
    <div className="reservas-administracion">
      <SEO title="Reservas - GranDestino Admin" />
      <div className="reservas-encabezado">
        <div className="reservas-encabezado-texto">
          <h1 className="reservas-titulo">Reservas</h1>
          <p className="reservas-resumen">{reservasMock.length} registradas</p>
        </div>
      </div>

      <div className="reservas-buscador">
        <FaSearch className="reservas-icono-busqueda" aria-hidden="true" />
        <input
          type="text"
          aria-label="Buscar reservas"
          placeholder="Buscar reservas..."
          className="reservas-campo-busqueda"
        />
      </div>

      <div className="reservas-tabla">
        <table className="reservas-tabla-datos">
          <caption className="reservas-tabla-titulo-accesible l-oculto-visualmente">Reservas registradas</caption>
          <thead className="reservas-tabla-cabecera">
            <tr className="reservas-fila-encabezado">
              <th scope="col" className="reservas-columna-tabla">ID</th>
              <th scope="col" className="reservas-columna-tabla">Huésped</th>
              <th scope="col" className="reservas-columna-tabla">Habitación</th>
              <th scope="col" className="reservas-columna-tabla">Entrada</th>
              <th scope="col" className="reservas-columna-tabla">Salida</th>
              <th scope="col" className="reservas-columna-tabla">Estado</th>
              <th scope="col" className="reservas-columna-accion">Acción</th>
            </tr>
          </thead>
          <tbody className="reservas-tabla-cuerpo">
            {reservasMock.map((r) => (
              <tr key={r.id} className="reservas-fila">
                <td className="reservas-celda-id">#{r.id}</td>
                <td className="reservas-celda-huesped">{r.huesped}</td>
                <td className="reservas-celda-texto">{r.habitacion}</td>
                <td className="reservas-celda-texto">{r.entrada}</td>
                <td className="reservas-celda-texto">{r.salida}</td>
                <td className="reservas-celda-estado">
                  <span className={`reservas-estado is-${r.estado.toLowerCase()}`}>
                    {r.estado}
                  </span>
                </td>
                <td className="reservas-acciones">
                  <button className="reservas-boton-confirmar" aria-label={`Confirmar reserva ${r.id}`}><FaCheck className="reservas-icono-confirmar" aria-hidden="true" /></button>
                  <button className="reservas-boton-cancelar" aria-label={`Cancelar reserva ${r.id}`}><FaTimes className="reservas-icono-cancelar" aria-hidden="true" /></button>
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
