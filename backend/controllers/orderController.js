const Order = require('../models/Order');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');
const Product = require('../models/Product'); 

exports.createOrder = catchAsync(async (req, res, next) => {
  const { items, total, shippingAddress, paymentMethod } = req.body;
  if (!items || !items.length) return next(new AppError('Order must contain at least one item', 400));

  for (const item of items) {
    const product = await Product.findById(item.product);
    if (!product) return next(new AppError(`Product not found: ${item.name}`, 404));
    if (product.stock < item.quantity) {
      return next(new AppError(`Not enough stock for ${product.name}. Only ${product.stock} left.`, 400));
    }
  }

  const order = await Order.create({
    user: req.user._id,
    items,
    total,
    shippingAddress,
    paymentMethod: paymentMethod || 'COD',
    paymentStatus: paymentMethod === 'Card' ? 'Paid' : 'Unpaid'   
  });
  
  for (const item of items) {
    await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
  }

  res.status(201).json(order);
});

exports.getMyOrders = catchAsync(async (req, res, next) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.status(200).json(orders);
});

exports.getAllOrders = catchAsync(async (req, res, next) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.status(200).json(orders);
});

exports.updateOrderStatus = catchAsync(async (req, res, next) => {
  const { status } = req.body;
  const order = await Order.findByIdAndUpdate(req.params.id, { status }, { returnDocument: 'after', runValidators: true });
  if (!order) return next(new AppError('Order not found', 404));
  res.status(200).json(order);
});
