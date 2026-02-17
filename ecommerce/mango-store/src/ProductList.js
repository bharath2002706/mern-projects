import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ProductList({ refreshKey, isAdmin, onAddToCart }) {
  const [products, setProducts] = useState([]);

  const fetchProducts = () => {
    axios
      .get('http://localhost:3001/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error('Error fetching products:', err));
  };

  useEffect(() => {
    fetchProducts();
  }, [refreshKey]);

  const deleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await axios.delete(`http://localhost:3001/api/products/${id}`);
        fetchProducts();
        alert("Product deleted!");
      } catch (err) {
        console.error("Delete failed:", err);
        alert("Failed to delete product");
      }
    }
  };

  const editProduct = async (product) => {
    const updatedName = prompt("Enter new name:", product.name);
    const updatedPrice = prompt("Enter new price:", product.price);
    if (updatedName && updatedPrice) {
      try {
        await axios.put(`http://localhost:3001/api/products/${product._id}`, {
          ...product,
          name: updatedName,
          price: updatedPrice
        });
        fetchProducts();
        alert("Product updated!");
      } catch (err) {
        console.error("Update failed:", err);
        alert("Failed to update product");
      }
    }
  };

  const handleBuyNow = (product) => {
    alert(`💸 Buying "${product.name}" now!`);
    // Future checkout logic
  };

  return (
    <div>
      <h2>All Products</h2>
      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="product-grid">
          {products.map(product => (
            <div key={product._id} className="product-card">
              <img
                src={product.image || 'https://placehold.co/240x180?text=No+Image'}
                alt={product.name}
                style={{
                  width: '100%',
                  height: '180px',
                  objectFit: 'cover',
                  borderRadius: '6px',
                  marginBottom: '10px'
                }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://placehold.co/240x180?text=No+Image";
                }}
              />
              <h3>{product.name}</h3>
              <p><strong>₹{product.price}</strong></p>
              <p>{product.description}</p>
              <p><em>{product.category}</em></p>

              {isAdmin ? (
                <div style={{ marginTop: '10px' }}>
                  <button
                    onClick={() => deleteProduct(product._id)}
                    style={{
                      marginRight: '10px',
                      backgroundColor: '#e74c3c',
                      color: '#fff',
                      padding: '6px 12px',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    🗑️ Delete
                  </button>
                  <button
                    onClick={() => editProduct(product)}
                    style={{
                      backgroundColor: '#3498db',
                      color: '#fff',
                      padding: '6px 12px',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    ✏️ Edit
                  </button>
                </div>
              ) : (
                <div style={{ marginTop: '10px' }}>
                  <button
                    onClick={() => onAddToCart(product)}
                    style={{
                      marginRight: '10px',
                      backgroundColor: '#f39c12',
                      color: '#fff',
                      padding: '6px 12px',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    🛒 Add to Cart
                  </button>
                  <button
                    onClick={() => handleBuyNow(product)}
                    style={{
                      backgroundColor: '#2ecc71',
                      color: '#fff',
                      padding: '6px 12px',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    💸 Buy Now
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;
