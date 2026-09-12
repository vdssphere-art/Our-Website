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
            Bridging Farm Freshness & Mobile Convenience
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 font-normal">
            How we transformed a traditional organic dairy supply chain into an intuitive, high-converting mobile subscription platform.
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
                Daily Essentials Ordering Was Fragmented & Rigid
              </h3>

              <p className="text-gray-600 text-base leading-relaxed mb-6 font-normal">
                Modern consumers want authentic, unadulterated organic milk delivered before breakfast. However, existing delivery apps suffer from complex schedule management, opaque sourcing details, rigid cancellation policies, and clunky checkout steps that lead to high churn.
              </p>

              {/* Problem Bullets */}
              <ul className="space-y-3.5 pt-2 border-t border-slate-200 text-sm text-gray-700 font-medium">
                <li className="flex items-start gap-3">
                  <span className="shrink-0 w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs font-bold mt-0.5">
                    ✕
                  </span>
                  <span>
                    <strong>Inflexible Schedules:</strong> Users could not easily pause or skip deliveries when traveling without contacting customer support.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="shrink-0 w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs font-bold mt-0.5">
                    ✕
                  </span>
                  <span>
                    <strong>Lack of Farm Transparency:</strong> Shoppers had little visibility into batch testing, farm origin, or pasteurization timelines.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="shrink-0 w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs font-bold mt-0.5">
                    ✕
                  </span>
                  <span>
                    <strong>High Cart Drop-off:</strong> Checkout flows took up to 6 screens for simple routine recurring orders.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs text-gray-600">
              <span>Identified in Initial User Research Phase</span>
              <span className="font-semibold text-red-600">High Churn Rate</span>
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
                Frictionless 1-Tap Subscriptions & Verified Freshness
              </h3>

              <p className="text-gray-700 text-base leading-relaxed mb-6 font-normal">
                We engineered an end-to-end mobile experience focused on autonomy and delight: 1-click subscription management with calendar-based delivery controls, transparent farm-to-table traceability, and streamlined instant purchasing.
              </p>

              {/* Solution Bullets */}
              <ul className="space-y-3.5 pt-2 border-t border-[#FB923C]/20 text-sm text-gray-800 font-medium">
                <li className="flex items-start gap-3">
                  <span className="shrink-0 w-5 h-5 rounded-full bg-[#F97316] text-white flex items-center justify-center text-xs font-bold mt-0.5">
                    ✓
                  </span>
                  <span>
                    <strong>Smart Subscription Scheduler:</strong> Intuitive calendar controls to toggle, swap bottle sizes, or pause delivery with a single swipe.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="shrink-0 w-5 h-5 rounded-full bg-[#F97316] text-white flex items-center justify-center text-xs font-bold mt-0.5">
                    ✓
                  </span>
                  <span>
                    <strong>Biotic Farm Verification:</strong> Direct farm profile cards with daily quality certificates and temperature logging.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="shrink-0 w-5 h-5 rounded-full bg-[#F97316] text-white flex items-center justify-center text-xs font-bold mt-0.5">
                    ✓
                  </span>
                  <span>
                    <strong>Express 1-Click Buy Now:</strong> Instant order placement reducing repetitive micro-transactions to under 3 seconds.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-[#FB923C]/20 flex items-center justify-between text-xs text-gray-700">
              <span>Delivered in Production MVP</span>
              <span className="font-semibold text-[#EA580C]">94% Recurring Retention</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
