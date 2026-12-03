import { useState } from "react";

const inputClass =
  "w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900";

const categorias = [
  { idCategoria: 1, nombre: "Tenis" },
  { idCategoria: 2, nombre: "Sandalias" },
  { idCategoria: 3, nombre: "Tacones" },
  { idCategoria: 4, nombre: "Botas" },
];

export default function CategoriaSelect({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const selected =
    categorias.find((categoria) => categoria.idCategoria === value) ?? null;

  const handleSelect = (categoria) => {
    onChange?.(categoria.idCategoria);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        type="button"
        className={`${inputClass} flex items-center justify-between text-left`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={selected ? "text-slate-900" : "text-slate-400"}>
          {selected ? selected.nombre : "Selecciona una categoria"}
        </span>
        <span
          className={`text-slate-500 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          ▾
        </span>
      </button>

      {isOpen && (
        <ul className="absolute z-10 mt-1 w-full overflow-hidden rounded-md border border-slate-200 bg-white shadow-md text-left">
          {categorias.map((categoria) => (
            <li
              key={categoria.idCategoria}
              className="cursor-pointer px-3 py-2 text-sm text-slate-900 hover:bg-slate-100"
              onClick={() => handleSelect(categoria)}
            >
              {categoria.nombre}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
