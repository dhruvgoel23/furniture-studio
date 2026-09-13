const express = require('express');
const router = express.Router();
const wishlistController = require('../controllers/wishlistController');
const { protect } = require('../middleware/authMiddleware.js');

router.get('/', protect, wishlistController.getWishlist);
router.post('/:productId', protect, wishlistController.toggleWishlist);

module.exports = router;