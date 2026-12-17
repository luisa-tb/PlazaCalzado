import { Home, Package, LogOut } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useNotification } from "../shared/Hooks/usenotificacion";
import { logout } from "../modules/usuario/services/authService";

export default function Sidebar() {
  const navigate = useNavigate();
  const { showConfirm } = useNotification();

  const handleCerrarSesion = () => {
    showConfirm("¿Desea cerrar sesión?", () => {
      logout();
      navigate("/", { replace: true });
    });
  };

  return (
    <aside className="flex h-screen w-54 shrink-0 flex-col bg-blue-800 p-4 text-white">
      <div>
        <p className="text-lg font-bold">Plaza Calzado</p>
        <p className="mt-6 text-[10px] uppercase tracking-wide text-white/60">
          Panel administrador
        </p>
      </div>

      <nav className="mt-5 flex flex-1 flex-col gap-1">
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

      <button
        type="button"
        onClick={handleCerrarSesion}
        className="mt-auto flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white"
      >
        <LogOut size={18} strokeWidth={1.75} />
        Cerrar sesión
      </button>
    </aside>
  );
}
