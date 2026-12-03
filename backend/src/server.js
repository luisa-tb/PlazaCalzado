import app from "./app.js";
import { verificarConexion } from "./shared/config/database.js";
import { validarConfiguracionJwt } from "./shared/utils/jwt.js";

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await verificarConexion();

    console.log("Conexión a MySQL exitosa");

    validarConfiguracionJwt();

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en el puerto ${PORT}`);
    });
  } catch (error) {
    console.error("Error al conectar con MySQL:", error.message);
    process.exit(1);
  }
}

startServer();
