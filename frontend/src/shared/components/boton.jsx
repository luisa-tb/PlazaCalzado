// shared/components/boton.jsx
const base =
  "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50";

const variantes = {
  peligro: "bg-red-50 text-red-600 border border-red-200 hover:bg-red-100",
  secundario:
    "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50",
  primario: "bg-blue-600 text-white border border-blue-600 hover:bg-blue-700",
};

export default function Boton({
  variante = "secundario",
  icono,
  children,
  className = "",
  ...props
}) {
  return (
    <button
      type="button"
      className={`${base} ${variantes[variante]} ${className}`}
      {...props}
    >
      {icono}
      {children}
    </button>
  );
}
