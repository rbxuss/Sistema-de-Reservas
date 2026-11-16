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

  const inputClass = (field) => `form-control ${errors[field] ? "form-control--invalid" : ""}`;

  return (
    <main id="main-content" className="booking-page">
      <SEO title="Reservas - GranDestino Hotel" />
      <div className="booking-page__container">
        <div className="booking-page__heading">
          <span className="booking-page__eyebrow">Reserva</span>
          <h1 className="booking-page__title">Reserva tu estancia</h1>
          <p className="booking-page__description">Completa el formulario y confirma tu reserva.</p>
        </div>

        <form onSubmit={handleSubmit} className="booking-form">
          <div>
            <label htmlFor="booking-name" className="booking-form__label">Nombre completo <span className="booking-form__required">*</span></label>
            <input id="booking-name" type="text" name="nombre" autoComplete="name" value={values.nombre} onChange={handleChange} onBlur={handleBlur} placeholder="Tu nombre" className={inputClass("nombre")} aria-invalid={Boolean(errors.nombre)} aria-describedby={errors.nombre ? "booking-name-error" : undefined} required />
            {errors.nombre && <p id="booking-name-error" className="booking-form__error" role="alert">{errors.nombre}</p>}
          </div>

          <div className="booking-form__contact-row">
            <div>
              <label htmlFor="booking-email" className="booking-form__label">Email <span className="booking-form__required">*</span></label>
              <input id="booking-email" type="email" name="email" autoComplete="email" value={values.email} onChange={handleChange} onBlur={handleBlur} placeholder="tu@email.com" className={inputClass("email")} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "booking-email-error" : undefined} required />
              {errors.email && <p id="booking-email-error" className="booking-form__error" role="alert">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="booking-phone" className="booking-form__label">Teléfono</label>
              <input id="booking-phone" type="tel" name="telefono" autoComplete="tel" value={values.telefono} onChange={handleChange} placeholder="+57 300..." className={inputClass("telefono")} />
            </div>
          </div>

          <div className="booking-form__date-row">
            <div>
              <label htmlFor="booking-checkin" className="booking-form__label">Entrada <span className="booking-form__required">*</span></label>
              <input id="booking-checkin" type="date" name="fechaEntrada" value={values.fechaEntrada} onChange={handleChange} onBlur={handleBlur} className={`${inputClass("fechaEntrada")} form-control--date`} aria-invalid={Boolean(errors.fechaEntrada)} aria-describedby={errors.fechaEntrada ? "booking-checkin-error" : undefined} required />
              {errors.fechaEntrada && <p id="booking-checkin-error" className="booking-form__error" role="alert">{errors.fechaEntrada}</p>}
            </div>
            <div>
              <label htmlFor="booking-checkout" className="booking-form__label">Salida <span className="booking-form__required">*</span></label>
              <input id="booking-checkout" type="date" name="fechaSalida" value={values.fechaSalida} onChange={handleChange} onBlur={handleBlur} className={`${inputClass("fechaSalida")} form-control--date`} aria-invalid={Boolean(errors.fechaSalida)} aria-describedby={errors.fechaSalida ? "booking-checkout-error" : undefined} required />
              {errors.fechaSalida && <p id="booking-checkout-error" className="booking-form__error" role="alert">{errors.fechaSalida}</p>}
            </div>
          </div>

          <div className="booking-form__room-row">
            <div>
              <label htmlFor="booking-room" className="booking-form__label">Tipo</label>
              <select id="booking-room" name="tipoHabitacion" value={values.tipoHabitacion} onChange={handleChange} className="booking-form__select">
                {tiposHabitacion.map(({ value, label }) => (
                  <option key={value} value={value} className="booking-form__option">{label}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="booking-guests" className="booking-form__label">Personas</label>
              <input id="booking-guests" type="number" name="personas" min={1} max={10} value={values.personas} onChange={handleChange} className={inputClass("personas")} />
            </div>
          </div>

          <button type="submit" className="button button--primary booking-form__submit">
            Confirmar Reserva
          </button>
        </form>
      </div>
    </main>
  );
}

export default Reservas;
