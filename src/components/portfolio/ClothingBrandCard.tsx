"use client";

import React, { useState } from "react";
import Link from "next/link";

interface GalleryItem {
  id: string;
  title: string;
  type: "image" | "video";
  src: string;
  caption: string;
}

const CLOTHING_GALLERY: GalleryItem[] = [
  {
    id: "hero",
    title: "1. Hero & Lookbook",
    type: "image",
    src: "/images/portfolio/clothing/1_hero.png",
    caption:
      "High-contrast apparel aesthetic featuring high-fashion photography, interactive lookbook switcher, and real-time announcement marquee.",
  },
  {
    id: "catalog",
    title: "2. Fresh Fits Catalog",
    type: "image",
    src: "/images/portfolio/clothing/2_catalog.png",
    caption:
      "Structured e-commerce product grid with dynamic color swatches, hover model previews, and instant pricing badges.",
  },
  {
    id: "feature",
    title: "3. Women's Spotlight",
    type: "image",
    src: "/images/portfolio/clothing/3_feature.png",
    caption:
      "Split-screen editorial feature banner highlighting seasonal hero pieces with quick price point callouts.",
  },
  {
    id: "video",
    title: "4. Video Reel Banner",
    type: "video",
    src: "/videos/portfolio/clothing_preview.mp4",
    caption:
      "Seamless 6-second video loop section creating an immersive, high-end runway atmosphere directly on the storefront.",
  },
  {
    id: "values",
    title: "5. Brand Values",
    type: "image",
    src: "/images/portfolio/clothing/4_values.png",
    caption:
      "Interactive cards conveying brand ethos: premium materials, timeless design silhouettes, and sustainable manufacturing practices.",
  },
  {
    id: "editorial",
    title: "6. Style Journal",
    type: "image",
    src: "/images/portfolio/clothing/5_editorial.png",
    caption:
      "Content-driven editorial journal designed to elevate brand authority, boost SEO, and drive higher organic customer retention.",
  },
];

export const ClothingBrandCard: React.FC = () => {
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const activeMedia = CLOTHING_GALLERY[activeMediaIndex];

  return (
    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-orange-50/60 via-white to-amber-50/30 text-gray-900 border border-orange-100/90 shadow-xl p-6 sm:p-10 lg:p-12">
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[500px] h-[350px] bg-gradient-to-br from-orange-200/30 to-amber-100/20 blur-3xl opacity-70 rounded-full"
      />

      {/* Header & Meta */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-orange-100">
        <div className="space-y-3">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight">
            Modern Clothing Brand{" "}
            <span className="text-[#F97316]">E-Commerce Template</span>
          </h2>

          <p className="text-gray-600 text-base sm:text-lg max-w-3xl leading-relaxed font-normal">
            A high-fashion apparel storefront engineered with Next.js App Router
            and Tailwind CSS. Features dynamic lookbook carousels, responsive
            product grids, instant color swatches, embedded video reels, and an
            editorial journal.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="https://dripcroc-tau.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white font-bold text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95 flex items-center gap-2"
          >
            <span>Launch Live Website</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>

          <Link
            href="/portfolio/clothing-brand"
            className="px-6 py-3.5 rounded-xl bg-white hover:bg-orange-50/50 border border-gray-200 text-gray-900 font-bold text-sm transition-all shadow-xs active:scale-95 flex items-center gap-2"
          >
            <span>View Showcase</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>

      {/* Tags */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 py-6 border-b border-orange-100 text-xs">
        <div className="flex flex-wrap gap-2">
          {[
            "Next.js App Router",
            "Tailwind CSS",
            "TypeScript",
            "Framer Motion",
            "E-Commerce",
            "Responsive UX",
            "Video Showcase",
          ].map((tag, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-lg bg-white border border-orange-100/80 font-semibold text-gray-700 shadow-2xs"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Showcase Media Viewer */}
      <div className="relative z-10 mt-8 space-y-6">
        {/* Main Media Preview Box */}
        <div className="relative rounded-2xl overflow-hidden bg-slate-950 border border-gray-200 shadow-xl aspect-[16/9] sm:aspect-[16/9.5] max-h-[640px] flex items-center justify-center">
          {activeMedia.type === "video" ? (
            <video
              key={activeMedia.src}
              src={activeMedia.src}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              key={activeMedia.src}
              src={activeMedia.src}
              alt={activeMedia.title}
              className="w-full h-full object-contain sm:object-cover"
            />
          )}
        </div>

        {/* Screenshot & Video Switcher Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {CLOTHING_GALLERY.map((item, index) => {
            const isActive = activeMediaIndex === index;
            return (
              <button
                key={item.id}
                onClick={() => setActiveMediaIndex(index)}
                className={`group text-left p-3 rounded-xl border transition-all ${
                  isActive
                    ? "bg-white border-[#F97316] ring-2 ring-orange-500/30 shadow-md"
                    : "bg-white/80 border-gray-200/80 hover:bg-white hover:border-orange-200 shadow-2xs"
                }`}
              >
                <div className="relative rounded-lg overflow-hidden aspect-video bg-slate-900 mb-2 border border-gray-100">
                  {item.type === "video" ? (
                    <div className="w-full h-full flex items-center justify-center bg-gray-900 text-[#F97316]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                    </div>
                  ) : (
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  )}
                </div>
                <div
                  className={`text-xs font-semibold truncate ${
                    isActive
                      ? "text-[#EA580C]"
                      : "text-gray-700 group-hover:text-gray-900"
                  }`}
                >
                  {item.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
