// src/components/CategorySidebar.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Smartphone, Laptop, Shirt, Home, Book, Refrigerator, Heart, Baby,
  Sofa, ShoppingCart, Dumbbell, Car, Plane, Pencil, PawPrint,
} from "lucide-react";

const categories = [
  { name: "Mobiles", icon: Smartphone, path: "mobiles" },
  { name: "Laptops", icon: Laptop, path: "laptops" },
  { name: "Fashion", icon: Shirt, path: "fashion" },
  { name: "Home", icon: Home, path: "home" },
  { name: "Books", icon: Book, path: "books" },
  { name: "Appliances", icon: Refrigerator, path: "appliances" },
  { name: "Beauty & Personal Care", icon: Heart, path: "beauty" },
  { name: "Toys & Baby Products", icon: Baby, path: "toys" },
  { name: "Furniture", icon: Sofa, path: "furniture" },
  { name: "Grocery", icon: ShoppingCart, path: "grocery" },
  { name: "Sports & Fitness", icon: Dumbbell, path: "sports" },
  { name: "Automotive", icon: Car, path: "automotive" },
  { name: "Travel Accessories", icon: Plane, path: "travel" },
  { name: "Stationery", icon: Pencil, path: "stationery" },
  { name: "Pet Supplies", icon: PawPrint, path: "pets" },
];

function CategorySidebar() {
  const navigate = useNavigate();

  return (
    <aside className="sidebar p-4 bg-white shadow rounded w-full max-w-xs">
      <h2 className="text-xl font-bold mb-4 text-blue-700">Shop by Category</h2>
      <ul className="space-y-3">
        {categories.map((cat, idx) => (
          <li
            key={idx}
            onClick={() => navigate(`/category/${cat.path}`)}
            className="flex items-center gap-3 p-2 rounded hover:bg-blue-100 cursor-pointer transition"
          >
            <cat.icon size={24} className="text-blue-600" />
            <span className="text-gray-800 font-medium">{cat.name}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default CategorySidebar;
