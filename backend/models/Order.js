const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 }
}, { _id: false });

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: { type: [orderItemSchema], required: true },
  total: { type: Number, required: true, min: 0 },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'],
    default: 'Pending'
  },
  shippingAddress: {
    name: { type: String, required: true },
    email: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, default: '' },
    postcode: { type: String, default: '' }
  },
  paymentMethod: { 
    type: String, enum: ['COD', 'Card'],
     default: 'COD' 
    },
   paymentStatus: { 
    type: String, enum: ['Unpaid', 'Paid'], 
    default: 'Unpaid' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
