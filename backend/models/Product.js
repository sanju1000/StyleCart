const mongoose = require('mongoose');
require('./Brand');
require('./Category');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: mongoose.Schema.Types.ObjectId, ref: 'Brand' },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  description: String,
  image: String,
  price: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  gender: { type: String, enum: ['men', 'women', 'unisex'] },
  sizes: [String],
  colors: [String],
  styles: [String],
  occasions: [String],
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  stock: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

const Product = mongoose.model('Product', productSchema);
module.exports = Product;

