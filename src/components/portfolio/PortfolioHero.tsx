import React from "react";

export const PortfolioHero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-16 pb-12 bg-gradient-to-b from-slate-50 to-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 max-w-4xl mx-auto leading-[1.1]">
          Crafting Scalable Digital Products & Case Studies
        </h1>

        <p className="mt-4 text-base sm:text-xl text-gray-600 max-w-2xl mx-auto font-normal leading-relaxed">
          Explore how VDS_SPHERE designs, develops, and delivers
          high-performance web platforms and mobile apps for forward-thinking
          brands.
        </p>
      </div>
    </section>
  );
};
