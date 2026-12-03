function errorMiddleware(error, req, res, next) {
  console.error("ERROR REAL:", error);

  const statusCode = error.statusCode ?? error.status ?? 500;
  const mensaje = error.statusCode
    ? error.message
    : "Error interno del servidor";

  res.status(statusCode).json({ mensaje });
}

export default errorMiddleware;
