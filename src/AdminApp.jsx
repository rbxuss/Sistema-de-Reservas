import { Routes, Route, Link, useLocation } from "react-router-dom";
import {
  FaTachometerAlt, FaUsers, FaCalendarCheck, FaSignOutAlt, FaHotel,
} from "react-icons/fa";

import AdminDashboard from "./pagesAdmin/AdminDashboard.jsx";
import AdminUsuarios from "./pagesAdmin/AdminUsuarios.jsx";
import AdminReservas from "./pagesAdmin/AdminReservas.jsx";

const menuItems = [
  { path: "/admin", icon: <FaTachometerAlt />, label: "Dashboard" },
  { path: "/admin/usuarios", icon: <FaUsers />, label: "Usuarios" },
  { path: "/admin/reservas", icon: <FaCalendarCheck />, label: "Reservas" },
];

function AdminApp() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex bg-[#0a0a0a]">
      <aside className="w-64 bg-[#111] border-r border-white/5 flex flex-col">
        <div className="p-6 border-b border-white/5">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-black font-bold text-lg">
              G
            </div>
            <div>
              <span className="font-['Playfair_Display'] text-lg font-bold text-white block leading-tight">GranDestino</span>
              <span className="text-xs text-gray-500">Administración</span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map(({ path, icon, label }) => (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                location.pathname === path
                  ? "bg-gradient-to-r from-amber-500/20 to-amber-600/10 text-amber-400 border border-amber-500/10"
                  : "text-gray-500 hover:text-white hover:bg-white/5"
              }`}
            >
              {icon}
              {label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-500 hover:text-white hover:bg-white/5 transition-all"
          >
            <FaSignOutAlt />
            Volver al sitio
          </Link>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">
        <Routes>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/usuarios" element={<AdminUsuarios />} />
          <Route path="/admin/reservas" element={<AdminReservas />} />
        </Routes>
      </main>
    </div>
  );
}

export default AdminApp;
