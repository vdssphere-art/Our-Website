import React from "react";

export const ProblemSolutionSection: React.FC = () => {
  return (
    <section id="problem-solution" className="py-20 md:py-28 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Pill Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF7ED] border border-[#FB923C]/30 shadow-2xs mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              The Challenge & Vision
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Making Mobile E-Commerce Fast & Effortless
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 font-normal">
            How we shaped Zirise into a clean, intuitive shopping app built for curated discovery and frictionless checkout.
          </p>
        </div>

        {/* Dual Cards: Problem Statement vs Possible Solution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Problem Statement Card */}
          <div className="relative rounded-3xl p-8 sm:p-10 bg-slate-50 border border-slate-200/80 flex flex-col justify-between hover:shadow-lg transition-all">
            <div>
              {/* Header Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-bold uppercase tracking-wider mb-6">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                Problem Statement
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight">
                Mobile Shopping Flows Felt Cluttered & Slow
              </h3>

              <p className="text-gray-600 text-base leading-relaxed mb-6 font-normal">
                Online shoppers want to browse deals quickly, understand their real savings before paying, and complete checkout without friction. Many mobile storefronts bury filters, obscure discount totals, and rely on clunky payment flows that lead to cart abandonment.
              </p>

              {/* Problem Bullets */}
              <ul className="space-y-3.5 pt-2 border-t border-slate-200 text-sm text-gray-700 font-medium">
                <li className="flex items-start gap-3">
                  <span className="shrink-0 w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs font-bold mt-0.5">
                    ✕
                  </span>
                  <span>
                    <strong>Cluttered Product Discovery:</strong> Hard-to-scan catalogs and buried sort/filter options slowed down browsing.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="shrink-0 w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs font-bold mt-0.5">
                    ✕
                  </span>
                  <span>
                    <strong>Unclear Savings & Pricing:</strong> Shoppers had to guess their final payable amount, discounts, and shipping fees.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="shrink-0 w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs font-bold mt-0.5">
                    ✕
                  </span>
                  <span>
                    <strong>Checkout Drop-Off:</strong> Extra steps and unpolished payment transitions discouraged completing orders on mobile.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs text-gray-600">
              <span>Identified in Initial Research Phase</span>
              <span className="font-semibold text-red-600">High Cart Abandonment</span>
            </div>
          </div>

          {/* Possible Solution Card */}
          <div className="relative rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-[#FFF7ED] to-amber-50/50 border border-[#FB923C]/30 flex flex-col justify-between hover:shadow-lg transition-all">
            <div>
              {/* Header Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#FB923C]/40 text-[#EA580C] text-xs font-bold uppercase tracking-wider mb-6 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
                Possible Solution
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight">
                Curated Collections & Seamless Razorpay Checkout
              </h3>

              <p className="text-gray-700 text-base leading-relaxed mb-6 font-normal">
                We designed a clean end-to-end shopping experience centered on easy discovery, upfront bill transparency, and direct Razorpay checkout right from the bag screen.
              </p>

              {/* Solution Bullets */}
              <ul className="space-y-3.5 pt-2 border-t border-[#FB923C]/20 text-sm text-gray-800 font-medium">
                <li className="flex items-start gap-3">
                  <span className="shrink-0 w-5 h-5 rounded-full bg-[#F97316] text-white flex items-center justify-center text-xs font-bold mt-0.5">
                    ✓
                  </span>
                  <span>
                    <strong>Curated Collections:</strong> Crisp 2-column product grids with wishlist hearts, discount tags, and floating Sort/Filter controls.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="shrink-0 w-5 h-5 rounded-full bg-[#F97316] text-white flex items-center justify-center text-xs font-bold mt-0.5">
                    ✓
                  </span>
                  <span>
                    <strong>Transparent Bag & Bill Details:</strong> Live savings banner, MRP vs. discount breakdown, free shipping callout, and quantity steppers.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="shrink-0 w-5 h-5 rounded-full bg-[#F97316] text-white flex items-center justify-center text-xs font-bold mt-0.5">
                    ✓
                  </span>
                  <span>
                    <strong>Razorpay Checkout Integration:</strong> Persistent payable bar handing off directly to Razorpay for fast, secure mobile payments.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-[#FB923C]/20 flex items-center justify-between text-xs text-gray-700">
              <span>Delivered in Zirise App</span>
              <span className="font-semibold text-[#EA580C]">Streamlined E-Commerce UX</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
