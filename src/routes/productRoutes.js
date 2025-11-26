const express = require('express');
const router = express.Router();
const productController = require('../handlers/productHandler');

router.post('/', productController.createProduct);
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);
router.put('/:id', productController.updateProduct);
router.patch('/:id/inventory', productController.updateInventory);
router.delete('/:id', productController.deleteProduct);

module.exports = router;
