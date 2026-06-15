const mongoose = require('mongoose');
const garmentSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  price: { type: Number, required: true },
  icon: { type: String, default: '👕' },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });
module.exports = mongoose.model('Garment', garmentSchema);
