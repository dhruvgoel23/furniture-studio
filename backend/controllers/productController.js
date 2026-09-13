const Product = require('../models/Product');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

exports.getAllProducts = catchAsync(async (req, res, next) => {
  const { category } = req.query;
  const filter = category ? { category } : {};
  const products = await Product.find(filter);
  res.status(200).json(products);
});

exports.getProductById = catchAsync(async (req, res, next) => {
  const product = await Product.findById(req.params.id);
  if (!product) return next(new AppError('Product not found', 404));
  res.status(200).json(product);
});

exports.createProduct = catchAsync(async (req, res, next) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
});

exports.updateProduct = catchAsync(async (req, res, next) => {
  delete req.body._id;   
  delete req.body.id;
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
  returnDocument: 'after',
  runValidators: true
});
  if (!product) return next(new AppError('Product not found', 404));
  res.status(200).json(product);
});

exports.deleteProduct = catchAsync(async (req, res, next) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return next(new AppError('Product not found', 404));
  res.status(200).json({ message: 'Product deleted' });
});