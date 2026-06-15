const express = require('express');
const Order = require('../models/Order');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.post('/', protect, async (req, res) => {
  try {
    const { customerName, phoneNumber, garments, notes } = req.body;
    if (!customerName || !phoneNumber || !garments || garments.length === 0)
      return res.status(400).json({ message: 'customerName, phoneNumber, and garments are required' });
    const totalAmount = garments.reduce((sum, g) => sum + (g.pricePerItem * g.quantity), 0);
    const garmentItems = garments.map(g => ({ ...g, subtotal: g.pricePerItem * g.quantity }));
    const order = await Order.create({ customerName, phoneNumber, garments: garmentItems, totalAmount, notes });
    res.status(201).json({ success: true, order });
  } catch (err) { res.status(400).json({ message: err.message }); }
});

router.get('/', protect, async (req, res) => {
  try {
    const { status, search, garmentType, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (search) filter.$or = [{ customerName: { $regex: search, $options: 'i' } }, { phoneNumber: { $regex: search, $options: 'i' } }, { orderId: { $regex: search, $options: 'i' } }];
    if (garmentType) filter['garments.name'] = { $regex: garmentType, $options: 'i' };
    const total = await Order.countDocuments(filter);
    const orders = await Order.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit));
    res.json({ success: true, total, page: Number(page), orders });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findOne({ $or: [{ _id: req.params.id.match(/^[a-f\d]{24}$/i) ? req.params.id : null }, { orderId: req.params.id }] });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json({ success: true, order });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.patch('/:id/status', protect, async (req, res) => {
  try {
    const { status, note } = req.body;
    const validStatuses = ['RECEIVED','PROCESSING','READY','DELIVERED'];
    if (!validStatuses.includes(status)) return res.status(400).json({ message: `Status must be one of: ${validStatuses.join(', ')}` });
    const order = await Order.findOneAndUpdate(
      { $or: [{ _id: req.params.id.match(/^[a-f\d]{24}$/i) ? req.params.id : null }, { orderId: req.params.id }] },
      { status, $push: { statusHistory: { status, note } } },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json({ success: true, order });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json({ success: true, message: 'Order deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
