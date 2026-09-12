"use client";

import React, { useState } from "react";

interface Hotspot {
  id: string;
  title: string;
  description: string;
  x: string; // percentage
  y: string; // percentage
  side: "left" | "right";
}

const SCREEN_1_HOTSPOTS: Hotspot[] = [
  {
    id: "menu",
    title: "Menu & Quick Services",
    description: "Instant access to all main categories, farm certifications, and specialized biotic delivery services.",
    x: "28%",
    y: "12%",
    side: "left",
  },
  {
    id: "notification",
    title: "Notifications & Alerts",
    description: "Notifies users about morning dispatch time, flash deals, order confirmations, and discount vouchers.",
    x: "82%",
    y: "12%",
    side: "right",
  },
  {
    id: "offers",
    title: "Super Saving Offers",
    description: "Curated seasonal deals, bulk order discounts, and farm bundles displayed with vivid badges.",
    x: "30%",
    y: "42%",
    side: "left",
  },
  {
    id: "profile",
    title: "User Profile & Settings",
    description: "Manage multiple delivery addresses, payment methods, milk subscription calendars, and support tickets.",
    x: "80%",
    y: "42%",
    side: "right",
  },
  {
    id: "subscription",
    title: "Subscription Manager",
    description: "Flexible recurring monthly or weekly delivery options with 1-tap pause, resume, or bottle quantity adjustment.",
    x: "30%",
    y: "75%",
    side: "left",
  },
  {
    id: "navbar",
    title: "Bottom Navigation Bar",
    description: "Seamless 1-thumb switching between Home, Catalog, Search, Active Deliveries, and Profile.",
    x: "80%",
    y: "88%",
    side: "right",
  },
];

const SCREEN_2_HOTSPOTS: Hotspot[] = [
  {
    id: "products",
    title: "Category Product Catalog",
    description: "Grid view of certified organic dairy items with live stock status, bottle sizes, and fat percentage details.",
    x: "72%",
    y: "28%",
    side: "right",
  },
  {
    id: "buynow",
    title: "Instant 1-Click Buy Now",
    description: "Frictionless direct checkout button allowing users to complete one-off purchases without repetitive cart steps.",
    x: "75%",
    y: "56%",
    side: "right",
  },
  {
    id: "description",
    title: "Nutritional & Farm Description",
    description: "Concise product summary highlighting farm provenance, temperature logging, and zero-preservative guarantee.",
    x: "72%",
    y: "80%",
    side: "right",
  },
];

export const VisualDesignSection: React.FC = () => {
  const [activeHotspot1, setActiveHotspot1] = useState<string>("subscription");
  const [activeHotspot2, setActiveHotspot2] = useState<string>("buynow");

  return (
    <section id="visual-design" className="py-20 md:py-28 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF7ED] border border-[#FB923C]/30 shadow-2xs mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              Interactive Showcase
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            <span className="text-[#F97316]">Visual Design</span> & Core Features
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 font-normal">
            Detailed breakdown of key user interaction points, callouts, and design micro-decisions. Click any hotspot below to inspect.
          </p>
        </div>

        {/* Showcase Feature 1: Navigation, Offers & Subscription */}
        <div className="rounded-3xl bg-slate-50 border border-slate-200/80 p-6 sm:p-10 mb-16 shadow-xs">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
              Feature Deep Dive 01
            </span>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">
              Navigation & Subscription Dashboard
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Annotations List */}
            <div className="lg:col-span-4 space-y-4 order-2 lg:order-1">
              {SCREEN_1_HOTSPOTS.filter((h) => h.side === "left").map((hotspot) => (
                <div
                  key={hotspot.id}
                  onClick={() => setActiveHotspot1(hotspot.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    activeHotspot1 === hotspot.id
                      ? "bg-white border-[#F97316] shadow-md ring-1 ring-[#F97316]/30"
                      : "bg-white/60 border-gray-200 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-900">
                      {hotspot.title}
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F97316]" />
                  </div>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    {hotspot.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Center Device Mockup with Hotspot Markers */}
            <div className="lg:col-span-4 flex justify-center order-1 lg:order-2">
              <div className="relative max-w-[280px] rounded-[34px] p-2 bg-black border-4 border-gray-900 shadow-2xl">
                <img
                  src="/images/zirise/visual_menu_screen.png"
                  alt="Zirise Menu & Navigation Screen"
                  className="rounded-[28px] w-full h-auto object-cover"
                />

                {/* Hotspot Pulsing Pins */}
                {SCREEN_1_HOTSPOTS.map((h) => (
                  <button
                    key={h.id}
                    onClick={() => setActiveHotspot1(h.id)}
                    style={{ left: h.x, top: h.y }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                      activeHotspot1 === h.id
                        ? "bg-[#F97316] text-white ring-4 ring-[#F97316]/40 scale-125 z-20"
                        : "bg-white text-gray-900 border border-gray-300 shadow-md z-10 hover:scale-110"
                    }`}
                    title={h.title}
                  >
                    <span className="w-2 h-2 rounded-full bg-current" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Annotations List */}
            <div className="lg:col-span-4 space-y-4 order-3">
              {SCREEN_1_HOTSPOTS.filter((h) => h.side === "right").map((hotspot) => (
                <div
                  key={hotspot.id}
                  onClick={() => setActiveHotspot1(hotspot.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    activeHotspot1 === hotspot.id
                      ? "bg-white border-[#F97316] shadow-md ring-1 ring-[#F97316]/30"
                      : "bg-white/60 border-gray-200 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-900">
                      {hotspot.title}
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F97316]" />
                  </div>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    {hotspot.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Showcase Feature 2: Product Details & 1-Click Ordering */}
        <div className="rounded-3xl bg-gradient-to-br from-[#FFF7ED]/40 to-slate-50 border border-[#FB923C]/20 p-6 sm:p-10 shadow-xs">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              Feature Deep Dive 02
            </span>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">
              Product Discovery & 1-Click Purchase
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Center-Left Device Mockup */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative max-w-[280px] rounded-[34px] p-2 bg-black border-4 border-gray-900 shadow-2xl">
                <img
                  src="/images/zirise/visual_product_detail.png"
                  alt="Zirise Product Detail Screen"
                  className="rounded-[28px] w-full h-auto object-cover"
                />

                {/* Hotspot Pins */}
                {SCREEN_2_HOTSPOTS.map((h) => (
                  <button
                    key={h.id}
                    onClick={() => setActiveHotspot2(h.id)}
                    style={{ left: h.x, top: h.y }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                      activeHotspot2 === h.id
                        ? "bg-[#F97316] text-white ring-4 ring-[#F97316]/40 scale-125 z-20"
                        : "bg-white text-gray-900 border border-gray-300 shadow-md z-10 hover:scale-110"
                    }`}
                    title={h.title}
                  >
                    <span className="w-2 h-2 rounded-full bg-current" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Annotations List with Detailed Breakdown */}
            <div className="lg:col-span-7 space-y-4">
              {SCREEN_2_HOTSPOTS.map((hotspot) => (
                <div
                  key={hotspot.id}
                  onClick={() => setActiveHotspot2(hotspot.id)}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                    activeHotspot2 === hotspot.id
                      ? "bg-white border-[#F97316] shadow-lg ring-1 ring-[#F97316]/40"
                      : "bg-white/80 border-gray-200 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-base font-bold text-gray-900">
                      {hotspot.title}
                    </span>
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-[#FFF7ED] text-[#EA580C]">
                      FEATURE
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed font-normal">
                    {hotspot.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
