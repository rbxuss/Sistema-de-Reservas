import { Routes, Route, Link, useLocation } from "react-router-dom";
import {
  FaTachometerAlt, FaUsers, FaCalendarCheck, FaSignOutAlt, FaHotel,
} from "react-icons/fa";

import AdminDashboard from "./AdminDashboard.jsx";
import AdminUsuarios from "./AdminUsuarios.jsx";
import AdminReservas from "./AdminReservas.jsx";
import "../styles/modules/sesiones/administracion/panel-administracion.css";

const menuItems = [
  { path: "/admin", icon: <FaTachometerAlt className="panel-administracion-icono-enlace" />, label: "Dashboard" },
  { path: "/admin/usuarios", icon: <FaUsers className="panel-administracion-icono-enlace" />, label: "Usuarios" },
  { path: "/admin/reservas", icon: <FaCalendarCheck className="panel-administracion-icono-enlace" />, label: "Reservas" },
];

function AdminApp() {
  const location = useLocation();

  return (
    <div className="panel-administracion">
      <a className="l-enlace-saltar" href="#main-content">Saltar al contenido principal</a>
      <aside className="panel-administracion-barra">
        <div className="panel-administracion-cabecera">
          <Link to="/" className="panel-administracion-identidad">
            <div className="panel-administracion-logotipo">
              G
            </div>
            <div className="panel-administracion-identidad-contenido">
              <span className="panel-administracion-identidad-texto">GranDestino</span>
              <span className="panel-administracion-identidad-subtitulo">Administración</span>
            </div>
          </Link>
        </div>

        <nav className="panel-administracion-menu" aria-label="Administración">
          {menuItems.map(({ path, icon, label }) => (
            <Link
              key={path}
              to={path}
              className={`panel-administracion-enlace ${location.pathname === path ? "is-activo" : ""}`}
            >
              {icon}
              {label}
            </Link>
          ))}
        </nav>

        <div className="panel-administracion-pie">
          <Link
            to="/"
            className="panel-administracion-enlace-volver"
          >
            <FaSignOutAlt className="panel-administracion-icono-volver" />
            Volver al sitio
          </Link>
        </div>
      </aside>

      <main id="main-content" className="panel-administracion-contenido">
        <Routes>
          <Route index element={<AdminDashboard />} />
          <Route path="usuarios" element={<AdminUsuarios />} />
          <Route path="reservas" element={<AdminReservas />} />
        </Routes>
      </main>
    </div>
  );
}

export default AdminApp;
