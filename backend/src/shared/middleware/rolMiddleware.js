import AppError from "../errors/apperrors.js";
import authMiddleware from "./authMiddleware.js";

export const ROLES = Object.freeze({
  ADMINISTRADOR: "administrador",
  CLIENTE: "cliente",
});

export const LAYOUT_POR_ROL = Object.freeze({
  [ROLES.ADMINISTRADOR]: {
    layout: "adminlayaut",
    ruta: "/panel",
  },
  [ROLES.CLIENTE]: {
    layout: "clientelayaut",
    ruta: "/cliente",
  },
});

export function obtenerDestinoPorRol(rol) {
  return LAYOUT_POR_ROL[rol] ?? null;
}

function verificarRol(req, next, rolesPermitidos) {
  const rol = req.usuario?.rol;
  const destino = obtenerDestinoPorRol(rol);

  if (!destino) {
    return next(new AppError("Rol de usuario no autorizado", 403));
  }

  if (rolesPermitidos.length > 0 && !rolesPermitidos.includes(rol)) {
    return next(
      new AppError("No tienes permiso para realizar esta acción", 403),
    );
  }

  req.usuario.layout = destino.layout;
  req.usuario.rutaDestino = destino.ruta;
  return next();
}

function ejecutarConAuth(req, res, next, rolesPermitidos) {
  if (req.usuario?.rol) {
    return verificarRol(req, next, rolesPermitidos);
  }

  return authMiddleware(req, res, (error) => {
    if (error) {
      return next(error);
    }

    return verificarRol(req, next, rolesPermitidos);
  });
}

function rolMiddleware(...rolesPermitidos) {
  // Permite usar rolMiddleware directamente sin paréntesis o como rolMiddleware(...roles)
  if (
    rolesPermitidos.length === 3 &&
    typeof rolesPermitidos[2] === "function" &&
    rolesPermitidos[0]?.headers
  ) {
    const [req, res, next] = rolesPermitidos;
    return ejecutarConAuth(req, res, next, [
      ROLES.ADMINISTRADOR,
      ROLES.CLIENTE,
    ]);
  }

  const roles =
    rolesPermitidos.length > 0
      ? rolesPermitidos
      : [ROLES.ADMINISTRADOR, ROLES.CLIENTE];

  return (req, res, next) => ejecutarConAuth(req, res, next, roles);
}

export default rolMiddleware;
