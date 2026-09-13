const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Product name is required'], trim: true },
  category: {
    type: String,
    required: true,
    enum: ['Seating', 'Tables', 'Storage', 'Lighting']
  },
  price: { type: Number, required: [true, 'Price is required'], min: 0 },
  description: { type: String, trim: true, default: '' },
  image: { type: String, required: [true, 'Image is required'] },
  material: { type: String, trim: true, default: '' },
  color: { type: String, trim: true, default: '' },
  stock: { type: Number, default: 10, min: 0 },
  rating: { type: Number, default: 4.5, min: 0, max: 5 },
  tag: { type: String, trim: true, default: '' },
  featured: { type: Boolean, default: false },
  newArrival: { type: Boolean, default: false },
  bestseller: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
