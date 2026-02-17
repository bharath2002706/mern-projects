import React from "react";

function ProductCard({ name, price, image,onAddToCart }) {
  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-image" />
      <h2 className="product-name">{name}</h2>
      <p className="product-price">{price}</p>
      <button className="add-to-cart" onClick={() => onAddToCart({ name, price, image })}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
