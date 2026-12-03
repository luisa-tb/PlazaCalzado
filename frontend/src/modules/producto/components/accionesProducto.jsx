import Boton from "../../../shared/components/boton";

export default function AccionesProducto({ onPublicar, guardando, editando }) {
  return (
    <div className="flex items-center justify-end gap-3">
      <Boton
        variante="primario"
        icono={<span>↗</span>}
        onClick={onPublicar}
        disabled={guardando}
      >
        {guardando
          ? "Guardando..."
          : editando
            ? "Guardar cambios"
            : "Publicar Pro"}
      </Boton>
    </div>
  );
}
