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
    <main id="main-content" className="pagina-inicio">
      <SEO title="GranDestino Hotel - Lujo y Confort" />
      {/* ───── Hero ───── */}
      <section className="portada">
        <div className="portada-interior">
          <div className="portada-contenido">
            <span className="portada-subtitulo">
              Hotel de Lujo
            </span>
            <h1 className="portada-titulo">
              Bienvenido a<br />
              <span className="portada-titulo-acento">
                GranDestino
              </span>
            </h1>
            <p className="portada-descripcion">
              Vive una experiencia única de lujo y confort en el corazón de la ciudad
            </p>
            <div className="portada-acciones">
              <Link
                to="/reservas"
                className="boton-principal"
              >
                Reserva Ahora
              </Link>
              <Link
                to="/habitaciones"
                className="boton-secundario"
              >
                Ver Habitaciones
              </Link>
            </div>
          </div>
        </div>
        <Swiper
          className="portada-carrusel"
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
              <div className="portada-diapositiva">
                <img src={src} alt="" className="portada-imagen" />
                <div className="portada-capa" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <div className="divisor-seccion" />

      <AnimatedSection>
      <section className="seccion-habitaciones-inicio">
        <div className="seccion-inicio-contenedor">
          <div className="seccion-inicio-encabezado">
            <span className="seccion-inicio-antetitulo">Exclusividad</span>
            <h2 className="seccion-inicio-titulo">Habitaciones</h2>
            <p className="seccion-inicio-descripcion">
              Descubre nuestras suites diseñadas para ofrecerte una experiencia inolvidable.
            </p>
          </div>
          <div className="habitaciones-inicio-rejilla">
            {[
              {
                img: assetUrl("Buenos-Aires-Gran-Brizo-dormitorio-768x567.jpg"),
                title: "Suite Presidencial",
                desc: "Vista panorámica, jacuzzi privado, servicio premium",
              },
              {
                img: assetUrl("habitacion-estandar-twin.jpg"),
                title: "Doble Deluxe",
                desc: "Espaciosa, diseño moderno y elegante",
              },
              {
                img: assetUrl("NH_Coimbra_Dona_Inês_Room_Standard_River_View_General.jpg"),
                title: "Familiar",
                desc: "Perfecta para familias, con zonas de entretenimiento",
              },
            ].map((room, i) => (
              <Link
                key={i}
                to="/habitaciones"
                className="tarjeta-habitacion-inicio"
              >
                <img
                  src={room.img}
                  alt={room.title}
                  className="tarjeta-habitacion-inicio-imagen"
                />
                <div className="tarjeta-habitacion-inicio-capa" />
                <div className="tarjeta-habitacion-inicio-contenido">
                  <h3 className="tarjeta-habitacion-inicio-titulo">{room.title}</h3>
                  <p className="tarjeta-habitacion-inicio-descripcion">{room.desc}</p>
                  <span className="tarjeta-habitacion-inicio-enlace">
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
      <section className="seccion-servicios-inicio">
        <div className="servicios-inicio-fondo" />
        <div className="seccion-inicio-contenedor">
          <div className="seccion-inicio-encabezado">
            <span className="seccion-inicio-antetitulo">Premium</span>
            <h2 className="seccion-inicio-titulo">Servicios</h2>
            <p className="seccion-inicio-descripcion">Todo lo que necesitas para una estadía perfecta.</p>
          </div>
          <div className="servicios-inicio-rejilla">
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
                className="tarjeta-servicio-inicio"
              >
                <div className="tarjeta-servicio-inicio-icono">{svc.icon}</div>
                <h3 className="tarjeta-servicio-inicio-titulo">{svc.title}</h3>
                <p className="tarjeta-servicio-inicio-descripcion">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      </AnimatedSection>

      <AnimatedSection delay={300}>
      <section className="seccion-galeria-inicio">
        <div className="seccion-inicio-contenedor">
          <div className="seccion-inicio-encabezado">
            <span className="seccion-inicio-antetitulo">Visual</span>
            <h2 className="seccion-inicio-titulo">Galería</h2>
            <p className="seccion-inicio-descripcion">Explora nuestros espacios.</p>
          </div>
          <div className="galeria-inicio-rejilla">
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
                className="elemento-galeria-inicio"
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="elemento-galeria-inicio-imagen"
                />
                <div className="elemento-galeria-inicio-capa" />
              </div>
            ))}
          </div>
        </div>
      </section>
      </AnimatedSection>

      <AnimatedSection delay={450}>
      <section className="seccion-testimonios-inicio">
        <div className="testimonios-inicio-fondo" />
        <div className="testimonios-inicio-contenedor">
          <span className="seccion-inicio-antetitulo">Experiencias</span>
          <h2 className="seccion-inicio-titulo">Testimonios</h2>
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop={true}
            slidesPerView={1}
            className="testimonios-inicio-carrusel"
          >
            {[
              { quote: "Una experiencia inolvidable, el personal es increíble y el spa fue lo mejor del viaje.", name: "Laura G.", country: "Colombia" },
              { quote: "La habitación era un sueño. Volveré sin dudarlo.", name: "Carlos M.", country: "México" },
              { quote: "Excelente ubicación y desayuno de primer nivel. 100% recomendado.", name: "Ana P.", country: "Perú" },
            ].map((t, i) => (
              <SwiperSlide key={i}>
                <div className="testimonio-inicio">
                  <span className="testimonio-inicio-comillas">"</span>
                  <blockquote className="testimonio-inicio-cita">
                    {t.quote}
                  </blockquote>
                  <div className="testimonio-inicio-separador" />
                  <p className="testimonio-inicio-autor">{t.name}</p>
                  <p className="testimonio-inicio-ubicacion">{t.country}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      </AnimatedSection>

      <AnimatedSection delay={600}>
      <section className="llamado-inicio">
        <div className="llamado-inicio-fondo">
          <div className="llamado-inicio-contenido">
            <h2 className="llamado-inicio-titulo">
              ¿Listo para tu próxima estadía?
            </h2>
            <p className="llamado-inicio-descripcion">
              Reserva ahora y vive la mejor experiencia de hospedaje.
            </p>
            <Link
              to="/reservas"
              className="boton-principal"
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
