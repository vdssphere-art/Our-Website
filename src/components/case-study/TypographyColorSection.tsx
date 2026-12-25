"use client";

import React, { useState } from "react";

const COLOR_SWATCHES = [
  {
    name: "Primary Accent",
    hex: "#FF5E0E",
    bgClass: "bg-[#FF5E0E]",
    textDark: false,
    usage: "Brand accents, CTA alerts & category highlights",
  },
  {
    name: "Brand Orange",
    hex: "#F97316",
    bgClass: "bg-[#F97316]",
    textDark: false,
    usage: "Organic badges, success indicators & fresh tags",
  },
  {
    name: "Secondary Tint",
    hex: "#FFF7ED",
    bgClass: "bg-[#FFF7ED]",
    borderClass: "border-orange-100",
    textDark: true,
    usage: "Subtle backgrounds & notification cards",
  },
  {
    name: "Dark Charcoal",
    hex: "#1E1E1E",
    bgClass: "bg-[#1E1E1E]",
    textDark: false,
    usage: "Primary typography, headers & contrast frames",
  },
  {
    name: "Slate Muted",
    hex: "#595959",
    bgClass: "bg-[#595959]",
    textDark: false,
    usage: "Secondary copy, labels & metadata info",
  },
  {
    name: "Surface Light",
    hex: "#F3F3F3",
    bgClass: "bg-[#F3F3F3]",
    borderClass: "border-gray-300",
    textDark: true,
    usage: "Backgrounds, pill tabs & card fills",
  },
];

export const TypographyColorSection: React.FC = () => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 2000);
    } catch (err) {
      console.error("Failed to copy color hex", err);
    }
  };

  return (
    <section id="design-tokens" className="py-20 md:py-28 bg-slate-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF7ED] border border-[#FB923C]/30 shadow-2xs mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              Design System
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Typography & <span className="text-[#F97316]">Color Palette</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 font-normal">
            A cohesive visual foundation engineered for clarity, accessibility, and high conversion in daily mobile grocery commerce.
          </p>
        </div>

        {/* Top: Typography Showcase */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200/80 shadow-md mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Giant Font Name & Alphabet */}
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
                Primary Typeface
              </span>
              <div className="text-5xl sm:text-6xl font-extrabold tracking-tight text-gray-900">
                Satoshi / Geist
              </div>
              <p className="text-sm sm:text-base text-gray-600 font-normal leading-relaxed">
                A clean, geometric sans-serif font pairing outstanding legibility with modern elegance. Highly optimized for dense mobile item catalogs and numeric quantities.
              </p>

              {/* Character Samples */}
              <div className="pt-4 border-t border-gray-100 space-y-1.5 font-mono text-xs sm:text-sm text-gray-700 tracking-wider">
                <div className="font-semibold text-gray-900">ABCDEFGHIJKLMNOPQRSTUVWXYZ</div>
                <div className="text-gray-500">abcdefghijklmnopqrstuvwxyz</div>
                <div className="text-[#F97316] font-bold">0123456789 (!@#$%^&*?)</div>
              </div>
            </div>

            {/* Right: Weights Preview Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-bold text-gray-600 uppercase">Bold 700</div>
                <div className="text-xl font-bold text-gray-900 mt-1">
                  Headline Titles
                </div>
                <div className="text-xs text-gray-600 mt-1">Hero banners, prices & alerts</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-bold text-gray-600 uppercase">Medium 500</div>
                <div className="text-xl font-medium text-gray-900 mt-1">
                  Card Headers & CTAs
                </div>
                <div className="text-xs text-gray-600 mt-1">Buttons, badges & nav items</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-bold text-gray-600 uppercase">Regular 400</div>
                <div className="text-xl font-normal text-gray-900 mt-1">
                  Body Descriptions
                </div>
                <div className="text-xs text-gray-600 mt-1">Product notes & nutritional specs</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-bold text-gray-600 uppercase">Light 300</div>
                <div className="text-xl font-light text-gray-900 mt-1">
                  Secondary Subtext
                </div>
                <div className="text-xs text-gray-600 mt-1">Timestamps, disclaimers & tags</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom: Color Palette Swatches */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200/80 shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-4 border-b border-gray-100">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
                Color Architecture
              </span>
              <h3 className="text-2xl font-bold text-gray-900 mt-0.5">
                Brand & UI Color Palette
              </h3>
            </div>
            <p className="text-xs text-gray-600 mt-2 sm:mt-0 font-medium">
              Click any color swatch to copy its HEX value
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {COLOR_SWATCHES.map((swatch) => (
              <div
                key={swatch.hex}
                onClick={() => handleCopy(swatch.hex)}
                className="group cursor-pointer rounded-2xl p-3 border border-gray-200/80 hover:border-gray-900/40 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                {/* Color Block */}
                <div
                  className={`w-full h-24 rounded-xl ${swatch.bgClass} ${
                    swatch.borderClass ? `border ${swatch.borderClass}` : ""
                  } shadow-xs flex items-end p-2 transition-transform group-hover:scale-[1.03]`}
                >
                  <span
                    className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md ${
                      swatch.textDark ? "bg-black/10 text-black" : "bg-black/40 text-white"
                    }`}
                  >
                    {copiedHex === swatch.hex ? "Copied!" : swatch.hex}
                  </span>
                </div>

                {/* Swatch Meta */}
                <div className="pt-3">
                  <div className="text-xs font-bold text-gray-900">
                    {swatch.name}
                  </div>
                  <div className="text-[11px] text-gray-600 mt-0.5 leading-snug">
                    {swatch.usage}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
