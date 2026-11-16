import { Link } from "react-router-dom";
import Iniciosesion from "./iniciosesion.jsx";

function Login() {
  return (
    <div className="minimum-height-screen layout-flex layout-column background-color-0a0a0a">
      <a className="skip-link" href="#main-content">Saltar al contenido principal</a>
      <header className="glass-dark border-bottom subtle-border">
        <div className="content-width-7xl margin-inline-auto layout-flex align-items-center distribute-between padding-inline-6 on-wide-screen-padding-inline-12 height-20">
          <Link to="/" className="layout-flex align-items-center layout-gap-3">
            <div className="width-9 height-9 corner-radius-lg background-gradient-br gradient-start-amber-400 gradient-end-amber-600 layout-flex align-items-center content-center text-color-black font-weight-bold font-size-lg">
              G
            </div>
            <span className="font-display font-size-xl font-weight-bold letter-spacing-wide text-color-white">GranDestino</span>
          </Link>
        </div>
      </header>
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
