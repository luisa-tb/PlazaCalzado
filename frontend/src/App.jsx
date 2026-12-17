import { useEffect, useState } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";

import AdminLayout from "./layaut/adminlayaut";
import ClienteLayout from "./layaut/clientelayaut";
import PanelAdministrador from "./modules/producto/pages/productopages";
import LoginPage from "./modules/usuario/pages/loginPage";
import RegisterPage from "./modules/usuario/pages/registroPage";
import GestionProductos from "./modules/producto/pages/gestionproducto";
import {
  getToken,
  getUsuario,
  logout,
  obtenerRutaPorRol,
  verificarAcceso,
} from "./modules/usuario/services/authService";

function RutaProtegida({ rolesPermitidos, children }) {
  const token = getToken();
  const [estado, setEstado] = useState({
    cargando: Boolean(token),
    autorizado: false,
    redireccion: token ? null : "/",
  });

  useEffect(() => {
    let activo = true;

    if (!token) {
      return undefined;
    }

    verificarAcceso()
      .then((usuario) => {
        if (!activo) return;

        if (rolesPermitidos.includes(usuario?.rol)) {
          setEstado({
            cargando: false,
            autorizado: true,
            redireccion: null,
          });
          return;
        }

        setEstado({
          cargando: false,
          autorizado: false,
          redireccion: usuario?.rutaDestino || obtenerRutaPorRol(usuario?.rol),
        });
      })
      .catch(() => {
        if (!activo) return;
        logout();
        setEstado({
          cargando: false,
          autorizado: false,
          redireccion: "/",
        });
      });

    return () => {
      activo = false;
    };
  }, [token, rolesPermitidos]);

  if (!token) {
    return <Navigate to="/" replace />;
  }

  if (estado.cargando) {
    const usuarioLocal = getUsuario();
    if (usuarioLocal && !rolesPermitidos.includes(usuarioLocal.rol)) {
      return <Navigate to={obtenerRutaPorRol(usuarioLocal.rol)} replace />;
    }
    return null;
  }

  if (!estado.autorizado) {
    return <Navigate to={estado.redireccion || "/"} replace />;
  }

  return children;
}

const ROLES_ADMIN = ["administrador"];
const ROLES_CLIENTE = ["cliente"];

const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginPage />,
  },
  {
    path: "/registro",
    element: <RegisterPage />,
  },

  {
    path: "/panel",
    element: (
      <RutaProtegida rolesPermitidos={ROLES_ADMIN}>
        <AdminLayout />
      </RutaProtegida>
    ),
    children: [
      { index: true, element: <PanelAdministrador /> },
      { path: "gestion-productos", element: <GestionProductos /> },
    ],
  },
  {
    path: "/cliente",
    element: (
      <RutaProtegida rolesPermitidos={ROLES_CLIENTE}>
        <ClienteLayout />
      </RutaProtegida>
    ),
  },
  {
    path: "/administrador",
    element: <Navigate to="/panel" replace />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
