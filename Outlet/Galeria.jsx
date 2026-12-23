import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { assetUrl } from "../components/assetUrl.js";
import "swiper/css";
import "swiper/css/autoplay";

const secciones = [
  {
    titulo: "Habitaciones",
    imagenes: [
      assetUrl("Buenos-Aires-Gran-Brizo-dormitorio-768x567.jpg"),
      assetUrl("habitacion-estandar-twin.jpg"),
      assetUrl("HabitaciónconVistaalMar.jpg"),
      assetUrl("HabitaciónEcoFriendly.avif"),
    ],
  },
  {
    titulo: "Áreas Comunes",
    imagenes: [
      assetUrl("zonacomun.webp"),
      assetUrl("gimnasio.jpg"),
      assetUrl("spa.jpg"),
      assetUrl("restaurante.jpg"),
    ],
  },
  {
    titulo: "Eventos",
    imagenes: [
      assetUrl("Eventos.jpg"),
      assetUrl("BodasyCelebraciones.jpg"),
      assetUrl("NochesTemáticas.webp"),
    ],
  },
  {
    titulo: "Gastronomía",
    imagenes: [
      assetUrl("restaurante.jpg"),
      assetUrl("NochesTemáticas.webp"),
      assetUrl("spa.jpg"),
    ],
  },
  {
    titulo: "Exteriores",
    imagenes: [
      assetUrl("exterior.jpg"),
      assetUrl("Piscina_iluminada-1024x538.webp"),
      assetUrl("areadeentrenimiento.jpg"),
    ],
  },
];

import SEO from "../components/SEO.jsx";

function Galeria() {
  return (
    <main id="main-content" className="pagina-galeria">
      <SEO title="Galería - GranDestino Hotel" />
      <div className="pagina-galeria-contenedor">
        <div className="pagina-galeria-encabezado">
          <span className="pagina-galeria-subtitulo">Visual</span>
          <h1 className="pagina-galeria-titulo">
            Galería de Espacios
          </h1>
          <p className="pagina-galeria-descripcion">Conoce cada rincón de GranDestino.</p>
        </div>

        {secciones.map((sec, idx) => (
          <section key={idx} className="seccion-galeria">
            <div className="seccion-galeria-encabezado">
              <h3 className="seccion-galeria-titulo">{sec.titulo}</h3>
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
              className="seccion-galeria-carrusel"
            >
              {sec.imagenes.map((src, i) => (
                <SwiperSlide key={i}>
                  <div className="tarjeta-galeria">
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      className="tarjeta-galeria-imagen"
                    />
                    <div className="tarjeta-galeria-capa" />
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
