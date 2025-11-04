const request = require('supertest');
const app = require('../src/index');

describe('Product API Tests', () => {
  describe('GET /products', () => {
    test('Debe retornar un array de productos', async () => {
      const response = await request(app)
        .get('/products')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
    });

    test('Los productos deben tener las propiedades requeridas', async () => {
      const response = await request(app)
        .get('/products')
        .expect(200);

      if (response.body.length > 0) {
        const product = response.body[0];
        expect(product).toHaveProperty('id');
        expect(product).toHaveProperty('name');
        expect(product).toHaveProperty('sku');
        expect(product).toHaveProperty('price');
        expect(product).toHaveProperty('stock');
        expect(product).toHaveProperty('status');
      }
    });
  });

  describe('POST /products', () => {
    test('Debe crear un producto con datos válidos', async () => {
      const newProduct = {
        name: "Producto Test",
        sku: "TEST-001",
        price: 10.99,
        stock: 20,
        status: "active"
      };

      const response = await request(app)
        .post('/products')
        .set('x-api-key', 'test-key')
        .send(newProduct)
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body.name).toBe(newProduct.name);
      expect(response.body.sku).toBe(newProduct.sku);
      expect(response.body.price).toBe(newProduct.price);
      expect(response.body.stock).toBe(newProduct.stock);
    });

    test('Debe retornar 401 sin API key', async () => {
      const newProduct = {
        name: "Producto Test",
        sku: "TEST-002",
        price: 10.99,
        stock: 20
      };

      const response = await request(app)
        .post('/products')
        .send(newProduct)
        .expect(401);

      expect(response.body).toHaveProperty('error');
    });

    test('Debe retornar 401 con API key inválida', async () => {
      const newProduct = {
        name: "Producto Test",
        sku: "TEST-003",
        price: 10.99,
        stock: 20
      };

      const response = await request(app)
        .post('/products')
        .set('x-api-key', 'invalid-key')
        .send(newProduct)
        .expect(401);

      expect(response.body).toHaveProperty('error');
    });

    test('Debe retornar 400 si falta name', async () => {
      const invalidProduct = {
        sku: "TEST-004",
        price: 10.99,
        stock: 20
      };

      const response = await request(app)
        .post('/products')
        .set('x-api-key', 'test-key')
        .send(invalidProduct)
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });

    test('Debe retornar 400 si price es negativo', async () => {
      const invalidProduct = {
        name: "Producto Test",
        sku: "TEST-005",
        price: -10,
        stock: 20
      };

      const response = await request(app)
        .post('/products')
        .set('x-api-key', 'test-key')
        .send(invalidProduct)
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });

    test('Debe retornar 400 si stock no es entero', async () => {
      const invalidProduct = {
        name: "Producto Test",
        sku: "TEST-006",
        price: 10.99,
        stock: 20.5
      };

      const response = await request(app)
        .post('/products')
        .set('x-api-key', 'test-key')
        .send(invalidProduct)
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });

    test('Debe retornar 409 si SKU ya existe', async () => {
      const duplicateProduct = {
        name: "Producto Duplicado",
        sku: "TAZ-001", // SKU que ya existe en datos iniciales
        price: 10.99,
        stock: 20
      };

      const response = await request(app)
        .post('/products')
        .set('x-api-key', 'test-key')
        .send(duplicateProduct)
        .expect(409);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toContain('ya existe');
    });
  });

  describe('PATCH /products/:id/stock', () => {
    test('Debe actualizar el stock de un producto existente', async () => {
      const response = await request(app)
        .patch('/products/1/stock')
        .set('x-api-key', 'test-key')
        .send({ stock: 100 })
        .expect(200);

      expect(response.body).toHaveProperty('id', '1');
      expect(response.body).toHaveProperty('stock', 100);
    });

    test('Debe retornar 404 si el producto no existe', async () => {
      const response = await request(app)
        .patch('/products/999/stock')
        .set('x-api-key', 'test-key')
        .send({ stock: 100 })
        .expect(404);

      expect(response.body).toHaveProperty('error');
    });

    test('Debe retornar 401 sin API key', async () => {
      const response = await request(app)
        .patch('/products/1/stock')
        .send({ stock: 100 })
        .expect(401);

      expect(response.body).toHaveProperty('error');
    });

    test('Debe retornar 400 si stock es negativo', async () => {
      const response = await request(app)
        .patch('/products/1/stock')
        .set('x-api-key', 'test-key')
        .send({ stock: -10 })
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });
  });

  describe('POST /products/:id/reindex', () => {
    test('Debe retornar 202 Accepted con jobId', async () => {
      const response = await request(app)
        .post('/products/1/reindex')
        .expect(202);

      expect(response.body).toHaveProperty('message', 'Reindexing started');
      expect(response.body).toHaveProperty('jobId');
    });

    test('Debe retornar 404 si el producto no existe', async () => {
      const response = await request(app)
        .post('/products/999/reindex')
        .expect(404);

      expect(response.body).toHaveProperty('error');
    });
  });
});

