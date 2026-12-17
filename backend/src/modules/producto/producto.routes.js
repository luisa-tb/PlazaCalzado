import { Router } from "express";
import rolMiddleware, { ROLES } from "../../shared/middleware/rolMiddleware.js";
import {
  publicarProducto,
  listarProductos,
  listarProductosPublicados,
  buscarProductosPublicados,
  obtenerProducto,
  editarProducto,
  eliminarProducto,
} from "./producto.controller.js";

const router = Router();

router.get(
  "/",
  rolMiddleware(ROLES.ADMINISTRADOR, ROLES.CLIENTE),
  listarProductos,
);
router.get(
  "/publicados",
  rolMiddleware(ROLES.CLIENTE),
  listarProductosPublicados,
);
router.get(
  "/publicados/buscar",
  rolMiddleware(ROLES.CLIENTE),
  buscarProductosPublicados,
);
router.get(
  "/producto/:idProducto",
  rolMiddleware(ROLES.ADMINISTRADOR, ROLES.CLIENTE),
  obtenerProducto,
);
router.post(
  "/producto",
  rolMiddleware(ROLES.ADMINISTRADOR),
  publicarProducto,
);
router.put(
  "/producto/:idProducto",
  rolMiddleware(ROLES.ADMINISTRADOR),
  editarProducto,
);
router.delete(
  "/producto/:idProducto",
  rolMiddleware(ROLES.ADMINISTRADOR),
  eliminarProducto,
);

export default router;
