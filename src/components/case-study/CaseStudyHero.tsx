import React from "react";

export const CaseStudyHero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-16 md:pb-28 bg-gradient-to-b from-orange-50/30 via-white to-white border-b border-gray-100">
      {/* Background Decorative Ambient Gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-br from-orange-100/40 via-amber-100/30 to-transparent blur-3xl opacity-70 rounded-full"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-10 w-96 h-96 bg-orange-100/30 blur-3xl rounded-full"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Semantic Header & Copy */}
          <div className="lg:col-span-6 space-y-6">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF7ED] border border-[#FB923C]/30 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                UI/UX Case Study
              </span>
              <span className="text-gray-300">|</span>
              <span className="text-xs font-medium text-gray-700">
                E-Commerce Mobile App
              </span>
            </div>

            {/* Title with Logo */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-2.5 shadow-md border border-gray-100 flex items-center justify-center shrink-0">
                <img
                  src="/images/zirise/hero_logo.png"
                  alt="Zirise Brand Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.1]">
                Zirise <span className="text-[#F97316]">App</span>
              </h1>
            </div>

            {/* Subtitle / Value Proposition */}
            <p className="text-lg sm:text-xl text-gray-600 font-normal leading-relaxed max-w-xl">
              A mobile e-commerce platform built for discovering curated products across home and lifestyle, managing your bag effortlessly, and checking out securely with Razorpay.
            </p>

            {/* Project Quick Overview Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-gray-100">
              <div className="bg-white/80 backdrop-blur-xs p-3.5 rounded-xl border border-gray-100 shadow-xs">
                <div className="text-[11px] uppercase tracking-wider font-bold text-gray-600">
                  Client
                </div>
                <div className="text-sm font-semibold text-gray-900 mt-0.5">
                  Zirise
                </div>
              </div>
              <div className="bg-white/80 backdrop-blur-xs p-3.5 rounded-xl border border-gray-100 shadow-xs">
                <div className="text-[11px] uppercase tracking-wider font-bold text-gray-600">
                  Payments
                </div>
                <div className="text-sm font-semibold text-gray-900 mt-0.5">
                  Razorpay
                </div>
              </div>
              <div className="bg-white/80 backdrop-blur-xs p-3.5 rounded-xl border border-gray-100 shadow-xs">
                <div className="text-[11px] uppercase tracking-wider font-bold text-gray-600">
                  Platform
                </div>
                <div className="text-sm font-semibold text-gray-900 mt-0.5">
                  iOS & Android
                </div>
              </div>
              <div className="bg-white/80 backdrop-blur-xs p-3.5 rounded-xl border border-gray-100 shadow-xs">
                <div className="text-[11px] uppercase tracking-wider font-bold text-gray-600">
                  Our Role
                </div>
                <div className="text-sm font-semibold text-gray-900 mt-0.5">
                  UI/UX & Frontend
                </div>
              </div>
            </div>

            {/* Live Case Study Navigation Anchor Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#problem-solution"
                className="px-5 py-2.5 rounded-lg bg-black text-white text-sm font-semibold hover:bg-gray-800 transition-all shadow-sm active:scale-95 flex items-center gap-2"
              >
                <span>Explore Case Study</span>
                <span aria-hidden="true">&darr;</span>
              </a>
              <a
                href="#wireframes"
                className="px-5 py-2.5 rounded-lg bg-white border border-gray-200 text-gray-800 text-sm font-semibold hover:bg-gray-50 hover:border-gray-300 transition-all shadow-2xs"
              >
                View App Wireframes
              </a>
            </div>
          </div>

          {/* Right Column: Hero Visual Dual Mockup Showcase */}
          <div className="lg:col-span-6 relative flex justify-center items-center">
            {/* Ambient Background Glow */}
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-orange-200/40 via-amber-100/30 to-rose-100/20 blur-2xl pointer-events-none" />

            <div className="relative w-full max-w-[580px] flex items-center justify-center py-6">
              {/* Left Phone (Behind) */}
              <div className="relative z-10 w-[46%] sm:w-[48%] -mr-12 -rotate-2 transform hover:rotate-0 hover:scale-105 transition-transform duration-500 ease-out">
                <img
                  src="/images/zirise/hero_mockup_1.png"
                  alt="Zirise Main App Experience"
                  className="w-full h-auto object-contain drop-shadow-2xl"
                />
              </div>

              {/* Right Phone (Enlarged & On Top) */}
              <div className="relative z-20 w-[64%] sm:w-[68%] rotate-6 transform hover:rotate-0 hover:scale-105 transition-transform duration-500 ease-out">
                <img
                  src="/images/1.2.png"
                  alt="Zirise Checkout & Bag Experience"
                  className="w-full h-auto object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
