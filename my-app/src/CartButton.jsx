import React from "react";
import { ShoppingCart } from "lucide-react";

function CartButton({ itemCount }) {
  return (
    <div className="cart-button-wrapper">
      <ShoppingCart className="cat-icon" size={28} />
      {itemCount > 0 && (
        <span className="cart-badge">
          {itemCount}
        </span>
      )}
    </div>
  );
}

export default CartButton;
