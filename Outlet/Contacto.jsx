import { useState } from "react";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaTwitter, FaTripadvisor } from "react-icons/fa";
import SEO from "../components/SEO.jsx";

function Contacto() {
  const [formData, setFormData] = useState({ nombre: "", correo: "", mensaje: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setFormData({ nombre: "", correo: "", mensaje: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <main id="main-content" className="contact-page">
      <SEO title="Contacto - GranDestino Hotel" />
      <div className="contact-page__container">
        <div className="contact-page__heading">
          <span className="contact-page__eyebrow">Contacto</span>
          <h1 className="contact-page__title">
            Contáctanos
          </h1>
          <p className="contact-page__description">Estamos para ayudarte. Escríbenos y te responderemos a la brevedad.</p>
        </div>

        <div className="contact-page__layout">
          <div className="contact-card">
            <h3 className="contact-card__title">Información</h3>
            {[
              { icon: "📍", label: "Cra. 10 #25-50, Bogotá, Colombia" },
              { icon: "📞", label: "+57 300 123 4567" },
              { icon: "✉️", label: "reservas@grandestino.com" },
              { icon: "🕒", label: "Abierto 24/7" },
            ].map(({ icon, label }, i) => (
              <div key={i} className="contact-card__item">
                <span className="contact-card__icon">{icon}</span>
                <span>{label}</span>
              </div>
            ))}

            <div className="contact-card__social-section">
              <p className="contact-card__social-title">Redes sociales</p>
              <div className="contact-card__social-links">
                {[
                  { icon: FaFacebookF, label: "Facebook", network: "facebook" },
                  { icon: FaInstagram, label: "Instagram", network: "instagram" },
                  { icon: FaWhatsapp, label: "WhatsApp", network: "whatsapp" },
                  { icon: FaTwitter, label: "Twitter", network: "twitter" },
                  { icon: FaTripadvisor, label: "Tripadvisor", network: "tripadvisor" },
                ].map(({ icon: Icon, label, network }) => (
                  <a key={label} href="#" aria-label={label} className={`social-link social-link--${network}`}>
                    <Icon className="contact-card__social-icon" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <iframe
              className="contact-card__map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.716452635264!2d-74.07209238523642!3d4.656073643427006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9aa4ff660d3d%3A0x9b1d5c4b2068a3fc!2sHotel%20Ejemplo!5e0!3m2!1ses!2sco!4v1617657200000"
              allowFullScreen=""
              loading="lazy"
              title="Mapa de ubicación del hotel"
            />
          </div>

          <div className="contact-form-card">
            <h3 className="contact-form-card__title">Envíanos un mensaje</h3>
            <form onSubmit={handleSubmit} className="contact-form">
              <div>
                <label htmlFor="contact-name" className="contact-form__label">Nombre</label>
                <input
                  id="contact-name"
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  placeholder="Tu nombre"
                  className="contact-form__input"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="contact-form__label">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="correo"
                  value={formData.correo}
                  onChange={handleChange}
                  required
                  placeholder="tu@correo.com"
                  className="contact-form__input"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="contact-form__label">Mensaje</label>
                <textarea
                  id="contact-message"
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                  placeholder="Escribe aquí..."
                  className="contact-form__textarea"
                />
              </div>
              <button
                type="submit"
                className="button button--primary contact-form__submit"
              >
                Enviar mensaje
              </button>
              {sent && <p className="contact-form__success" role="status" aria-live="polite">Mensaje enviado correctamente</p>}
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Contacto;
