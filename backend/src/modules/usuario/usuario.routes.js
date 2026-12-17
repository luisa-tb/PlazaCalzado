// routes/auth.routes.js
import { Router } from "express";
import rolMiddleware, { ROLES } from "../../shared/middleware/rolMiddleware.js";
import { login, register, verificarAcceso } from "./usuario.controller.js";

const routerUsuario = Router();

routerUsuario.post("/login", login);
routerUsuario.post("/register", register);
routerUsuario.get(
  "/acceso",
  rolMiddleware(ROLES.ADMINISTRADOR, ROLES.CLIENTE),
  verificarAcceso,
);

export default routerUsuario;
