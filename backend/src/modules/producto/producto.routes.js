import { Router } from "express";
import authMiddleware from "../../shared/middleware/authMiddleware.js";
import {
  publicarProducto,
  listarProductos,
  obtenerProducto,
  editarProducto,
  eliminarProducto,
} from "./producto.controller.js";

const router = Router();

router.get("/", authMiddleware, listarProductos);
router.get("/producto/:idProducto", authMiddleware, obtenerProducto);
router.post("/producto", authMiddleware, publicarProducto);
router.put("/producto/:idProducto", authMiddleware, editarProducto);
router.delete("/producto/:idProducto", authMiddleware, eliminarProducto);

export default router;
