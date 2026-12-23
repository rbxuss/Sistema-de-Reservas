import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { FaBed, FaDoorOpen, FaClock, FaUsers } from "react-icons/fa";
import "../styles/modules/sesiones/administracion/panel-estadisticas.css";

const stats = [
  { label: "Habitaciones Ocupadas", value: 65, icon: <FaBed className="estadistica-panel-icono-grafico" />, type: "ocupadas" },
  { label: "Habitaciones Libres", value: 35, icon: <FaDoorOpen className="estadistica-panel-icono-grafico" />, type: "libres" },
  { label: "Reservas Pendientes", value: 12, icon: <FaClock className="estadistica-panel-icono-grafico" />, type: "pendientes", isCount: true },
  { label: "Usuarios Registrados", value: 248, icon: <FaUsers className="estadistica-panel-icono-grafico" />, type: "usuarios", isCount: true },
];

import SEO from "../components/SEO.jsx";

const AdminDashboard = () => {
  return (
    <div className="panel-estadisticas">
      <SEO title="Dashboard - GranDestino Admin" />
      <div className="panel-estadisticas-encabezado">
        <h1 className="panel-estadisticas-titulo">Dashboard</h1>
        <p className="panel-estadisticas-bienvenida">Bienvenido al panel de administración</p>
      </div>

      <div className="panel-estadisticas-cuadricula">
        {stats.map((s, i) => (
          <div key={i} className="estadistica-panel" data-tipo={s.type}>
            <div className="estadistica-panel-resumen">
              <span className="estadistica-panel-icono">
                {s.icon}
              </span>
              {!s.isCount && (
                <div className="estadistica-panel-grafico">
                  <CircularProgressbar
                    value={s.value}
                    text={`${s.value}%`}
                  />
                </div>
              )}
            </div>
            <p className="estadistica-panel-etiqueta">{s.label}</p>
            <p className={`estadistica-valor ${s.isCount ? "" : "is-porcentaje"}`}>
              {s.isCount ? s.value : ""}
            </p>
          </div>
        ))}
      </div>

      <div className="resumen-rapido">
        <h2 className="resumen-rapido-titulo">Resumen Rápido</h2>
        <div className="resumen-rapido-cuadricula">
          <div className="resumen-rapido-elemento" data-tipo="informacion">
            <p className="resumen-rapido-etiqueta">Check-ins hoy</p>
            <p className="resumen-rapido-valor">7</p>
          </div>
          <div className="resumen-rapido-elemento" data-tipo="advertencia">
            <p className="resumen-rapido-etiqueta">Check-outs hoy</p>
            <p className="resumen-rapido-valor">4</p>
          </div>
          <div className="resumen-rapido-elemento" data-tipo="exito">
            <p className="resumen-rapido-etiqueta">Ingresos del día</p>
            <p className="resumen-rapido-valor">$2,450</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
