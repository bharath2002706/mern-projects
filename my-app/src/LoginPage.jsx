import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./styles.css"; // Optional: Your login CSS

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser &&
      storedUser.email === email &&
      storedUser.password === password
    ) {
      // ✅ Save session
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userName", email);

      // ✅ Save login info to backend
      try {
        await axios.post("http://localhost:3001/api/logins", {
          fullName: storedUser.fullName || "Unknown",
          email: storedUser.email,
        });
      } catch (error) {
        console.error("Failed to log login event:", error);
      }

      // ✅ Navigate to home
      navigate("/");
    } else {
      alert("Invalid credentials or user not registered.");
    }
  };

  return (
    <div className="login-container" style={containerStyle}>
      <form className="login-form" onSubmit={handleSubmit} style={formStyle}>
        <h2 style={{ marginBottom: "20px" }}>Login to Flipkart</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={inputStyle}
        />

        <button type="submit" style={buttonStyle}>
          Login
        </button>

        <p style={{ marginTop: "1rem" }}>
          Don't have an account?{" "}
          <span
            style={{ color: "blue", cursor: "pointer", textDecoration: "underline" }}
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
}

// Optional inline styles (remove if using external CSS)
const containerStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
  backgroundColor: "#f1f3f6",
};

const formStyle = {
  backgroundColor: "#fff",
  padding: "40px",
  borderRadius: "8px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  width: "300px",
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "4px",
  border: "1px solid #ccc",
};

const buttonStyle = {
  width: "100%",
  padding: "10px",
  backgroundColor: "#2874f0",
  color: "#fff",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
};

export default LoginPage;
