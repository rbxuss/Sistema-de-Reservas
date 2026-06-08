import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { useTheme } from "./components/ThemeContext.jsx";
import "./style.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { dark, toggle } = useTheme();
  const location = useLocation();

  const links = [
    { to: "/Inicio", label: "Inicio" },
    { to: "/habitaciones", label: "Habitaciones" },
    { to: "/Servicios", label: "Servicios" },
    { to: "/Reservas", label: "Reservas" },
    { to: "/Galeria", label: "Galería" },
    { to: "/contacto", label: "Contacto" },
  ];

  const isActive = (path) =>
    location.pathname === path || (path === "/Inicio" && location.pathname === "/");

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="glass-dark border-b border-white/5">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-12 h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-black font-bold text-lg shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
              G
            </div>
            <span className="font-['Playfair_Display'] text-xl font-bold tracking-wide">
              GranDestino
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive(to)
                    ? "bg-white/10 text-white shadow-sm"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {label}
              </Link>
            ))}
            <button
              onClick={toggle}
              className="ml-2 w-9 h-9 glass rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all"
              title={dark ? "Modo claro" : "Modo oscuro"}
            >
              {dark ? "☀️" : "🌙"}
            </button>
            <Link
              to="/Login"
              className="ml-2 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-semibold text-sm rounded-lg transition-all duration-300 shadow-lg shadow-amber-500/25"
            >
              Iniciar Sesión
            </Link>
          </nav>

          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
          >
            <span className={`block w-6 h-0.5 bg-gray-300 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-gray-300 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-gray-300 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden glass-dark border-t border-white/5 animate-fade-in">
            <nav className="flex flex-col p-4 gap-1 max-w-7xl mx-auto">
              {links.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    isActive(to)
                      ? "bg-white/10 text-white"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {label}
                </Link>
              ))}
              <button
                onClick={() => { toggle(); setMenuOpen(false); }}
                className="px-4 py-3 text-gray-400 hover:text-white text-sm font-medium rounded-lg text-left hover:bg-white/5 transition-all"
              >
                {dark ? "☀️ Modo claro" : "🌙 Modo oscuro"}
              </button>
              <Link
                to="/Login"
                onClick={() => setMenuOpen(false)}
                className="mt-2 px-4 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold text-sm rounded-lg text-center"
              >
                Iniciar Sesión
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
