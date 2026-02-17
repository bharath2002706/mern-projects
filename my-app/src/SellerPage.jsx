import React, { useState } from "react";
import axios from "axios";
import {
  Users,
  CreditCard,
  Percent,
  Headphones,
  ShoppingBag,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: <Users size={32} color="#2874f0" />,
    title: "45 crore+ Flipkart customers",
  },
  {
    icon: <CreditCard size={32} color="#2874f0" />,
    title: "7* days secure & regular payments",
  },
  {
    icon: <Percent size={32} color="#2874f0" />,
    title: "Low cost of doing business",
  },
  {
    icon: <Headphones size={32} color="#2874f0" />,
    title: "One click Seller Support",
  },
  {
    icon: <ShoppingBag size={32} color="#2874f0" />,
    title: "Access to The Big Billion Days & more",
  },
];

const SellerPage = () => {
  const [isLogin, setIsLogin] = useState(false);
  const navigate = useNavigate();

  const [registerForm, setRegisterForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    gst: "",
    password: "",
  });

  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  const handleRegisterChange = (e) => {
    setRegisterForm({ ...registerForm, [e.target.name]: e.target.value });
  };

  const handleLoginChange = (e) => {
    setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3001/api/sellers/register", registerForm);
      alert(res.data.message);
      setIsLogin(true);
      setRegisterForm({
        fullName: "",
        email: "",
        mobile: "",
        gst: "",
        password: "",
      });
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3001/api/sellers/login", loginForm);
      alert("Welcome " + res.data.seller);
      localStorage.setItem("sellerName", res.data.seller);
      setLoginForm({ email: "", password: "" });
      navigate("/seller-dashboard"); // ✅ Redirect to dashboard
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="seller-page">
      <div className="seller-header">
        <div className="breadcrumb">Home &gt; Sell Online</div>
        <h1>Sell Online with Flipkart</h1>
        <div className="banner-container">
          <img
            src="https://static-assets-web.flixcart.com/fk-sp-static/images/prelogin/banner/Desktop_sell.webp"
            alt="Sell Banner"
            className="banner-img"
          />
        </div>

        <div className="features-section">
          {features.map((feature, i) => (
            <div className="feature-box" key={i}>
              <div className="feature-icon">{feature.icon}</div>
              <div className="feature-title">{feature.title}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 💼 Form Section (Toggle) */}
      <div className="seller-form-section">
        <h2>{isLogin ? "Seller Login" : "Start Your Seller Journey"}</h2>

        {!isLogin ? (
          <form className="seller-form" onSubmit={handleRegisterSubmit}>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={registerForm.fullName}
              onChange={handleRegisterChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email ID"
              value={registerForm.email}
              onChange={handleRegisterChange}
              required
            />
            <input
              type="tel"
              name="mobile"
              placeholder="Mobile Number"
              value={registerForm.mobile}
              onChange={handleRegisterChange}
              required
            />
            <input
              type="text"
              name="gst"
              placeholder="GST Number (Optional)"
              value={registerForm.gst}
              onChange={handleRegisterChange}
            />
            <input
              type="password"
              name="password"
              placeholder="Create Password"
              value={registerForm.password}
              onChange={handleRegisterChange}
              required
            />
            <button type="submit">Register & Start Selling</button>
          </form>
        ) : (
          <form className="seller-form" onSubmit={handleLoginSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Email ID"
              value={loginForm.email}
              onChange={handleLoginChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={loginForm.password}
              onChange={handleLoginChange}
              required
            />
            <button type="submit">Login as Seller</button>
          </form>
        )}

        {/* Toggle Link */}
        <p style={{ marginTop: "1rem" }}>
          {isLogin ? (
            <>
              Don’t have an account?{" "}
              <button
                type="button"
                onClick={() => setIsLogin(false)}
                style={{
                  background: "none",
                  border: "none",
                  color: "#2874f0",
                  cursor: "pointer",
                  fontWeight: "500",
                }}
              >
                Register here
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setIsLogin(true)}
                style={{
                  background: "none",
                  border: "none",
                  color: "#2874f0",
                  cursor: "pointer",
                  fontWeight: "500",
                }}
              >
                Login here
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default SellerPage;
