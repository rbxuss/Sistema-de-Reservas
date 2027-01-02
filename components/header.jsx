import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaMoon, FaSun, FaUserCircle } from "react-icons/fa";
import { useTheme } from "../components/ThemeContext.jsx";
import "../styles/legacy/header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { dark, toggle } = useTheme();
  const navigate = useNavigate();

  const [usuario, setUsuario] = useState(() => {
    const guardado = localStorage.getItem("usuario");
    return guardado ? JSON.parse(guardado) : null;
  });
  const [menuUsuarioAbierto, setMenuUsuarioAbierto] = useState(false);

  useEffect(() => {
    const actualizarUsuario = () => {
      const guardado = localStorage.getItem("usuario");
      setUsuario(guardado ? JSON.parse(guardado) : null);
      if (!guardado) setMenuUsuarioAbierto(false);
    };

    window.addEventListener("auth-change", actualizarUsuario);
    return () => window.removeEventListener("auth-change", actualizarUsuario);
  }, []);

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

      <ul
        className={`cabecera-sitio-navegacion-movil ${menuOpen ? "is-abierta" : ""
          }`}
      >
        {links.map(({ to, label }) => (
          <Link key={to} to={to} className="cabecera-sitio-enlace-movil">
            {label}
          </Link>
        ))}
      </ul>

      <div className="cabecera-sitio-acciones">
        <button
          type="button"
          className="cabecera-sitio-boton-tema"
          onClick={toggle}
          aria-label={dark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
        >
          {dark ? (
            <FaSun className="cabecera-sitio-icono-tema" />
          ) : (
            <FaMoon className="cabecera-sitio-icono-tema" />
          )}
        </button>

        {usuario ? (
          <div className="cabecera-sitio-cuenta">
            <button
              type="button"
              aria-label="Opciones de usuario"
              className="cabecera-sitio-boton-cuenta"
              onClick={() => setMenuUsuarioAbierto(!menuUsuarioAbierto)}
            >
              <FaUserCircle />
            </button>

            {menuUsuarioAbierto && (
              <div className="cabecera-sitio-menu-cuenta">
                <p className="cabecera-sitio-saludo">Hola, {usuario.nombre}</p>

                {usuario.rol === "administrador" && (
                  <Link to="/admin" className="cabecera-sitio-opcion-cuenta">
                    Panel de administración
                  </Link>
                )}

                <Link to="/reservas" className="cabecera-sitio-opcion-cuenta">
                  Hacer una reserva
                </Link>

                <button
                  className="cabecera-sitio-opcion-cuenta"
                  onClick={() => {
                    navigate("/Perfil");
                  }}
                >
                  Ver perfil
                </button>


                <button
                  type="button"
                  className="cabecera-sitio-opcion-cuenta cabecera-sitio-opcion-salir"
                  onClick={() => {
                    localStorage.removeItem("usuario");
                    localStorage.removeItem("token");
                    localStorage.removeItem("tokenExpiresAt");
                    setUsuario(null);
                    setMenuUsuarioAbierto(false);
                    window.dispatchEvent(new Event("auth-change"));
                    navigate("/");
                  }}
                >
                  Cerrar sesión
                </button>
              </div>
            )}
          </div>
        ) : (
          <button className="cabecera-sitio-enlace-inicio-sesion" onClick={() => navigate("/login")}>
            Iniciar sesión
          </button>
        )}

        <button
          className="cabecera-sitio-boton-menu"
          onClick={toggleMenu}
          aria-label="Abrir menú"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}

export default Header;
