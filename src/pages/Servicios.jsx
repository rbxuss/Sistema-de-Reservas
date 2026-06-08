const servicios = [
  {
    icono: "💆",
    imagen: "src/assets/spa.jpg",
    nombre: "Spa de lujo",
    descripcion: "Masajes terapéuticos, faciales rejuvenecedores, sauna, jacuzzi y zonas de descanso.",
  },
  {
    icono: "🍽️",
    imagen: "src/assets/restaurante.jpg",
    nombre: "Restaurante gourmet",
    descripcion: "Platos internacionales con ingredientes frescos y atención personalizada.",
  },
  {
    icono: "🏊",
    imagen: "src/assets/Piscina_iluminada-1024x538.webp",
    nombre: "Piscina con bar",
    descripcion: "Cocteles, snacks y música en nuestra piscina al aire libre.",
  },
  {
    icono: "🏋️",
    imagen: "src/assets/gimnasio.jpg",
    nombre: "Gimnasio",
    descripcion: "Zona de cardio, fuerza, clases dirigidas las 24 horas.",
  },
  {
    icono: "🚗",
    imagen: "src/assets/transporte.jpg",
    nombre: "Transporte",
    descripcion: "Traslado privado y seguro al aeropuerto, disponible 24/7.",
  },
  {
    icono: "🐶",
    imagen: "src/assets/petfriendly.jpg",
    nombre: "Pet friendly",
    descripcion: "Espacios adaptados y áreas verdes para tu mascota.",
  },
];

const eventos = [
  {
    icono: "🎉",
    imagen: "src/assets/EventosCorporativo.jpg",
    titulo: "Eventos Corporativos",
    descripcion: "Salones equipados con tecnología audiovisual y coffee breaks.",
  },
  {
    icono: "💍",
    imagen: "src/assets/BodasyCelebraciones.jpg",
    titulo: "Bodas y Celebraciones",
    descripcion: "Organizamos tu día especial con catering y decoración total.",
  },
  {
    icono: "🎶",
    imagen: "src/assets/NochesTemáticas.webp",
    titulo: "Noches Temáticas",
    descripcion: "Cenas con música en vivo, degustaciones y ambientaciones únicas.",
  },
  {
    icono: "🧘",
    imagen: "src/assets/yoga.jpg",
    titulo: "Experiencias Wellness",
    descripcion: "Yoga al amanecer, meditación guiada y rituales de relajación.",
  },
];

import SEO from "../components/SEO.jsx";

function Servicios() {
  return (
    <main className="pt-28 pb-20 px-6 min-h-screen bg-[#0a0a0a]">
      <SEO title="Servicios - GranDestino Hotel" />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">Premium</span>
          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            Nuestros Servicios
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Todo lo que necesitas para una estadía inolvidable.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {servicios.map((s, i) => (
            <div
              key={i}
              className="glass rounded-2xl overflow-hidden group hover:bg-white/[0.08] transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={s.imagen}
                  alt={s.nombre}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-4xl">{s.icono}</div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{s.nombre}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.descripcion}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Eventos */}
        <div className="text-center mb-16">
          <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">Experiencias</span>
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            Eventos & Experiencias
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Disfruta de actividades diseñadas para sorprenderte.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {eventos.map((e, i) => (
            <div
              key={i}
              className="glass rounded-2xl overflow-hidden group hover:bg-white/[0.08] transition-all duration-300 md:flex"
            >
              <div className="relative h-60 md:h-auto md:w-72 shrink-0 overflow-hidden">
                <img
                  src={e.imagen}
                  alt={e.titulo}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="text-4xl mb-4">{e.icono}</div>
                <h3 className="text-xl font-bold text-white mb-2">{e.titulo}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{e.descripcion}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Servicios;
