import AppError from "../errors/AppError.js";

function requireRol(...rolesPermitidos) {
  return (req, res, next) => {
    if (!req.usuario || !rolesPermitidos.includes(req.usuario.rol)) {
      return next(new AppError("No tienes permiso para esta acción", 403));
    }
    return next();
  };
}

export default requireRol;
