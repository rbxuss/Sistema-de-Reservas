import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

const secciones = [
  {
    titulo: "Habitaciones",
    imagenes: [
      "src/assets/Buenos-Aires-Gran-Brizo-dormitorio-768x567.jpg",
      "src/assets/habitacion-estandar-twin.jpg",
      "src/assets/HabitaciónconVistaalMar.jpg",
      "src/assets/HabitaciónEcoFriendly.avif",
    ],
  },
  {
    titulo: "Áreas Comunes",
    imagenes: [
      "src/assets/zonacomun.webp",
      "src/assets/gimnasio.jpg",
      "src/assets/spa.jpg",
      "src/assets/restaurante.jpg",
    ],
  },
  {
    titulo: "Eventos",
    imagenes: [
      "src/assets/Eventos.jpg",
      "src/assets/BodasyCelebraciones.jpg",
      "src/assets/NochesTemáticas.webp",
    ],
  },
  {
    titulo: "Gastronomía",
    imagenes: [
      "src/assets/restaurante.jpg",
      "src/assets/NochesTemáticas.webp",
      "src/assets/spa.jpg",
    ],
  },
  {
    titulo: "Exteriores",
    imagenes: [
      "src/assets/exterior.jpg",
      "src/assets/Piscina_iluminada-1024x538.webp",
      "src/assets/areadeentrenimiento.jpg",
    ],
  },
];

import SEO from "../components/SEO.jsx";

function Galeria() {
  return (
    <main className="pt-28 pb-20 px-6 min-h-screen bg-[#0a0a0a]">
      <SEO title="Galería - GranDestino Hotel" />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">Visual</span>
          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            Galería de Espacios
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">Conoce cada rincón de GranDestino.</p>
        </div>

        {secciones.map((sec, idx) => (
          <section key={idx} className="mb-20">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-semibold text-white">{sec.titulo}</h3>
            </div>

            <Swiper
              modules={[Autoplay]}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              loop={sec.imagenes.length > 1}
              spaceBetween={16}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              className="cursor-grab"
            >
              {sec.imagenes.map((src, i) => (
                <SwiperSlide key={i}>
                  <div className="relative overflow-hidden rounded-2xl group h-72">
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </section>
        ))}
      </div>
    </main>
  );
}

export default Galeria;
