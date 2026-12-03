import AppError from "../errors/apperrors.js";
import { verificarToken } from "../utils/jwt.js";

function extraerToken(authorization) {
  const [scheme, token, ...extra] = authorization?.trim().split(/\s+/) ?? [];

  if (scheme?.toLowerCase() !== "bearer" || !token || extra.length > 0) {
    return null;
  }
  return token;
}

function authMiddleware(req, res, next) {
  const token = extraerToken(req.headers.authorization);
  if (!token) {
    return next(new AppError("Token de autenticación requerido", 401));
  }

  try {
    const payload = verificarToken(token);

    // Solo lo necesario (ajusta los nombres a como firmas tu token en el login)
    req.usuario = {
      idUsuario: payload.idUsuario,
      rol: payload.rol,
    };
    return next();
  } catch (error) {
    if (error instanceof AppError) return next(error);

    console.error(error);
    return next(new AppError("Error de autenticación", 500));
  }
}

export default authMiddleware;
