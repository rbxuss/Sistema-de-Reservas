import { Link } from "react-router-dom";
import { useForm } from "./components/useForm.js";
import { useToast } from "./components/Toast.jsx";
import SEO from "./components/SEO.jsx";

function Registrarse() {
  const { values, errors, handleChange, handleBlur, validate, reset } = useForm({
    nombre: "", apellido: "", telefono: "", email: "", password: "",
  });
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const valid = validate({
      nombre: { required: true, message: "El nombre es obligatorio" },
      apellido: { required: true, message: "El apellido es obligatorio" },
      email: { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Email inválido" },
      password: { required: true, minLength: 6, message: "Mínimo 6 caracteres" },
    });
    if (!valid) return;

    try {
      const res = await fetch("/api/usuarios/registro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        const detalle = Array.isArray(data.details)
          ? data.details.join(", ")
          : data.error;
        toast(detalle || "No se pudo crear la cuenta", "error");
      } else {
        toast("Cuenta creada exitosamente", "success");
        reset();
      }
    } catch {
      toast("Error de conexión con el servidor", "error");
    }
  };

  const inp = (field) =>
    `w-full px-4 py-3 bg-white/5 border ${errors[field] ? "border-red-500/50" : "border-white/10"} rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all text-sm text-white placeholder:text-gray-600`;

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a]">
      <SEO title="Registrarse - GranDestino" />
      <header className="glass-dark border-b border-white/5">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-12 h-20">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-black font-bold text-lg">G</div>
            <span className="font-['Playfair_Display'] text-xl font-bold tracking-wide text-white">GranDestino</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="glass rounded-2xl p-8 md:p-10 w-full max-w-md border border-white/5">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-black text-2xl font-bold mx-auto mb-5 shadow-lg shadow-amber-500/20">G</div>
            <h2 className="font-['Playfair_Display'] text-3xl font-bold text-white">Registrarse</h2>
            <p className="text-gray-500 text-sm mt-2">Completa tus datos para crear una cuenta</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Nombre</label>
                <input type="text" name="nombre" value={values.nombre} onChange={handleChange} onBlur={handleBlur} placeholder="Juan" className={inp("nombre")} />
                {errors.nombre && <p className="text-red-400 text-xs mt-1">{errors.nombre}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Apellido</label>
                <input type="text" name="apellido" value={values.apellido} onChange={handleChange} onBlur={handleBlur} placeholder="Pérez" className={inp("apellido")} />
                {errors.apellido && <p className="text-red-400 text-xs mt-1">{errors.apellido}</p>}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Teléfono</label>
              <input type="tel" name="telefono" value={values.telefono} onChange={handleChange} placeholder="+57 300 123 4567" className={inp("telefono")} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Correo Electrónico</label>
              <input type="email" name="email" value={values.email} onChange={handleChange} onBlur={handleBlur} placeholder="tu@correo.com" className={inp("email")} />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Contraseña</label>
              <input type="password" name="password" value={values.password} onChange={handleChange} onBlur={handleBlur} placeholder="••••••••" className={inp("password")} />
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
            </div>
            <button type="submit" className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold rounded-xl transition-all shadow-lg shadow-amber-500/25 mt-2">
              Crear Cuenta
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            ¿Ya tienes una cuenta?{" "}
            <Link to="/login" className="text-amber-400 hover:text-amber-300 font-semibold">Inicia sesión</Link>
          </p>
        </div>
      </main>

      <footer className="h-16 border-t border-white/5 flex items-center justify-center">
        <p className="text-sm text-gray-600">&copy; 2025 GranDestino.</p>
      </footer>
    </div>
  );
}

export default Registrarse;
