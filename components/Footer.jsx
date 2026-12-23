import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaTwitter, FaTripadvisor, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";
import "../styles/modules/pie.css";

function Footer() {
  return (
    <footer className="pie">
      <div className="pie-brillo" aria-hidden="true" />
      <div className="pie-contenido l-contenedor-ancho">
        <div className="pie-marca">
          <div className="pie-fila-marca">
            <div className="pie-logotipo">
              G
            </div>
            <span className="pie-nombre">GranDestino</span>
          </div>
          <p className="pie-descripcion">
            Hotel de lujo con la mejor experiencia en hospedaje, gastronomía y bienestar.
          </p>
        </div>

        <div className="pie-columna">
          <h4 className="pie-titulo">Enlaces</h4>
          <ul className="pie-lista">
            {[
              { to: "/", label: "Inicio" },
              { to: "/habitaciones", label: "Habitaciones" },
              { to: "/servicios", label: "Servicios" },
              { to: "/reservas", label: "Reservas" },
              { to: "/galeria", label: "Galería" },
              { to: "/contacto", label: "Contacto" },
            ].map(({ to, label }) => (
              <li key={to} className="pie-elemento-lista">
                <Link to={to} className="pie-enlace">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="pie-columna">
          <h4 className="pie-titulo">Contacto</h4>
          <ul className="pie-lista-contacto">
            <li className="pie-fila-contacto">
              <span className="pie-icono-contacto"><FaMapMarkerAlt className="pie-icono-contacto-grafico" aria-hidden="true" /></span>
              <span className="pie-texto-contacto">Cra. 10 #25-50, Bogotá</span>
            </li>
            <li className="pie-fila-contacto">
              <span className="pie-icono-contacto"><FaPhoneAlt className="pie-icono-contacto-grafico" aria-hidden="true" /></span>
              <a className="pie-enlace" href="tel:+573001234567">+57 300 123 4567</a>
            </li>
            <li className="pie-fila-contacto">
              <span className="pie-icono-contacto"><FaEnvelope className="pie-icono-contacto-grafico" aria-hidden="true" /></span>
              <a className="pie-enlace" href="mailto:reservas@grandestino.com">reservas@grandestino.com</a>
            </li>
            <li className="pie-fila-contacto">
              <span className="pie-icono-contacto"><FaClock className="pie-icono-contacto-grafico" aria-hidden="true" /></span>
              <span className="pie-texto-contacto">Atención 24/7</span>
            </li>
          </ul>
        </div>

        <div className="pie-columna">
          <h4 className="pie-titulo">Redes</h4>
          <div className="pie-redes">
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
                className="pie-enlace-redes-sociales"
                data-network={network}
              >
                <Icon className="pie-icono-red-social" aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className="pie-descripcion-suscripcion">Suscríbete para recibir ofertas exclusivas.</p>
        </div>
      </div>

      <div className="pie-inferior">
        <div className="pie-contenido-inferior l-contenedor-ancho">
          <p className="pie-texto-inferior">© 2025 GranDestino Hotel.</p>
          <div className="pie-enlaces-inferiores">
            <a className="pie-enlace" href="#">Términos</a>
            <a className="pie-enlace" href="#">Privacidad</a>
            <a className="pie-enlace" href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
