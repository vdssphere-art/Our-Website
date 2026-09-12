"use client";

import React, { useState } from "react";

const WIREFRAME_COLUMNS = [
  // Column 1
  [
    { name: "Login Screen", img: "/images/zirise/c1.1.png" },
    { name: "Wishlist & Cart", img: "/images/zirise/c1.2.jpeg" },
    { name: "Products Catalog", img: "/images/zirise/c1.3.png" },
  ],
  // Column 2
  [
    { name: "Bill Details", img: "/images/zirise/c2.1.jpeg" },
    { name: "Checkout Summary", img: "/images/zirise/c2.2.png" },
    { name: "Search Results", img: "/images/zirise/c2.3.png" },
  ],
  // Column 3
  [
    { name: "Welcome to Zirise", img: "/images/zirise/c3.1.png" },
    { name: "Filter Drawer", img: "/images/zirise/c3.2.jpeg" },
    { name: "Search & Grid", img: "/images/zirise/c3.3.png" },
  ],
  // Column 4
  [
    { name: "Product Detail — Stay Hydrated", img: "/images/zirise/c4.1.png" },
    { name: "Add to Bag & Pricing", img: "/images/zirise/c4.2.jpg" },
    { name: "Category Deals", img: "/images/zirise/c4.3.jpeg" },
  ],
  // Column 5
  [
    { name: "Select Address", img: "/images/zirise/c5.1.png" },
    { name: "Proceed to Payment", img: "/images/zirise/c5.2.png" },
    { name: "Order Tracking", img: "/images/zirise/c5.3.png" },
  ],
  // Column 6
  [
    { name: "Onboarding Welcome", img: "/images/zirise/c6.1.jpeg" },
    { name: "Account Profile", img: "/images/zirise/c6.2.jpeg" },
    { name: "Cart Overview", img: "/images/zirise/c6.3.jpeg" },
  ],
  // Column 7
  [
    { name: "OTP Authentication", img: "/images/zirise/c7.1.jpeg" },
    { name: "Daily Subscriptions", img: "/images/zirise/c7.2.png" },
    { name: "Order Success", img: "/images/zirise/c7.3.jpeg" },
  ],
];

export const WireframesGallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="wireframes" className="py-16 md:py-24 bg-white border-b border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Pill Title (Figma #1:253, #1:254) */}
        <div className="flex justify-center mb-12 sm:mb-16">
          <div className="relative inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#FFF7ED] shadow-xs">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-center">
              <span className="text-[#F97316]">High-Fidelity </span>
              <span className="text-black font-extrabold">Wireframes</span>
            </h2>
          </div>
        </div>
      </div>

      {/* Full-width Zoomed-Out Isometric Wireframe Viewport */}
      <div className="relative w-full h-[580px] sm:h-[680px] md:h-[780px] lg:h-[860px] overflow-hidden bg-slate-50/50 flex items-center justify-center select-none">
        {/* Ambient subtle glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-gradient-to-r from-orange-100/30 via-amber-100/20 to-transparent blur-3xl rounded-full"
        />

        {/* Scaled Isometric Grid matching 50% Zoom & Straight Corners */}
        <div className="relative w-[150%] sm:w-[135%] md:w-[125%] max-w-[2200px] shrink-0 -rotate-[22deg] scale-[0.88] sm:scale-[0.92] md:scale-[0.96] transition-transform duration-700 ease-out flex justify-center">
          <div className="grid grid-cols-7 gap-3 sm:gap-4 md:gap-5 items-start">
            {WIREFRAME_COLUMNS.map((col, colIdx) => {
              // Staggered vertical offsets
              const colOffsets = [
                "translate-y-[60px] sm:translate-y-[90px]",
                "-translate-y-[30px] sm:-translate-y-[50px]",
                "translate-y-[40px] sm:translate-y-[70px]",
                "-translate-y-[60px] sm:-translate-y-[90px]",
                "translate-y-[80px] sm:translate-y-[110px]",
                "-translate-y-[20px] sm:-translate-y-[40px]",
                "translate-y-[50px] sm:translate-y-[80px]",
              ];

              return (
                <div
                  key={colIdx}
                  className={`flex flex-col gap-4 sm:gap-5 md:gap-6 ${colOffsets[colIdx % colOffsets.length]}`}
                >
                  {col.map((screen, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedImage(screen.img)}
                      className="group cursor-pointer relative rounded-none overflow-hidden bg-white shadow-[0_12px_28px_rgba(0,0,0,0.14)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.25)] border border-gray-200/80 transition-all duration-300 hover:scale-105"
                      style={{
                        width: "100%",
                        minWidth: "120px",
                        maxWidth: "185px",
                      }}
                    >
                      {/* Image displayed without crop, top-to-bottom intact, straight corners */}
                      <img
                        src={screen.img}
                        alt={screen.name}
                        className="w-full h-auto block object-contain"
                        loading="lazy"
                      />
                      {/* Subtle hover indicator */}
                      <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="px-2.5 py-1 bg-white text-black text-[10px] font-bold shadow-md">
                          Expand 🔍
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative bg-white rounded-2xl max-w-sm w-full p-4 shadow-2xl border border-gray-100 flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center font-bold text-xs transition-colors"
            >
              ✕
            </button>
            <div className="border border-gray-200 bg-black shadow-2xl mt-4 max-h-[75vh] overflow-hidden">
              <img
                src={selectedImage}
                alt="Expanded Wireframe Screen"
                className="max-h-[75vh] w-auto block object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
