import { Home, Package, LogOut } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-54 shrink-0 flex-col bg-blue-800 p-4 text-white">
      <div>
        <p className="text-lg font-bold">Plaza Calzado</p>
        <p className="mt-6 text-[10px] uppercase tracking-wide text-white/60">
          Panel administrador
        </p>
      </div>

      <nav className="mt-5 flex flex-col gap-1">
        <NavLink
          className="flex items-center gap-3 rounded-lg bg-white/10 px-3 py-2.5 text-sm"
          to="/panel"
        >
          <Home size={18} strokeWidth={1.75} />
          Inicio
        </NavLink>
        <NavLink
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/80 hover:bg-white/10"
          to="/panel/gestion-productos"
        >
          <Package size={18} strokeWidth={1.75} />
          Gestión productos
        </NavLink>
      </nav>

      <a
        className="mt-auto flex items-center gap-3 px-3 py-2.5 text-sm text-white/80 hover:text-white"
        href="#cerrar-sesion"
      >
        <LogOut size={18} strokeWidth={1.75} />
        Cerrar sesión
      </a>
    </aside>
  );
}
