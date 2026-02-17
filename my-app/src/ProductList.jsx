import React from "react";
import ProductCard from "./ProductCard";

function ProductList({onAddToCart}) {
  const products = [
    { name: "mobiles", price: "999", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=150&q=80" },
    { name: "laptops", price: "1499", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=150&q=80" },
    { name: "furniture", price: "799", image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=150&q=80" },
    { name: "camera", price: "799", image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=150&q=80" },
    { 
    name: "headphones", 
    price: "599", 
    image: "https://images.unsplash.com/photo-1585386959984-a4155224a1a0?auto=format&fit=crop&w=150&q=80" 
  },
  { 
    name: "smartwatch", 
    price: "999", 
    image: "https://images.unsplash.com/photo-1603484477859-abe6a73f9366?auto=format&fit=crop&w=150&q=80" 
  },
  { 
    name: "gaming console", 
    price: "1999", 
    image: "https://images.unsplash.com/photo-1614624532983-f39f2d3de9ee?auto=format&fit=crop&w=150&q=80" 
  },
  { 
    name: "shoes", 
    price: "499", 
    image: "https://images.unsplash.com/photo-1528701800489-20fd94c6d7d5?auto=format&fit=crop&w=150&q=80" 
  },
  { 
    name: "keyboard", 
    price: "299", 
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=150&q=80" 
  },
  { 
    name: "books", 
    price: "199", 
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=150&q=80" 
  },
  { 
    name: "monitor", 
    price: "1399", 
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=150&q=80" 
  },
  { 
    name: "blender", 
    price: "349", 
    image: "https://images.unsplash.com/photo-1586201375761-83865001e17b?auto=format&fit=crop&w=150&q=80" 
  },
  { 
    name: "backpack", 
    price: "399", 
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=150&q=80" 
  },
  { 
    name: "watch", 
    price: "899", 
    image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=150&q=80" 
  }
  ];

  const handleAddToCart = (product) => {
    console.log("Added to cart:", product);
    alert(`${product.name} added to cart!`);
    // You can also store this in localStorage or global state
  };

  return (
    <div className="product-list">
      {products.map((p, index) => (
        <ProductCard key={index} {...p} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}

export default ProductList;





















