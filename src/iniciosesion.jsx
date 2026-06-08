import { Link } from "react-router-dom";
import { useForm } from "./components/useForm.js";
import { useToast } from "./components/Toast.jsx";
import SEO from "./components/SEO.jsx";

function Iniciosesion() {
  const { values, errors, handleChange, handleBlur, validate } = useForm({ email: "", password: "" });
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    const valid = validate({
      email: { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Email inválido" },
      password: { required: true, minLength: 6, message: "Mínimo 6 caracteres" },
    });
    if (valid) toast("Inicio de sesión exitoso", "success");
  };

  const inp = (field) =>
    `w-full px-4 py-3 bg-white/5 border ${errors[field] ? "border-red-500/50" : "border-white/10"} rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all text-sm text-white placeholder:text-gray-600`;

  return (
    <div className="glass rounded-2xl p-8 md:p-10 w-full max-w-md border border-white/5">
      <SEO title="Iniciar Sesión - GranDestino" />
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-black text-2xl font-bold mx-auto mb-5 shadow-lg shadow-amber-500/20">G</div>
        <h2 className="font-['Playfair_Display'] text-3xl font-bold text-white">Iniciar Sesión</h2>
        <p className="text-gray-500 text-sm mt-2">Ingresa tus datos para acceder a tu cuenta</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-gray-500">
            <input type="checkbox" className="rounded border-gray-600 bg-white/5" />
            Recordarme
          </label>
          <a href="#" className="text-amber-400 hover:text-amber-300 font-medium">¿Olvidaste tu contraseña?</a>
        </div>
        <button type="submit" className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold rounded-xl transition-all duration-300 shadow-lg shadow-amber-500/25">
          Iniciar Sesión
        </button>
        <div className="relative my-2">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5" /></div>
          <div className="relative flex justify-center text-sm"><span className="bg-[#0a0a0a] px-3 text-gray-600">o continúa con</span></div>
        </div>
        <button type="button" className="w-full py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-gray-300 font-medium rounded-xl transition-all flex items-center justify-center gap-2">
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#EA4335" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" />
            <path fill="#4285F4" d="M17.1 14.4c.2-.5.3-1 .3-1.6 0-.5-.1-1.1-.2-1.6H12v3.2h2.9c-.1.7-.5 1.3-1.1 1.7l1.8 1.4c1-.9 1.5-2.3 1.5-4.1z" />
            <path fill="#34A853" d="M12 18.6c1.5 0 2.7-.5 3.6-1.3l-1.8-1.4c-.5.3-1.1.5-1.8.5-1.4 0-2.6-.9-3-2.2H5.4v1.4c.9 1.8 2.8 3 4.9 3z" />
            <path fill="#FBBC05" d="M9 15.2c-.4-.7-.6-1.5-.6-2.4s.2-1.7.6-2.4V9H5.4C4.5 10.8 4 12.6 4 14s.5 3.2 1.4 4.6L9 15.2z" />
          </svg>
          Google
        </button>
      </form>
      <p className="text-center text-sm text-gray-500 mt-6">
        ¿No tienes una cuenta?{" "}
        <Link to="/registrarse" className="text-amber-400 hover:text-amber-300 font-semibold">Regístrate aquí</Link>
      </p>
    </div>
  );
}

export default Iniciosesion;
