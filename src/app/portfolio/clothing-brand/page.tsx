import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactSection } from "@/components/sections";

export const metadata: Metadata = {
  title: "Clothing Brand E-Commerce Template",
  description:
    "High-fashion apparel storefront built with Next.js App Router and Tailwind CSS. Features dynamic lookbook carousels, responsive product grids, instant color swatches, and video reels.",
  alternates: {
    canonical: "/portfolio/clothing-brand",
  },
  openGraph: {
    title: "Clothing Brand E-Commerce Template | VDS Sphere",
    description:
      "High-fashion apparel storefront built with Next.js App Router and Tailwind CSS.",
    url: "/portfolio/clothing-brand",
    type: "article",
    images: [
      {
        url: "/images/portfolio/clothing/1_hero.png",
        alt: "Modern Clothing Brand E-Commerce Template",
      },
    ],
  },
};

const FEATURES = [
  {
    title: "1. Immersive Hero & Dynamic Lookbook Switcher",
    image: "/images/portfolio/clothing/1_hero.png",
    type: "image" as const,
    badge: "Hero Section",
    description:
      "A high-contrast hero banner designed to immediately hook visitors with luxury fashion typography, a live promotional marquee banner, and an interactive thumbnail switcher that smoothly updates the featured signature look.",
    techDetails: [
      "Next.js Image optimization with responsive srcset",
      "Dynamic background transition states",
      "CSS Marquee animation for announcement bar",
      "Floating action buttons with subtle backdrop blur",
    ],
  },
  {
    title: "2. Fresh Fits Catalog & Instant Color Swatches",
    image: "/images/portfolio/clothing/2_catalog.png",
    type: "image" as const,
    badge: "Catalog & Product Grid",
    description:
      "A high-conversion product catalog showcasing seasonal releases. Customers can interact with round color swatches to instantly preview alternate model looks and product colorways without leaving the grid.",
    techDetails: [
      "Dynamic hover image swaps for on-model vs flat-lay previews",
      "Color swatch state management with zero layout shifts",
      "Discount and New Arrival badge indicators",
      "Responsive 3-column desktop and single-column mobile layout",
    ],
  },
  {
    title: "3. Women's Editorial Feature & Pricing Tiers",
    image: "/images/portfolio/clothing/3_feature.png",
    type: "image" as const,
    badge: "Spotlight Banner",
    description:
      "An editorial split-screen spotlight celebrating women's daily wear. Combines editorial portraiture with clear value propositions and an accessible 'Pricing start from' pill badge.",
    techDetails: [
      "Asymmetric split-grid layout for editorial storytelling",
      "Subtle slide pagination indicators for seasonal look collections",
      "Direct collection call-to-action routing",
      "Accessible typography hierarchy and contrast compliance",
    ],
  },
  {
    title: "4. Full-Width Runway Video Reel Showcase",
    video: "/videos/portfolio/clothing_preview.mp4",
    type: "video" as const,
    badge: "Dynamic Video",
    description:
      "An integrated 6-second high-definition video banner presenting models in motion. Elevates the brand aesthetic from a standard static shop into a high-fashion runway experience.",
    techDetails: [
      "HTML5 video with playsinline, autoplay, loop, and muted attributes",
      "Dark overlay gradient ensuring contrast for foreground copy",
      "Floating pause/play media toggle button",
      "Optimized streaming with minimal initial payload",
    ],
  },
  {
    title: "5. Brand Values & Sustainable Craftsmanship Cards",
    image: "/images/portfolio/clothing/4_values.png",
    type: "image" as const,
    badge: "Trust & Pillars",
    description:
      "Elevated feature cards outlining the brand's core commitments: premium fabrics, timeless silhouettes, and sustainable manufacturing practices with curated tag badges.",
    techDetails: [
      "Curved container cards with subtle borders and shadows",
      "Dual-image floating card aesthetics",
      "Interactive pill badges (High-quality, Durable, Eco-friendly)",
      "Clean whitespace architecture",
    ],
  },
  {
    title: "6. Minimal Street Style Journal & Editorial Hub",
    image: "/images/portfolio/clothing/5_editorial.png",
    type: "image" as const,
    badge: "Editorial & SEO",
    description:
      "A content-driven journal offering styling tips, seasonal advice, and capsule wardrobe guides. Drives high organic search authority while keeping shoppers engaged with fashion inspirations.",
    techDetails: [
      "Asymmetric 2-column featured blog layout",
      "Reading time and published date metadata tags",
      "Category filter tags (Fashion Tips, Style Guide)",
      "Engaging card hover animations",
    ],
  },
];

export default function ClothingBrandCaseStudyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-900 selection:bg-orange-500 selection:text-white">
      {/* Global Navigation Bar */}
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-12 pb-20 md:pt-16 md:pb-28 bg-gradient-to-b from-orange-50/40 via-white to-white border-b border-gray-100 overflow-hidden">
          {/* Background Decorative Gradients */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-br from-orange-100/40 via-amber-100/30 to-transparent blur-3xl opacity-70 rounded-full"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-40 right-10 w-96 h-96 bg-orange-100/30 blur-3xl rounded-full"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Back link */}
            <div className="mb-6">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-600 hover:text-[#EA580C] transition-colors"
              >
                <span aria-hidden="true">&larr;</span>
                <span>Back to All Projects</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              <div className="lg:col-span-7 space-y-6">
                {/* Pill Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF7ED] border border-[#FB923C]/30 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                    Web App & Storefront
                  </span>
                  <span className="text-gray-300">|</span>
                  <span className="text-xs font-medium text-gray-700">
                    Next.js + Tailwind CSS
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.1]">
                  Modern Clothing Brand <span className="text-[#F97316]">E-Commerce Template</span>
                </h1>

                <p className="text-lg sm:text-xl text-gray-600 font-normal leading-relaxed max-w-2xl">
                  A modern, minimalist apparel e-commerce web application engineered with Next.js App Router and Tailwind CSS. Designed with editorial aesthetics, micro-interactions, dynamic video reels, and seamless catalog browsing.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <a
                    href="https://dripcroc-tau.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-7 py-4 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white font-bold text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95 flex items-center gap-2.5"
                  >
                    <span>Launch Live Website</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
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
                    href="/#contact"
                    className="px-7 py-4 rounded-xl bg-white hover:bg-orange-50/50 border border-gray-200 text-gray-900 font-bold text-sm transition-all shadow-xs active:scale-95"
                  >
                    Build A Similar Store
                  </Link>
                </div>
              </div>

              {/* Quick Tech Specs Card */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl bg-white border border-orange-100 p-8 shadow-xl">
                  <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F97316]" />
                    Project Architecture
                  </h2>

                  <div className="space-y-4 text-sm">
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-500">Framework</span>
                      <span className="font-semibold text-gray-900">Next.js (App Router)</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-500">Styling</span>
                      <span className="font-semibold text-gray-900">Tailwind CSS</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-500">Language</span>
                      <span className="font-semibold text-gray-900">TypeScript</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-500">Motion & Interaction</span>
                      <span className="font-semibold text-gray-900">Framer Motion & CSS Animations</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-500">Deployment</span>
                      <span className="font-semibold text-gray-900">Vercel Edge Network</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-gray-500">Live Demo</span>
                      <a
                        href="https://dripcroc-tau.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#EA580C] hover:text-[#C2410C] font-semibold underline underline-offset-4"
                      >
                        dripcroc-tau.vercel.app ↗
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section Showcase Walkthrough */}
        <section className="py-20 md:py-28 bg-gradient-to-b from-white via-orange-50/20 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C] bg-[#FFF7ED] px-3.5 py-1.5 rounded-full border border-[#FB923C]/30 shadow-2xs">
                Design & Engineering Breakdown
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mt-4">
                Key Interface <span className="text-[#F97316]">Modules</span>
              </h2>
              <p className="text-gray-600 text-base sm:text-lg mt-4">
                Explore each major section of the storefront, engineered for visual elegance, speed, and customer conversion.
              </p>
            </div>

            <div className="space-y-20">
              {FEATURES.map((feature, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl bg-white border border-orange-100/80 p-6 sm:p-10 lg:p-12 shadow-xl hover:shadow-2xl transition-all"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    {/* Media Container */}
                    <div className="lg:col-span-7">
                      <div className="rounded-2xl overflow-hidden bg-slate-950 border border-gray-200 shadow-xl aspect-[16/9.5] flex items-center justify-center">
                        {feature.type === "video" && feature.video ? (
                          <video
                            src={feature.video}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <img
                            src={feature.image}
                            alt={feature.title}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        )}
                      </div>
                    </div>

                    {/* Text Details */}
                    <div className="lg:col-span-5 space-y-6">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF7ED] border border-[#FB923C]/30 text-[#EA580C] text-xs font-bold uppercase tracking-wider shadow-2xs">
                        {feature.badge}
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug">
                        {feature.title}
                      </h3>

                      <p className="text-gray-600 text-base leading-relaxed">
                        {feature.description}
                      </p>

                      <div className="pt-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                          Engineering Highlights
                        </h4>
                        <ul className="space-y-2.5">
                          {feature.techDetails.map((detail, dIdx) => (
                            <li key={dIdx} className="flex items-start gap-2.5 text-sm text-gray-700">
                              <span className="text-[#F97316] font-bold mt-0.5">✓</span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live CTA & Navigation */}
        <section className="py-20 bg-slate-50 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {/* Previous Case Study Link (Zirise) */}
              <div className="rounded-3xl bg-white border border-orange-100 p-8 sm:p-10 flex flex-col justify-between group hover:border-[#F97316]/50 shadow-md hover:shadow-xl transition-all">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                    Featured Case Study
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2 group-hover:text-[#EA580C] transition-colors">
                    Zirise App — Mobile E-Commerce Platform
                  </h3>
                  <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                    Explore our design thinking and mobile development case study for the Zirise e-commerce app with curated collections and Razorpay checkout.
                  </p>
                </div>

                <div className="pt-8 mt-6 border-t border-gray-100">
                  <Link
                    href="/portfolio/zirise"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#EA580C] hover:text-[#C2410C] transition-colors"
                  >
                    <span>Read Zirise Case Study</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>

              {/* Live Website Direct Launch */}
              <div className="rounded-3xl bg-gradient-to-br from-[#FFF7ED] via-white to-orange-50 border border-[#FB923C]/30 p-8 sm:p-10 flex flex-col justify-between shadow-md">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                    Ready to Experience?
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
                    Explore the Live Storefront
                  </h3>
                  <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                    Test the live animations, instant color swatches, responsive mobile layout, and sub-second page transitions yourself.
                  </p>
                </div>

                <div className="pt-8 mt-6 border-t border-orange-100 flex flex-wrap items-center gap-4">
                  <a
                    href="https://dripcroc-tau.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-sm font-bold transition-all shadow-lg shadow-orange-500/20 active:scale-95"
                  >
                    Open Live Demo &rarr;
                  </a>
                  <Link
                    href="/#contact"
                    className="px-6 py-3 rounded-xl bg-white hover:bg-orange-50 text-gray-900 border border-gray-200 text-sm font-semibold transition-all shadow-2xs"
                  >
                    Get a Quote
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Global Contact Section */}
        <ContactSection />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
