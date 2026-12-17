import bcrypt from "bcrypt";
import AppError from "../../shared/errors/apperrors.js";
import { buscarPorEmail, crearUsuario } from "./usuario.repository.js";
import { generarToken } from "../../shared/utils/jwt.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BCRYPT_SALT_ROUNDS = 12;
const BCRYPT_MAX_BYTES = 72;

export async function registroUsuario({
  nombre,
  apellido,
  email,
  password,
} = {}) {
  if (
    typeof nombre !== "string" ||
    typeof apellido !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    throw new AppError("Todos los campos son obligatorios", 400);
  }

  const nombreLimpio = nombre.trim();
  const apellidoLimpio = apellido.trim();
  const emailLimpio = email.trim().toLowerCase();

  if (!nombreLimpio || !apellidoLimpio || !emailLimpio || !password) {
    throw new AppError("Todos los campos son obligatorios", 400);
  }

  // 2. Validar reglas de formato y contraseña
  if (!EMAIL_REGEX.test(emailLimpio)) {
    throw new AppError("El formato del email no es válido", 422);
  }

  if (Buffer.byteLength(password, "utf8") > BCRYPT_MAX_BYTES) {
    throw new AppError(
      "La contraseña supera el límite permitido por bcrypt",
      422,
    );
  }

  // 3. Verificar que el correo no esté registrado
  const usuarioExistente = await buscarPorEmail(emailLimpio);
  if (usuarioExistente) {
    throw new AppError("Este usuario ya está registrado", 409);
  }

  // 4. Hashear contraseña y registrar como cliente
  const hash = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);

  try {
    await crearUsuario({
      nombre: nombreLimpio,
      apellido: apellidoLimpio,
      email: emailLimpio,
      contrasena: hash,
      rol: "cliente",
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      throw new AppError("El correo electrónico ya está registrado", 409);
    }
    throw error;
  }
}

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
