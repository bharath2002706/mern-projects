import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/home/Hero';
import Categories from './components/home/Categories';
import ProductGrid from './components/product/ProductGrid';
import FeaturedProducts from './components/home/FeaturedProducts';
import Features from './components/home/Features';
import Testimonials from './components/home/Testimonials';
import CartDrawer from './components/cart/CartDrawer';
import ProductDetails from './components/product/ProductDetails';
import LoginPage from './components/layout/LoginPage';

import { Product, CartItem } from './types';
import { products, categories } from './data/products';
import HomePage from './components/layout/HomePage';
import AllMangoesPage from './components/layout/AllMangoesPage'; 
import DealsPage from './components/layout/DealsPage';// adjust path as needed
import SignupPage from './components/layout/SignupPage';
import SeasonalPage from './components/layout/SeasonalPage';
import { checkout } from './services/orderService';




function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);

  useEffect(() => {
    setFilteredProducts(
      activeCategory === 'all'
        ? products
        : products.filter(
            product =>
              product.category.toLowerCase() === activeCategory.toLowerCase()
          )
    );
  }, [activeCategory]);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      return existing
        ? prev.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleIncreaseQuantity = (id: number) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecreaseQuantity = (id: number) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const handleRemoveItem = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = async () => {
  const subtotal = cartItems.reduce(
    (total, item) => total + (item.discountPrice || item.price) * item.quantity,
    0
  );
  const shipping = subtotal > 0 ? (subtotal < 500 ? 50 : 0) : 0;
  const total = subtotal + shipping;

  try {
    await checkout(cartItems, subtotal, shipping, total);
    alert('Order placed successfully');
    setCartItems([]); // clear cart
    setIsCartOpen(false);
  } catch (error) {
    console.error(error);
    alert('Checkout failed');
  }
};


  const handleViewProductDetails = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseProductDetails = () => {
    setSelectedProduct(null);
  };

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar
        cartItemCount={cartItems.reduce((total, item) => total + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main className="flex-grow">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <FeaturedProducts
                  products={products}
                  onAddToCart={handleAddToCart}
                  onViewDetails={handleViewProductDetails}
                />
                <Categories
                  categories={categories}
                  activeCategory={activeCategory}
                  onCategoryChange={handleCategoryChange}
                />
                <section className="py-12 bg-white">
                  <div className="container mx-auto px-4">
                    <div className="mb-8">
                      <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                        {activeCategory === 'all'
                          ? 'All Mangoes'
                          : `${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)} Mangoes`}
                      </h2>
                      <p className="text-gray-600 mt-2">
                        {filteredProducts.length} products found
                      </p>
                    </div>
                    {filteredProducts.length > 0 ? (
                      <ProductGrid
                        products={filteredProducts}
                        onAddToCart={handleAddToCart}
                        onViewDetails={handleViewProductDetails}
                      />
                    ) : (
                      <div className="text-center py-12">
                        <p className="text-gray-600">No products found in this category.</p>
                      </div>
                    )}
                  </div>
                </section>
                <Features />
                <Testimonials />
              </>
            }
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route
  path="/all"
  element={
    <AllMangoesPage
      onAddToCart={handleAddToCart}
      onViewDetails={handleViewProductDetails}
    />
  }
/>

  <Route
    path="/seasonal"
    element={
      <SeasonalPage
        onAddToCart={handleAddToCart}
        onViewDetails={handleViewProductDetails}
      />
    }
  />
<Route
  path="/deals"
  element={
    <DealsPage
      onAddToCart={handleAddToCart}
      onViewDetails={handleViewProductDetails}
    />
  }
/>
<Route path="/signup" element={<SignupPage />} />


        </Routes>
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onIncreaseQuantity={handleIncreaseQuantity}
        onDecreaseQuantity={handleDecreaseQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      {selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          onClose={handleCloseProductDetails}
          onAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
}

export default App;
