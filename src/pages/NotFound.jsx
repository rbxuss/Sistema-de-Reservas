import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="text-8xl font-['Playfair_Display'] font-bold bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent mb-6">
          404
        </div>
        <h1 className="text-2xl font-bold text-white mb-3">Página no encontrada</h1>
        <p className="text-gray-400 mb-8">La página que buscas no existe o fue movida.</p>
        <Link
          to="/"
          className="inline-block px-8 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold rounded-xl transition-all shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40"
        >
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
