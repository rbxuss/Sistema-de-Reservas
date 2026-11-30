import { assetUrl } from "../components/assetUrl.js";

const servicios = [
  {
    icono: "💆",
    imagen: assetUrl("spa.jpg"),
    nombre: "Spa de lujo",
    descripcion: "Masajes terapéuticos, faciales rejuvenecedores, sauna, jacuzzi y zonas de descanso.",
  },
  {
    icono: "🍽️",
    imagen: assetUrl("restaurante.jpg"),
    nombre: "Restaurante gourmet",
    descripcion: "Platos internacionales con ingredientes frescos y atención personalizada.",
  },
  {
    icono: "🏊",
    imagen: assetUrl("Piscina_iluminada-1024x538.webp"),
    nombre: "Piscina con bar",
    descripcion: "Cocteles, snacks y música en nuestra piscina al aire libre.",
  },
  {
    icono: "🏋️",
    imagen: assetUrl("gimnasio.jpg"),
    nombre: "Gimnasio",
    descripcion: "Zona de cardio, fuerza, clases dirigidas las 24 horas.",
  },
  {
    icono: "🚗",
    imagen: assetUrl("transporte.jpg"),
    nombre: "Transporte",
    descripcion: "Traslado privado y seguro al aeropuerto, disponible 24/7.",
  },
  {
    icono: "🐶",
    imagen: assetUrl("petfriendly.jpg"),
    nombre: "Pet friendly",
    descripcion: "Espacios adaptados y áreas verdes para tu mascota.",
  },
];

const eventos = [
  {
    icono: "🎉",
    imagen: assetUrl("EventosCorporativo.jpg"),
    titulo: "Eventos Corporativos",
    descripcion: "Salones equipados con tecnología audiovisual y coffee breaks.",
  },
  {
    icono: "💍",
    imagen: assetUrl("BodasyCelebraciones.jpg"),
    titulo: "Bodas y Celebraciones",
    descripcion: "Organizamos tu día especial con catering y decoración total.",
  },
  {
    icono: "🎶",
    imagen: assetUrl("NochesTemáticas.webp"),
    titulo: "Noches Temáticas",
    descripcion: "Cenas con música en vivo, degustaciones y ambientaciones únicas.",
  },
  {
    icono: "🧘",
    imagen: assetUrl("yoga.jpg"),
    titulo: "Experiencias Wellness",
    descripcion: "Yoga al amanecer, meditación guiada y rituales de relajación.",
  },
];

import SEO from "../components/SEO.jsx";

function Servicios() {
  return (
    <main id="main-content" className="services-page">
      <SEO title="Servicios - GranDestino Hotel" />
      <div className="services-page__container">
        <div className="services-page__heading">
          <span className="services-page__eyebrow">Premium</span>
          <h1 className="services-page__title">
            Nuestros Servicios
          </h1>
          <p className="services-page__description">
            Todo lo que necesitas para una estadía inolvidable.
          </p>
        </div>

        <div className="services-grid">
          {servicios.map((s, i) => (
            <div
              key={i}
              className="service-card"
            >
              <div className="service-card__media">
                <img
                  src={s.imagen}
                  alt={s.nombre}
                  className="service-card__image"
                />
                <div className="service-card__overlay" />
                <div className="service-card__icon">{s.icono}</div>
              </div>
              <div className="service-card__body">
                <h3 className="service-card__title">{s.nombre}</h3>
                <p className="service-card__description">{s.descripcion}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Eventos */}
        <div className="services-events__heading">
          <span className="services-events__eyebrow">Experiencias</span>
          <h2 className="services-events__title">
            Eventos & Experiencias
          </h2>
          <p className="services-events__description">
            Disfruta de actividades diseñadas para sorprenderte.
          </p>
        </div>

        <div className="events-grid">
          {eventos.map((e, i) => (
            <div
              key={i}
              className="event-card"
            >
              <div className="event-card__media">
                <img
                  src={e.imagen}
                  alt={e.titulo}
                  className="event-card__image"
                />
                <div className="event-card__overlay" />
              </div>
              <div className="event-card__body">
                <div className="event-card__icon">{e.icono}</div>
                <h3 className="event-card__title">{e.titulo}</h3>
                <p className="event-card__description">{e.descripcion}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Servicios;
