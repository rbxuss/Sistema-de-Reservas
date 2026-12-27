import { useState } from "react";
import { Link } from "react-router-dom";
import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "./ThemeContext.jsx";
import "../styles/legacy/header.css";



function LoginHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { dark, toggle } = useTheme();

  return (
    <header className="cabecera-sitio">
      <Link className="cabecera-sitio-marca" to="/">
        <div className="cabecera-sitio-nombre">
          <span className="cabecera-sitio-inicial">G</span>ranDestino
        </div>
      </Link>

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
      </div>
    </header>
  );
}

export default LoginHeader;
