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
    <main id="main-content" className="rooms-page">
      <SEO title="Habitaciones - GranDestino Hotel" />
      <div className="rooms-page__container">
        <div className="rooms-page__heading">
          <span className="rooms-page__eyebrow">Exclusividad</span>
          <h1 className="rooms-page__title">Nuestras Habitaciones</h1>
          <p className="rooms-page__description">Desde suites de lujo hasta opciones familiares.</p>
        </div>
        <div className="room-grid">
          {habitaciones.map((hab, i) => (
            <div key={i} className="room-card">
              <div className="room-card__media">
                <img src={hab.imagen} alt={hab.nombre} className="room-card__image" />
                <div className="room-card__overlay" />
                <div className="room-card__price">
                  {hab.precio}<span className="room-card__price-unit">/noche</span>
                </div>
              </div>
              <div className="room-card__body">
                <h3 className="room-card__title">{hab.nombre}</h3>
                <p className="room-card__description">{hab.descripcionCorta}</p>
                <button onClick={() => setSelected(hab)} className="button button--secondary room-card__details">Ver detalles de {hab.nombre}</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <div className="room-dialog__backdrop" onClick={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
          <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="room-dialog-title" aria-describedby="room-dialog-description" tabIndex={-1} onKeyDown={handleDialogKeyDown} className="room-dialog">
            <button onClick={() => setSelected(null)} aria-label="Cerrar detalles de la habitación" className="room-dialog__close">✕</button>
            <img src={selected.imagen} alt={selected.nombre} className="room-dialog__image" />
            <h2 id="room-dialog-title" className="room-dialog__title">{selected.nombre}</h2>
            <p id="room-dialog-description" className="room-dialog__description">{selected.descripcionLarga}</p>
            <p className="room-dialog__price">{selected.precio} <span className="room-dialog__price-unit">/ noche</span></p>
            <Link to="/reservas" className="button button--primary room-dialog__reserve">Reservar Ahora</Link>
          </div>
        </div>
      )}
    </main>
  );
}

export default Habitaciones;
