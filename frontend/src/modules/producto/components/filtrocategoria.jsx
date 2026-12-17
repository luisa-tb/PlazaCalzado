import { useState } from "react";

const categorias = [
  { idCategoria: 4, nombre: "Botas" },
  { idCategoria: 2, nombre: "Sandalias" },
  { idCategoria: 3, nombre: "Tacones" },
  { idCategoria: 1, nombre: "Tenis" },
];

export default function FiltroCategoria({ value, onChange }) {
  const [selectedInterno, setSelectedInterno] = useState(null);
  const isControlled = value !== undefined;
  const selected = isControlled ? value : selectedInterno;

  const handleSelect = (idCategoria) => {
    const nextValue = selected === idCategoria ? null : idCategoria;
    if (!isControlled) {
      setSelectedInterno(nextValue);
    }
    onChange?.(nextValue);
  };

  return (
    <div className="w-full bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2.5 px-4 py-3.5 sm:px-8">
        {categorias.map((categoria) => {
          const activa = selected === categoria.idCategoria;

          return (
            <button
              key={categoria.idCategoria}
              type="button"
              onClick={() => handleSelect(categoria.idCategoria)}
              aria-pressed={activa}
              className={`cursor-pointer rounded-full border px-5 py-1.5 text-sm font-medium transition-colors ${
                activa
                  ? "border-[#1358c4] bg-[#1358c4] text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {categoria.nombre}
            </button>
          );
        })}
      </div>
    </div>
  );
}
