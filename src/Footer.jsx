import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaTwitter, FaTripadvisor } from "react-icons/fa";

function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-[#0a0a0a]">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-500/[0.02] to-transparent pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-black font-bold text-lg shadow-lg shadow-amber-500/20">
              G
            </div>
            <span className="font-['Playfair_Display'] text-xl font-bold tracking-wide">GranDestino</span>
          </div>
          <p className="text-sm text-gray-500 leading-relaxed">
            Hotel de lujo con la mejor experiencia en hospedaje, gastronomía y bienestar.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Enlaces</h4>
          <ul className="space-y-3 text-sm">
            {[
              { to: "/Inicio", label: "Inicio" },
              { to: "/habitaciones", label: "Habitaciones" },
              { to: "/Servicios", label: "Servicios" },
              { to: "/Reservas", label: "Reservas" },
              { to: "/Galeria", label: "Galería" },
              { to: "/contacto", label: "Contacto" },
            ].map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="text-gray-500 hover:text-amber-400 transition-colors duration-200">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Contacto</h4>
          <ul className="space-y-3 text-sm text-gray-500">
            <li className="flex items-start gap-2">
              <span className="text-amber-400 mt-0.5">📍</span>
              Cra. 10 #25-50, Bogotá
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-400 mt-0.5">📞</span>
              +57 300 123 4567
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-400 mt-0.5">✉️</span>
              reservas@grandestino.com
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-400 mt-0.5">🕒</span>
              24/7
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Redes</h4>
          <div className="flex gap-3 mb-6">
            {[
              { icon: FaFacebookF, color: "hover:bg-blue-600" },
              { icon: FaInstagram, color: "hover:bg-pink-600" },
              { icon: FaWhatsapp, color: "hover:bg-green-600" },
              { icon: FaTwitter, color: "hover:bg-blue-400" },
              { icon: FaTripadvisor, color: "hover:bg-green-700" },
            ].map(({ icon: Icon, color }, i) => (
              <a
                key={i}
                href="#"
                className={`w-10 h-10 bg-white/5 ${color} rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300`}
              >
                <Icon className="text-sm" />
              </a>
            ))}
          </div>
          <p className="text-xs text-gray-600">Suscríbete para recibir ofertas exclusivas.</p>
        </div>
      </div>

      <div className="relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-600">
          <p>© 2025 GranDestino Hotel.</p>
          <div className="flex gap-6 mt-2 md:mt-0">
            <a href="#" className="hover:text-amber-400 transition-colors">Términos</a>
            <a href="#" className="hover:text-amber-400 transition-colors">Privacidad</a>
            <a href="#" className="hover:text-amber-400 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
