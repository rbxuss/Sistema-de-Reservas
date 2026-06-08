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
    <main className="pt-28 pb-20 px-6 min-h-screen bg-[#0a0a0a]">
      <SEO title="Contacto - GranDestino Hotel" />
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">Contacto</span>
          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            Contáctanos
          </h1>
          <p className="text-gray-400 max-w-lg mx-auto">Estamos para ayudarte. Escríbenos y te responderemos a la brevedad.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass rounded-2xl p-8 space-y-6">
            <h3 className="text-lg font-semibold text-white">Información</h3>
            {[
              { icon: "📍", label: "Cra. 10 #25-50, Bogotá, Colombia" },
              { icon: "📞", label: "+57 300 123 4567" },
              { icon: "✉️", label: "reservas@grandestino.com" },
              { icon: "🕒", label: "Abierto 24/7" },
            ].map(({ icon, label }, i) => (
              <div key={i} className="flex items-center gap-4 text-sm text-gray-400">
                <span className="text-amber-400 text-lg">{icon}</span>
                <span>{label}</span>
              </div>
            ))}

            <div className="pt-4">
              <p className="text-sm font-medium text-gray-300 mb-4">Redes sociales</p>
              <div className="flex gap-3">
                {[
                  { icon: FaFacebookF, color: "hover:bg-blue-600" },
                  { icon: FaInstagram, color: "hover:bg-pink-600" },
                  { icon: FaWhatsapp, color: "hover:bg-green-600" },
                  { icon: FaTwitter, color: "hover:bg-blue-400" },
                  { icon: FaTripadvisor, color: "hover:bg-green-700" },
                ].map(({ icon: Icon, color }, i) => (
                  <a key={i} href="#" className={`w-10 h-10 bg-white/5 ${color} rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300`}>
                    <Icon className="text-sm" />
                  </a>
                ))}
              </div>
            </div>

            <iframe
              className="w-full h-52 rounded-xl"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.716452635264!2d-74.07209238523642!3d4.656073643427006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9aa4ff660d3d%3A0x9b1d5c4b2068a3fc!2sHotel%20Ejemplo!5e0!3m2!1ses!2sco!4v1617657200000"
              allowFullScreen=""
              loading="lazy"
              title="Mapa"
            />
          </div>

          <div className="glass rounded-2xl p-8">
            <h3 className="text-lg font-semibold text-white mb-6">Envíanos un mensaje</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Nombre</label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  placeholder="Tu nombre"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all text-sm text-white placeholder:text-gray-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                <input
                  type="email"
                  name="correo"
                  value={formData.correo}
                  onChange={handleChange}
                  required
                  placeholder="tu@correo.com"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all text-sm text-white placeholder:text-gray-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Mensaje</label>
                <textarea
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                  placeholder="Escribe aquí..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all text-sm text-white placeholder:text-gray-600 h-32 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold rounded-xl transition-all duration-300 shadow-lg shadow-amber-500/25"
              >
                Enviar mensaje
              </button>
              {sent && <p className="text-green-400 text-sm text-center">✅ Mensaje enviado correctamente</p>}
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Contacto;
