import { createRoot } from "react-dom/client";
import App from "./App";
import { NotificationProvider } from "./shared/context/notificacioncontext";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <NotificationProvider>
    <App />
  </NotificationProvider>,
);
