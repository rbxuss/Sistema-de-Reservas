import { useState } from "react";
import SEO from "../components/SEO.jsx";

const habitaciones = [
  {
    nombre: "Suite Presidencial", descripcionCorta: "Vista panorámica, jacuzzi privado, servicio premium",
    descripcionLarga: "Nuestra suite más exclusiva con amplios ventanales, sala de estar independiente, jacuzzi privado y acceso a servicios VIP.",
    imagen: "src/assets/Buenos-Aires-Gran-Brizo-dormitorio-768x567.jpg", precio: "$450",
  },
  {
    nombre: "Doble Deluxe", descripcionCorta: "Moderna, espaciosa y elegante",
    descripcionLarga: "Perfecta para parejas o amigos, con dos camas cómodas, decoración moderna y excelente iluminación natural.",
    imagen: "src/assets/habitacion-estandar-twin.jpg", precio: "$280",
  },
  {
    nombre: "Familiar", descripcionCorta: "Amplia y cómoda para toda la familia",
    descripcionLarga: "Equipada con camas múltiples, zona de juegos, minibar y espacio compartido.",
    imagen: "src/assets/NH_Coimbra_Dona_Inês_Room_Standard_River_View_General.jpg", precio: "$350",
  },
  {
    nombre: "Ejecutiva", descripcionCorta: "Ideal para viajeros de negocios",
    descripcionLarga: "Escritorio, buena iluminación, Wi-Fi de alta velocidad y acceso a salas de reuniones.",
    imagen: "src/assets/habitacionaejecutiva.jpg", precio: "$320",
  },
  {
    nombre: "Vista al Mar", descripcionCorta: "Relájate con una vista impresionante",
    descripcionLarga: "Balcón privado, cama king, aire acondicionado y desayuno frente al mar.",
    imagen: "src/assets/HabitaciónconVistaalMar.jpg", precio: "$390",
  },
  {
    nombre: "Eco Friendly", descripcionCorta: "Sostenible y confortable",
    descripcionLarga: "Materiales ecológicos, energía solar y productos biodegradables.",
    imagen: "src/assets/HabitaciónEcoFriendly.avif", precio: "$260",
  },
];

function Habitaciones() {
  const [selected, setSelected] = useState(null);

  return (
    <main className="pt-28 pb-20 px-6 min-h-screen bg-[#0a0a0a]">
      <SEO title="Habitaciones - GranDestino Hotel" />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">Exclusividad</span>
          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-white mt-3 mb-4">Nuestras Habitaciones</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Desde suites de lujo hasta opciones familiares.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {habitaciones.map((hab, i) => (
            <div key={i} className="glass rounded-2xl overflow-hidden group hover:bg-white/[0.08] transition-all duration-300">
              <div className="relative h-56 overflow-hidden">
                <img src={hab.imagen} alt={hab.nombre} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 right-4 glass px-3 py-1 rounded-lg text-sm font-bold text-amber-400">
                  {hab.precio}<span className="text-gray-400 text-xs font-normal">/noche</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-['Playfair_Display'] text-xl font-bold text-white mb-2">{hab.nombre}</h3>
                <p className="text-gray-400 text-sm mb-4">{hab.descripcionCorta}</p>
                <button onClick={() => setSelected(hab)} className="w-full py-2.5 glass text-sm font-medium text-amber-400 rounded-xl hover:bg-white/10 transition-all duration-300">Ver detalles</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-6" onClick={() => setSelected(null)}>
          <div className="bg-[#121212] rounded-3xl p-8 w-full max-w-lg shadow-2xl border border-white/10 relative animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setSelected(null)} className="absolute top-4 right-4 w-8 h-8 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white transition-colors">✕</button>
            <img src={selected.imagen} alt={selected.nombre} className="w-full h-56 object-cover rounded-2xl mb-6" />
            <h3 className="font-['Playfair_Display'] text-2xl font-bold text-white mb-2">{selected.nombre}</h3>
            <p className="text-gray-400 leading-relaxed mb-6">{selected.descripcionLarga}</p>
            <p className="text-2xl font-bold text-amber-400 mb-6">{selected.precio} <span className="text-sm text-gray-400 font-normal">/ noche</span></p>
            <button className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold rounded-xl transition-all shadow-lg shadow-amber-500/25">Reservar Ahora</button>
          </div>
        </div>
      )}
    </main>
  );
}

export default Habitaciones;
