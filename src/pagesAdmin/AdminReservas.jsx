import { FaSearch, FaCheck, FaTimes } from "react-icons/fa";

const reservasMock = [
  { id: 1, huesped: "Juan Pérez", habitacion: "Suite Presidencial", entrada: "2025-06-10", salida: "2025-06-14", estado: "Confirmada" },
  { id: 2, huesped: "María García", habitacion: "Doble Deluxe", entrada: "2025-06-12", salida: "2025-06-15", estado: "Pendiente" },
  { id: 3, huesped: "Carlos López", habitacion: "Familiar", entrada: "2025-06-15", salida: "2025-06-18", estado: "Confirmada" },
  { id: 4, huesped: "Ana Martínez", habitacion: "Ejecutiva", entrada: "2025-06-08", salida: "2025-06-10", estado: "Cancelada" },
];

const badge = {
  Confirmada: "bg-green-500/10 text-green-400 border border-green-500/20",
  Pendiente: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  Cancelada: "bg-red-500/10 text-red-400 border border-red-500/20",
};

import SEO from "../components/SEO.jsx";

const AdminReservas = () => {
  return (
    <div>
      <SEO title="Reservas - GranDestino Admin" />
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-['Playfair_Display'] text-2xl font-bold text-white">Reservas</h1>
          <p className="text-gray-500 text-sm mt-1">{reservasMock.length} registradas</p>
        </div>
      </div>

      <div className="relative mb-6">
        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          placeholder="Buscar reservas..."
          className="w-full pl-10 pr-4 py-3 bg-[#111] border border-white/5 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none text-sm text-white placeholder:text-gray-600 transition-all"
        />
      </div>

      <div className="bg-[#111] border border-white/5 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 bg-black/20">
              <th className="text-left p-4 font-semibold text-gray-400">ID</th>
              <th className="text-left p-4 font-semibold text-gray-400">Huésped</th>
              <th className="text-left p-4 font-semibold text-gray-400">Habitación</th>
              <th className="text-left p-4 font-semibold text-gray-400">Entrada</th>
              <th className="text-left p-4 font-semibold text-gray-400">Salida</th>
              <th className="text-left p-4 font-semibold text-gray-400">Estado</th>
              <th className="text-right p-4 font-semibold text-gray-400">Acción</th>
            </tr>
          </thead>
          <tbody>
            {reservasMock.map((r) => (
              <tr key={r.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                <td className="p-4 text-gray-500">#{r.id}</td>
                <td className="p-4 font-medium text-white">{r.huesped}</td>
                <td className="p-4 text-gray-400">{r.habitacion}</td>
                <td className="p-4 text-gray-400">{r.entrada}</td>
                <td className="p-4 text-gray-400">{r.salida}</td>
                <td className="p-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${badge[r.estado]}`}>
                    {r.estado}
                  </span>
                </td>
                <td className="p-4 text-right space-x-2">
                  <button className="text-green-400 hover:text-green-300" title="Confirmar"><FaCheck /></button>
                  <button className="text-red-400 hover:text-red-300" title="Cancelar"><FaTimes /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminReservas;
