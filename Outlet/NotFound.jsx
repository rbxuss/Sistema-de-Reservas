import { Link } from "react-router-dom";

function NotFound() {
  return (
    <>
      <a className="not-found__skip-link" href="#main-content">Saltar al contenido principal</a>
      <main id="main-content" className="not-found-page">
        <div className="not-found-page__content">
          <div className="not-found-page__code">
            404
          </div>
          <h1 className="not-found-page__title">Página no encontrada</h1>
          <p className="not-found-page__description">La página que buscas no existe o fue movida.</p>
          <Link
            to="/"
            className="button button--primary not-found-page__link"
          >
            Volver al inicio
          </Link>
        </div>
      </main>
    </>
  );
}

export default NotFound;
