import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { useTheme } from "../components/ThemeContext.jsx";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { dark, toggle } = useTheme();
  const location = useLocation();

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

  return (
    <header className="position-fixed position-top-0 position-left-0 width-full layer-50">
      <div className="glass-dark border-bottom subtle-border">
        <div className="content-width-7xl margin-inline-auto layout-flex align-items-center distribute-between padding-inline-6 on-wide-screen-padding-inline-12 height-20">
          <Link to="/" className="layout-flex align-items-center layout-gap-3 interaction-group">
            <div className="width-9 height-9 corner-radius-lg background-gradient-br gradient-start-amber-400 gradient-end-amber-600 layout-flex align-items-center content-center text-color-black font-weight-bold font-size-lg box-shadow-lg box-shadow-amber-500-20 in-hovered-group-presentation-scale-105 motion-transition-transform">
              G
            </div>
            <span className="font-display font-size-xl font-weight-bold letter-spacing-wide">
              GranDestino
            </span>
          </Link>

          <nav className="is-hidden on-wide-screen-layout-flex align-items-center layout-gap-1" aria-label="Navegación principal">
            {links.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`site-navigation__link ${isActive(to) ? "is-active" : ""}`}
                aria-current={isActive(to) ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
            <button
              onClick={toggle}
              aria-label={dark ? "Activar modo claro" : "Activar modo oscuro"}
              aria-pressed={dark}
              className="margin-left-2 width-9 height-9 glass corner-radius-lg layout-flex align-items-center content-center text-muted on-hover-text-color-white motion-transition-all"
            >
              {dark ? "☀️" : "🌙"}
            </button>
            <Link
              to="/login"
              className="margin-left-2 padding-inline-5 padding-block-2-5 background-gradient-r gradient-start-amber-500 gradient-end-amber-600 on-hover-gradient-start-amber-400 on-hover-gradient-end-amber-500 text-color-black font-weight-semibold font-size-sm corner-radius-lg motion-transition-all motion-duration-300 box-shadow-lg box-shadow-amber-500-25"
            >
              Iniciar Sesión
            </Link>
          </nav>

          <button
            className="on-wide-screen-is-hidden layout-flex layout-column layout-gap-1-5 padding-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
          >
            <span className={`site-navigation__icon-line ${menuOpen ? "site-navigation__icon-line--first-open" : ""}`} />
            <span className={`site-navigation__icon-line ${menuOpen ? "site-navigation__icon-line--middle-open" : ""}`} />
            <span className={`site-navigation__icon-line ${menuOpen ? "site-navigation__icon-line--last-open" : ""}`} />
          </button>
        </div>

        <div id="mobile-navigation" hidden={!menuOpen} className="on-wide-screen-is-hidden glass-dark border-top subtle-border animate-fade-in">
          <nav className="layout-flex layout-column padding-4 layout-gap-1 content-width-7xl margin-inline-auto" aria-label="Navegación móvil">
            {links.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMenuOpen(false)}
                className={`site-navigation__mobile-link ${isActive(to) ? "is-active" : ""}`}
                aria-current={isActive(to) ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
            <button
              onClick={() => { toggle(); setMenuOpen(false); }}
              className="padding-inline-4 padding-block-3 text-muted on-hover-text-color-white font-size-sm font-weight-medium corner-radius-lg text-align-left on-hover-background-color-white-5 motion-transition-all"
            >
              {dark ? "☀️ Modo claro" : "🌙 Modo oscuro"}
            </button>
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="margin-top-2 padding-inline-4 padding-block-3 background-gradient-r gradient-start-amber-500 gradient-end-amber-600 text-color-black font-weight-semibold font-size-sm corner-radius-lg text-align-center"
            >
              Iniciar Sesión
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
