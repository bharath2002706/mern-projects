import React, { useState, useEffect } from "react";
import axios from "axios";
import "./styles.css";

// Category list
const categories = [
  { name: "Mobiles", path: "mobiles" },
  { name: "Laptops", path: "laptops" },
  { name: "Fashion", path: "fashion" },
  { name: "Home", path: "home" },
  { name: "Books", path: "books" },
  { name: "Appliances", path: "appliances" },
  { name: "Beauty & Personal Care", path: "beauty" },
  { name: "Toys & Baby Products", path: "toys" },
  { name: "Furniture", path: "furniture" },
  { name: "Grocery", path: "grocery" },
  { name: "Sports & Fitness", path: "sports" },
  { name: "Automotive", path: "automotive" },
  { name: "Travel Accessories", path: "travel" },
  { name: "Stationery", path: "stationery" },
  { name: "Pet Supplies", path: "pets" },
];

function AddProductForm() {
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    price: "",
    category: "",
    stock: "",
    rating: "",
    description: "",
  });
  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");

  // Fetch products
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/products/");
      setProducts(res.data);
    } catch (err) {
      console.error("Fetch Error:", err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, image, price, category, stock, rating, description } = formData;
    if (!name || !image || !price || !category || !stock || !rating || !description) {
      setMessage("❗ All fields are required.");
      return;
    }

    try {
      const payload = {
        ...formData,
        price: parseFloat(price),
        stock: parseInt(stock),
        rating: parseFloat(rating),
      };

      let res;
      if (editId) {
        res = await axios.put(`http://localhost:3001/api/products/${editId}`, payload);
        setMessage("✅ Product updated!");
      } else {
        res = await axios.post("http://localhost:3001/api/products/", payload);
        setMessage("✅ Product added!");
      }

      if (res.status === 200 || res.status === 201) {
        fetchProducts();
        setFormData({
          name: "",
          image: "",
          price: "",
          category: "",
          stock: "",
          rating: "",
          description: "",
        });
        setEditId(null);
      }
    } catch (err) {
      console.error("Error:", err);
      setMessage("⚠️ Server error!");
    }
  };

  const handleEdit = (product) => {
    setFormData(product);
    setEditId(product._id);
    setMessage("Editing product...");
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/api/products/${id}`);
      setMessage("🗑️ Product deleted.");
      fetchProducts();
    } catch (err) {
      console.error("Delete Error:", err);
      setMessage("Failed to delete product.");
    }
  };

  return (
    <div className="add-product-container">
      <h2>{editId ? "Edit Product" : "Add Product"}</h2>
      {message && <p className="add-product-message">{message}</p>}

      <form className="add-product-form" onSubmit={handleSubmit}>
        <input name="name" placeholder="Product Name" value={formData.name} onChange={handleChange} />
        <input name="image" placeholder="Image URL" value={formData.image} onChange={handleChange} />
        {formData.image && (
          <img src={formData.image} alt="Preview" style={{ maxHeight: "150px", marginBottom: "10px" }} />
        )}
        <input type="number" name="price" placeholder="Price (₹)" value={formData.price} onChange={handleChange} />
        <select name="category" value={formData.category} onChange={handleChange}>
          <option value="">-- Select Category --</option>
          {categories.map((cat) => (
            <option key={cat.path} value={cat.path}>
              {cat.name}
            </option>
          ))}
        </select>
        <input type="number" name="stock" placeholder="Stock" value={formData.stock} onChange={handleChange} />
        <input
          type="number"
          name="rating"
          placeholder="Rating (0-5)"
          step="0.1"
          value={formData.rating}
          onChange={handleChange}
        />
        <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} />
        <button type="submit">{editId ? "Update" : "Add"} Product</button>
      </form>

      {/* Product List */}
      <h3 style={{ marginTop: "2rem" }}>🛒 Product List</h3>
      <div className="product-list-admin">
        {products.map((prod) => (
          <div key={prod._id} className="product-card-admin">
            <img src={prod.image} alt={prod.name} />
            <div>
              <h4>{prod.name}</h4>
              <p>₹{prod.price}</p>
              <p>{prod.category}</p>
              <button onClick={() => handleEdit(prod)} className="edit-btn">Edit</button>
              <button onClick={() => handleDelete(prod._id)} className="delete-btn">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AddProductForm;
