const {
  getAllProducts,
  getProductById,
  getProductBySku,
  createProduct,
  updateProductStock,
} = require('../data/products');

/**
 * Valida los datos de creación de producto
 * @param {Object} data - Datos a validar
 * @returns {Object|null} Error object o null si es válido
 */
function validateProductData(data) {
  const errors = [];

  // Validar name
  if (!data.name || typeof data.name !== 'string' || data.name.trim() === '') {
    errors.push("El campo 'name' es requerido y debe ser un string no vacío");
  }

  // Validar sku
  if (!data.sku || typeof data.sku !== 'string' || data.sku.trim() === '') {
    errors.push("El campo 'sku' es requerido y debe ser un string no vacío");
  }

  // Validar price
  if (data.price === undefined || data.price === null) {
    errors.push("El campo 'price' es requerido");
  } else if (
    typeof data.price !== 'number' ||
    Number.isNaN(data.price) ||
    data.price < 0
  ) {
    errors.push("El campo 'price' debe ser un número mayor o igual a 0");
  }

  // Validar stock
  if (data.stock === undefined || data.stock === null) {
    errors.push("El campo 'stock' es requerido");
  } else if (
    typeof data.stock !== 'number' ||
    Number.isNaN(data.stock) ||
    data.stock < 0
  ) {
    errors.push("El campo 'stock' debe ser un número mayor o igual a 0");
  } else if (!Number.isInteger(data.stock)) {
    errors.push("El campo 'stock' debe ser un número entero");
  }

  // Validar status (opcional)
  if (data.status !== undefined && data.status !== null) {
    if (data.status !== 'active' && data.status !== 'inactive') {
      errors.push("El campo 'status' debe ser 'active' o 'inactive'");
    }
  }

  if (errors.length > 0) {
    return {
      message: errors.join('; '),
    };
  }

  return null;
}

/**
 * Valida los datos de actualización de stock
 * @param {Object} data - Datos a validar
 * @returns {Object|null} Error object o null si es válido
 */
function validateStockData(data) {
  const errors = [];

  if (data.stock === undefined || data.stock === null) {
    errors.push("El campo 'stock' es requerido");
  } else if (
    typeof data.stock !== 'number' ||
    Number.isNaN(data.stock) ||
    data.stock < 0
  ) {
    errors.push("El campo 'stock' debe ser un número mayor o igual a 0");
  } else if (!Number.isInteger(data.stock)) {
    errors.push("El campo 'stock' debe ser un número entero");
  }

  if (errors.length > 0) {
    return {
      message: errors.join('; '),
    };
  }

  return null;
}

/**
 * GET /products
 * Retorna lista de todos los productos
 */
async function getProducts(req, res, next) {
  try {
    const products = getAllProducts();
    res.json(products);
  } catch (error) {
    next(error);
  }
}

/**
 * POST /products
 * Crea un nuevo producto
 */
async function createProductHandler(req, res, next) {
  try {
    const productData = req.body;

    // Validar datos
    const validationError = validateProductData(productData);
    if (validationError) {
      return res.status(400).json({
        error: validationError.message,
      });
    }

    // Verificar si el SKU ya existe
    const existingProduct = getProductBySku(productData.sku);
    if (existingProduct) {
      return res.status(409).json({
        error: `El SKU '${productData.sku}' ya existe`,
      });
    }

    // Crear producto
    const newProduct = createProduct({
      name: productData.name.trim(),
      sku: productData.sku.trim(),
      price: productData.price,
      stock: productData.stock,
      status: productData.status || 'active',
    });

    res.status(201).json(newProduct);
  } catch (error) {
    next(error);
  }
}

/**
 * PATCH /products/:id/stock
 * Actualiza solo el stock de un producto
 */
async function updateStock(req, res, next) {
  try {
    const { id } = req.params;
    const { stock } = req.body;

    // Validar stock
    const validationError = validateStockData({ stock });
    if (validationError) {
      return res.status(400).json({
        error: validationError.message,
      });
    }

    // Verificar que el producto exista
    const product = getProductById(id);
    if (!product) {
      return res.status(404).json({
        error: `Producto con ID '${id}' no encontrado`,
      });
    }

    // Actualizar stock
    const updatedProduct = updateProductStock(id, stock);
    res.json(updatedProduct);
  } catch (error) {
    next(error);
  }
}

/**
 * POST /products/:id/reindex
 * Simula trabajo asíncrono de indexación
 */
async function reindexProduct(req, res, next) {
  try {
    const { id } = req.params;

    // Verificar que el producto exista
    const product = getProductById(id);
    if (!product) {
      return res.status(404).json({
        error: `Producto con ID '${id}' no encontrado`,
      });
    }

    // Generar jobId único
    const jobId = `job-${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 11)}`;

    // Responder inmediatamente con 202 Accepted
    res.status(202).json({
      message: 'Reindexing started',
      jobId: jobId,
    });

    // Simular proceso asíncrono en background (2-3 segundos)
    const delay = 2000 + Math.random() * 1000; // Entre 2 y 3 segundos
    setTimeout(() => {
      console.log(`Reindex completed for product ${id}`);
    }, delay);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getProducts,
  createProductHandler,
  updateStock,
  reindexProduct,
};
