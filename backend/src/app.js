import express from "express";
import cors from "cors";
import router from "./modules/producto/producto.routes.js";
import routerUsuario from "./modules/usuario/usuario.routes.js";
import errorMiddleware from "./shared/middleware/errormiddleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/productos", router);
app.use("/api/usuarios", routerUsuario);
app.use(errorMiddleware);

app.use((error, req, res, next) => {
  console.error(error);

  if (res.headersSent) {
    return next(error);
  }

  res.status(500).json({ message: "Error en el servidor" });
});

export default app;
