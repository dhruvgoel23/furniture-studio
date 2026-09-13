const User = require('../models/User');
const catchAsync = require('../utils/catchAsync');

// GET /api/v1/wishlist
exports.getWishlist = catchAsync(async (req, res, next) => {
  const user = await User.findById(req.user._id).populate('wishlist');
  res.status(200).json(user.wishlist);
});

// POST /api/v1/wishlist/:productId  (toggle add/remove)
exports.toggleWishlist = catchAsync(async (req, res, next) => {
  const user = await User.findById(req.user._id);
  const productId = req.params.productId;
  const exists = user.wishlist.some((id) => id.toString() === productId);

  if (exists) {
    user.wishlist = user.wishlist.filter((id) => id.toString() !== productId);
  } else {
    user.wishlist.push(productId);
  }
  await user.save();
  res.status(200).json(user.wishlist);
});