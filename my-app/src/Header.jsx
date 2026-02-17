import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  ChevronDown,
  ShoppingCart,
  User,
  Store,
  MoreVertical,
  LogOut,
  UserCircle,
  LogIn,
} from "lucide-react";
import "./styles.css";

// 🧠 Static category list (must match backend paths)
const categories = [
  { name: "Mobiles", path: "mobiles" },
  { name: "Laptops", path: "laptops" },
  { name: "Fashion", path: "fashion" },
  { name: "Home", path: "home" },
  { name: "Books", path: "books" },
  { name: "Appliances", path: "appliances" },
  { name: "Beauty & Personal Care", path: "beauty" },
  { name: "Toys & Baby Products", path: "toys" },
  { name: "Furniture", path: "furniture" },
  { name: "Grocery", path: "grocery" },
  { name: "Sports & Fitness", path: "sports" },
  { name: "Automotive", path: "automotive" },
  { name: "Travel Accessories", path: "travel" },
  { name: "Stationery", path: "stationery" },
  { name: "Pet Supplies", path: "pets" },
];

function Header({ cartCount = 0 }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );
  const [searchInput, setSearchInput] = useState("");
  const userName = localStorage.getItem("userName") || "Guest";

  const navigate = useNavigate();
  const dropdownRef = useRef();

  useEffect(() => {
    function handleOutsideClick(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    setDropdownOpen(false);
    navigate("/login");
  };

  const handleLogin = () => {
    setDropdownOpen(false);
    navigate("/login");
  };

  const handleSearch = () => {
    const trimmed = searchInput.trim().toLowerCase();

    if (trimmed === "") {
      alert("Please enter a category to search.");
      return;
    }

    const match = categories.find(
      (cat) =>
        cat.name.toLowerCase() === trimmed ||
        cat.path.toLowerCase() === trimmed
    );

    if (match) {
      navigate(`/category/${match.path}`);
      setSearchInput("");
    } else {
      alert("Category not found. Try 'Mobiles', 'Books', etc.");
    }
  };

  return (
    <header className="flipkart-header">
      <div className="left-logo">
        <Link to="/" className="flipkart-logo">Flipkart</Link>
        <div className="explore-tag">
          Explore <span className="plus-highlight">Plus ✨</span>
        </div>
      </div>

      {/* ✅ SEARCH BAR */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search for Products, Brands and More"
          className="search-input"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
        />
        <button className="search-btn" onClick={handleSearch}>
          <Search size={20} />
        </button>
      </div>

      <div className="right-nav">
        {/* USER DROPDOWN */}
        <div
          className="user-dropdown"
          ref={dropdownRef}
          onMouseEnter={() => setDropdownOpen(true)}
          onMouseLeave={() => setDropdownOpen(false)}
        >
          <div className="user-info">
            <User size={18} />
            <span>{isLoggedIn ? userName : "Login"}</span>
            <ChevronDown size={14} />
          </div>

          {dropdownOpen && (
            <div className="dropdown-menu">
              {isLoggedIn ? (
                <>
                  <Link to="/profile" className="dropdown-item">
                    <UserCircle size={16} /> <span>Profile</span>
                  </Link>
                  <button className="dropdown-item" onClick={handleLogout}>
                    <LogOut size={16} /> <span>Logout</span>
                  </button>
                </>
              ) : (
                <button className="dropdown-item" onClick={handleLogin}>
                  <LogIn size={16} /> <span>Login</span>
                </button>
              )}
            </div>
          )}
        </div>

        <Link to="/cart" className="nav-link">
          <ShoppingCart size={20} />
          <span className="cart-text">
            Cart {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </span>
        </Link>

        <Link to="/seller" className="nav-link">
          <Store size={20} />
          <span>Become a Seller</span>
        </Link>

        <div className="more-icon">
          <MoreVertical size={20} />
        </div>
      </div>
    </header>
  );
}

export default Header;
