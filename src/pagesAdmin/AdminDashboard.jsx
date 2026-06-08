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
      <div className="mb-8">
        <h1 className="font-['Playfair_Display'] text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Bienvenido al panel de administración</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="bg-[#111] border border-white/5 rounded-2xl p-6 hover:bg-[#1a1a1a] transition-all">
            <div className="flex items-center justify-between mb-4">
              <span className={`text-2xl ${s.color.replace("#", "text-[#")}`}>
                {s.icon}
              </span>
              {!s.isCount && (
                <div className="w-16 h-16">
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
            <p className="text-gray-500 text-sm">{s.label}</p>
            <p className={`text-3xl font-bold text-white ${s.isCount ? "" : "mt-2"}`}>
              {s.isCount ? s.value : ""}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-[#111] border border-white/5 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Resumen Rápido</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
            <p className="text-blue-400 font-medium text-sm">Check-ins hoy</p>
            <p className="text-2xl font-bold text-blue-300">7</p>
          </div>
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4">
            <p className="text-amber-400 font-medium text-sm">Check-outs hoy</p>
            <p className="text-2xl font-bold text-amber-300">4</p>
          </div>
          <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
            <p className="text-green-400 font-medium text-sm">Ingresos del día</p>
            <p className="text-2xl font-bold text-green-300">$2,450</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
