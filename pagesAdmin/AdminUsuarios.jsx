import { FaSearch, FaUserPlus } from "react-icons/fa";
import "../styles/modules/sesiones/administracion/tabla-usuarios.css";

const usuariosMock = [
  { id: 1, nombre: "Juan Pérez", email: "juan@email.com", telefono: "+57 300 111 2233", fecha: "2025-01-15" },
  { id: 2, nombre: "María García", email: "maria@email.com", telefono: "+57 311 222 3344", fecha: "2025-02-20" },
  { id: 3, nombre: "Carlos López", email: "carlos@email.com", telefono: "+57 320 333 4455", fecha: "2025-03-10" },
];

import SEO from "../components/SEO.jsx";

const AdminUsuarios = () => {
  return (
    <div className="usuarios-administracion">
      <SEO title="Usuarios - GranDestino Admin" />
      <div className="usuarios-encabezado">
        <div className="usuarios-encabezado-contenido">
          <h1 className="usuarios-titulo">Usuarios</h1>
          <p className="usuarios-resumen">{usuariosMock.length} registrados</p>
        </div>
        <button className="usuarios-boton-nuevo">
          <FaUserPlus className="usuarios-icono-nuevo" /> Nuevo
        </button>
      </div>

      <div className="usuarios-buscador">
        <FaSearch className="usuarios-icono-busqueda" aria-hidden="true" />
        <input
          type="text"
          aria-label="Buscar usuarios"
          placeholder="Buscar usuarios..."
          className="usuarios-campo-busqueda"
        />
      </div>

      <div className="usuarios-tabla">
        <table className="usuarios-tabla-datos">
          <caption className="usuarios-tabla-titulo-accesible l-oculto-visualmente">Usuarios registrados</caption>
          <thead>
            <tr className="usuarios-fila-encabezado">
              <th className="usuarios-columna-id" scope="col">ID</th>
              <th className="usuarios-columna-nombre" scope="col">Nombre</th>
              <th className="usuarios-columna-correo" scope="col">Email</th>
              <th className="usuarios-columna-telefono" scope="col">Teléfono</th>
              <th className="usuarios-columna-fecha" scope="col">Registro</th>
              <th className="usuarios-columna-accion" scope="col">Acción</th>
            </tr>
          </thead>
          <tbody>
            {usuariosMock.map((u) => (
              <tr className="usuarios-fila" key={u.id}>
                <td className="usuarios-dato-id">#{u.id}</td>
                <td className="usuarios-dato-nombre">{u.nombre}</td>
                <td className="usuarios-dato-correo">{u.email}</td>
                <td className="usuarios-dato-telefono">{u.telefono}</td>
                <td className="usuarios-dato-fecha">{u.fecha}</td>
                <td className="usuarios-acciones">
                  <button className="usuarios-accion-editar" aria-label={`Editar usuario ${u.nombre}`}>Editar</button>
                  <button className="usuarios-accion-eliminar" aria-label={`Eliminar usuario ${u.nombre}`}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsuarios;
