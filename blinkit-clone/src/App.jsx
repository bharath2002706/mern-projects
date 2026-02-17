import React from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import ProductList from "./components/ProductList";
import "./app.css";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Banner />
      <ProductList />
    </div>
  );
}

export default App;
