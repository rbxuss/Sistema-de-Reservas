import { Link } from "react-router-dom";
import Iniciosesion from "./iniciosesion.jsx";
import { Routes, Route } from "react-router-dom";

function Login() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a]">
      <header className="glass-dark border-b border-white/5">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-12 h-20">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-black font-bold text-lg">
              G
            </div>
            <span className="font-['Playfair_Display'] text-xl font-bold tracking-wide text-white">GranDestino</span>
          </Link>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center p-6">
        <Routes>
          <Route path="/" element={<Iniciosesion />} />
        </Routes>
      </main>
      <footer className="h-16 border-t border-white/5 flex items-center justify-center">
        <p className="text-sm text-gray-600">&copy; 2025 GranDestino.</p>
      </footer>
    </div>
  );
}

export default Login;
