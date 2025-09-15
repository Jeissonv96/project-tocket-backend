// Middleware global para manejar errores
const errorHandler = (err, req, res, next) => {
  console.error("🔥 Error capturado por middleware:", err);

  // Si el error ya tiene un código de estado, úsalo
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    mensaje: err.message || "Error interno del servidor",
    // Solo mostramos el stacktrace en desarrollo
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
};

module.exports = errorHandler;
