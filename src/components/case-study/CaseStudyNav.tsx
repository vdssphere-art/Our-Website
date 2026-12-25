import React from "react";
import Link from "next/link";

export const CaseStudyNav: React.FC = () => {
  return (
    <section className="py-20 bg-gray-950 text-white relative overflow-hidden">
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-t from-[#F97316]/20 to-transparent blur-3xl opacity-50"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Next Case Study & Agency Hire CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Next Case Study Preview Card */}
          <div className="rounded-3xl bg-gray-900 border border-gray-800 p-8 flex flex-col justify-between hover:border-gray-700 transition-all group">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
                Next Case Study
              </span>
              <h3 className="text-2xl font-bold text-white mt-2 group-hover:text-orange-400 transition-colors">
                Modern Clothing Brand E-Commerce Template
              </h3>
              <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                A high-fashion apparel storefront built with Next.js App Router & Tailwind CSS, featuring dynamic lookbooks, instant swatches, and video reels.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-gray-800 flex items-center justify-between">
              <Link
                href="/portfolio/clothing-brand"
                className="text-sm font-semibold text-white group-hover:text-orange-400 flex items-center gap-2 transition-colors"
              >
                <span>Read Case Study</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <span className="text-xs text-gray-400">Next.js • Tailwind CSS • E-Commerce</span>
            </div>
          </div>

          {/* Agency Direct Inquiry Card */}
          <div className="rounded-3xl bg-gradient-to-br from-gray-900 via-gray-900 to-black border border-gray-800 p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
                Ready to build?
              </span>
              <h3 className="text-2xl font-bold text-white mt-2">
                Have a product idea you want to bring to life?
              </h3>
              <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                VDS_SPHERE crafts high-impact mobile apps, custom web software, and scalable digital products for ambitious startups and businesses.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-gray-800 flex flex-wrap items-center gap-4">
              <Link
                href="/#contact"
                className="px-6 py-3 rounded-xl bg-white text-black text-sm font-bold hover:bg-gray-200 transition-all shadow-md active:scale-95"
              >
                Get In Touch With Us &rarr;
              </Link>
              <Link
                href="/portfolio"
                className="px-6 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-white text-sm font-semibold transition-all"
              >
                View Full Portfolio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
