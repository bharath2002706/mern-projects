const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const app = express();

dotenv.config();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/products', require('./backend/routes/productRoutes'));
app.use('/api/auth', require('./backend/routes/authRoutes'));
app.use('/api/orders', require('./backend/routes/orderRoutes'));
app.use('/api/payment', require('./backend/routes/paymentRoutes'));

// Root
app.get('/', (req, res) => {
  res.send('✅ E-Commerce API is running');
});

// MongoDB Connection
(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://vbharath:lTXmov0oYBjtBKmK@cluster0.trz6cyi.mongodb.net/?appName=Cluster0');
    console.log("✅ MongoDB connected");

    app.listen(3001, () => {
      console.log("✅ Server started on http://localhost:3001");
    });
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
  }
})();
