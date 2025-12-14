const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  operator: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true, enum: ['data', 'talktime', 'combo', 'unlimited'] }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);