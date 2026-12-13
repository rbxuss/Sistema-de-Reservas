import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "../components/ThemeContext.jsx";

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

  const isActive = (path) =>
    location.pathname === path || (path === "/" && location.pathname === "/inicio");

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className="Header">
          <Link className="Header-icon" to="/">
            <div>
              <span>G</span>ranDestino
            </div>
          </Link>

          <nav className="navbar">
            {links.map(({ to, label }) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </nav>

          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {links.map(({ to, label }) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </ul>

          <div className="Header-actions">
            <button className="star-toggle" onClick={toggle}>
              <FaSun/>
            </button>
            <Link to="/login"> Iniciar sesión </Link>
            <button className="menu-hamb" onClick={toggleMenu} aria-label="Abrir menú">
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
    </header>
  );
}

export default Header;
