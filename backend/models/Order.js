const mongoose = require('mongoose');

const garmentItemSchema = new mongoose.Schema({
  garmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Garment' },
  name: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  pricePerItem: { type: Number, required: true },
  subtotal: { type: Number, required: true }
});

const orderSchema = new mongoose.Schema({
  orderId: { type: String, unique: true },
  customerName: { type: String, required: true, trim: true },
  phoneNumber: { type: String, required: true, trim: true },
  garments: { type: [garmentItemSchema], validate: { validator: v => v.length > 0, message: 'At least one garment required' } },
  totalAmount: { type: Number, required: true },
  status: { type: String, enum: ['RECEIVED','PROCESSING','READY','DELIVERED'], default: 'RECEIVED' },
  statusHistory: [{ status: String, updatedAt: { type: Date, default: Date.now }, note: String }],
  estimatedDelivery: { type: Date },
  notes: { type: String, trim: true }
}, { timestamps: true });

orderSchema.pre('save', async function(next) {
  if (!this.orderId) {
    const count = await mongoose.model('Order').countDocuments();
    this.orderId = `LD-${String(count + 1).padStart(4, '0')}`;
  }
  if (!this.estimatedDelivery) {
    const d = new Date(); d.setDate(d.getDate() + 3); this.estimatedDelivery = d;
  }
  if (this.statusHistory.length === 0) this.statusHistory.push({ status: 'RECEIVED' });
  next();
});

module.exports = mongoose.model('Order', orderSchema);
