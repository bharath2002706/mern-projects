import React, { useEffect, useState } from "react";
import axios from "axios";

const SellerDashboard = () => {
  const [product, setProduct] = useState({ name: "", image: "", price: "", category: "" });
  const [products, setProducts] = useState([]);
  const [editingProductId, setEditingProductId] = useState(null);
  const [loading, setLoading] = useState(true);
  const sellerName = localStorage.getItem("sellerName") || "Seller";

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      try {
        const res = await axios.get(`http://localhost:3001/api/products?seller=${sellerName}`);
        // Ensure products is always an array
        const arr = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data.products)
          ? res.data.products
          : [];
        setProducts(arr);
      } catch (err) {
        console.error(err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, [sellerName]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setProduct({ name: "", image: "", price: "", category: "" });
    setEditingProductId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProductId) {
        if (!window.confirm("Save changes to this product?")) return;
        await axios.put(
          `http://localhost:3001/api/products/${editingProductId}`,
          { ...product, seller: sellerName }
        );
      } else {
        await axios.post(
          "http://localhost:3001/api/products",
          { ...product, seller: sellerName }
        );
      }
      alert("Product saved successfully!");
      resetForm();
      const res = await axios.get(`http://localhost:3001/api/products?seller=${sellerName}`);
      const arr = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data.products)
        ? res.data.products
        : [];
      setProducts(arr);
    } catch (err) {
      console.error(err);
      alert("Error saving product");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.delete(`http://localhost:3001/api/products/${id}`);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err);
      alert("Error deleting product");
    }
  };

  const handleEdit = (p) => {
    setEditingProductId(p._id);
    setProduct(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.headerTitle}>Hello, {sellerName}!</h1>
        <p style={styles.headerSubtitle}>Manage your products confidently</p>
      </header>

      <section style={styles.formSection}>
        <h2>{editingProductId ? "✏️ Edit Product" : "📦 Add New Product"}</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          {["name", "image", "price", "category"].map((field) => (
            <input
              key={field}
              name={field}
              type={field === "price" ? "number" : "text"}
              value={product[field]}
              onChange={handleChange}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              required
              style={styles.input}
            />
          ))}
          <button type="submit" style={styles.primaryBtn}>
            {editingProductId ? "Update Product" : "Upload Product"}
          </button>
        </form>
      </section>

      <section style={styles.productsSection}>
        <h3 style={styles.heading}>🛍️ Your Products</h3>
        {loading ? (
          <p>Loading products...</p>
        ) : products.length ? (
          <div style={styles.grid}>
            {products.map((prod) => (
              <div key={prod._id} style={styles.card}>
                <img src={prod.image} alt={prod.name} style={styles.cardImage} />
                <div style={styles.cardContent}>
                  <h4 style={styles.cardTitle}>{prod.name}</h4>
                  <p style={styles.cardPrice}>₹{prod.price}</p>
                  <p style={styles.cardCategory}>{prod.category}</p>
                </div>
                <div style={styles.cardActions}>
                  <button style={styles.editBtn} onClick={() => handleEdit(prod)}>
                    Edit
                  </button>
                  <button style={styles.deleteBtn} onClick={() => handleDelete(prod._id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No products uploaded yet!</p>
        )}
      </section>
    </div>
  );
};

// Styles object (same as yours)
const styles = {
  container: {
    maxWidth: 900,
    margin: "auto",
    padding: "2rem",
    fontFamily: "'Segoe UI', sans-serif",
    "--primary": "#2874f0",
    "--accent": "#ffa500",
    "--danger": "#dc3545",
    "--shadow": "rgba(0,0,0,0.1)",
  },
  header: {
    backgroundColor: "var(--primary)",
    color: "#fff",
    padding: "2rem",
    borderRadius: "10px",
    marginBottom: "2rem",
    textAlign: "center",
  },
  headerTitle: { fontSize: "2.5rem", margin: 0 },
  headerSubtitle: { fontSize: "1.2rem", marginTop: ".5rem", fontStyle: "italic" },
  formSection: {
    backgroundColor: "#fff",
    padding: "1.5rem",
    borderRadius: "10px",
    marginBottom: "2rem",
    boxShadow: "0 2px 8px var(--shadow)",
  },
  form: { display: "flex", flexDirection: "column", gap: "1rem" },
  input: {
    padding: "0.8rem",
    fontSize: "1rem",
    border: "1px solid #ccc",
    borderRadius: "6px",
  },
  primaryBtn: {
    backgroundColor: "var(--primary)",
    color: "#fff",
    padding: "0.9rem",
    fontSize: "1rem",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  productsSection: {},
  heading: { fontSize: "1.5rem", margin: "1rem 0" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px,1fr))",
    gap: "1.5rem",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "10px",
    boxShadow: "0 2px 8px var(--shadow)",
    display: "flex",
    flexDirection: "column",
    transition: "transform .2s ease",
  },
  cardImage: { width: "100%", height: 160, objectFit: "cover" },
  cardContent: { padding: "1rem", textAlign: "center", flexGrow: 1 },
  cardTitle: { fontSize: "1.2rem", margin: ".5rem 0" },
  cardPrice: { fontWeight: "bold", margin: ".4rem 0" },
  cardCategory: { fontSize: ".9rem", color: "gray" },
  cardActions: { display: "flex", justifyContent: "center", gap: "1rem", padding: "1rem" },
  editBtn: {
    backgroundColor: "var(--accent)",
    color: "#fff",
    padding: "0.6rem 1rem",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  deleteBtn: {
    backgroundColor: "var(--danger)",
    color: "#fff",
    padding: "0.6rem 1rem",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default SellerDashboard;
