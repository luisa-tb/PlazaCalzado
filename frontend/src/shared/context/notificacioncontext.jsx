import { createContext, useRef, useState } from "react";
import AlertModal from "../components/alertmodal";

export const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [tipo, setTipo] = useState("exito");
  const accionRef = useRef(null);

  function showSuccess(mensajeExito) {
    accionRef.current = null;
    setMensaje(mensajeExito);
    setTipo("exito");
    setOpen(true);
  }

  function showError(mensajeError) {
    accionRef.current = null;
    setMensaje(mensajeError);
    setTipo("error");
    setOpen(true);
  }

  function showConfirm(mensajeconfirm, accionConfirmar) {
    setMensaje(mensajeconfirm);
    setTipo("confirm");
    accionRef.current = accionConfirmar ?? null;
    setOpen(true);
  }

  function closeNotification() {
    accionRef.current = null;
    setOpen(false);
  }

  function confirmNotification() {
    const accion = accionRef.current;
    accionRef.current = null;
    setOpen(false);
    if (typeof accion === "function") {
      accion();
    }
  }

  const value = {
    open,
    mensaje,
    tipo,
    showSuccess,
    showError,
    showConfirm,
    closeNotification,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <AlertModal
        open={open}
        mensaje={mensaje}
        tipo={tipo}
        onClose={closeNotification}
        onConfirm={confirmNotification}
      />
    </NotificationContext.Provider>
  );
}
