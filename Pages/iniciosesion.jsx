import { Link } from "react-router-dom";
import { useForm } from "../components/useForm.js";
import { useToast } from "../components/Toast.jsx";
import SEO from "../components/SEO.jsx";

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

  const inp = (field) => `form-control ${errors[field] ? "form-control--invalid" : ""}`;

  return (
    <div className="glass corner-radius-2xl padding-8 on-medium-screen-padding-10 width-full content-width-md border-width-default subtle-border">
      <SEO title="Iniciar Sesión - GranDestino" />
      <div className="text-align-center margin-bottom-8">
        <div className="width-16 height-16 corner-radius-2xl background-gradient-br gradient-start-amber-400 gradient-end-amber-600 layout-flex align-items-center content-center text-color-black font-size-2xl font-weight-bold margin-inline-auto margin-bottom-5 box-shadow-lg box-shadow-amber-500-20">G</div>
        <h2 className="font-display font-size-3xl font-weight-bold text-color-white">Iniciar Sesión</h2>
        <p className="text-subtle font-size-sm margin-top-2">Ingresa tus datos para acceder a tu cuenta</p>
      </div>

      <form onSubmit={handleSubmit} className="layout-flex layout-column layout-gap-4">
        <div>
          <label htmlFor="login-email" className="layout-block font-size-sm font-weight-medium text-readable margin-bottom-1">Correo Electrónico</label>
          <input id="login-email" type="email" name="email" autoComplete="email" value={values.email} onChange={handleChange} onBlur={handleBlur} placeholder="tu@correo.com" className={inp("email")} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "login-email-error" : undefined} required />
          {errors.email && <p id="login-email-error" className="text-danger-400 font-size-xs margin-top-1" role="alert">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="login-password" className="layout-block font-size-sm font-weight-medium text-readable margin-bottom-1">Contraseña</label>
          <input id="login-password" type="password" name="password" autoComplete="current-password" value={values.password} onChange={handleChange} onBlur={handleBlur} placeholder="••••••••" className={inp("password")} aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "login-password-error" : undefined} required />
          {errors.password && <p id="login-password-error" className="text-danger-400 font-size-xs margin-top-1" role="alert">{errors.password}</p>}
        </div>
        <div className="layout-flex align-items-center distribute-between font-size-sm">
          <label htmlFor="remember-me" className="layout-flex align-items-center layout-gap-2 text-subtle">
            <input id="remember-me" type="checkbox" name="remember-me" className="corner-radius-medium border-color-gray-600 background-color-white-5" />
            Recordarme
          </label>
          <a href="#" className="text-accent-400 on-hover-text-accent-300 font-weight-medium">¿Olvidaste tu contraseña?</a>
        </div>
        <button type="submit" className="width-full padding-block-3 background-gradient-r gradient-start-amber-500 gradient-end-amber-600 on-hover-gradient-start-amber-400 on-hover-gradient-end-amber-500 text-color-black font-weight-bold corner-radius-xl motion-transition-all motion-duration-300 box-shadow-lg box-shadow-amber-500-25">
          Iniciar Sesión
        </button>
        <div className="position-relative margin-block-2">
          <div className="position-absolute position-inset-0 layout-flex align-items-center"><div className="width-full border-top subtle-border" /></div>
          <div className="position-relative layout-flex content-center font-size-sm"><span className="background-color-0a0a0a padding-inline-3 text-subtle">o continúa con</span></div>
        </div>
        <button type="button" className="width-full padding-block-3 background-color-white-5 border-width-default strong-subtle-border on-hover-background-color-white-10 text-readable font-weight-medium corner-radius-xl motion-transition-all layout-flex align-items-center content-center layout-gap-2">
          <svg className="width-5 height-5" viewBox="0 0 24 24">
            <path fill="#EA4335" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" />
            <path fill="#4285F4" d="M17.1 14.4c.2-.5.3-1 .3-1.6 0-.5-.1-1.1-.2-1.6H12v3.2h2.9c-.1.7-.5 1.3-1.1 1.7l1.8 1.4c1-.9 1.5-2.3 1.5-4.1z" />
            <path fill="#34A853" d="M12 18.6c1.5 0 2.7-.5 3.6-1.3l-1.8-1.4c-.5.3-1.1.5-1.8.5-1.4 0-2.6-.9-3-2.2H5.4v1.4c.9 1.8 2.8 3 4.9 3z" />
            <path fill="#FBBC05" d="M9 15.2c-.4-.7-.6-1.5-.6-2.4s.2-1.7.6-2.4V9H5.4C4.5 10.8 4 12.6 4 14s.5 3.2 1.4 4.6L9 15.2z" />
          </svg>
          Google
        </button>
      </form>
      <p className="text-align-center font-size-sm text-subtle margin-top-6">
        ¿No tienes una cuenta?{" "}
        <Link to="/registrarse" className="text-accent-400 on-hover-text-accent-300 font-weight-semibold">Regístrate aquí</Link>
      </p>
    </div>
  );
}

export default Iniciosesion;
