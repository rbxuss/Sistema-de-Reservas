import { Link, useNavigate } from "react-router-dom";
import { useForm } from "../components/useForm.js";
import { useToast } from "../components/Toast.jsx";
import SEO from "../components/SEO.jsx";

function Iniciosesion() {
  const { values, errors, handleChange, handleBlur, validate } = useForm({ email: "", password: "" });
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const valid = validate({
      email: { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Email inválido" },
      password: { required: true, minLength: 6, message: "Mínimo 6 caracteres" },
    });
    if (!valid) return;

    try {
      const res = await fetch("/api/usuarios/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: values.email, contrasena: values.password }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        toast(data.error || "No se pudo iniciar sesión", "error");
        return;
      }

      localStorage.setItem("usuario", JSON.stringify(data.data));
      toast("Inicio de sesión exitoso", "success");
      navigate(data.data?.rol === "administrador" ? "/admin" : "/");
    } catch {
      toast("Error de conexión con el servidor", "error");
    }
  };

  return (
    <div>
      <SEO title="Iniciar Sesión - GranDestino" />
      <div>
        <div>G</div>
        <h2>Iniciar Sesión</h2>
        <p>Ingresa tus datos para acceder a tu cuenta</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="login-email">Correo Electrónico</label>
          <input id="login-email" type="email" name="email" autoComplete="email" value={values.email} onChange={handleChange} onBlur={handleBlur} placeholder="tu@correo.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "login-email-error" : undefined} required />
          {errors.email && <p id="login-email-error" role="alert">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="login-password">Contraseña</label>
          <input id="login-password" type="password" name="password" autoComplete="current-password" value={values.password} onChange={handleChange} onBlur={handleBlur} placeholder="••••••••" aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "login-password-error" : undefined} required />
          {errors.password && <p id="login-password-error" role="alert">{errors.password}</p>}
        </div>
        <div>
          <label htmlFor="remember-me">
            <input id="remember-me" type="checkbox" name="remember-me" />
            Recordarme
          </label>
          <a href="#">¿Olvidaste tu contraseña?</a>
        </div>
        <button type="submit">
          Iniciar Sesión
        </button>
        <div>
          <div><div /></div>
          <div><span>o continúa con</span></div>
        </div>
        <button type="button">
          <svg viewBox="0 0 24 24">
            <path fill="#EA4335" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" />
            <path fill="#4285F4" d="M17.1 14.4c.2-.5.3-1 .3-1.6 0-.5-.1-1.1-.2-1.6H12v3.2h2.9c-.1.7-.5 1.3-1.1 1.7l1.8 1.4c1-.9 1.5-2.3 1.5-4.1z" />
            <path fill="#34A853" d="M12 18.6c1.5 0 2.7-.5 3.6-1.3l-1.8-1.4c-.5.3-1.1.5-1.8.5-1.4 0-2.6-.9-3-2.2H5.4v1.4c.9 1.8 2.8 3 4.9 3z" />
            <path fill="#FBBC05" d="M9 15.2c-.4-.7-.6-1.5-.6-2.4s.2-1.7.6-2.4V9H5.4C4.5 10.8 4 12.6 4 14s.5 3.2 1.4 4.6L9 15.2z" />
          </svg>
          Google
        </button>
      </form>
      <p>
        ¿No tienes una cuenta?{" "}
        <Link to="/registrarse">Regístrate aquí</Link>
      </p>
    </div>
  );
}

export default Iniciosesion;
