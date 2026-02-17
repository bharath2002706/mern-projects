// import React, { useState, useEffect } from "react";
// import travelGuy from "./assets/travel-guy.png";
// import airplane from "./assets/airplane.png";

// const banners = [
//   {
//     subtitle: "Roundtrip booking offers!",
//     title: "Up to ₹3,500 Off",
//     desc: "Book now",
//     code: "USE CODE: ROUNDTRIP",
//     leftImage: travelGuy,
//     rightImage: airplane,
//   },
//   {
//     subtitle: "Exclusive Summer Deals!",
//     title: "Save ₹2,000 Instantly",
//     desc: "Limited time only",
//     code: "USE CODE: SUMMER2025",
//     leftImage: airplane,
//     rightImage: travelGuy,
//   },
//   {
//     subtitle: "International Getaways!",
//     title: "₹5,000 Cashback",
//     desc: "On flights abroad",
//     code: "USE CODE: FLYGLOBAL",
//     leftImage: travelGuy,
//     rightImage: airplane,
//   },
// ];

// function Banner() {
//   const [current, setCurrent] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrent((prev) => (prev + 1) % banners.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, []);

//   const goNext = () => {
//     setCurrent((prev) => (prev + 1) % banners.length);
//   };

//   const goPrev = () => {
//     setCurrent((prev) => (prev - 1 + banners.length) % banners.length);
//   };

//   const banner = banners[current];

//   return (
//     <div className="banner-container">
//       <button className="arrow-button left" onClick={goPrev}>
//         &#10094;
//       </button>

//       <div className="banner-content">
//         <img
//           src={banner.leftImage}
//           alt="Left"
//           className="banner-image left traveler"
//         />
//         <div className="banner-text">
//           <h3 className="banner-subtitle">{banner.subtitle}</h3>
//           <h1 className="banner-title">{banner.title}</h1>
//           <p className="banner-desc">{banner.desc}</p>
//           <button className="banner-cta">{banner.code}</button>
//         </div>
//         <img
//           src={banner.rightImage}
//           alt="Right"
//           className="banner-image right airplane"
//         />
//       </div>

//       <button className="arrow-button right" onClick={goNext}>
//         &#10095;
//       </button>

//       <div className="dots-container">
//         {banners.map((_, idx) => (
//           <span
//             key={idx}
//             className={`dot ${idx === current ? "active" : ""}`}
//             onClick={() => setCurrent(idx)}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Banner;


import React, { useEffect, useState } from "react";

const banners = [
  "https://rukminim1.flixcart.com/fk-p-flap/3240/540/image/d72dc4b04061ffe9.jpeg?q=60",
  "https://rukminim1.flixcart.com/fk-p-flap/3240/540/image/dbd07c8f0d822f95.jpg?q=60",
  "https://rukminim1.flixcart.com/fk-p-flap/3240/540/image/de65a463259b7ebb.jpg?q=60",
  "https://rukminim1.flixcart.com/fk-p-flap/3240/540/image/96e75e2daed71ebd.jpg?q=60",
];

function Banner() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <div className="banner-carousel-container">
      <button className="banner-arrow left" onClick={goPrev}>
        &#10094;
      </button>

      <div className="banner-slider-wrapper">
        <div
          className="banner-slider-track"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
          }}
        >
          {banners.map((img, idx) => (
            <img
              key={idx}
              className="banner-carousel-image"
              src={img}
              alt={`Banner ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      <button className="banner-arrow right" onClick={goNext}>
        &#10095;
      </button>
    </div>
  );
}

export default Banner;
