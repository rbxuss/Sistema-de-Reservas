import { Link } from "react-router-dom";

function NotFound() {
  return (
    <>
      <a className="l-enlace-saltar" href="#main-content">Saltar al contenido principal</a>
      <main id="main-content" className="pagina-no-encontrada">
        <div className="pagina-no-encontrada-contenido">
          <div className="pagina-no-encontrada-codigo">
            404
          </div>
          <h1 className="pagina-no-encontrada-titulo">Página no encontrada</h1>
          <p className="pagina-no-encontrada-descripcion">La página que buscas no existe o fue movida.</p>
          <Link
            to="/"
            className="no-encontrada-enlace"
          >
            Volver al inicio
          </Link>
        </div>
      </main>
    </>
  );
}

export default NotFound;
