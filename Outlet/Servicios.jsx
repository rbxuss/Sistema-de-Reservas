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
    <main id="main-content" className="pagina-servicios">
      <SEO title="Servicios - GranDestino Hotel" />
      <div className="pagina-servicios-contenedor">
        <div className="pagina-servicios-encabezado">
          <span className="pagina-servicios-subtitulo">Premium</span>
          <h1 className="pagina-servicios-titulo">
            Nuestros Servicios
          </h1>
          <p className="pagina-servicios-descripcion">
            Todo lo que necesitas para una estadía inolvidable.
          </p>
        </div>

        <div className="rejilla-servicios">
          {servicios.map((s, i) => (
            <div
              key={i}
              className="tarjeta-servicio"
            >
              <div className="tarjeta-servicio-marco">
                <img
                  src={s.imagen}
                  alt={s.nombre}
                  className="tarjeta-servicio-imagen"
                />
                <div className="tarjeta-servicio-capa" />
                <div className="tarjeta-servicio-icono">{s.icono}</div>
              </div>
              <div className="tarjeta-servicio-cuerpo">
                <h3 className="tarjeta-servicio-titulo">{s.nombre}</h3>
                <p className="tarjeta-servicio-descripcion">{s.descripcion}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Eventos */}
        <div className="pagina-servicios-eventos-encabezado">
          <span className="pagina-servicios-eventos-subtitulo">Experiencias</span>
          <h2 className="pagina-servicios-eventos-titulo">
            Eventos & Experiencias
          </h2>
          <p className="pagina-servicios-eventos-descripcion">
            Disfruta de actividades diseñadas para sorprenderte.
          </p>
        </div>

        <div className="rejilla-eventos">
          {eventos.map((e, i) => (
            <div
              key={i}
              className="tarjeta-evento"
            >
              <div className="tarjeta-evento-marco">
                <img
                  src={e.imagen}
                  alt={e.titulo}
                  className="tarjeta-evento-imagen"
                />
                <div className="tarjeta-evento-capa" />
              </div>
              <div className="tarjeta-evento-cuerpo">
                <div className="tarjeta-evento-icono">{e.icono}</div>
                <h3 className="tarjeta-evento-titulo">{e.titulo}</h3>
                <p className="tarjeta-evento-descripcion">{e.descripcion}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Servicios;
