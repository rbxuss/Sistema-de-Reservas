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
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-['Playfair_Display'] text-2xl font-bold text-white">Usuarios</h1>
          <p className="text-gray-500 text-sm mt-1">{usuariosMock.length} registrados</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold text-sm rounded-xl transition-all shadow-lg shadow-amber-500/20">
          <FaUserPlus /> Nuevo
        </button>
      </div>

      <div className="relative mb-6">
        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          placeholder="Buscar usuarios..."
          className="w-full pl-10 pr-4 py-3 bg-[#111] border border-white/5 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none text-sm text-white placeholder:text-gray-600 transition-all"
        />
      </div>

      <div className="bg-[#111] border border-white/5 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 bg-black/20">
              <th className="text-left p-4 font-semibold text-gray-400">ID</th>
              <th className="text-left p-4 font-semibold text-gray-400">Nombre</th>
              <th className="text-left p-4 font-semibold text-gray-400">Email</th>
              <th className="text-left p-4 font-semibold text-gray-400">Teléfono</th>
              <th className="text-left p-4 font-semibold text-gray-400">Registro</th>
              <th className="text-right p-4 font-semibold text-gray-400">Acción</th>
            </tr>
          </thead>
          <tbody>
            {usuariosMock.map((u) => (
              <tr key={u.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                <td className="p-4 text-gray-500">#{u.id}</td>
                <td className="p-4 font-medium text-white">{u.nombre}</td>
                <td className="p-4 text-gray-400">{u.email}</td>
                <td className="p-4 text-gray-400">{u.telefono}</td>
                <td className="p-4 text-gray-500">{u.fecha}</td>
                <td className="p-4 text-right space-x-3">
                  <button className="text-amber-400 hover:text-amber-300 text-sm font-medium">Editar</button>
                  <button className="text-red-400 hover:text-red-300 text-sm font-medium">Eliminar</button>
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
