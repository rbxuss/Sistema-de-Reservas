import { Routes, Route, Outlet, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useToast } from "../components/Toast.jsx";
import Header from "../components/header.jsx";
import Footer from "../components/Footer.jsx";
import Inicio from "../Outlet/Inicio.jsx";
import Contacto from "../Outlet/Contacto.jsx";
import Habitaciones from "../Outlet/Habitaciones.jsx";
import Servicios from "../Outlet/Servicios.jsx";
import Reservas from "../Outlet/Reservas.jsx";
import Galeria from "../Outlet/Galeria.jsx";
import Login from "./Login.jsx";
import AdminApp from "../pagesAdmin/AdminApp.jsx";
import Registrarse from "./Registrarse.jsx";
import NotFound from "../Outlet/NotFound.jsx";
import Perfil from "./Perfil.jsx";

function Layout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

function User() {
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    let expirationTimer;
    let validationId = 0;

    const clearSession = () => {
      localStorage.removeItem("usuario");
      localStorage.removeItem("token");
      localStorage.removeItem("tokenExpiresAt");
      window.dispatchEvent(new Event("auth-change"));
    };

    const expireSession = (token) => {
      if (localStorage.getItem("token") !== token) return;
      clearSession();
      toast("Tu sesión expiró. Vuelve a iniciar sesión.", "error");
      navigate("/login", { replace: true });
    };

    const scheduleExpiration = (token, expiresAt) => {
      const remainingTime = expiresAt - Date.now();
      if (remainingTime <= 0) {
        expireSession(token);
        return;
      }
      expirationTimer = window.setTimeout(
        () => expireSession(token),
        remainingTime
      );
    };

    const validateSession = async () => {
      const token = localStorage.getItem("token");
      const storedExpiresAt = Number(localStorage.getItem("tokenExpiresAt"));
      const currentValidationId = ++validationId;
      window.clearTimeout(expirationTimer);

      if (!token) {
        clearSession();
        return;
      }

      try {
        const response = await fetch("/api/usuarios/sesion", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const result = await response.json();

        if (
          currentValidationId !== validationId ||
          localStorage.getItem("token") !== token
        ) {
          return;
        }

        if (response.status === 401 || response.status === 404) {
          clearSession();
          return;
        }
        if (!response.ok) {
          throw new Error(result.error || "No se pudo validar la sesión");
        }
        if (!result.data || !Number.isFinite(result.expiresAt)) {
          throw new Error("La respuesta de validación de sesión no es válida");
        }

        localStorage.setItem("usuario", JSON.stringify(result.data));
        localStorage.setItem("tokenExpiresAt", String(result.expiresAt));
        window.dispatchEvent(new Event("auth-change"));
        scheduleExpiration(token, result.expiresAt);
      } catch (error) {
        if (currentValidationId !== validationId) return;
        if (Number.isFinite(storedExpiresAt)) {
          scheduleExpiration(token, storedExpiresAt);
        }
        toast(error.message || "No se pudo validar la sesión", "error");
      }
    };

    window.addEventListener("auth-session-change", validateSession);
    validateSession();

    return () => {
      validationId += 1;
      window.clearTimeout(expirationTimer);
      window.removeEventListener("auth-session-change", validateSession);
    };
  }, [navigate, toast]);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/inicio" element={<Inicio />} />
        <Route path="/habitaciones" element={<Habitaciones />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/reservas" element={<Reservas />} />
        <Route path="/galeria" element={<Galeria />} />
        <Route path="/contacto" element={<Contacto />} />
      </Route>
      
      <Route path="/perfil" element={<Perfil />} /> 
      <Route path="/login" element={<Login />} />
      <Route path="/registrarse" element={<Registrarse />} />
      <Route path="/admin/*" element={<AdminApp />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default User;
