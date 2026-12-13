import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaTwitter, FaTripadvisor, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";

function Footer() {
  return (
    <footer className="pie">
      <div className="brillo-pie" aria-hidden="true" />
      <div className="contenido-pie">
        <div className="marca-pie">
          <div className="fila-marca">
            <div className="logo-pie">
              G
            </div>
            <span className="nombre-marca">GranDestino</span>
          </div>
          <p className="descripcion-pie">
            Hotel de lujo con la mejor experiencia en hospedaje, gastronomía y bienestar.
          </p>
        </div>

        <div className="columna-pie">
          <h4 className="titulo-pie">Enlaces</h4>
          <ul className="lista-pie">
            {[
              { to: "/", label: "Inicio" },
              { to: "/habitaciones", label: "Habitaciones" },
              { to: "/servicios", label: "Servicios" },
              { to: "/reservas", label: "Reservas" },
              { to: "/galeria", label: "Galería" },
              { to: "/contacto", label: "Contacto" },
            ].map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="enlace-pie">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="columna-pie">
          <h4 className="titulo-pie">Contacto</h4>
          <ul className="lista-pie contacto-pie">
            <li className="fila-contacto">
              <span className="icono-contacto"><FaMapMarkerAlt aria-hidden="true" /></span>
              <span>Cra. 10 #25-50, Bogotá</span>
            </li>
            <li className="fila-contacto">
              <span className="icono-contacto"><FaPhoneAlt aria-hidden="true" /></span>
              <a className="enlace-pie" href="tel:+573001234567">+57 300 123 4567</a>
            </li>
            <li className="fila-contacto">
              <span className="icono-contacto"><FaEnvelope aria-hidden="true" /></span>
              <a className="enlace-pie" href="mailto:reservas@grandestino.com">reservas@grandestino.com</a>
            </li>
            <li className="fila-contacto">
              <span className="icono-contacto"><FaClock aria-hidden="true" /></span>
              <span>Atención 24/7</span>
            </li>
          </ul>
        </div>

        <div className="columna-pie">
          <h4 className="titulo-pie">Redes</h4>
          <div className="redes-pie">
            {[
              { icon: FaFacebookF, label: "Facebook", network: "facebook" },
              { icon: FaInstagram, label: "Instagram", network: "instagram" },
              { icon: FaWhatsapp, label: "WhatsApp", network: "whatsapp" },
              { icon: FaTwitter, label: "Twitter", network: "twitter" },
              { icon: FaTripadvisor, label: "Tripadvisor", network: "tripadvisor" },
            ].map(({ icon: Icon, label, network }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="enlace-red"
                data-network={network}
              >
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className="descripcion-pie suscripcion-pie">Suscríbete para recibir ofertas exclusivas.</p>
        </div>
      </div>

      <div className="inferior-pie">
        <div className="contenido-inferior">
          <p>© 2025 GranDestino Hotel.</p>
          <div className="enlaces-inferiores">
            <a className="enlace-pie" href="#">Términos</a>
            <a className="enlace-pie" href="#">Privacidad</a>
            <a className="enlace-pie" href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
