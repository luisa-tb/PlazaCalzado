import { CheckCircle, HelpCircle, XCircle } from "lucide-react";
import Boton from "./boton";

const tipos = {
  exito: { Icono: CheckCircle, color: "text-green-500" },
  error: { Icono: XCircle, color: "text-red-500" },
  confirm: { Icono: HelpCircle, color: "text-blue-600" },
};

function AlertModal({ open, mensaje, tipo = "exito", onClose, onConfirm }) {
  if (!open) return null;

  const { Icono, color } = tipos[tipo] ?? tipos.exito;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div
        role="alertdialog"
        aria-modal="true"
        className="flex w-[300px] min-h-[200px] flex-col rounded-xl bg-white p-6"
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="text-2xl leading-none cursor-pointer"
          >
            X
          </button>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-4">
          <Icono className={`${color} h-16 w-16`} />
          <h2 className="text-center text-xl">{mensaje}</h2>

          {tipo === "confirm" && (
            <div className="mt-2 flex w-full items-center justify-center gap-3">
              <Boton
                variante="secundario"
                onClick={onClose}
                className="flex-1 cursor-pointer"
              >
                No
              </Boton>
              <Boton
                variante="primario"
                onClick={onConfirm}
                className="flex-1 cursor-pointer"
              >
                Sí
              </Boton>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AlertModal;
