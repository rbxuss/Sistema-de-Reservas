import { FaSearch, FaUserPlus } from "react-icons/fa";

const usuariosMock = [
  { id: 1, nombre: "Juan Pérez", email: "juan@email.com", telefono: "+57 300 111 2233", fecha: "2025-01-15" },
  { id: 2, nombre: "María García", email: "maria@email.com", telefono: "+57 311 222 3344", fecha: "2025-02-20" },
  { id: 3, nombre: "Carlos López", email: "carlos@email.com", telefono: "+57 320 333 4455", fecha: "2025-03-10" },
];

import SEO from "../components/SEO.jsx";

const AdminUsuarios = () => {
  return (
    <div>
      <SEO title="Usuarios - GranDestino Admin" />
      <div className="layout-flex align-items-center distribute-between margin-bottom-6">
        <div>
          <h1 className="font-display font-size-2xl font-weight-bold text-color-white">Usuarios</h1>
          <p className="text-subtle font-size-sm margin-top-1">{usuariosMock.length} registrados</p>
        </div>
        <button className="layout-flex align-items-center layout-gap-2 padding-inline-4 padding-block-2-5 background-gradient-r gradient-start-amber-500 gradient-end-amber-600 text-color-black font-weight-semibold font-size-sm corner-radius-xl motion-transition-all box-shadow-lg box-shadow-amber-500-20">
          <FaUserPlus /> Nuevo
        </button>
      </div>

      <div className="position-relative margin-bottom-6">
        <FaSearch className="position-absolute position-left-4 position-top-1-2 move-up-1-2 text-subtle" />
        <input
          type="text"
          aria-label="Buscar usuarios"
          placeholder="Buscar usuarios..."
          className="width-full padding-left-10 padding-right-4 padding-block-3 background-color-111 border-width-default subtle-border corner-radius-xl on-focus-presentation-ring-2 on-focus-presentation-ring-amber-500 focus-outline-none font-size-sm text-color-white placeholder-text-subtle motion-transition-all"
        />
      </div>

      <div className="admin-table-wrap background-color-111 border-width-default subtle-border corner-radius-2xl content-clipped">
        <table className="width-full font-size-sm">
          <caption className="visually-hidden">Usuarios registrados</caption>
          <thead>
            <tr className="border-bottom subtle-border background-color-black-20">
              <th scope="col" className="text-align-left padding-4 font-weight-semibold text-muted">ID</th>
              <th scope="col" className="text-align-left padding-4 font-weight-semibold text-muted">Nombre</th>
              <th scope="col" className="text-align-left padding-4 font-weight-semibold text-muted">Email</th>
              <th scope="col" className="text-align-left padding-4 font-weight-semibold text-muted">Teléfono</th>
              <th scope="col" className="text-align-left padding-4 font-weight-semibold text-muted">Registro</th>
              <th scope="col" className="text-align-right padding-4 font-weight-semibold text-muted">Acción</th>
            </tr>
          </thead>
          <tbody>
            {usuariosMock.map((u) => (
              <tr key={u.id} className="border-bottom subtle-border on-hover-background-color-white-0-02 motion-transition-colors">
                <td className="padding-4 text-subtle">#{u.id}</td>
                <td className="padding-4 font-weight-medium text-color-white">{u.nombre}</td>
                <td className="padding-4 text-muted">{u.email}</td>
                <td className="padding-4 text-muted">{u.telefono}</td>
                <td className="padding-4 text-subtle">{u.fecha}</td>
                <td className="padding-4 text-align-right inline-stack-gap-3">
                  <button className="text-accent-400 on-hover-text-accent-300 font-size-sm font-weight-medium" aria-label={`Editar usuario ${u.nombre}`}>Editar</button>
                  <button className="text-danger-400 on-hover-text-danger-300 font-size-sm font-weight-medium" aria-label={`Eliminar usuario ${u.nombre}`}>Eliminar</button>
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
