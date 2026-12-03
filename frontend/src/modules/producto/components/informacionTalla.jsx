import { useState } from "react";
import Campo from "../../../shared/components/campo";

const inputClass =
  "w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900";

const tallas = [
  { idTalla: 1, talla: 32 },
  { idTalla: 2, talla: 33 },
  { idTalla: 3, talla: 34 },
  { idTalla: 4, talla: 35 },
  { idTalla: 5, talla: 36 },
  { idTalla: 6, talla: 37 },
  { idTalla: 7, talla: 38 },
  { idTalla: 8, talla: 39 },
  { idTalla: 9, talla: 40 },
];

export default function TallasSelect({ stock = {}, onChange }) {
  const [isOpen, setIsOpen] = useState(true);

  const handleStock = (idTalla, value) => {
    const soloEnteros = value.replace(/\D/g, "");
    onChange({ ...stock, [idTalla]: soloEnteros });
  };

  const stockTotal = Object.values(stock).reduce(
    (acc, s) => acc + Number(s || 0),
    0,
  );

  return (
    <div className="flex flex-col gap-1">
      <h4 className="text-left text-sm font-semibold text-slate-900">
        Información Talla
      </h4>
      <p className="mb-3 text-left text-xs text-slate-500">
        Gestiona las unidades disponibles de cada talla.
      </p>

      <Campo label="Talla">
        <button
          type="button"
          className={`${inputClass} flex items-center justify-between text-left`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="text-slate-900">Seleccionar tallas</span>
          <span
            className={`text-slate-500 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          >
            ▾
          </span>
        </button>
      </Campo>

      {isOpen && (
        <div className="mt-3 flex flex-col gap-2">
          <div className="overflow-hidden rounded-md border border-slate-200 bg-white">
            <div className="flex items-center justify-between bg-slate-50 px-4 py-2 text-xs font-medium text-slate-500">
              <span>Tallas</span>
              <span>Stock</span>
            </div>

            <ul>
              {tallas.map(({ idTalla, talla }) => (
                <li
                  key={idTalla}
                  className="flex items-center justify-between border-t border-slate-100 px-4 py-2"
                >
                  <span className="text-sm text-slate-700">{talla}</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="0"
                      value={stock[idTalla] ?? ""}
                      onChange={(e) => handleStock(idTalla, e.target.value)}
                      className="w-14 rounded-md border border-slate-200 bg-white px-2 py-1 text-right text-sm text-slate-900"
                    />
                    <span className="w-8 text-xs text-slate-400">uds.</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-900">
              <span>Stock total</span>
              <span>{stockTotal} uds.</span>
            </div>
          </div>

          <p className="text-left text-xs text-slate-500">
            {tallas.length} tallas · Sistema europeo (EU)
          </p>
        </div>
      )}
    </div>
  );
}
