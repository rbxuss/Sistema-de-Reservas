import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "../styles/base.css";
import "../styles/layout.css";
import "../styles/theme.css";
import "../styles/accessibility.css";
import "../styles/state.css";
import "../styles/modules/pagina-publica.css";
import "../styles/modules/botones-publicos.css";
import "../styles/modules/tarjetas-publicas.css";
import "../styles/modules/campo-formulario.css";
import "../styles/modules/inicio.css";
import "../styles/modules/contacto.css";
import "../styles/modules/galeria.css";
import "../styles/modules/habitaciones.css";
import "../styles/modules/servicios.css";
import "../styles/modules/reserva.css";
import "../styles/modules/pagina-no-encontrada.css";
import { ThemeProvider } from "../components/ThemeContext.jsx";
import { ToastProvider } from "../components/Toast.jsx";
import User from "./User.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ThemeProvider>
      <ToastProvider>
        <User />
      </ToastProvider>
    </ThemeProvider>
  </BrowserRouter>
);
