// controllers/auth.controller.js
import { iniciarSesion } from "./usuario.service.js";

export async function login(req, res, next) {
  try {
    const { email, contrasena } = req.body;

    const { token, usuario } = await iniciarSesion({ email, contrasena });

    return res.status(200).json({
      mensaje: "Inicio de sesión exitoso",
      token,
      usuario: {
        idUsuario: usuario.idUsuario,
        rol: usuario.rol,
      },
    });
  } catch (error) {
    return next(error);
  }
}
