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

  const inputClass = (field) =>
    `w-full px-4 py-3 bg-white/5 border ${errors[field] ? "border-red-500/50" : "border-white/10"} rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all text-sm text-white placeholder:text-gray-600`;

  return (
    <main className="pt-28 pb-20 px-6 min-h-screen bg-[#0a0a0a]">
      <SEO title="Reservas - GranDestino Hotel" />
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-12">
          <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">Reserva</span>
          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-white mt-3 mb-4">Reserva tu estancia</h1>
          <p className="text-gray-400">Completa el formulario y confirma tu reserva.</p>
        </div>

        <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Nombre completo <span className="text-red-400">*</span></label>
            <input type="text" name="nombre" value={values.nombre} onChange={handleChange} onBlur={handleBlur} placeholder="Tu nombre" className={inputClass("nombre")} />
            {errors.nombre && <p className="text-red-400 text-xs mt-1">{errors.nombre}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Email <span className="text-red-400">*</span></label>
              <input type="email" name="email" value={values.email} onChange={handleChange} onBlur={handleBlur} placeholder="tu@email.com" className={inputClass("email")} />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Teléfono</label>
              <input type="tel" name="telefono" value={values.telefono} onChange={handleChange} placeholder="+57 300..." className={inputClass("telefono")} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Entrada <span className="text-red-400">*</span></label>
              <input type="date" name="fechaEntrada" value={values.fechaEntrada} onChange={handleChange} onBlur={handleBlur} className={`${inputClass("fechaEntrada")} [color-scheme:dark]`} />
              {errors.fechaEntrada && <p className="text-red-400 text-xs mt-1">{errors.fechaEntrada}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Salida <span className="text-red-400">*</span></label>
              <input type="date" name="fechaSalida" value={values.fechaSalida} onChange={handleChange} onBlur={handleBlur} className={`${inputClass("fechaSalida")} [color-scheme:dark]`} />
              {errors.fechaSalida && <p className="text-red-400 text-xs mt-1">{errors.fechaSalida}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Tipo</label>
              <select name="tipoHabitacion" value={values.tipoHabitacion} onChange={handleChange} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none text-sm text-white">
                {tiposHabitacion.map(({ value, label }) => (
                  <option key={value} value={value} className="bg-gray-900">{label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Personas</label>
              <input type="number" name="personas" min={1} max={10} value={values.personas} onChange={handleChange} className={inputClass("personas")} />
            </div>
          </div>

          <button type="submit" className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold rounded-xl transition-all duration-300 shadow-lg shadow-amber-500/25 mt-2">
            Confirmar Reserva
          </button>
        </form>
      </div>
    </main>
  );
}

export default Reservas;
