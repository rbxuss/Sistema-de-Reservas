import { Routes, Route } from "react-router-dom";
import Main from "./main.jsx";
import Login from "./Login.jsx";
import AdminApp from "./AdminApp.jsx";
import Registrarse from "./Registrarse.jsx";
import NotFound from "./pages/NotFound.jsx";

function User() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/Inicio" element={<Main />} />
        <Route path="/habitaciones" element={<Main />} />
        <Route path="/Servicios" element={<Main />} />
        <Route path="/Reservas" element={<Main />} />
        <Route path="/Galeria" element={<Main />} />
        <Route path="/contacto" element={<Main />} />
        <Route path="/admin/*" element={<AdminApp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registrarse" element={<Registrarse />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default User;
