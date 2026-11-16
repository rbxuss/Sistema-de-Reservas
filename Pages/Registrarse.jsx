import { Link } from "react-router-dom";
import { useForm } from "../components/useForm.js";
import { useToast } from "../components/Toast.jsx";
import SEO from "../components/SEO.jsx";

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

  const inp = (field) => `form-control ${errors[field] ? "form-control--invalid" : ""}`;

  return (
    <div className="minimum-height-screen layout-flex layout-column background-color-0a0a0a">
      <a className="skip-link" href="#main-content">Saltar al contenido principal</a>
      <SEO title="Registrarse - GranDestino" />
      <header className="glass-dark border-bottom subtle-border">
        <div className="content-width-7xl margin-inline-auto layout-flex align-items-center distribute-between padding-inline-6 on-wide-screen-padding-inline-12 height-20">
          <Link to="/" className="layout-flex align-items-center layout-gap-3">
            <div className="width-9 height-9 corner-radius-lg background-gradient-br gradient-start-amber-400 gradient-end-amber-600 layout-flex align-items-center content-center text-color-black font-weight-bold font-size-lg">G</div>
            <span className="font-display font-size-xl font-weight-bold letter-spacing-wide text-color-white">GranDestino</span>
          </Link>
        </div>
      </header>

      <main id="main-content" className="layout-grow layout-flex align-items-center content-center padding-6">
        <div className="glass corner-radius-2xl padding-8 on-medium-screen-padding-10 width-full content-width-md border-width-default subtle-border">
          <div className="text-align-center margin-bottom-8">
            <div className="width-16 height-16 corner-radius-2xl background-gradient-br gradient-start-amber-400 gradient-end-amber-600 layout-flex align-items-center content-center text-color-black font-size-2xl font-weight-bold margin-inline-auto margin-bottom-5 box-shadow-lg box-shadow-amber-500-20">G</div>
            <h2 className="font-display font-size-3xl font-weight-bold text-color-white">Registrarse</h2>
            <p className="text-subtle font-size-sm margin-top-2">Completa tus datos para crear una cuenta</p>
          </div>

          <form onSubmit={handleSubmit} className="layout-flex layout-column layout-gap-4">
            <div className="layout-grid grid-columns-2 layout-gap-3">
              <div>
                <label htmlFor="register-first-name" className="layout-block font-size-sm font-weight-medium text-readable margin-bottom-1">Nombre</label>
                <input id="register-first-name" type="text" name="nombre" autoComplete="given-name" value={values.nombre} onChange={handleChange} onBlur={handleBlur} placeholder="Juan" className={inp("nombre")} aria-invalid={Boolean(errors.nombre)} aria-describedby={errors.nombre ? "register-first-name-error" : undefined} required />
                {errors.nombre && <p id="register-first-name-error" className="text-danger-400 font-size-xs margin-top-1" role="alert">{errors.nombre}</p>}
              </div>
              <div>
                <label htmlFor="register-last-name" className="layout-block font-size-sm font-weight-medium text-readable margin-bottom-1">Apellido</label>
                <input id="register-last-name" type="text" name="apellido" autoComplete="family-name" value={values.apellido} onChange={handleChange} onBlur={handleBlur} placeholder="Pérez" className={inp("apellido")} aria-invalid={Boolean(errors.apellido)} aria-describedby={errors.apellido ? "register-last-name-error" : undefined} required />
                {errors.apellido && <p id="register-last-name-error" className="text-danger-400 font-size-xs margin-top-1" role="alert">{errors.apellido}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="register-phone" className="layout-block font-size-sm font-weight-medium text-readable margin-bottom-1">Teléfono</label>
              <input id="register-phone" type="tel" name="telefono" autoComplete="tel" value={values.telefono} onChange={handleChange} placeholder="+57 300 123 4567" className={inp("telefono")} />
            </div>
            <div>
              <label htmlFor="register-email" className="layout-block font-size-sm font-weight-medium text-readable margin-bottom-1">Correo Electrónico</label>
              <input id="register-email" type="email" name="email" autoComplete="email" value={values.email} onChange={handleChange} onBlur={handleBlur} placeholder="tu@correo.com" className={inp("email")} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "register-email-error" : undefined} required />
              {errors.email && <p id="register-email-error" className="text-danger-400 font-size-xs margin-top-1" role="alert">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="register-password" className="layout-block font-size-sm font-weight-medium text-readable margin-bottom-1">Contraseña</label>
              <input id="register-password" type="password" name="password" autoComplete="new-password" value={values.password} onChange={handleChange} onBlur={handleBlur} placeholder="••••••••" className={inp("password")} aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "register-password-error" : undefined} required />
              {errors.password && <p id="register-password-error" className="text-danger-400 font-size-xs margin-top-1" role="alert">{errors.password}</p>}
            </div>
            <button type="submit" className="width-full padding-block-3 background-gradient-r gradient-start-amber-500 gradient-end-amber-600 on-hover-gradient-start-amber-400 on-hover-gradient-end-amber-500 text-color-black font-weight-bold corner-radius-xl motion-transition-all box-shadow-lg box-shadow-amber-500-25 margin-top-2">
              Crear Cuenta
            </button>
          </form>

          <p className="text-align-center font-size-sm text-subtle margin-top-6">
            ¿Ya tienes una cuenta?{" "}
            <Link to="/login" className="text-accent-400 on-hover-text-accent-300 font-weight-semibold">Inicia sesión</Link>
          </p>
        </div>
      </main>

      <footer className="height-16 border-top subtle-border layout-flex align-items-center content-center">
        <p className="font-size-sm text-subtle">&copy; 2025 GranDestino.</p>
      </footer>
    </div>
  );
}

export default Registrarse;
