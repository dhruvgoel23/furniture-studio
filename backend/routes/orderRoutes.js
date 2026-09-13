const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/authMiddleware.js');
const { orderValidation, validate } = require('../middleware/validators');

router.post('/', protect, orderValidation, validate, orderController.createOrder);
router.get('/my', protect, orderController.getMyOrders);
router.get('/', protect, adminOnly, orderController.getAllOrders);
router.put('/:id/status', protect, adminOnly, orderController.updateOrderStatus);

module.exports = router;
