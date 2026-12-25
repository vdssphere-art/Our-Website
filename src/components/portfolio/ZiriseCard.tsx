import React from "react";
import Link from "next/link";

export const ZiriseCard: React.FC = () => {
  return (
    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-orange-50/40 via-white to-amber-50/30 text-gray-900 border border-orange-100 shadow-xl p-8 sm:p-12 lg:p-14">
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 w-[500px] h-[350px] bg-gradient-to-br from-orange-100/40 to-amber-100/30 blur-3xl opacity-70 rounded-full"
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Text */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF7ED] border border-[#FB923C]/40 text-[#EA580C] text-xs font-bold uppercase tracking-wider shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
            Featured Mobile App Case Study
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight">
            Zirise App —{" "}
            <span className="text-[#F97316]">
              Mobile E-Commerce Platform
            </span>
          </h2>

          <p className="text-gray-600 text-base sm:text-lg font-normal leading-relaxed">
            A modern mobile shopping experience featuring curated collections,
            clear bag and bill breakdowns, wishlist management, and seamless
            Razorpay checkout integration.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {["Mobile App", "E-Commerce", "UI/UX Design", "Razorpay", "Figma"].map(
              (tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-lg bg-white border border-orange-100/80 text-xs font-semibold text-gray-700 shadow-2xs"
                >
                  {tag}
                </span>
              )
            )}
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Link
              href="/portfolio/zirise"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white font-bold text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95 flex items-center gap-2"
            >
              <span>Read Full Case Study</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>

        {/* Right Image Mockup */}
        <div className="lg:col-span-5 flex justify-center">
          <Link
            href="/portfolio/zirise"
            className="group block relative max-w-[280px]"
          >
            <div className="rounded-[34px] p-2 bg-black border-4 border-gray-900 shadow-2xl group-hover:scale-105 transition-transform duration-500">
              <img
                src="/images/zirise/home-screen.jpg"
                alt="Zirise App Home Screen"
                className="rounded-[28px] w-full h-auto object-cover"
              />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};
