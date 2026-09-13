import React from "react";
import Link from "next/link";

export const PortfolioHero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-16 pb-12 bg-gradient-to-b from-slate-50 to-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Breadcrumb
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-gray-500 mb-6">
          <Link href="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-black">Portfolio</span>
        </div> */}

        {/* Pill Badge
        <div className="flex justify-center mb-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black text-white text-xs font-bold uppercase tracking-wider shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Selected Client Work
          </div>
        </div> */}

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 max-w-4xl mx-auto leading-[1.1]">
          Crafting Scalable Digital Products & Case Studies
        </h1>

        {/* Subtitle */}
        <p className="mt-4 text-base sm:text-xl text-gray-600 max-w-2xl mx-auto font-normal leading-relaxed">
          Explore how VDS_SPHERE designs, develops, and delivers high-performance mobile apps, web platforms, and design systems for forward-thinking brands.
        </p>
      </div>
    </section>
  );
};
