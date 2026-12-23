import { useState } from "react";
import SEO from "../components/SEO.jsx";
import { useForm } from "../components/useForm.js";
import { useToast } from "../components/Toast.jsx";

const tiposHabitacion = [
  { value: "suite", label: "Suite Presidencial" },
  { value: "doble", label: "Doble Deluxe" },
  { value: "familiar", label: "Familiar" },
];

function Reservas() {
  const { values, errors, handleChange, handleBlur, validate, reset } = useForm({
    nombre: "", email: "", telefono: "", fechaEntrada: "", fechaSalida: "", tipoHabitacion: "suite", personas: 1,
  });
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    const valid = validate({
      nombre: { required: true, message: "El nombre es obligatorio" },
      email: { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Email inválido" },
      fechaEntrada: { required: true, message: "Selecciona fecha de entrada" },
      fechaSalida: { required: true, message: "Selecciona fecha de salida" },
    });
    if (!valid) return;
    if (values.fechaEntrada > values.fechaSalida) {
      toast("La fecha de entrada no puede ser posterior a la de salida", "error");
      return;
    }
    toast(
      `Reserva recibida para ${tiposHabitacion.find((t) => t.value === values.tipoHabitacion).label} del ${values.fechaEntrada} al ${values.fechaSalida}. Te contactaremos pronto.`,
      "success"
    );
    reset();
  };

  const inputClass = (field) => `campo-formulario ${errors[field] ? "is-invalido" : ""}`;

  return (
    <main id="main-content" className="pagina-reserva">
      <SEO title="Reservas - GranDestino Hotel" />
      <div className="pagina-reserva-contenedor">
        <div className="pagina-reserva-encabezado">
          <span className="pagina-reserva-subtitulo">Reserva</span>
          <h1 className="pagina-reserva-titulo">Reserva tu estancia</h1>
          <p className="pagina-reserva-descripcion">Completa el formulario y confirma tu reserva.</p>
        </div>

        <form onSubmit={handleSubmit} className="formulario-reserva">
          <div className="formulario-reserva-campo">
            <label htmlFor="booking-name" className="formulario-reserva-etiqueta">Nombre completo <span className="formulario-reserva-obligatorio">*</span></label>
            <input id="booking-name" type="text" name="nombre" autoComplete="name" value={values.nombre} onChange={handleChange} onBlur={handleBlur} placeholder="Tu nombre" className={inputClass("nombre")} aria-invalid={Boolean(errors.nombre)} aria-describedby={errors.nombre ? "booking-name-error" : undefined} required />
            {errors.nombre && <p id="booking-name-error" className="formulario-reserva-error" role="alert">{errors.nombre}</p>}
          </div>

          <div className="formulario-reserva-fila-contacto">
            <div className="formulario-reserva-campo">
              <label htmlFor="booking-email" className="formulario-reserva-etiqueta">Email <span className="formulario-reserva-obligatorio">*</span></label>
              <input id="booking-email" type="email" name="email" autoComplete="email" value={values.email} onChange={handleChange} onBlur={handleBlur} placeholder="tu@email.com" className={inputClass("email")} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "booking-email-error" : undefined} required />
              {errors.email && <p id="booking-email-error" className="formulario-reserva-error" role="alert">{errors.email}</p>}
            </div>
            <div className="formulario-reserva-campo">
              <label htmlFor="booking-phone" className="formulario-reserva-etiqueta">Teléfono</label>
              <input id="booking-phone" type="tel" name="telefono" autoComplete="tel" value={values.telefono} onChange={handleChange} placeholder="+57 300..." className={inputClass("telefono")} />
            </div>
          </div>

          <div className="formulario-reserva-fila-fechas">
            <div className="formulario-reserva-campo">
              <label htmlFor="booking-checkin" className="formulario-reserva-etiqueta">Entrada <span className="formulario-reserva-obligatorio">*</span></label>
              <input id="booking-checkin" type="date" name="fechaEntrada" value={values.fechaEntrada} onChange={handleChange} onBlur={handleBlur} className={inputClass("fechaEntrada")} aria-invalid={Boolean(errors.fechaEntrada)} aria-describedby={errors.fechaEntrada ? "booking-checkin-error" : undefined} required />
              {errors.fechaEntrada && <p id="booking-checkin-error" className="formulario-reserva-error" role="alert">{errors.fechaEntrada}</p>}
            </div>
            <div className="formulario-reserva-campo">
              <label htmlFor="booking-checkout" className="formulario-reserva-etiqueta">Salida <span className="formulario-reserva-obligatorio">*</span></label>
              <input id="booking-checkout" type="date" name="fechaSalida" value={values.fechaSalida} onChange={handleChange} onBlur={handleBlur} className={inputClass("fechaSalida")} aria-invalid={Boolean(errors.fechaSalida)} aria-describedby={errors.fechaSalida ? "booking-checkout-error" : undefined} required />
              {errors.fechaSalida && <p id="booking-checkout-error" className="formulario-reserva-error" role="alert">{errors.fechaSalida}</p>}
            </div>
          </div>

          <div className="formulario-reserva-fila-habitacion">
            <div className="formulario-reserva-campo">
              <label htmlFor="booking-room" className="formulario-reserva-etiqueta">Tipo</label>
              <select id="booking-room" name="tipoHabitacion" value={values.tipoHabitacion} onChange={handleChange} className="formulario-reserva-select">
                {tiposHabitacion.map(({ value, label }) => (
                  <option key={value} value={value} className="formulario-reserva-opcion">{label}</option>
                ))}
              </select>
            </div>
            <div className="formulario-reserva-campo">
              <label htmlFor="booking-guests" className="formulario-reserva-etiqueta">Personas</label>
              <input id="booking-guests" type="number" name="personas" min={1} max={10} value={values.personas} onChange={handleChange} className={inputClass("personas")} />
            </div>
          </div>

          <button type="submit" className="reserva-boton-enviar">
            Confirmar Reserva
          </button>
        </form>
      </div>
    </main>
  );
}

export default Reservas;
