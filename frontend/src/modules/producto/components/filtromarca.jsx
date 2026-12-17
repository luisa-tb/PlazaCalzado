import { useState } from "react";
import { Check, SlidersHorizontal } from "lucide-react";

const marcas = [
  { idMarca: 1, nombre: "Nike" },
  { idMarca: 2, nombre: "Adidas" },
  { idMarca: 4, nombre: "Converse" },
  { idMarca: 3, nombre: "Puma" },
];

export default function FiltroMarca({ value, onChange, conteos = {} }) {
  const [selectedInterno, setSelectedInterno] = useState([]);
  const isControlled = value !== undefined;
  const selected = isControlled ? value : selectedInterno;

  const handleToggle = (idMarca) => {
    const existe = selected.includes(idMarca);
    const nextValue = existe
      ? selected.filter((id) => id !== idMarca)
      : [...selected, idMarca];

    if (!isControlled) {
      setSelectedInterno(nextValue);
    }
    onChange?.(nextValue);
  };

  return (
    <div className="w-full max-w-[200px] shrink-0 text-left">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <span className="text-[15px] font-semibold text-slate-900">
          Filtros
        </span>
        <SlidersHorizontal
          size={17}
          strokeWidth={2}
          className="text-[#1358c4]"
          aria-hidden="true"
        />
      </div>

      <div className="pt-4">
        <h3 className="mb-3 text-sm font-semibold text-slate-900">Marca</h3>

        <ul className="space-y-3">
          {marcas.map((marca) => {
            const checked = selected.includes(marca.idMarca);
            const cantidad = conteos[marca.idMarca] ?? 0;

            return (
              <li key={marca.idMarca}>
                <label className="group flex cursor-pointer select-none items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => handleToggle(marca.idMarca)}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#1358c4]/40 ${
                      checked
                        ? "border-[#1358c4] bg-[#1358c4] text-white"
                        : "border-slate-300 bg-white group-hover:border-slate-400"
                    }`}
                  >
                    {checked && <Check size={12} strokeWidth={3} />}
                  </span>
                  <span className="text-[13px] font-normal text-slate-600 transition-colors group-hover:text-slate-900">
                    {marca.nombre} ({cantidad})
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
