const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const productRoutes = require('./routes/products');
const errorMiddleware = require('./middlewares/errorMiddleware');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON
app.use(express.json());

// Middleware para logging básico (opcional)
app.use((req, _res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Documentación Swagger
app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'Product API Documentation',
  })
);

// Ruta raíz
app.get('/', (_req, res) => {
  res.json({
    message: 'Product API - Endpoints disponibles en /products',
    version: '1.0.0',
    documentation: 'http://localhost:3000/api-docs',
  });
});

// Rutas
app.use('/products', productRoutes);

// Middleware para rutas no encontradas (404)
app.use((_req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
  });
});

// Middleware global de manejo de errores (debe ir al final)
app.use(errorMiddleware);

// Solo iniciar el servidor si no estamos en modo test
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(
      `API Documentation available at http://localhost:${PORT}/api-docs`
    );
  });
}

module.exports = app;
