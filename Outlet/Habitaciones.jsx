import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";
import { assetUrl } from "../components/assetUrl.js";

const habitaciones = [
  {
    nombre: "Suite Presidencial", descripcionCorta: "Vista panorámica, jacuzzi privado, servicio premium",
    descripcionLarga: "Nuestra suite más exclusiva con amplios ventanales, sala de estar independiente, jacuzzi privado y acceso a servicios VIP.",
    imagen: assetUrl("Buenos-Aires-Gran-Brizo-dormitorio-768x567.jpg"), precio: "$450",
  },
  {
    nombre: "Doble Deluxe", descripcionCorta: "Moderna, espaciosa y elegante",
    descripcionLarga: "Perfecta para parejas o amigos, con dos camas cómodas, decoración moderna y excelente iluminación natural.",
    imagen: assetUrl("habitacion-estandar-twin.jpg"), precio: "$280",
  },
  {
    nombre: "Familiar", descripcionCorta: "Amplia y cómoda para toda la familia",
    descripcionLarga: "Equipada con camas múltiples, zona de juegos, minibar y espacio compartido.",
    imagen: assetUrl("NH_Coimbra_Dona_Inês_Room_Standard_River_View_General.jpg"), precio: "$350",
  },
  {
    nombre: "Ejecutiva", descripcionCorta: "Ideal para viajeros de negocios",
    descripcionLarga: "Escritorio, buena iluminación, Wi-Fi de alta velocidad y acceso a salas de reuniones.",
    imagen: assetUrl("habitacionaejecutiva.jpg"), precio: "$320",
  },
  {
    nombre: "Vista al Mar", descripcionCorta: "Relájate con una vista impresionante",
    descripcionLarga: "Balcón privado, cama king, aire acondicionado y desayuno frente al mar.",
    imagen: assetUrl("HabitaciónconVistaalMar.jpg"), precio: "$390",
  },
  {
    nombre: "Eco Friendly", descripcionCorta: "Sostenible y confortable",
    descripcionLarga: "Materiales ecológicos, energía solar y productos biodegradables.",
    imagen: assetUrl("HabitaciónEcoFriendly.avif"), precio: "$260",
  },
];

function Habitaciones() {
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!selected) return undefined;

    const previousFocus = document.activeElement;
    dialogRef.current?.focus();
    return () => {
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [selected]);

  const handleDialogKeyDown = (event) => {
    if (event.key === "Escape") {
      setSelected(null);
      return;
    }

    if (event.key !== "Tab") return;
    const focusable = dialogRef.current?.querySelectorAll(
      'a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])'
    );
    if (!focusable?.length) {
      event.preventDefault();
      dialogRef.current?.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (document.activeElement === dialogRef.current && event.shiftKey) {
      event.preventDefault();
      last.focus();
    } else if (document.activeElement === dialogRef.current) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <main id="main-content" className="pagina-habitaciones">
      <SEO title="Habitaciones - GranDestino Hotel" />
      <div className="pagina-habitaciones-contenedor">
        <div className="pagina-habitaciones-encabezado">
          <span className="pagina-habitaciones-subtitulo">Exclusividad</span>
          <h1 className="pagina-habitaciones-titulo">Nuestras Habitaciones</h1>
          <p className="pagina-habitaciones-descripcion">Desde suites de lujo hasta opciones familiares.</p>
        </div>
        <div className="rejilla-habitaciones">
          {habitaciones.map((hab, i) => (
            <div key={i} className="tarjeta-habitacion">
              <div className="tarjeta-habitacion-marco">
                <img src={hab.imagen} alt={hab.nombre} className="tarjeta-habitacion-imagen" />
                <div className="tarjeta-habitacion-capa" />
                <div className="tarjeta-habitacion-precio">
                  {hab.precio}<span className="tarjeta-habitacion-unidad-precio">/noche</span>
                </div>
              </div>
              <div className="tarjeta-habitacion-cuerpo">
                <h3 className="tarjeta-habitacion-titulo">{hab.nombre}</h3>
                <p className="tarjeta-habitacion-descripcion">{hab.descripcionCorta}</p>
                <button onClick={() => setSelected(hab)} className="habitacion-boton-detalles">Ver detalles de {hab.nombre}</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <div className="dialogo-habitacion-fondo" onClick={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
          <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="dialogo-habitacion-title" aria-describedby="dialogo-habitacion-description" tabIndex={-1} onKeyDown={handleDialogKeyDown} className="dialogo-habitacion">
            <button onClick={() => setSelected(null)} aria-label="Cerrar detalles de la habitación" className="dialogo-habitacion-cerrar">✕</button>
            <img src={selected.imagen} alt={selected.nombre} className="dialogo-habitacion-imagen" />
            <h2 id="dialogo-habitacion-title" className="dialogo-habitacion-titulo">{selected.nombre}</h2>
            <p id="dialogo-habitacion-description" className="dialogo-habitacion-descripcion">{selected.descripcionLarga}</p>
            <p className="dialogo-habitacion-precio">{selected.precio} <span className="dialogo-habitacion-unidad-precio">/ noche</span></p>
            <Link to="/reservas" className="habitacion-boton-reservar">Reservar Ahora</Link>
          </div>
        </div>
      )}
    </main>
  );
}

export default Habitaciones;
