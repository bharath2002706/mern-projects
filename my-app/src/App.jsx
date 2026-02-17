import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Header from "./Header";
import CategoryBar from "./CategoryBar";
import Banner from "./Banner";
import CategorySidebar from "./CategorySidebar";
import ProductList from "./ProductList";
import Footer from "./Footer";
import LoginPage from "./LoginPage";
import CategoryPage from "./CategoryPage";
import ProductAddForm from "./ProductAddForm";
import Cart from "./Cart";
import RegisterPage from "./RegisterPage";
import SellerPage from "./SellerPage";
import AdminSellersPage from "./AdminSellersPage";
import SellerDashboard from "./SellerDashboard";

import "./styles.css";

// ✅ Reusable Admin Product Page
function AdminAddProductPage() {
  return (
    <div style={{ maxWidth: "600px", margin: "2rem auto" }}>
      <h2 className="text-xl font-bold mb-4">Admin - Add New Product</h2>
      <ProductAddForm />
    </div>
  );
}

// ✅ Home Page Layout
function HomePage({ onAddToCart }) {
  return (
    <>
      <Banner />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4">
        <CategorySidebar />
        <div className="md:col-span-3">
          <ProductList onAddToCart={onAddToCart} />
        </div>
      </div>
    </>
  );
}

// ✅ Layout wrapper with conditional rendering
function Layout({ children, cartCount }) {
  const location = useLocation();
  const isAdminPage = location.pathname === "/admin";
  const showCategoryBar = location.pathname === "/";

  return (
    <div className="bg-gray-100 min-h-screen">
      {!isAdminPage && <Header cartCount={cartCount} />}
      {!isAdminPage && showCategoryBar && <CategoryBar />}
      {children}
      {!isAdminPage && <Footer />}
    </div>
  );
}

// ✅ Main App Component
function App() {
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    // If already in cart, just increment quantity
    const existingIndex = cartItems.findIndex((p) => p._id === product._id);
    if (existingIndex !== -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity =
        (updated[existingIndex].quantity || 1) + 1;
      setCartItems(updated);
    } else {
      setCartItems((prev) => [...prev, { ...product, quantity: 1 }]);
    }
    alert(`${product.name} added to cart!`);
  };

  const handleRemoveFromCart = (indexToRemove) => {
    setCartItems((prev) => prev.filter((_, i) => i !== indexToRemove));
  };

  const handleUpdateQuantity = (index, newQty) => {
    if (newQty < 1) return;
    const updated = [...cartItems];
    updated[index].quantity = newQty;
    setCartItems(updated);
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <Layout cartCount={cartItems.length}>
              <HomePage onAddToCart={handleAddToCart} />
            </Layout>
          }
        />
        <Route
          path="/category/:categoryName"
          element={
            <Layout cartCount={cartItems.length}>
              <CategoryPage onAddToCart={handleAddToCart} />
            </Layout>
          }
        />
        <Route
          path="/cart"
          element={
            <Layout cartCount={cartItems.length}>
              <Cart
                cartItems={cartItems}
                onRemoveFromCart={handleRemoveFromCart}
                onUpdateQuantity={handleUpdateQuantity}
              />
            </Layout>
          }
        />
        <Route path="/admin" element={<AdminAddProductPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/seller" element={<SellerPage />} />
        <Route path="/admin/sellers" element={<AdminSellersPage />} />
        <Route path="/sell-online" element={<SellerPage />} />
        <Route path="/seller-dashboard" element={<SellerDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
