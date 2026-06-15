const express = require('express');
const Order = require('../models/Order');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.get('/', protect, async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const revenueResult = await Order.aggregate([{ $group: { _id: null, total: { $sum: '$totalAmount' } } }]);
    const totalRevenue = revenueResult[0]?.total || 0;
    const statusCounts = await Order.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
    const ordersPerStatus = { RECEIVED: 0, PROCESSING: 0, READY: 0, DELIVERED: 0 };
    statusCounts.forEach(s => { ordersPerStatus[s._id] = s.count; });
    const sevenDaysAgo = new Date(); sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const dailyRevenue = await Order.aggregate([
      { $match: { createdAt: { $gte: sevenDaysAgo } } },
      { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, revenue: { $sum: '$totalAmount' }, orders: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);
    const topGarments = await Order.aggregate([
      { $unwind: '$garments' },
      { $group: { _id: '$garments.name', totalQty: { $sum: '$garments.quantity' }, revenue: { $sum: '$garments.subtotal' } } },
      { $sort: { totalQty: -1 } }, { $limit: 5 }
    ]);
    const recentOrders = await Order.find().sort({ createdAt: -1 }).limit(5);
    res.json({ success: true, stats: { totalOrders, totalRevenue, ordersPerStatus, dailyRevenue, topGarments, recentOrders } });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
