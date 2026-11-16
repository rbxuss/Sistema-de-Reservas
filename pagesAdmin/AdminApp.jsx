import { Routes, Route, Link, useLocation } from "react-router-dom";
import {
  FaTachometerAlt, FaUsers, FaCalendarCheck, FaSignOutAlt, FaHotel,
} from "react-icons/fa";

import AdminDashboard from "./AdminDashboard.jsx";
import AdminUsuarios from "./AdminUsuarios.jsx";
import AdminReservas from "./AdminReservas.jsx";

const menuItems = [
  { path: "/admin", icon: <FaTachometerAlt />, label: "Dashboard" },
  { path: "/admin/usuarios", icon: <FaUsers />, label: "Usuarios" },
  { path: "/admin/reservas", icon: <FaCalendarCheck />, label: "Reservas" },
];

function AdminApp() {
  const location = useLocation();

  return (
    <div className="minimum-height-screen layout-flex background-color-0a0a0a">
      <a className="skip-link" href="#main-content">Saltar al contenido principal</a>
      <aside className="width-64 background-color-111 border-right subtle-border layout-flex layout-column">
        <div className="padding-6 border-bottom subtle-border">
          <Link to="/" className="layout-flex align-items-center layout-gap-3">
            <div className="width-9 height-9 corner-radius-lg background-gradient-br gradient-start-amber-400 gradient-end-amber-600 layout-flex align-items-center content-center text-color-black font-weight-bold font-size-lg">
              G
            </div>
            <div>
              <span className="font-display font-size-lg font-weight-bold text-color-white layout-block line-height-tight">GranDestino</span>
              <span className="font-size-xs text-subtle">Administración</span>
            </div>
          </Link>
        </div>

        <nav className="layout-grow padding-4 vertical-stack-gap-1" aria-label="Administración">
          {menuItems.map(({ path, icon, label }) => (
            <Link
              key={path}
              to={path}
              className={`admin-navigation__link ${location.pathname === path ? "is-active" : ""}`}
            >
              {icon}
              {label}
            </Link>
          ))}
        </nav>

        <div className="padding-4 border-top subtle-border">
          <Link
            to="/"
            className="layout-flex align-items-center layout-gap-3 padding-inline-4 padding-block-3 corner-radius-xl font-size-sm font-weight-medium text-subtle on-hover-text-color-white on-hover-background-color-white-5 motion-transition-all"
          >
            <FaSignOutAlt />
            Volver al sitio
          </Link>
        </div>
      </aside>

      <main id="main-content" className="layout-grow padding-8 vertical-scroll">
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
