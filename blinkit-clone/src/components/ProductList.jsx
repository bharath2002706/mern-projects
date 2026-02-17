import React from "react";
import ProductCard from "./ProductCard";

const products = [
  { id: 1, name: "Apple", price: 120, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Banana", price: 50, image: "https://via.placeholder.com/150" },
  { id: 3, name: "Milk", price: 60, image: "https://via.placeholder.com/150" },
];

const ProductList = () => {
  return (
    <div className="product-list">
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
};

export default ProductList;
