import { useParams } from "react-router-dom";
import FichaProducto from "../components/fichaProducto";

function PanelAdministrador() {
  const { idProducto } = useParams();
  const editando = Boolean(idProducto);

  return (
    <div className="flex flex-col">
      <h2 className="mt-0 text-left text-3xl font-bold text-slate-900">
        {editando ? "Editar producto" : "Añadir producto"}
      </h2>
      <p className="mt-1 text-left text-sm text-slate-500">
        Completa la información y el inventario antes de publicar.
      </p>

      <FichaProducto />
    </div>
  );
}

export default PanelAdministrador;
