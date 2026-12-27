import { Routes, Route, Outlet } from "react-router-dom";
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
