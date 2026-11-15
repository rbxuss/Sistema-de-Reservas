import { Routes, Route, Outlet } from "react-router-dom";
import Header from "./header.jsx";
import Footer from "./Footer.jsx";
import Inicio from "./pages/Inicio.jsx";
import Contacto from "./pages/Contacto.jsx";
import Habitaciones from "./pages/Habitaciones.jsx";
import Servicios from "./pages/Servicios.jsx";
import Reservas from "./pages/Reservas.jsx";
import Galeria from "./pages/Galeria.jsx";
import Login from "./Login.jsx";
import AdminApp from "./AdminApp.jsx";
import Registrarse from "./Registrarse.jsx";
import NotFound from "./pages/NotFound.jsx";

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
      <Route path="/login" element={<Login />} />
      <Route path="/registrarse" element={<Registrarse />} />
      <Route path="/admin/*" element={<AdminApp />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default User;
