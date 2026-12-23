import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "../components/ThemeContext.jsx";
import "../styles/modules/cabecera-sitio.css";

function Header() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const { dark, toggle } = useTheme();

  const links = [
    { to: "/", label: "Inicio" },
    { to: "/habitaciones", label: "Habitaciones" },
    { to: "/servicios", label: "Servicios" },
    { to: "/reservas", label: "Reservas" },
    { to: "/galeria", label: "Galería" },
    { to: "/contacto", label: "Contacto" },
  ];

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className="cabecera-sitio">
          <Link className="cabecera-sitio-marca" to="/">
            <div className="cabecera-sitio-nombre">
              <span className="cabecera-sitio-inicial">G</span>ranDestino
            </div>
          </Link>

          <nav className="cabecera-sitio-navegacion">
            {links.map(({ to, label }) => (
              <Link key={to} to={to} className="cabecera-sitio-enlace">
                {label}
              </Link>
            ))}
          </nav>

          <ul className={`cabecera-sitio-navegacion-movil ${menuOpen ? "is-abierta" : ""}`}>
            {links.map(({ to, label }) => (
              <Link key={to} to={to} className="cabecera-sitio-enlace-movil">
                {label}
              </Link>
            ))}
          </ul>

          <div className="cabecera-sitio-acciones">
            <button className="cabecera-sitio-boton-tema" onClick={toggle}>
              <FaSun className="cabecera-sitio-icono-tema" />
            </button>
            <Link className="cabecera-sitio-enlace-inicio-sesion" to="/login"> Iniciar sesión </Link>
            <button className="cabecera-sitio-boton-menu" onClick={toggleMenu} aria-label="Abrir menú">
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
    </header>
  );
}

export default Header;
