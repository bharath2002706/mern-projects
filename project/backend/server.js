
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const orderRoutes = require('./routes/order');

const app = express();
const PORT = 5001;

mongoose.connect('mongodb+srv://vbharath:lTXmov0oYBjtBKmK@cluster0.trz6cyi.mongodb.net/?appName=Cluster0', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

mongoose.connection.once('open', () => {
  console.log('MongoDB connected');
});

app.use(cors());
app.use(express.json());
app.use('/api/orders', orderRoutes);

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
