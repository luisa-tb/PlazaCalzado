export default function Topbar({ nombre }) {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-8 py-4">
      <span className="text-sm font-medium text-slate-900">
        Gestión de producto
      </span>

      <span className="text-xs font-medium text-slate-900">Hola,{nombre}</span>
    </header>
  );
}
