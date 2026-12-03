import bcrypt from "bcrypt";
import AppError from "../../shared/errors/apperrors.js";
import { buscarPorEmail } from "./usuario.repository.js";
import { generarToken } from "../../shared/utils/jwt.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function iniciarSesion({ email, contrasena } = {}) {
  // 1. Validar datos de entrada
  const emailLimpio =
    typeof email === "string" ? email.trim().toLowerCase() : "";

  if (!emailLimpio || typeof contrasena !== "string" || !contrasena) {
    throw new AppError("Email y contraseña son obligatorios", 400);
  }
  if (!EMAIL_REGEX.test(emailLimpio)) {
    throw new AppError("El formato del email no es válido", 400);
  }

  // 2. Consultar al usuario
  const usuario = await buscarPorEmail(emailLimpio);
  if (!usuario) {
    throw new AppError("Credenciales inválidas", 401);
  }

  // 3. Verificar la contraseña contra el hash
  const coincide = await bcrypt.compare(contrasena, usuario.contrasena);
  if (!coincide) {
    throw new AppError("Credenciales inválidas", 401);
  }

  // 4. Generar el JWT (mismos nombres que lee el authMiddleware)
  const token = generarToken({
    idUsuario: usuario.idUsuario,
    rol: usuario.rol,
  });

  // 5. Retornar token y datos necesarios (nunca el hash)
  return {
    token,
    usuario: {
      idUsuario: usuario.idUsuario,
      email: usuario.email,
      rol: usuario.rol,
    },
  };
}
