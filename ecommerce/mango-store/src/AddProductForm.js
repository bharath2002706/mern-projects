import React, { useState } from 'react';
import axios from 'axios';

function AddProductForm({ onProductAdded }) {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    image: '',
    description: '',
    category: ''
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3001/api/products', formData);
      alert('✅ Product added successfully!');
      setFormData({ name: '', price: '', image: '', description: '', category: '' });
      onProductAdded();
    } catch (err) {
      console.error('Error adding product:', err);
      alert('❌ Failed to add product.');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
      <input
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        name="price"
        type="number"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
        required
        min="1"
      />
      <input
        name="image"
        placeholder="Image URL"
        value={formData.image}
        onChange={handleChange}
      />

      {/* ✅ Live image preview with fallback */}
      <div style={{ textAlign: 'center', marginBottom: '10px' }}>
        <img
          src={formData.image || 'https://placehold.co/240x180?text=No+Image'}
          alt="Preview"
          style={{
            maxWidth: '100%',
            maxHeight: '200px',
            borderRadius: '8px',
            objectFit: 'cover',
            marginTop: '10px'
          }}
          onError={(e) => {
            e.target.onerror = null; // Prevent infinite loop
            e.target.src = 'https://placehold.co/240x180?text=No+Image';
          }}
        />
      </div>

      <input
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        required
      />
      <input
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
        required
      />
      <button type="submit">Add Product</button>
    </form>
  );
}

export default AddProductForm;
