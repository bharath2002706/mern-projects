const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(
  "mongodb+srv://vbharath:f8fMNMtRUFOOiJhK@cluster0.trz6cyi.mongodb.net/ecommerce?retryWrites=true&w=majority&appName=Cluster0",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }
);

// Product Schema
const productSchema = new mongoose.Schema({
  name: String,
  image: String,
  price: Number,
  category: String,
});

const Product = mongoose.model("Product", productSchema);
const sellerRoutes = require("./routes/sellerRoutes");
const loginRoutes = require("./routes/logins");
app.use("/api/logins", loginRoutes);



// ✅ Get products by category
app.get("/api/products/category/:category", async (req, res) => {
  try {
    const category = req.params.category;
    const products = await Product.find({ category: category.toLowerCase() });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Error fetching products" });
  }
});

// ✅ Get all products
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Error fetching all products" });
  }
});

// ✅ Add a product
app.post("/api/products", async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    const saved = await newProduct.save();
    res.status(201).json(saved);
  } catch (error) {
    console.error("Error saving product:", error);
    res.status(500).json({ message: "Failed to add product" });
  }
});

// ✅ Update a product by ID
app.put("/api/products/:id", async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updated) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(updated);
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ message: "Failed to update product" });
  }
});

// ✅ Delete a product by ID
app.delete("/api/products/:id", async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ message: "Failed to delete product" });
  }
});

app.use("/api/sellers", sellerRoutes);



// ✅ Server listening
app.listen(3001, () => console.log("Server running on http://localhost:3001"));
