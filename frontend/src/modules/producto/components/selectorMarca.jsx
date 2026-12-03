import { useState } from "react";

const inputClass =
  "w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900";

const marcas = [
  { idMarca: 1, nombre: "Nike" },
  { idMarca: 2, nombre: "Adidas" },
  { idMarca: 3, nombre: "Puma" },
  { idMarca: 4, nombre: "Converse" },
];

export default function MarcaSelect({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const selected = marcas.find((marca) => marca.idMarca === value) ?? null;

  const handleSelect = (marca) => {
    onChange?.(marca.idMarca);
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
          {selected ? selected.nombre : "Selecciona una marca"}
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
          {marcas.map((marca) => (
            <li
              key={marca.idMarca}
              className="cursor-pointer px-3 py-2 text-sm text-slate-900 hover:bg-slate-100"
              onClick={() => handleSelect(marca)}
            >
              {marca.nombre}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
