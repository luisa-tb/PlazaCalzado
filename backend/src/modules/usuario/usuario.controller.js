// controllers/auth.controller.js
import { iniciarSesion, registroUsuario } from "./usuario.service.js";
import { obtenerDestinoPorRol } from "../../shared/middleware/rolMiddleware.js";

export async function login(req, res, next) {
  try {
    const { email, contrasena } = req.body;

    const { token, usuario } = await iniciarSesion({ email, contrasena });
    const destino = obtenerDestinoPorRol(usuario.rol);

    return res.status(200).json({
      mensaje: "Inicio de sesión exitoso",
      token,
      usuario: {
        idUsuario: usuario.idUsuario,
        rol: usuario.rol,
        layout: destino?.layout ?? null,
        rutaDestino: destino?.ruta ?? null,
      },
    });
  } catch (error) {
    return next(error);
  }
}

export async function verificarAcceso(req, res) {
  return res.status(200).json({
    usuario: {
      idUsuario: req.usuario.idUsuario,
      rol: req.usuario.rol,
      layout: req.usuario.layout,
      rutaDestino: req.usuario.rutaDestino,
    },
  });
}

export async function register(req, res, next) {
  try {
    const { nombre, apellido, email, password } = req.body ?? {};

    await registroUsuario({ nombre, apellido, email, password });

    return res.status(201).json({
      mensaje: "Cliente registrado correctamente",
    });
  } catch (error) {
    return next(error);
  }
}
