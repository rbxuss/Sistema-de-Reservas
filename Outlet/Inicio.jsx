import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import AnimatedSection from "../components/AnimatedSection.jsx";
import SEO from "../components/SEO.jsx";
import { assetUrl } from "../components/assetUrl.js";

import "swiper/css";
import "swiper/css/autoplay";

function Inicio() {
  return (
    <main id="main-content">
      <SEO title="GranDestino Hotel - Lujo y Confort" />
      {/* ───── Hero ───── */}
      <section className="home-hero">
        <div className="home-hero__inner">
          <div className="home-hero__content">
            <span className="home-hero__eyebrow">
              Hotel de Lujo
            </span>
            <h1 className="home-hero__title">
              Bienvenido a<br />
              <span className="home-hero__title-accent">
                GranDestino
              </span>
            </h1>
            <p className="home-hero__description">
              Vive una experiencia única de lujo y confort en el corazón de la ciudad
            </p>
            <div className="home-hero__actions">
              <Link
                to="/Reservas"
                className="button button--primary"
              >
                Reserva Ahora
              </Link>
              <Link
                to="/habitaciones"
                className="button button--secondary"
              >
                Ver Habitaciones
              </Link>
            </div>
          </div>
        </div>
        <Swiper
          className="home-hero__carousel"
          modules={[Autoplay]}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
        >
          {[
            assetUrl("fernando-alvarez-rodriguez-M7GddPqJowg-unsplash.jpg"),
            assetUrl("anshuman-debashis-G-yzDWHe2ic-unsplash.jpg"),
            assetUrl("hung-li-1HbWj9BDbjE-unsplash.jpg"),
          ].map((src, i) => (
            <SwiperSlide key={i}>
              <div className="home-hero__slide">
                <img src={src} alt="" className="home-hero__image" />
                <div className="home-hero__overlay" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <div className="home-section-divider" />

      <AnimatedSection>
      <section className="home-rooms">
        <div className="home-section-container">
          <div className="home-section-heading">
            <span className="home-section-eyebrow">Exclusividad</span>
            <h2 className="home-section-title">Habitaciones</h2>
            <p className="home-section-description">
              Descubre nuestras suites diseñadas para ofrecerte una experiencia inolvidable.
            </p>
          </div>
          <div className="home-room-grid">
            {[
              {
                img: assetUrl("Buenos-Aires-Gran-Brizo-dormitorio-768x567.jpg"),
                title: "Suite Presidencial",
                desc: "Vista panorámica, jacuzzi privado, servicio premium",
                accent: "room-card__accent--gold",
              },
              {
                img: assetUrl("habitacion-estandar-twin.jpg"),
                title: "Doble Deluxe",
                desc: "Espaciosa, diseño moderno y elegante",
                accent: "room-card__accent--silver",
              },
              {
                img: assetUrl("NH_Coimbra_Dona_Inês_Room_Standard_River_View_General.jpg"),
                title: "Familiar",
                desc: "Perfecta para familias, con zonas de entretenimiento",
                accent: "room-card__accent--gold",
              },
            ].map((room, i) => (
              <Link
                key={i}
                to="/habitaciones"
                className="home-room-card"
              >
                <img
                  src={room.img}
                  alt={room.title}
                  className="home-room-card__image"
                />
                <div className="home-room-card__overlay" />
                <div className="home-room-card__content">
                  <div className={`room-card__accent ${room.accent}`} />
                  <h3 className="home-room-card__title">{room.title}</h3>
                  <p className="home-room-card__description">{room.desc}</p>
                  <span className="home-room-card__link">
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
      <section className="home-services">
        <div className="home-services__background" />
        <div className="home-section-container">
          <div className="home-section-heading">
            <span className="home-section-eyebrow">Premium</span>
            <h2 className="home-section-title">Servicios</h2>
            <p className="home-section-description">Todo lo que necesitas para una estadía perfecta.</p>
          </div>
          <div className="home-service-grid">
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
                className="home-service-card"
              >
                <div className="home-service-card__icon">{svc.icon}</div>
                <h3 className="home-service-card__title">{svc.title}</h3>
                <p className="home-service-card__description">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      </AnimatedSection>

      <AnimatedSection delay={300}>
      <section className="home-gallery">
        <div className="home-section-container">
          <div className="home-section-heading">
            <span className="home-section-eyebrow">Visual</span>
            <h2 className="home-section-title">Galería</h2>
            <p className="home-section-description">Explora nuestros espacios.</p>
          </div>
          <div className="home-gallery-grid">
            {[
              assetUrl("habitacion-estandar-twin.jpg"),
              assetUrl("spa.jpg"),
              assetUrl("Piscina_iluminada-1024x538.webp"),
              assetUrl("restaurante.jpg"),
              assetUrl("zonacomun.webp"),
              assetUrl("areadeentrenimiento.jpg"),
              assetUrl("exterior.jpg"),
              assetUrl("Eventos.jpg"),
            ].map((src, i) => (
              <div
                key={i}
                className="home-gallery-item"
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="home-gallery-item__image"
                />
                <div className="home-gallery-item__overlay" />
              </div>
            ))}
          </div>
        </div>
      </section>
      </AnimatedSection>

      <AnimatedSection delay={450}>
      <section className="home-testimonials">
        <div className="home-testimonials__background" />
        <div className="home-testimonials__container">
          <span className="home-section-eyebrow">Experiencias</span>
          <h2 className="home-section-title">Testimonios</h2>
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop={true}
            slidesPerView={1}
            className="home-testimonials__carousel"
          >
            {[
              { quote: "Una experiencia inolvidable, el personal es increíble y el spa fue lo mejor del viaje.", name: "Laura G.", country: "Colombia" },
              { quote: "La habitación era un sueño. Volveré sin dudarlo.", name: "Carlos M.", country: "México" },
              { quote: "Excelente ubicación y desayuno de primer nivel. 100% recomendado.", name: "Ana P.", country: "Perú" },
            ].map((t, i) => (
              <SwiperSlide key={i}>
                <div className="home-testimonial">
                  <span className="home-testimonial__quote-mark">"</span>
                  <blockquote className="home-testimonial__quote">
                    {t.quote}
                  </blockquote>
                  <div className="home-testimonial__divider" />
                  <p className="home-testimonial__author">{t.name}</p>
                  <p className="home-testimonial__location">{t.country}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      </AnimatedSection>

      <AnimatedSection delay={600}>
      <section className="home-callout">
        <div className="home-callout__background">
          <div className="home-callout__content">
            <h2 className="home-callout__title">
              ¿Listo para tu próxima estadía?
            </h2>
            <p className="home-callout__description">
              Reserva ahora y vive la mejor experiencia de hospedaje.
            </p>
            <Link
              to="/Reservas"
              className="button button--primary"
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
