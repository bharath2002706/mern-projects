const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// POST /api/orders - Store an order
router.post('/', async (req, res) => {
  try {
    const { items, totalAmount } = req.body;
    const order = new Order({ items, totalAmount });
    const saved = await order.save();
    res.status(201).json({ message: 'Order stored successfully', order: saved });
  } catch (err) {
    res.status(500).json({ message: 'Failed to store order', error: err.message });
  }
});

// GET /api/orders - Fetch all orders
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ orderedAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch orders', error: err.message });
  }
});

module.exports = router;
