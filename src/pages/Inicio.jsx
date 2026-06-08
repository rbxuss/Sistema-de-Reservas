import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import AnimatedSection from "../components/AnimatedSection.jsx";
import SEO from "../components/SEO.jsx";

import "swiper/css";
import "swiper/css/autoplay";

function Inicio() {
  return (
    <main>
      <SEO title="GranDestino Hotel - Lujo y Confort" />
      {/* ───── Hero ───── */}
      <section className="relative h-screen">
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6">
          <div className="animate-slide-up max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-full glass text-xs text-amber-400 font-medium tracking-widest uppercase mb-6">
              Hotel de Lujo
            </span>
            <h1 className="font-['Playfair_Display'] text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight text-balance">
              Bienvenido a<br />
              <span className="bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
                GranDestino
              </span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 text-balance">
              Vive una experiencia única de lujo y confort en el corazón de la ciudad
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/Reservas"
                className="px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold rounded-xl transition-all duration-300 shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40"
              >
                Reserva Ahora
              </Link>
              <Link
                to="/habitaciones"
                className="px-8 py-4 glass text-white font-semibold rounded-xl transition-all duration-300 hover:bg-white/10"
              >
                Ver Habitaciones
              </Link>
            </div>
          </div>
        </div>
        <Swiper
          className="h-full"
          modules={[Autoplay]}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
        >
          {[
            "src/assets/fernando-alvarez-rodriguez-M7GddPqJowg-unsplash.jpg",
            "src/assets/anshuman-debashis-G-yzDWHe2ic-unsplash.jpg",
            "src/assets/hung-li-1HbWj9BDbjE-unsplash.jpg",
          ].map((src, i) => (
            <SwiperSlide key={i}>
              <div className="w-full h-full">
                <img src={src} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent mx-auto max-w-4xl" />

      <AnimatedSection>
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">Exclusividad</span>
            <h2 className="section-title text-white mt-3 mb-4">Habitaciones</h2>
            <p className="section-subtitle">
              Descubre nuestras suites diseñadas para ofrecerte una experiencia inolvidable.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                img: "src/assets/Buenos-Aires-Gran-Brizo-dormitorio-768x567.jpg",
                title: "Suite Presidencial",
                desc: "Vista panorámica, jacuzzi privado, servicio premium",
                accent: "from-amber-400 to-amber-600",
              },
              {
                img: "src/assets/habitacion-estandar-twin.jpg",
                title: "Doble Deluxe",
                desc: "Espaciosa, diseño moderno y elegante",
                accent: "from-gray-400 to-gray-600",
              },
              {
                img: "src/assets/NH_Coimbra_Dona_Inês_Room_Standard_River_View_General.jpg",
                title: "Familiar",
                desc: "Perfecta para familias, con zonas de entretenimiento",
                accent: "from-amber-400 to-amber-600",
              },
            ].map((room, i) => (
              <Link
                key={i}
                to="/habitaciones"
                className="group relative rounded-2xl overflow-hidden h-[28rem] block"
              >
                <img
                  src={room.img}
                  alt={room.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className={`w-12 h-1 rounded-full bg-gradient-to-r ${room.accent} mb-4`} />
                  <h3 className="font-['Playfair_Display'] text-2xl font-bold text-white mb-2">{room.title}</h3>
                  <p className="text-gray-300 text-sm mb-4">{room.desc}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-amber-400 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    Ver más →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      </AnimatedSection>

      <AnimatedSection delay={150}>
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/[0.03] to-transparent pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">Premium</span>
            <h2 className="section-title text-white mt-3 mb-4">Servicios</h2>
            <p className="section-subtitle">Todo lo que necesitas para una estadía perfecta.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "💆", title: "Spa de lujo", desc: "Masajes terapéuticos, faciales rejuvenecedores, sauna y jacuzzi." },
              { icon: "🍽️", title: "Restaurante gourmet", desc: "Platos internacionales con ingredientes frescos." },
              { icon: "🏊", title: "Piscina con bar", desc: "Cocteles, snacks y música al aire libre." },
              { icon: "🏋️", title: "Gimnasio", desc: "Zona de cardio, fuerza y entrenadores personales." },
              { icon: "🚗", title: "Transporte", desc: "Traslado privado al aeropuerto 24/7." },
              { icon: "🐶", title: "Pet friendly", desc: "Tu mascota también es bienvenida." },
            ].map((svc, i) => (
              <div
                key={i}
                className="glass rounded-2xl p-8 hover:bg-white/[0.08] transition-all duration-300 group"
              >
                <div className="text-4xl mb-5 group-hover:scale-110 transition-transform duration-300">{svc.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{svc.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      </AnimatedSection>

      <AnimatedSection delay={300}>
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">Visual</span>
            <h2 className="section-title text-white mt-3 mb-4">Galería</h2>
            <p className="section-subtitle">Explora nuestros espacios.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "src/assets/habitacion-estandar-twin.jpg",
              "src/assets/spa.jpg",
              "src/assets/Piscina_iluminada-1024x538.webp",
              "src/assets/restaurante.jpg",
              "src/assets/zonacomun.webp",
              "src/assets/areadeentrenimiento.jpg",
              "src/assets/exterior.jpg",
              "src/assets/Eventos.jpg",
            ].map((src, i) => (
              <div
                key={i}
                className="relative overflow-hidden rounded-2xl aspect-square group cursor-pointer"
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>
      </AnimatedSection>

      <AnimatedSection delay={450}>
      <section className="relative py-28 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-500/[0.03] to-transparent" />
        <div className="relative max-w-3xl mx-auto text-center">
          <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">Experiencias</span>
          <h2 className="section-title text-white mt-3 mb-12">Testimonios</h2>
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop={true}
            slidesPerView={1}
            className="w-full"
          >
            {[
              { quote: "Una experiencia inolvidable, el personal es increíble y el spa fue lo mejor del viaje.", name: "Laura G.", country: "Colombia" },
              { quote: "La habitación era un sueño. Volveré sin dudarlo.", name: "Carlos M.", country: "México" },
              { quote: "Excelente ubicación y desayuno de primer nivel. 100% recomendado.", name: "Ana P.", country: "Perú" },
            ].map((t, i) => (
              <SwiperSlide key={i}>
                <div className="glass rounded-2xl p-10 md:p-14">
                  <span className="text-5xl text-amber-400 font-serif leading-none">"</span>
                  <blockquote className="text-lg md:text-xl text-gray-200 italic mt-2 mb-6 text-balance leading-relaxed">
                    {t.quote}
                  </blockquote>
                  <div className="w-12 h-0.5 bg-amber-400/50 mx-auto mb-4" />
                  <p className="text-white font-semibold">{t.name}</p>
                  <p className="text-gray-500 text-sm">{t.country}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      </AnimatedSection>

      <AnimatedSection delay={600}>
      <section className="py-28 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass rounded-3xl p-14 md:p-20">
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-white mb-6 text-balance">
              ¿Listo para tu próxima estadía?
            </h2>
            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
              Reserva ahora y vive la mejor experiencia de hospedaje.
            </p>
            <Link
              to="/Reservas"
              className="inline-block px-10 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold rounded-xl transition-all duration-300 shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40"
            >
              Comienza Ahora
            </Link>
          </div>
        </div>
      </section>
      </AnimatedSection>
    </main>
  );
}

export default Inicio;
