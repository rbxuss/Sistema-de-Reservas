import { Link, useNavigate } from "react-router-dom";
import { useForm } from "../components/useForm.js";
import { useToast } from "../components/Toast.jsx";
import SEO from "../components/SEO.jsx";
import "../styles/modules/sesiones/usuario/formulario-inicio-sesion.css";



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
      setTimeout(() => {
        localStorage.removeItem("usuario");
        toast("Vuelve a ingresar", "error");
      }, 1600000);
    } catch {
      toast("Error de conexión con el servidor", "error");
    }
  };

  return (
    <div className="formulario-inicio-sesion">
      <SEO title="Iniciar Sesión - GranDestino" />
      <div className="formulario-inicio-sesion-encabezado">
        <div className="formulario-inicio-sesion-logotipo">G</div>
        <h2 className="formulario-inicio-sesion-titulo">Iniciar Sesión</h2>
        <p className="formulario-inicio-sesion-descripcion">Ingresa tus datos para acceder a tu cuenta</p>
      </div>

      <form className="formulario-inicio-sesion-formulario" onSubmit={handleSubmit}>
        <div className="formulario-inicio-sesion-campo">
          <label className="formulario-inicio-sesion-etiqueta" htmlFor="login-email">Correo Electrónico</label>
          <input className={`formulario-inicio-sesion-entrada ${errors.email ? "is-invalido" : ""}`} id="login-email" type="email" name="email" autoComplete="email" value={values.email} onChange={handleChange} onBlur={handleBlur} placeholder="tu@correo.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "login-email-error" : undefined} required />
          {errors.email && <p className="formulario-inicio-sesion-error" id="login-email-error" role="alert">{errors.email}</p>}
        </div>
        <div className="formulario-inicio-sesion-campo">
          <label className="formulario-inicio-sesion-etiqueta" htmlFor="login-password">Contraseña</label>
          <input className={`formulario-inicio-sesion-entrada ${errors.password ? "is-invalido" : ""}`} id="login-password" type="password" name="password" autoComplete="current-password" value={values.password} onChange={handleChange} onBlur={handleBlur} placeholder="••••••••" aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "login-password-error" : undefined} required />
          {errors.password && <p className="formulario-inicio-sesion-error" id="login-password-error" role="alert">{errors.password}</p>}
        </div>
        <div className="formulario-inicio-sesion-opciones">
          <label className="formulario-inicio-sesion-recordar" htmlFor="remember-me">
            <input className="formulario-inicio-sesion-casilla" id="remember-me" type="checkbox" name="remember-me" />
            Recordarme
          </label>
          <a className="formulario-inicio-sesion-enlace" href="#">¿Olvidaste tu contraseña?</a>
        </div>
        <button className="formulario-inicio-sesion-boton" type="submit">
          Iniciar Sesión
        </button>
        <div className="formulario-inicio-sesion-separador"><span className="formulario-inicio-sesion-separador-texto">o continúa con</span></div>
        <button className="formulario-inicio-sesion-boton-google" type="button">
          <svg className="formulario-inicio-sesion-google-icono" viewBox="0 0 24 24">
            <path className="formulario-inicio-sesion-google-rojo" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" />
            <path className="formulario-inicio-sesion-google-azul" d="M17.1 14.4c.2-.5.3-1 .3-1.6 0-.5-.1-1.1-.2-1.6H12v3.2h2.9c-.1.7-.5 1.3-1.1 1.7l1.8 1.4c1-.9 1.5-2.3 1.5-4.1z" />
            <path className="formulario-inicio-sesion-google-verde" d="M12 18.6c1.5 0 2.7-.5 3.6-1.3l-1.8-1.4c-.5.3-1.1.5-1.8.5-1.4 0-2.6-.9-3-2.2H5.4v1.4c.9 1.8 2.8 3 4.9 3z" />
            <path className="formulario-inicio-sesion-google-amarillo" d="M9 15.2c-.4-.7-.6-1.5-.6-2.4s.2-1.7.6-2.4V9H5.4C4.5 10.8 4 12.6 4 14s.5 3.2 1.4 4.6L9 15.2z" />
          </svg>
          Google
        </button>
      </form>
      <p className="formulario-inicio-sesion-registro">
        ¿No tienes una cuenta?{" "}
        <Link className="formulario-inicio-sesion-enlace" to="/registrarse">Regístrate aquí</Link>
      </p>
    </div>
  );
}

export default Iniciosesion;
