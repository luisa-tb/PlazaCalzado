// routes/auth.routes.js
import { Router } from "express";
import { login } from "./usuario.controller.js";

const routerUsuario = Router();

routerUsuario.post("/login", login);

export default routerUsuario;
