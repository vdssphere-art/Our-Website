import React from "react";
import Link from "next/link";
import { Sparkles, BookOpen } from "lucide-react";

interface BlogHeroProps {
  totalCount: number;
}

export const BlogHero: React.FC<BlogHeroProps> = ({ totalCount }) => {
  return (
    <section className="relative overflow-hidden pt-14 pb-12 md:pt-20 md:pb-16 bg-gradient-to-b from-slate-50 via-white to-white border-b border-gray-100">
      {/* Background Decorative Ambient Gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-br from-orange-100/50 via-amber-100/30 to-transparent blur-3xl opacity-70 rounded-full"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Breadcrumb Navigation */}
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-gray-500 mb-6">
          <Link href="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-black">Blogs & Engineering Insights</span>
        </div>

        {/* Pill Badge */}
        <div className="flex justify-center mb-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF7ED] border border-[#FB923C]/40 text-[#EA580C] text-xs font-bold uppercase tracking-wider shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
            <span>VDS_SPHERE Journal</span>
            <span className="text-orange-300">|</span>
            <span className="text-gray-700 font-medium">
              {totalCount} Articles Published
            </span>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 max-w-4xl mx-auto leading-[1.1]">
          Engineering, Design & Digital Strategy
        </h1>

        {/* Subtitle */}
        <p className="mt-5 text-base sm:text-xl text-gray-600 max-w-2xl mx-auto font-normal leading-relaxed">
          Deep dives, production case studies, and architectural blueprints from our freelance software & design studio.
        </p>
      </div>
    </section>
  );
};
