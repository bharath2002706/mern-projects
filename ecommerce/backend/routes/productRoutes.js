const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Order = require('../models/Order'); // Import Order model

// ------------------ PRODUCT ROUTES ------------------

// GET /api/products - fetch all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch products', error: err.message });
  }
});

// POST /api/products - add a new product
router.post('/', async (req, res) => {
  try {
    const { name, price, image, description, category } = req.body;
    const newProduct = new Product({ name, price, image, description, category });
    const saved = await newProduct.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: 'Failed to add product', error: err.message });
  }
});

// PUT /api/products/:id - update a product by ID
router.put('/:id', async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: 'Failed to update product', error: err.message });
  }
});

// DELETE /api/products/:id - delete a product by ID
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(400).json({ message: 'Failed to delete product', error: err.message });
  }
});

// ------------------ ORDER ROUTES (optional) ------------------

// POST /api/products/orders - store an order
router.post('/orders', async (req, res) => {
  try {
    const { items, totalAmount } = req.body;
    const order = new Order({ items, totalAmount });
    const saved = await order.save();
    res.status(201).json({ message: 'Order stored successfully', order: saved });
  } catch (err) {
    res.status(500).json({ message: 'Failed to store order', error: err.message });
  }
});

// GET /api/products/orders - view all orders
router.get('/orders', async (req, res) => {
  try {
    const orders = await Order.find().sort({ orderedAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch orders', error: err.message });
  }
});

module.exports = router;
