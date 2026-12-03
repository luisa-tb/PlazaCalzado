import { createHmac, timingSafeEqual } from "node:crypto";
import AppError from "../errors/apperrors.js";

const ALGORITMO = "HS256";
const EXPIRACION_SEGUNDOS = 60 * 60; // 1 hora

// Obtener la clave secreta desde las variables de entorno
function obtenerSecret() {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new AppError("JWT_SECRET no está configurado", 500);
  }

  if (Buffer.byteLength(secret, "utf8") < 32) {
    throw new AppError("JWT_SECRET debe tener al menos 32 bytes", 500);
  }

  return secret;
}

// Validar la configuración JWT al iniciar el servidor
function validarConfiguracionJwt() {
  obtenerSecret();
}

// Codificar información en Base64URL
function codificar(objeto) {
  return Buffer.from(JSON.stringify(objeto)).toString("base64url");
}

// Decodificar información Base64URL
function decodificar(valor) {
  return Buffer.from(valor, "base64url");
}

// Firmar el contenido utilizando HMAC SHA-256
function firmar(contenido) {
  return createHmac("sha256", obtenerSecret()).update(contenido).digest();
}

function tokenInvalido() {
  return new AppError("Token de autenticación inválido", 401);
}

// Generar JWT
function generarToken(payload) {
  const ahora = Math.floor(Date.now() / 1000);

  const header = codificar({
    alg: ALGORITMO,
    typ: "JWT",
  });

  const cuerpo = codificar({
    ...payload,
    iat: ahora,
    exp: ahora + EXPIRACION_SEGUNDOS,
  });

  const firma = firmar(`${header}.${cuerpo}`).toString("base64url");

  return `${header}.${cuerpo}.${firma}`;
}

// Verificar JWT
function verificarToken(token) {
  const partes = token.split(".");

  if (partes.length !== 3) {
    throw tokenInvalido();
  }

  const [headerB64, payloadB64, firmaB64] = partes;

  // Verificar firma antes de confiar en el contenido
  const firmaEsperada = firmar(`${headerB64}.${payloadB64}`);
  const firmaRecibida = decodificar(firmaB64);

  if (
    firmaRecibida.length !== firmaEsperada.length ||
    !timingSafeEqual(firmaRecibida, firmaEsperada)
  ) {
    throw tokenInvalido();
  }

  // Interpretar el contenido
  let header;
  let payload;

  try {
    header = JSON.parse(decodificar(headerB64).toString("utf8"));
    payload = JSON.parse(decodificar(payloadB64).toString("utf8"));
  } catch {
    throw tokenInvalido();
  }

  if (
    header?.alg !== ALGORITMO ||
    header?.typ !== "JWT" ||
    !payload ||
    typeof payload !== "object" ||
    Array.isArray(payload)
  ) {
    throw tokenInvalido();
  }

  // Verificar expiración
  if (typeof payload.exp !== "number") {
    throw tokenInvalido();
  }

  const ahora = Math.floor(Date.now() / 1000);

  if (ahora >= payload.exp) {
    throw new AppError("Token expirado", 401);
  }

  // Verificar fecha de inicio de validez, si existe
  if (payload.nbf !== undefined) {
    if (typeof payload.nbf !== "number") {
      throw tokenInvalido();
    }

    if (ahora < payload.nbf) {
      throw new AppError("Token aún no válido", 401);
    }
  }

  return payload;
}

export { generarToken, verificarToken, validarConfiguracionJwt };
