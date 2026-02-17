import React from "react";
import "./styles.css";

function Cart({ cartItems, onRemoveFromCart, onUpdateQuantity }) {
  const itemTotal = cartItems.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );
  const discount = 1500;
  const protectFee = 9;
  const totalAmount = itemTotal - discount + protectFee;
  const savings = discount - protectFee;

  return (
    <div className="cart-container">
      <h2 className="cart-title">🛒 Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <div className="empty-cart-box">
          <img
            src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png?q=90"
            alt="Empty Cart"
            className="empty-cart-img"
          />
          <h2>Your cart is empty!</h2>
          <p>Add items to it now.</p>
          <button
            className="shop-now-btn"
            onClick={() => (window.location.href = "/")}
          >
            Shop now
          </button>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map((item, index) => (
              <div key={index} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-image" />
                <div className="cart-details">
                  <h4 className="cart-item-name">{item.name}</h4>
                  <p className="cart-price">₹{item.price.toLocaleString()}</p>
                  <p className="cart-category">{item.category}</p>

                  {/* Quantity Buttons */}
                  <div className="quantity-controls">
                    <button
                      onClick={() =>
                        onUpdateQuantity(index, Math.max(1, (item.quantity || 1) - 1))
                      }
                    >
                      −
                    </button>
                    <span>{item.quantity || 1}</span>
                    <button
                      onClick={() =>
                        onUpdateQuantity(index, (item.quantity || 1) + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-actions">
                  <button
                    className="cart-remove-btn"
                    onClick={() => onRemoveFromCart(index)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="price-summary">
            <h3 className="summary-title">PRICE DETAILS</h3>
            <div className="summary-row">
              <span>Price ({cartItems.length} item)</span>
              <span>₹{itemTotal.toLocaleString()}</span>
            </div>
            <div className="summary-row green">
              <span>Discount</span>
              <span>- ₹{discount.toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>Protect Promise Fee</span>
              <span>₹{protectFee}</span>
            </div>
            <hr />
            <div className="summary-row total">
              <strong>Total Amount</strong>
              <strong>₹{totalAmount.toLocaleString()}</strong>
            </div>
            <p className="save-msg">
              You will save ₹{savings.toLocaleString()} on this order
            </p>
            <button
              className="checkout-btn"
              onClick={() => alert("Proceeding to checkout...")}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
