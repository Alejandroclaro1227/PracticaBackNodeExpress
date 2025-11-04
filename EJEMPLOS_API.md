# Ejemplos de Uso de la API

## Ejemplos JSON para cada endpoint

### 1. GET /products - Listar todos los productos

**No requiere body ni headers especiales**

```bash
GET http://localhost:3000/products
```

**Respuesta exitosa (200):**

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

### 2. POST /products - Crear un nuevo producto

**Headers requeridos:**

```
Content-Type: application/json
x-api-key: test-key
```

**Body JSON:**

```json
{
  "name": "Producto Ejemplo",
  "sku": "PROD-001",
  "price": 29.99,
  "stock": 10,
  "status": "active"
}
```

**Ejemplo completo con curl:**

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

**Respuesta exitosa (201):**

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

**Ejemplos de errores:**

**400 - Error de validación:**

```json
{
  "error": "El campo 'name' es requerido y debe ser un string no vacío"
}
```

**401 - API key faltante:**

```json
{
  "error": "API key requerida. Proporciona el header 'x-api-key'"
}
```

**409 - SKU duplicado:**

```json
{
  "error": "El SKU 'PROD-001' ya existe"
}
```

---

### 3. PATCH /products/:id/stock - Actualizar stock

**Headers requeridos:**

```
Content-Type: application/json
x-api-key: test-key
```

**Body JSON:**

```json
{
  "stock": 25
}
```

**Ejemplo completo con curl:**

```bash
curl -X PATCH http://localhost:3000/products/1/stock \
  -H "Content-Type: application/json" \
  -H "x-api-key: test-key" \
  -d '{
    "stock": 25
  }'
```

**Respuesta exitosa (200):**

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

**Ejemplos de errores:**

**400 - Stock inválido:**

```json
{
  "error": "El campo 'stock' debe ser un número mayor o igual a 0"
}
```

**404 - Producto no encontrado:**

```json
{
  "error": "Producto con ID '999' no encontrado"
}
```

---

### 4. POST /products/:id/reindex - Reindexar producto

**No requiere headers especiales**

**Ejemplo completo con curl:**

```bash
curl -X POST http://localhost:3000/products/1/reindex
```

**Respuesta exitosa (202):**

```json
{
  "message": "Reindexing started",
  "jobId": "job-1234567890-abc123"
}
```

**Ejemplo de error (404):**

```json
{
  "error": "Producto con ID '999' no encontrado"
}
```

---

## Ejemplos de Validaciones

### Ejemplo 1: Producto con todos los campos válidos

```json
{
  "name": "Laptop HP",
  "sku": "LAP-HP-001",
  "price": 899.99,
  "stock": 5,
  "status": "active"
}
```

### Ejemplo 2: Producto sin status (se usa "active" por defecto)

```json
{
  "name": "Mouse Inalámbrico",
  "sku": "MOU-001",
  "price": 15.5,
  "stock": 30
}
```

### Ejemplo 3: Producto inactivo

```json
{
  "name": "Producto Descontinuado",
  "sku": "DESC-001",
  "price": 0,
  "stock": 0,
  "status": "inactive"
}
```

---

## Ejemplos de Errores Comunes

### Error: name faltante

```json
{
  "sku": "PROD-001",
  "price": 10,
  "stock": 5
}
```

**Respuesta:**

```json
{
  "error": "El campo 'name' es requerido y debe ser un string no vacío"
}
```

### Error: price negativo

```json
{
  "name": "Producto",
  "sku": "PROD-001",
  "price": -10,
  "stock": 5
}
```

**Respuesta:**

```json
{
  "error": "El campo 'price' debe ser un número mayor o igual a 0"
}
```

### Error: stock no entero

```json
{
  "name": "Producto",
  "sku": "PROD-001",
  "price": 10,
  "stock": 5.5
}
```

**Respuesta:**

```json
{
  "error": "El campo 'stock' debe ser un número entero"
}
```

### Error: status inválido

```json
{
  "name": "Producto",
  "sku": "PROD-001",
  "price": 10,
  "stock": 5,
  "status": "pendiente"
}
```

**Respuesta:**

```json
{
  "error": "El campo 'status' debe ser 'active' o 'inactive'"
}
```

---

## Ejemplos con JavaScript/Fetch

### Crear producto

```javascript
const crearProducto = async () => {
  const response = await fetch('http://localhost:3000/products', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': 'test-key',
    },
    body: JSON.stringify({
      name: 'Producto Nuevo',
      sku: 'PROD-NEW-001',
      price: 49.99,
      stock: 20,
      status: 'active',
    }),
  });

  const data = await response.json();
  console.log(data);
};
```

### Actualizar stock

```javascript
const actualizarStock = async (productId, nuevoStock) => {
  const response = await fetch(
    `http://localhost:3000/products/${productId}/stock`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': 'test-key',
      },
      body: JSON.stringify({
        stock: nuevoStock,
      }),
    }
  );

  const data = await response.json();
  console.log(data);
};
```

### Listar productos

```javascript
const listarProductos = async () => {
  const response = await fetch('http://localhost:3000/products');
  const productos = await response.json();
  console.log(productos);
};
```

---

## Resumen de Headers Necesarios

| Endpoint                   | Método | Headers Requeridos                                        |
| -------------------------- | ------ | --------------------------------------------------------- |
| GET /products              | GET    | Ninguno                                                   |
| POST /products             | POST   | `Content-Type: application/json`<br>`x-api-key: test-key` |
| PATCH /products/:id/stock  | PATCH  | `Content-Type: application/json`<br>`x-api-key: test-key` |
| POST /products/:id/reindex | POST   | Ninguno                                                   |
