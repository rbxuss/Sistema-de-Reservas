import { Link } from "react-router-dom";
import Iniciosesion from "./iniciosesion.jsx";
import Header from "../components/header.jsx";

function Login() {
  return (
    <div className="minimum-height-screen layout-flex layout-column background-color-0a0a0a">
      <a className="skip-link" href="#main-content">Saltar al contenido principal</a>
      <Header />
      <main id="main-content" className="layout-grow layout-flex align-items-center content-center padding-6">
        <Iniciosesion />
      </main>
      <footer className="height-16 border-top subtle-border layout-flex align-items-center content-center">
        <p className="font-size-sm text-subtle">&copy; 2025 GranDestino.</p>
      </footer>
    </div>
  );
}

export default Login;
