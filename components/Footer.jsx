import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaTwitter, FaTripadvisor, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";

function Footer() {
  return (
    <footer className="position-relative border-top subtle-border background-color-0a0a0a">
      <div className="position-absolute position-inset-0 background-gradient-b gradient-start-transparent gradient-middle-amber-500-0-02 gradient-end-transparent pointer-interaction-disabled" />
      <div className="position-relative content-width-7xl margin-inline-auto padding-inline-6 padding-block-20 layout-grid grid-columns-1 on-medium-screen-grid-columns-2 on-wide-screen-grid-columns-4 layout-gap-12">
        <div>
          <div className="layout-flex align-items-center layout-gap-3 margin-bottom-5">
            <div className="width-9 height-9 corner-radius-lg background-gradient-br gradient-start-amber-400 gradient-end-amber-600 layout-flex align-items-center content-center text-color-black font-weight-bold font-size-lg box-shadow-lg box-shadow-amber-500-20">
              G
            </div>
            <span className="font-display font-size-xl font-weight-bold letter-spacing-wide">GranDestino</span>
          </div>
          <p className="font-size-sm text-subtle line-height-relaxed">
            Hotel de lujo con la mejor experiencia en hospedaje, gastronomía y bienestar.
          </p>
        </div>

        <div>
          <h4 className="text-color-white font-weight-semibold margin-bottom-5 font-size-sm text-uppercase letter-spacing-widest">Enlaces</h4>
          <ul className="vertical-stack-gap-3 font-size-sm">
            {[
              { to: "/", label: "Inicio" },
              { to: "/habitaciones", label: "Habitaciones" },
              { to: "/servicios", label: "Servicios" },
              { to: "/reservas", label: "Reservas" },
              { to: "/galeria", label: "Galería" },
              { to: "/contacto", label: "Contacto" },
            ].map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="text-subtle on-hover-text-accent-400 motion-transition-colors motion-duration-200">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-color-white font-weight-semibold margin-bottom-5 font-size-sm text-uppercase letter-spacing-widest">Contacto</h4>
          <ul className="vertical-stack-gap-3 font-size-sm text-subtle">
            <li className="layout-flex align-items-start layout-gap-2">
              <span className="text-accent-400 margin-top-0-5"><FaMapMarkerAlt aria-hidden="true" /></span>
              <span>Cra. 10 #25-50, Bogotá</span>
            </li>
            <li className="layout-flex align-items-start layout-gap-2">
              <span className="text-accent-400 margin-top-0-5"><FaPhoneAlt aria-hidden="true" /></span>
              <a href="tel:+573001234567" className="on-hover-text-accent-400 motion-transition-colors">+57 300 123 4567</a>
            </li>
            <li className="layout-flex align-items-start layout-gap-2">
              <span className="text-accent-400 margin-top-0-5"><FaEnvelope aria-hidden="true" /></span>
              <a href="mailto:reservas@grandestino.com" className="on-hover-text-accent-400 motion-transition-colors">reservas@grandestino.com</a>
            </li>
            <li className="layout-flex align-items-start layout-gap-2">
              <span className="text-accent-400 margin-top-0-5"><FaClock aria-hidden="true" /></span>
              <span>Atención 24/7</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-color-white font-weight-semibold margin-bottom-5 font-size-sm text-uppercase letter-spacing-widest">Redes</h4>
          <div className="layout-flex layout-gap-3 margin-bottom-6">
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
                className={`social-link social-link--${network}`}
              >
                <Icon className="font-size-sm" aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className="font-size-xs text-subtle">Suscríbete para recibir ofertas exclusivas.</p>
        </div>
      </div>

      <div className="position-relative border-top subtle-border">
        <div className="content-width-7xl margin-inline-auto padding-inline-6 padding-block-6 layout-flex layout-column on-medium-screen-layout-row align-items-center distribute-between font-size-xs text-subtle">
          <p>© 2025 GranDestino Hotel.</p>
          <div className="layout-flex layout-gap-6 margin-top-2 on-medium-screen-margin-top-0">
            <a href="#" className="on-hover-text-accent-400 motion-transition-colors">Términos</a>
            <a href="#" className="on-hover-text-accent-400 motion-transition-colors">Privacidad</a>
            <a href="#" className="on-hover-text-accent-400 motion-transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
