import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import AddProductForm from './AddProductForm';
import ProductList from './ProductList';
import Cart from './Cart';
import Login from './Login';
import Register from './Register';
import './App.css';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [cartItems, setCartItems] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const handleProductAdded = () => setRefreshKey(prev => prev + 1);
  const addToCart = (product) => setCartItems(prev => [...prev, product]);
  const removeFromCart = (productId) => setCartItems(prev => prev.filter(item => item._id !== productId));
  const handleLogout = () => {
    setIsLoggedIn(false);
    alert("Logged out successfully");
  };

  return (
    <Router>
      <div className={`App ${darkMode ? 'dark-mode' : 'light-mode'}`} style={{ padding: "20px" }}>
        <h1>Mango Store 🥭</h1>

        <button onClick={() => setDarkMode(!darkMode)} style={{ marginBottom: "10px" }}>
          Switch to {darkMode ? "Light" : "Dark"} Mode
        </button>

        <nav style={{ marginBottom: "20px" }}>
          <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
          <Link to="/user" style={{ marginRight: "10px" }}>User View</Link>
          <Link to="/admin" style={{ marginRight: "10px" }}>Admin</Link>
          <Link to="/cart" style={{ marginRight: "10px" }}>🛒 Cart ({cartItems.length})</Link>
          {
            isLoggedIn ? (
              <button onClick={handleLogout} style={navBtn}>Logout</button>
            ) : (
              <>
                <Link to="/login" style={{ marginRight: "10px" }}>Login</Link>
                <Link to="/register">Register</Link>
              </>
            )
          }
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              <div style={homeStyles.wrapper}>
                <h2 style={homeStyles.title}>Welcome to the Mango Store 🥭</h2>
                <p style={homeStyles.tagline}>
                  Sweet. Juicy. Delivered fresh from the farm to your home! 🧺
                </p>
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Hapus_Mango.jpg/320px-Hapus_Mango.jpg"
                  alt="Mango"
                  style={homeStyles.image}
                />
                <Link to="/user" style={homeStyles.button}>Shop Now 🍋</Link>
              </div>
            }
          />

          <Route path="/user" element={<ProductList refreshKey={refreshKey} isAdmin={false} onAddToCart={addToCart} />} />
          <Route path="/admin" element={
            isLoggedIn
              ? <><AddProductForm onProductAdded={handleProductAdded} /><hr /><ProductList refreshKey={refreshKey} isAdmin={true} /></>
              : <Navigate to="/login" />
          } />
          <Route path="/cart" element={<Cart cartItems={cartItems} removeFromCart={removeFromCart} />} />
          <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<h2>404 - Page Not Found</h2>} />
        </Routes>
      </div>
    </Router>
  );
}

const navBtn = {
  background: '#dc3545',
  color: 'white',
  border: 'none',
  padding: '6px 12px',
  borderRadius: '4px',
  cursor: 'pointer'
};

const homeStyles = {
  wrapper: {
    textAlign: 'center',
    padding: '40px',
    backgroundColor: '#fffde7',
    borderRadius: '12px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
  },
  title: {
    fontSize: '2rem',
    color: '#ff9800',
    marginBottom: '10px',
  },
  tagline: {
    fontSize: '18px',
    color: '#555',
    marginBottom: '20px',
  },
  image: {
    width: '200px',
    borderRadius: '10px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
    marginBottom: '20px',
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#ffc107',
    color: '#000',
    textDecoration: 'none',
    borderRadius: '6px',
    fontWeight: 'bold',
    fontSize: '16px',
  }
};

export default App;
