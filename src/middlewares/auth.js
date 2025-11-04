/**
 * Middleware de autenticación
 * Verifica el header x-api-key para endpoints protegidos
 */
function authMiddleware(req, res, next) {
  const apiKey = req.headers['x-api-key'];

  if (!apiKey) {
    return res.status(401).json({
      error: "API key requerida. Proporciona el header 'x-api-key'",
    });
  }

  if (apiKey !== 'test-key') {
    return res.status(401).json({
      error: 'API key inválida',
    });
  }

  next();
}

module.exports = authMiddleware;
