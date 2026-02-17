import React, { useState } from "react";
import "./styles.css";
import { ChevronDown } from "lucide-react";

const categories = [
  {
    name: "Grocery",
    image: "https://rukminim1.flixcart.com/flap/128/128/image/29327f40e9c4d26b.png?q=100",
  },
  {
    name: "Mobiles",
    image: "https://rukminim1.flixcart.com/flap/128/128/image/22fddf3c7da4c4f4.png?q=100",
  },
  {
    name: "Fashion",
    image: "https://rukminim2.flixcart.com/fk-p-flap/100/100/image/bc2719c0bee2c802.jpg?q=50",
    hasDropdown: true,
    subItems: [
      { name: "Men", path: "/category/fashion/men" },
      { name: "Women", path: "/category/fashion/women" },
      { name: "Kids", path: "/category/fashion/kids" },
    ],
  },
  {
    name: "Electronics",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/bp-monitor/z/o/x/-original-imahafy8wygwhtrd.jpeg?q=70",
    hasDropdown: true,
  },
  {
    name: "Home & Furniture",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/collapsible-wardrobe/t/z/z/280-carbon-steel-570-1-7-eem-6-black-eemway-black-1090-original-imaghqffzefhass6.jpeg?q=70",
    hasDropdown: true,
  },
  {
    name: "Appliances",
    image: "https://rukminim1.flixcart.com/fk-p-flap/128/128/image/0139228b2f7eb413.jpg?q=100",
    hasDropdown: true,
    subItems: [
      { name: "Refrigerators", path: "/category/refrigerators" },
      { name: "Washing Machines", path: "/category/washing-machines" },
      { name: "Air Conditioners", path: "/category/air-conditioners" },
      { name: "Microwaves", path: "/category/microwaves" },
    ],
  },
  {
    name: "Flight Bookings",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5st8ZFRTWnPkJ3HLE6BTOOLqw3T9X-PJNjg&s",
  },
  {
    name: "Beauty, Toys& More",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/blackhead-remover/k/u/o/6-nose-strip-furr-by-pee-safe-original-imah6k4gm2zdhtfd.jpeg?q=70",
    hasDropdown: true,
  },
  {
    name: "Two Wheelers",
    image: "https://rukminim2.flixcart.com/image/312/312/xif0q/electric-bike-scooter/u/7/o/plus-portable-charger-v2-plus-disc-booking-for-ex-showroom-price-original-imah7dfdvybejyfe.jpeg?q=70",
    hasDropdown: true,
  },
];

const CategoryBar = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <nav className="category-bar">
      {categories.map((cat, idx) => (
        <div
          className="category-item"
          key={idx}
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <img src={cat.image} alt={cat.name} />
          <div className="category-label">
            <span>{cat.name}</span>
            {cat.hasDropdown && <ChevronDown size={14} />}
          </div>

          {cat.hasDropdown && cat.subItems && hoveredIndex === idx && (
            <div className="dropdown">
              {cat.subItems.map((item, subIdx) => (
                <a key={subIdx} href={item.path} className="dropdown-item">
                  {item.name}
                </a>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );
};

export default CategoryBar;
