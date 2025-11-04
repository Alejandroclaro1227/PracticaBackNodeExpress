const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Product API',
      version: '1.0.0',
      description: 'API REST completa para gestión de productos con Express',
      contact: {
        name: 'API Support',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor de desarrollo',
      },
    ],
    components: {
      securitySchemes: {
        ApiKeyAuth: {
          type: 'apiKey',
          in: 'header',
          name: 'x-api-key',
          description: 'API Key para autenticación. Usar: test-key',
        },
      },
      schemas: {
        Product: {
          type: 'object',
          required: ['id', 'name', 'sku', 'price', 'stock', 'status'],
          properties: {
            id: {
              type: 'string',
              description: 'ID único del producto',
              example: '1',
            },
            name: {
              type: 'string',
              description: 'Nombre del producto',
              example: 'Taza Cerámica',
            },
            sku: {
              type: 'string',
              description: 'Código SKU único del producto',
              example: 'TAZ-001',
            },
            price: {
              type: 'number',
              format: 'float',
              description: 'Precio del producto',
              example: 9.99,
            },
            stock: {
              type: 'integer',
              description: 'Cantidad en stock',
              example: 50,
            },
            status: {
              type: 'string',
              enum: ['active', 'inactive'],
              description: 'Estado del producto',
              example: 'active',
            },
          },
        },
        ProductCreate: {
          type: 'object',
          required: ['name', 'sku', 'price', 'stock'],
          properties: {
            name: {
              type: 'string',
              description: 'Nombre del producto',
              example: 'Producto Ejemplo',
            },
            sku: {
              type: 'string',
              description: 'Código SKU único del producto',
              example: 'PROD-001',
            },
            price: {
              type: 'number',
              format: 'float',
              minimum: 0,
              description: 'Precio del producto (>= 0)',
              example: 29.99,
            },
            stock: {
              type: 'integer',
              minimum: 0,
              description: 'Cantidad en stock (>= 0, entero)',
              example: 10,
            },
            status: {
              type: 'string',
              enum: ['active', 'inactive'],
              description: 'Estado del producto (opcional, default: active)',
              example: 'active',
            },
          },
        },
        StockUpdate: {
          type: 'object',
          required: ['stock'],
          properties: {
            stock: {
              type: 'integer',
              minimum: 0,
              description: 'Nueva cantidad en stock (>= 0, entero)',
              example: 25,
            },
          },
        },
        ReindexResponse: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              example: 'Reindexing started',
            },
            jobId: {
              type: 'string',
              description: 'ID único del trabajo de reindexación',
              example: 'job-1234567890-abc123',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Mensaje de error descriptivo',
              example: 'El campo name es requerido',
            },
          },
        },
      },
      responses: {
        NotFound: {
          description: 'Recurso no encontrado',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error',
              },
              example: {
                error: "Producto con ID '999' no encontrado",
              },
            },
          },
        },
        Unauthorized: {
          description: 'API key faltante o inválida',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error',
              },
              example: {
                error: 'API key requerida. Proporciona el header x-api-key',
              },
            },
          },
        },
        BadRequest: {
          description: 'Error de validación',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error',
              },
              example: {
                error:
                  "El campo 'name' es requerido y debe ser un string no vacío",
              },
            },
          },
        },
        Conflict: {
          description: 'SKU duplicado',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error',
              },
              example: {
                error: "El SKU 'TAZ-001' ya existe",
              },
            },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.js', './src/index.js'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
