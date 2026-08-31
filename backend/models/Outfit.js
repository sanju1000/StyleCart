const mongoose = require('mongoose');
require('./User');
require('./Product');

const outfitSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  occasion: String,
  style: String,
  budget: Number,
  products: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
  recommendation: { type: Object },
  name: { type: String, default: 'My Outfit' },
  createdAt: { type: Date, default: Date.now }
});

const Outfit = mongoose.model('Outfit', outfitSchema);
module.exports = Outfit;

