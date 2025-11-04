const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/auth');
const {
  getProducts,
  createProductHandler,
  updateStock,
  reindexProduct,
} = require('../controllers/productController');

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Obtiene la lista completa de productos
 *     tags: [Products]
 *     description: Retorna un array con todos los productos disponibles. No requiere autenticación.
 *     responses:
 *       200:
 *         description: Lista de productos obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 *             example:
 *               - id: "1"
 *                 name: "Taza Cerámica"
 *                 sku: "TAZ-001"
 *                 price: 9.99
 *                 stock: 50
 *                 status: "active"
 *               - id: "2"
 *                 name: "Camisa Negra"
 *                 sku: "CAM-NEG-002"
 *                 price: 19.99
 *                 stock: 15
 *                 status: "active"
 */
router.get('/', getProducts);

/**
 * @swagger
 * /products:
 *   post:
 *     summary: Crea un nuevo producto
 *     tags: [Products]
 *     description: Crea un nuevo producto con validaciones. Requiere autenticación mediante API key.
 *     security:
 *       - ApiKeyAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductCreate'
 *           example:
 *             name: "Producto Ejemplo"
 *             sku: "PROD-001"
 *             price: 29.99
 *             stock: 10
 *             status: "active"
 *     responses:
 *       201:
 *         description: Producto creado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       409:
 *         $ref: '#/components/responses/Conflict'
 */
router.post('/', authMiddleware, createProductHandler);

/**
 * @swagger
 * /products/{id}/stock:
 *   patch:
 *     summary: Actualiza el stock de un producto
 *     tags: [Products]
 *     description: Actualiza únicamente la cantidad en stock de un producto existente. Requiere autenticación.
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del producto a actualizar
 *         example: "1"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/StockUpdate'
 *           example:
 *             stock: 25
 *     responses:
 *       200:
 *         description: Stock actualizado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.patch('/:id/stock', authMiddleware, updateStock);

/**
 * @swagger
 * /products/{id}/reindex:
 *   post:
 *     summary: Inicia reindexación asíncrona de un producto
 *     tags: [Products]
 *     description: Inicia un proceso asíncrono de reindexación que se ejecuta en background durante 2-3 segundos. No requiere autenticación.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del producto a reindexar
 *         example: "1"
 *     responses:
 *       202:
 *         description: Proceso de reindexación iniciado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ReindexResponse'
 *             example:
 *               message: "Reindexing started"
 *               jobId: "job-1234567890-abc123"
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
router.post('/:id/reindex', reindexProduct);

module.exports = router;
