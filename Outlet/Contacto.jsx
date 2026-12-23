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
    <main id="main-content" className="pagina-contacto">
      <SEO title="Contacto - GranDestino Hotel" />
      <div className="pagina-contacto-contenedor">
        <div className="pagina-contacto-encabezado">
          <span className="pagina-contacto-subtitulo">Contacto</span>
          <h1 className="pagina-contacto-titulo">
            Contáctanos
          </h1>
          <p className="pagina-contacto-descripcion">Estamos para ayudarte. Escríbenos y te responderemos a la brevedad.</p>
        </div>

        <div className="pagina-contacto-disposicion">
          <div className="tarjeta-contacto">
            <h3 className="tarjeta-contacto-titulo">Información</h3>
            {[
              { icon: "📍", label: "Cra. 10 #25-50, Bogotá, Colombia" },
              { icon: "📞", label: "+57 300 123 4567" },
              { icon: "✉️", label: "reservas@grandestino.com" },
              { icon: "🕒", label: "Abierto 24/7" },
            ].map(({ icon, label }, i) => (
              <div key={i} className="tarjeta-contacto-elemento">
                <span className="tarjeta-contacto-icono">{icon}</span>
                <span className="tarjeta-contacto-texto">{label}</span>
              </div>
            ))}

            <div className="tarjeta-contacto-seccion-redes">
              <p className="tarjeta-contacto-titulo-redes">Redes sociales</p>
              <div className="tarjeta-contacto-enlace-redes-sociales">
                {[
                  { icon: FaFacebookF, label: "Facebook", network: "facebook" },
                  { icon: FaInstagram, label: "Instagram", network: "instagram" },
                  { icon: FaWhatsapp, label: "WhatsApp", network: "whatsapp" },
                  { icon: FaTwitter, label: "Twitter", network: "twitter" },
                  { icon: FaTripadvisor, label: "Tripadvisor", network: "tripadvisor" },
                ].map(({ icon: Icon, label, network }) => (
                  <a key={label} href="#" aria-label={label} className="enlace-social">
                    <Icon className="tarjeta-contacto-icono-redes" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <iframe
              className="tarjeta-contacto-mapa"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.716452635264!2d-74.07209238523642!3d4.656073643427006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9aa4ff660d3d%3A0x9b1d5c4b2068a3fc!2sHotel%20Ejemplo!5e0!3m2!1ses!2sco!4v1617657200000"
              allowFullScreen=""
              loading="lazy"
              title="Mapa de ubicación del hotel"
            />
          </div>

          <div className="tarjeta-formulario-contacto">
            <h3 className="tarjeta-formulario-contacto-titulo">Envíanos un mensaje</h3>
            <form onSubmit={handleSubmit} className="formulario-contacto">
              <div className="formulario-contacto-campo">
                <label htmlFor="contact-name" className="formulario-contacto-etiqueta">Nombre</label>
                <input
                  id="contact-name"
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  placeholder="Tu nombre"
                  className="formulario-contacto-input"
                />
              </div>
              <div className="formulario-contacto-campo">
                <label htmlFor="contact-email" className="formulario-contacto-etiqueta">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="correo"
                  value={formData.correo}
                  onChange={handleChange}
                  required
                  placeholder="tu@correo.com"
                  className="formulario-contacto-input"
                />
              </div>
              <div className="formulario-contacto-campo">
                <label htmlFor="contact-message" className="formulario-contacto-etiqueta">Mensaje</label>
                <textarea
                  id="contact-message"
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                  placeholder="Escribe aquí..."
                  className="formulario-contacto-textarea"
                />
              </div>
              <button
                type="submit"
                className="contacto-boton-enviar"
              >
                Enviar mensaje
              </button>
              {sent && <p className="formulario-contacto-exito" role="status" aria-live="polite">Mensaje enviado correctamente</p>}
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Contacto;
