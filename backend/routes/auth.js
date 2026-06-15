const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Garment = require('../models/Garment');
const router = express.Router();

const seedData = async () => {
  const exists = await User.findOne({ username: 'admin' });
  if (!exists) { await User.create({ username: 'admin', password: 'admin123', role: 'admin' }); console.log('✅ Default admin created: admin / admin123'); }
  const garmentCount = await Garment.countDocuments();
  if (garmentCount === 0) {
    await Garment.insertMany([
      { name:'Shirt', price:50, icon:'👔' }, { name:'Pants', price:60, icon:'👖' },
      { name:'Saree', price:120, icon:'🥻' }, { name:'Jacket', price:150, icon:'🧥' },
      { name:'Suit', price:200, icon:'🤵' }, { name:'Kurta', price:80, icon:'👘' },
      { name:'Dress', price:100, icon:'👗' }, { name:'Bedsheet', price:90, icon:'🛏️' },
      { name:'Blanket', price:130, icon:'🧣' }, { name:'Curtain', price:110, icon:'🪟' }
    ]);
    console.log('✅ Default garments seeded');
  }
};
seedData();

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'Username and password required' });
    const user = await User.findOne({ username });
    if (!user || !(await user.comparePassword(password))) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id, username: user.username, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { username: user.username, role: user.role } });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/register', async (req, res) => {
  try {
    const { username, password, role } = req.body;
    const user = await User.create({ username, password, role });
    res.status(201).json({ message: 'User created', username: user.username });
  } catch (err) { res.status(400).json({ message: err.message }); }
});

module.exports = router;
