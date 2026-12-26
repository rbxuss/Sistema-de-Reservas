import { Link, useNavigate } from "react-router-dom";
import { useForm } from "../components/useForm.js";
import { useToast } from "../components/Toast.jsx";
import SEO from "../components/SEO.jsx";
import "../styles/modules/campo-formulario.css";
import "../styles/modules/sesiones/usuario/registro-cuenta.css";

function Registrarse() {
  const navigate = useNavigate();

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
        navigate(data.data?.rol === "administrador" ? "/admin" : "/");
      }
    } catch {
      toast("Error de conexión con el servidor", "error");
    }
  };

  const inp = (field) => `campo-formulario ${errors[field] ? "is-invalido" : ""}`;

  return (
    <div className="registro-cuenta">
      <a className="l-enlace-saltar" href="#main-content">Saltar al contenido principal</a>
      <SEO title="Registrarse - GranDestino" />
      <header className="registro-cuenta-cabecera">
        <div className="registro-cuenta-cabecera-contenedor l-ancho-contenido-maximo">
          <Link to="/" className="registro-cuenta-identidad">
            <div className="registro-cuenta-logotipo">G</div>
            <span className="registro-cuenta-nombre">GranDestino</span>
          </Link>
        </div>
      </header>

      <main id="main-content" className="registro-cuenta-principal">
        <div className="registro-cuenta-panel">
          <div className="registro-cuenta-encabezado">
            <div className="registro-cuenta-simbolo">G</div>
            <h2 className="registro-cuenta-titulo">Registrarse</h2>
            <p className="registro-cuenta-descripcion">Completa tus datos para crear una cuenta</p>
          </div>

          <form onSubmit={handleSubmit} className="registro-cuenta-formulario">
            <div className="registro-cuenta-cuadricula-nombres">
              <div className="registro-cuenta-campo">
                <label htmlFor="register-first-name" className="registro-cuenta-etiqueta">Nombre</label>
                <input id="register-first-name" type="text" name="nombre" autoComplete="given-name" value={values.nombre} onChange={handleChange} onBlur={handleBlur} placeholder="Juan" className={inp("nombre")} aria-invalid={Boolean(errors.nombre)} aria-describedby={errors.nombre ? "register-first-name-error" : undefined} required />
                {errors.nombre && <p id="register-first-name-error" className="registro-cuenta-error" role="alert">{errors.nombre}</p>}
              </div>
              <div className="registro-cuenta-campo">
                <label htmlFor="register-last-name" className="registro-cuenta-etiqueta">Apellido</label>
                <input id="register-last-name" type="text" name="apellido" autoComplete="family-name" value={values.apellido} onChange={handleChange} onBlur={handleBlur} placeholder="Pérez" className={inp("apellido")} aria-invalid={Boolean(errors.apellido)} aria-describedby={errors.apellido ? "register-last-name-error" : undefined} required />
                {errors.apellido && <p id="register-last-name-error" className="registro-cuenta-error" role="alert">{errors.apellido}</p>}
              </div>
            </div>
            <div className="registro-cuenta-campo">
              <label htmlFor="register-phone" className="registro-cuenta-etiqueta">Teléfono</label>
              <input id="register-phone" type="tel" name="telefono" autoComplete="tel" value={values.telefono} onChange={handleChange} placeholder="+57 300 123 4567" className={inp("telefono")} />
            </div>
            <div className="registro-cuenta-campo">
              <label htmlFor="register-email" className="registro-cuenta-etiqueta">Correo Electrónico</label>
              <input id="register-email" type="email" name="email" autoComplete="email" value={values.email} onChange={handleChange} onBlur={handleBlur} placeholder="tu@correo.com" className={inp("email")} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "register-email-error" : undefined} required />
              {errors.email && <p id="register-email-error" className="registro-cuenta-error" role="alert">{errors.email}</p>}
            </div>
            <div className="registro-cuenta-campo">
              <label htmlFor="register-password" className="registro-cuenta-etiqueta">Contraseña</label>
              <input id="register-password" type="password" name="password" autoComplete="new-password" value={values.password} onChange={handleChange} onBlur={handleBlur} placeholder="••••••••" className={inp("password")} aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "register-password-error" : undefined} required />
              {errors.password && <p id="register-password-error" className="registro-cuenta-error" role="alert">{errors.password}</p>}
            </div>
            <button type="submit" className="registro-cuenta-boton">
              Crear Cuenta
            </button>
          </form>

          <p className="registro-cuenta-enlace-inicio">
            ¿Ya tienes una cuenta?{" "}
            <Link to="/login" className="registro-cuenta-enlace">Inicia sesión</Link>
          </p>
        </div>
      </main>

      <footer className="registro-cuenta-pie">
        <p className="registro-cuenta-pie-texto">&copy; 2025 GranDestino.</p>
      </footer>
    </div>
  );
}

export default Registrarse;
