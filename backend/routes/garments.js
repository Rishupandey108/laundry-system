const express = require('express');
const Garment = require('../models/Garment');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.get('/', protect, async (req, res) => {
  try { const garments = await Garment.find({ isActive: true }).sort({ name: 1 }); res.json({ success: true, garments }); }
  catch (err) { res.status(500).json({ message: err.message }); }
});
router.post('/', protect, async (req, res) => {
  try { const garment = await Garment.create(req.body); res.status(201).json({ success: true, garment }); }
  catch (err) { res.status(400).json({ message: err.message }); }
});
router.put('/:id', protect, async (req, res) => {
  try { const garment = await Garment.findByIdAndUpdate(req.params.id, req.body, { new: true }); if (!garment) return res.status(404).json({ message: 'Not found' }); res.json({ success: true, garment }); }
  catch (err) { res.status(400).json({ message: err.message }); }
});
router.delete('/:id', protect, async (req, res) => {
  try { await Garment.findByIdAndUpdate(req.params.id, { isActive: false }); res.json({ success: true, message: 'Garment deactivated' }); }
  catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
