// Datos iniciales de productos
let products = [
  {
    id: '1',
    name: 'Taza Cerámica',
    sku: 'TAZ-001',
    price: 9.99,
    stock: 50,
    status: 'active',
  },
  {
    id: '2',
    name: 'Camisa Negra',
    sku: 'CAM-NEG-002',
    price: 19.99,
    stock: 15,
    status: 'active',
  },
  {
    id: '3',
    name: 'Cuaderno A5',
    sku: 'CUE-A5-003',
    price: 4.5,
    stock: 0,
    status: 'inactive',
  },
];

// Contador para generar IDs únicos
let nextId = 4;

/**
 * Obtiene todos los productos
 * @returns {Array} Array de productos
 */
function getAllProducts() {
  return products;
}

/**
 * Obtiene un producto por ID
 * @param {string} id - ID del producto
 * @returns {Object|null} Producto encontrado o null
 */
function getProductById(id) {
  return products.find(p => p.id === id) || null;
}

/**
 * Busca un producto por SKU
 * @param {string} sku - SKU del producto
 * @returns {Object|null} Producto encontrado o null
 */
function getProductBySku(sku) {
  return products.find(p => p.sku === sku) || null;
}

/**
 * Crea un nuevo producto
 * @param {Object} productData - Datos del producto
 * @returns {Object} Producto creado
 */
function createProduct(productData) {
  const newProduct = {
    id: String(nextId++),
    ...productData,
    status: productData.status || 'active',
  };
  products.push(newProduct);
  return newProduct;
}

/**
 * Actualiza el stock de un producto
 * @param {string} id - ID del producto
 * @param {number} stock - Nuevo stock
 * @returns {Object|null} Producto actualizado o null
 */
function updateProductStock(id, stock) {
  const product = getProductById(id);
  if (product) {
    product.stock = stock;
    return product;
  }
  return null;
}

module.exports = {
  getAllProducts,
  getProductById,
  getProductBySku,
  createProduct,
  updateProductStock,
};
