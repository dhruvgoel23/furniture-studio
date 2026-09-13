const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { protect, adminOnly } = require('../middleware/authMiddleware.js');
const { productValidation, validate } = require('../middleware/validators');

router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);
router.post('/', protect, adminOnly, productValidation, validate, productController.createProduct);
router.put('/:id', protect, adminOnly, productValidation, validate, productController.updateProduct);
router.delete('/:id', protect, adminOnly, productController.deleteProduct);

module.exports = router;