import Campo from "../../../shared/components/campo";
import MarcaSelect from "./selectorMarca";
import CategoriaSelect from "./selectorCategoria";

const inputClass =
  "w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900";

export default function InformacionGeneral({ valores, onChange }) {
  const actualizar = (campo, valor) => {
    onChange({ ...valores, [campo]: valor });
  };

  return (
    <div className="flex flex-col gap-4">
      <h4 className="text-left text-sm font-semibold text-slate-900">
        Información general
      </h4>

      <Campo label="Nombre">
        <input
          className={inputClass}
          value={valores.nombre}
          onChange={(e) => actualizar("nombre", e.target.value)}
        />
      </Campo>

      <Campo label="Descripción">
        <textarea
          rows={3}
          className={inputClass}
          value={valores.descripcion}
          onChange={(e) => actualizar("descripcion", e.target.value)}
        />
      </Campo>

      <Campo label="Precio">
        <input
          className={inputClass}
          value={valores.precio}
          onChange={(e) => actualizar("precio", e.target.value)}
        />
      </Campo>

      <Campo label="imagen">
        <input
          className={inputClass}
          value={valores.imagen}
          onChange={(e) => actualizar("imagen", e.target.value)}
          placeholder="URL de la imagen"
        />
      </Campo>

      <div className="flex flex-row gap-1">
        <MarcaSelect
          value={valores.idMarca}
          onChange={(idMarca) => actualizar("idMarca", idMarca)}
        />
        <CategoriaSelect
          value={valores.idCategoria}
          onChange={(idCategoria) => actualizar("idCategoria", idCategoria)}
        />
      </div>
    </div>
  );
}
