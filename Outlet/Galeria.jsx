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
    <main id="main-content" className="gallery-page">
      <SEO title="Galería - GranDestino Hotel" />
      <div className="gallery-page__container">
        <div className="gallery-page__heading">
          <span className="gallery-page__eyebrow">Visual</span>
          <h1 className="gallery-page__title">
            Galería de Espacios
          </h1>
          <p className="gallery-page__description">Conoce cada rincón de GranDestino.</p>
        </div>

        {secciones.map((sec, idx) => (
          <section key={idx} className="gallery-section">
            <div className="gallery-section__heading">
              <h3 className="gallery-section__title">{sec.titulo}</h3>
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
              className="gallery-section__carousel"
            >
              {sec.imagenes.map((src, i) => (
                <SwiperSlide key={i}>
                  <div className="gallery-card">
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      className="gallery-card__image"
                    />
                    <div className="gallery-card__overlay" />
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
