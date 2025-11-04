/**
 * Middleware global de manejo de errores
 * Captura todos los errores no manejados y retorna respuestas consistentes
 */
function errorMiddleware(err, _req, res, next) {
  console.error('Error:', err);

  // Si ya se envió una respuesta, delegar al handler por defecto de Express
  if (res.headersSent) {
    return next(err);
  }

  // Error de validación
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: err.message || 'Error de validación',
    });
  }

  // Error genérico del servidor
  res.status(err.status || 500).json({
    error: err.message || 'Error interno del servidor',
  });
}

module.exports = errorMiddleware;
