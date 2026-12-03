import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";

import AdminLayout from "./layaut/adminlayaut";
import PanelAdministrador from "./modules/producto/pages/productopages";
import LoginPage from "./modules/usuario/pages/loginPage";
import Gestionproducto from "./modules/producto/pages/gestionproducto";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginPage />,
  },
  {
    path: "/panel",
    element: <AdminLayout />,
    children: [
      { index: true, element: <PanelAdministrador /> },
      { path: "gestion-productos", element: <PanelAdministrador /> },
    ],
  },
  {
    path: "/administrador",
    element: <Navigate to="/panel" replace />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
