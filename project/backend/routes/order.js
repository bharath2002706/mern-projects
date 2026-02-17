const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// POST /api/orders/checkout - Store order in DB
router.post('/checkout', async (req, res) => {
  try {
    const { items, subtotal, shipping, total } = req.body;
    const newOrder = new Order({ items, subtotal, shipping, total });
    await newOrder.save();
    res.status(201).json({ message: 'Order stored successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Checkout failed', error: err.message });
  }
});

// GET /api/orders - Fetch all orders
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch orders', error: err.message });
  }
});

// DELETE /api/orders/:id - Delete order by ID
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Order.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json({ message: 'Order deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete order', error: err.message });
  }
});

module.exports = router;
