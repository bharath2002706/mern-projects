import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Cart({ cartItems, removeFromCart }) {
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
    const initialQuantities = {};
    cartItems.forEach(item => {
      initialQuantities[item._id] = 1;
    });
    setQuantities(initialQuantities);
  }, [cartItems]);

  const updateQuantity = (id, newQty) => {
    const qty = Math.max(1, Number(newQty));
    setQuantities(prev => ({ ...prev, [id]: qty }));
  };

  const deliveryFee = 30;
  const packingFee = 20;

  const subTotal = cartItems.reduce((sum, item) => {
    const qty = quantities[item._id] || 1;
    return sum + Number(item.price) * qty;
  }, 0);

  const totalPrice = subTotal + deliveryFee + packingFee;

  const handleCheckout = async () => {
    try {
      const order = {
        items: cartItems.map(item => ({
          productId: item._id,
          name: item.name,
          price: item.price,
          quantity: quantities[item._id] || 1
        })),
        totalAmount: totalPrice,
        orderedAt: new Date().toISOString()
      };

      const res = await axios.post('http://localhost:3001/api/orders', order);
      alert("🛍️ Order placed successfully!");
      console.log("Order Response:", res.data);
    } catch (err) {
      console.error("Checkout failed:", err);
      alert("❌ Failed to place order.");
    }
  };

  return (
    <div style={{ padding: '30px', maxWidth: '1000px', margin: 'auto', fontFamily: 'Segoe UI, sans-serif' }}>
      <h2 style={{ marginBottom: '20px' }}>🛒 Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {cartItems.map((item, index) => (
            <div
              key={item._id + index}
              style={{
                display: 'flex',
                gap: '15px',
                alignItems: 'center',
                padding: '15px',
                background: '#fff',
                borderRadius: '10px',
                boxShadow: '0 1px 5px rgba(0,0,0,0.1)'
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{ width: '100px', height: '80px', objectFit: 'cover', borderRadius: '8px' }}
                onError={(e) => (e.target.src = "https://via.placeholder.com/100x80?text=No+Image")}
              />
              <div style={{ flexGrow: 1 }}>
                <h4>{item.name}</h4>
                <p>Price: ₹{item.price}</p>
                <label>
                  Quantity:
                  <input
                    type="number"
                    min="1"
                    value={quantities[item._id] || 1}
                    onChange={(e) => updateQuantity(item._id, e.target.value)}
                    style={{ width: '60px', marginLeft: '10px' }}
                  />
                </label>
              </div>
              <button
                onClick={() => removeFromCart(item._id)}
                style={{
                  backgroundColor: '#ff4d4f',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '5px',
                  padding: '8px 12px',
                  cursor: 'pointer'
                }}
              >
                Remove
              </button>
            </div>
          ))}

          <div
            style={{
              marginTop: '20px',
              backgroundColor: '#f7f8fa',
              padding: '25px',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.06)',
              width: '100%'
            }}
          >
            <h3>🧾 Order Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Subtotal</span>
              <span>₹{subTotal}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Delivery Fee</span>
              <span>₹{deliveryFee}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Packing Fee</span>
              <span>₹{packingFee}</span>
            </div>
            <hr />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
              <span>Total</span>
              <span>₹{totalPrice}</span>
            </div>
            <button
              onClick={handleCheckout}
              style={{
                marginTop: '20px',
                width: '100%',
                backgroundColor: '#27ae60',
                color: '#fff',
                padding: '12px',
                fontSize: '16px',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              ✅ Place Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
