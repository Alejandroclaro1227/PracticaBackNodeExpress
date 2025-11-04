# Product API

API REST completa para gestión de productos desarrollada con Node.js y Express.

## Descripción

Esta API permite realizar operaciones CRUD sobre productos, incluyendo creación, consulta, actualización de stock y reindexación asíncrona. Utiliza autenticación mediante API key para endpoints protegidos.

## Requisitos Previos

- Node.js (versión 14 o superior)
- npm (incluido con Node.js)

## Instalación

1. Clonar o navegar al directorio del proyecto:

```bash
cd product-api
```

2. Instalar dependencias:

```bash
npm install
```

## Ejecución

### Modo Desarrollo (con nodemon)

```bash
npm run dev
```

El servidor se iniciará en `http://localhost:3000`

### Modo Producción

```bash
npm start
```

## Documentación Interactiva

La API incluye documentación interactiva con Swagger/OpenAPI disponible en:

**http://localhost:3000/api-docs**

La documentación Swagger permite:

- Ver todos los endpoints disponibles
- Probar los endpoints directamente desde el navegador
- Ver esquemas de datos y validaciones
- Entender parámetros y respuestas esperadas
- Autenticarse con la API key directamente en la interfaz

Para usar la autenticación en Swagger UI:

1. Haz clic en el botón "Authorize" (🔓) en la parte superior
2. Ingresa la API key: `test-key`
3. Haz clic en "Authorize" y luego "Close"
4. Ahora puedes probar los endpoints protegidos

## Endpoints

### 1. GET /products

Obtiene la lista completa de productos.

**Autenticación:** No requerida

**Ejemplo de petición:**

```bash
curl http://localhost:3000/products
```

**Ejemplo de respuesta:**

```json
[
  {
    "id": "1",
    "name": "Taza Cerámica",
    "sku": "TAZ-001",
    "price": 9.99,
    "stock": 50,
    "status": "active"
  },
  {
    "id": "2",
    "name": "Camisa Negra",
    "sku": "CAM-NEG-002",
    "price": 19.99,
    "stock": 15,
    "status": "active"
  }
]
```

---

### 2. POST /products

Crea un nuevo producto.

**Autenticación:** Requerida (header: `x-api-key: test-key`)

**Body esperado:**

```json
{
  "name": "Producto Ejemplo",
  "sku": "PROD-001",
  "price": 29.99,
  "stock": 10,
  "status": "active"
}
```

**Campos:**

- `name` (string, requerido): Nombre del producto
- `sku` (string, requerido): Código único del producto
- `price` (number, requerido): Precio (>= 0)
- `stock` (number, requerido): Stock disponible (>= 0, entero)
- `status` (string, opcional): "active" o "inactive" (default: "active")

**Ejemplo de petición:**

```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -H "x-api-key: test-key" \
  -d '{
    "name": "Producto Ejemplo",
    "sku": "PROD-001",
    "price": 29.99,
    "stock": 10,
    "status": "active"
  }'
```

**Ejemplo de respuesta exitosa (201):**

```json
{
  "id": "4",
  "name": "Producto Ejemplo",
  "sku": "PROD-001",
  "price": 29.99,
  "stock": 10,
  "status": "active"
}
```

**Errores posibles:**

- `400`: Error de validación
- `401`: API key faltante o inválida
- `409`: SKU ya existe

---

### 3. PATCH /products/:id/stock

Actualiza únicamente el stock de un producto.

**Autenticación:** Requerida (header: `x-api-key: test-key`)

**Body esperado:**

```json
{
  "stock": 25
}
```

**Ejemplo de petición:**

```bash
curl -X PATCH http://localhost:3000/products/1/stock \
  -H "Content-Type: application/json" \
  -H "x-api-key: test-key" \
  -d '{
    "stock": 25
  }'
```

**Ejemplo de respuesta exitosa (200):**

```json
{
  "id": "1",
  "name": "Taza Cerámica",
  "sku": "TAZ-001",
  "price": 9.99,
  "stock": 25,
  "status": "active"
}
```

**Errores posibles:**

- `400`: Error de validación (stock inválido)
- `401`: API key faltante o inválida
- `404`: Producto no encontrado

---

### 4. POST /products/:id/reindex

Inicia un proceso asíncrono de reindexación para un producto.

**Autenticación:** No requerida

**Ejemplo de petición:**

```bash
curl -X POST http://localhost:3000/products/1/reindex
```

**Ejemplo de respuesta (202 Accepted):**

```json
{
  "message": "Reindexing started",
  "jobId": "job-1234567890-abc123"
}
```

**Nota:** El proceso se ejecuta en background durante 2-3 segundos. Ver el console.log del servidor para confirmar la finalización.

**Errores posibles:**

- `404`: Producto no encontrado

---

## Ejecución de Tests

Ejecutar todos los tests:

```bash
npm test
```

Los tests incluyen:

- Verificación de GET /products
- Creación de productos con validaciones
- Manejo de autenticación
- Actualización de stock
- Reindexación asíncrona

## Estructura del Proyecto

```
product-api/
├── src/
│   ├── index.js                 # Punto de entrada del servidor
│   ├── routes/
│   │   └── products.js          # Definición de rutas
│   ├── controllers/
│   │   └── productController.js # Lógica de negocio
│   ├── middlewares/
│   │   ├── auth.js              # Middleware de autenticación
│   │   └── errorMiddleware.js   # Manejo global de errores
│   └── data/
│       └── products.js          # Almacenamiento en memoria
├── tests/
│   └── products.test.js         # Tests con Jest
├── package.json
├── README.md
└── .gitignore
```

## Validaciones Implementadas

### Creación de Productos (POST /products)

- ✅ `name`: Requerido, string no vacío
- ✅ `sku`: Requerido, string no vacío, único
- ✅ `price`: Requerido, número >= 0
- ✅ `stock`: Requerido, número >= 0, entero
- ✅ `status`: Opcional, valores válidos: "active" o "inactive"

### Actualización de Stock (PATCH /products/:id/stock)

- ✅ `stock`: Requerido, número >= 0, entero
- ✅ `id`: Debe existir en la base de datos

### Autenticación

- ✅ Header `x-api-key` requerido para endpoints protegidos
- ✅ Valor válido: `test-key`

## Códigos de Estado HTTP

- `200`: OK - Operación exitosa
- `201`: Created - Recurso creado exitosamente
- `202`: Accepted - Proceso iniciado (reindex)
- `400`: Bad Request - Error de validación
- `401`: Unauthorized - API key faltante o inválida
- `404`: Not Found - Recurso no encontrado
- `409`: Conflict - SKU duplicado
- `500`: Internal Server Error - Error del servidor

## Tecnologías Utilizadas

- **Node.js**: Runtime de JavaScript
- **Express**: Framework web
- **Jest**: Framework de testing
- **Supertest**: Testing de APIs HTTP

## Notas

- Los datos se almacenan en memoria (array), por lo que se reinician al reiniciar el servidor
- El proceso de reindexación se ejecuta de forma asíncrona en background
- Todos los endpoints retornan respuestas en formato JSON consistente
