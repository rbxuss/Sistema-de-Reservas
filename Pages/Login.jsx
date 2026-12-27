import Iniciosesion from "./iniciosesion.jsx";
import LoginHeader from "../components/LoginHeader.jsx";
import "../styles/modules/sesiones/usuario/inicio-sesion-pagina.css";

function Login() {
  return (
    <div className="inicio-sesion-pagina">
      <a className="l-enlace-saltar" href="#main-content">Saltar al contenido principal</a>
      <LoginHeader />

      <main id="main-content" className="inicio-sesion-principal">
        <Iniciosesion />
      </main>
      <footer className="inicio-sesion-pie">
        <p className="inicio-sesion-pie-texto">&copy; 2025 GranDestino.</p>
      </footer>
    </div>
  );
}

export default Login;
