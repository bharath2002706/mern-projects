import React from "react";
import { FaSearch, FaShoppingCart } from "react-icons/fa";
import "./app.css";

const Navbar = () => {
  return (
    <div className="navbar">
      <div className="navbar-left">
        <h1 className="logo">
          blink<span>it</span>
        </h1>
      </div>

      <div className="navbar-center">
        <input type="text" placeholder="Search for products..." />
        <button><FaSearch /></button>
      </div>

      <div className="navbar-right">
        <button className="cart-btn">
          <FaShoppingCart /> Cart
        </button>
      </div>
    </div>
  );
};

export default Navbar;
