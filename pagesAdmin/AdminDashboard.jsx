import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { FaBed, FaDoorOpen, FaClock, FaUsers } from "react-icons/fa";

const stats = [
  { label: "Habitaciones Ocupadas", value: 65, icon: <FaBed />, color: "#3b82f6" },
  { label: "Habitaciones Libres", value: 35, icon: <FaDoorOpen />, color: "#22c55e" },
  { label: "Reservas Pendientes", value: 12, icon: <FaClock />, color: "#f59e0b", isCount: true },
  { label: "Usuarios Registrados", value: 248, icon: <FaUsers />, color: "#a855f7", isCount: true },
];

import SEO from "../components/SEO.jsx";

const AdminDashboard = () => {
  return (
    <div>
      <SEO title="Dashboard - GranDestino Admin" />
      <div className="margin-bottom-8">
        <h1 className="font-display font-size-2xl font-weight-bold text-color-white">Dashboard</h1>
        <p className="text-subtle font-size-sm margin-top-1">Bienvenido al panel de administración</p>
      </div>

      <div className="layout-grid grid-columns-1 on-small-screen-grid-columns-2 on-wide-screen-grid-columns-4 layout-gap-6">
        {stats.map((s, i) => (
          <div key={i} className="background-color-111 border-width-default subtle-border corner-radius-2xl padding-6 on-hover-background-color-1a1a1a motion-transition-all">
            <div className="layout-flex align-items-center distribute-between margin-bottom-4">
              <span className="font-size-2xl" style={{ color: s.color }}>
                {s.icon}
              </span>
              {!s.isCount && (
                <div className="width-16 height-16">
                  <CircularProgressbar
                    value={s.value}
                    text={`${s.value}%`}
                    styles={buildStyles({
                      textColor: s.color,
                      pathColor: s.color,
                      trailColor: "#222",
                      textSize: "24px",
                    })}
                  />
                </div>
              )}
            </div>
            <p className="text-subtle font-size-sm">{s.label}</p>
            <p className={`font-size-3xl font-weight-bold text-color-white ${s.isCount ? "" : "dashboard-stat__percentage"}`}>
              {s.isCount ? s.value : ""}
            </p>
          </div>
        ))}
      </div>

      <div className="margin-top-8 background-color-111 border-width-default subtle-border corner-radius-2xl padding-6">
        <h2 className="font-size-lg font-weight-semibold text-color-white margin-bottom-4">Resumen Rápido</h2>
        <div className="layout-grid grid-columns-1 on-medium-screen-grid-columns-3 layout-gap-4">
          <div className="background-color-blue-500-10 border-width-default info-state-border corner-radius-xl padding-4">
            <p className="text-info-400 font-weight-medium font-size-sm">Check-ins hoy</p>
            <p className="font-size-2xl font-weight-bold text-info-300">7</p>
          </div>
          <div className="background-color-amber-500-10 border-width-default warning-state-border corner-radius-xl padding-4">
            <p className="text-accent-400 font-weight-medium font-size-sm">Check-outs hoy</p>
            <p className="font-size-2xl font-weight-bold text-accent-300">4</p>
          </div>
          <div className="background-color-green-500-10 border-width-default success-state-border corner-radius-xl padding-4">
            <p className="text-success-400 font-weight-medium font-size-sm">Ingresos del día</p>
            <p className="font-size-2xl font-weight-bold text-success-300">$2,450</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
