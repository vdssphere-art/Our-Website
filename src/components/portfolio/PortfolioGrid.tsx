import React from "react";
import Link from "next/link";
import { ArrowRight, Globe, Smartphone } from "lucide-react";

const PORTFOLIO_CATEGORIES = [
  {
    id: "web",
    title: "Web Platforms",
    href: "/portfolio/web",
    description:
      "Fast, responsive web applications and storefronts built with Next.js, Tailwind CSS, and modern frontend architecture.",
    projectCount: "3 Projects",
    image: "/images/portfolio/clothing/1_hero.png",
    cta: "View Web Platforms",
    icon: Globe,
    isPhoneMockup: false,
  },
  {
    id: "mobile",
    title: "Mobile Apps",
    href: "/portfolio/mobile",
    description:
      "End-to-end mobile experiences featuring intuitive flows, custom interactions, and full case study breakdowns.",
    projectCount: "1 Project",
    image: "/images/zirise/home-screen.jpg",
    cta: "View Mobile Apps",
    icon: Smartphone,
    isPhoneMockup: true,
  },
];

export const PortfolioGrid: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PORTFOLIO_CATEGORIES.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.id}
                href={category.href}
                className="group relative flex flex-col rounded-3xl overflow-hidden bg-gradient-to-br from-orange-50/40 via-white to-amber-50/20 border border-orange-100 shadow-lg hover:shadow-2xl hover:border-[#F97316]/50 transition-all duration-300"
              >
                {/* Preview */}
                {category.isPhoneMockup ? (
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-orange-100 bg-gradient-to-br from-orange-50/70 via-white to-amber-50/50 flex items-center justify-center p-4">
                    <div className="h-full rounded-[24px] p-1.5 bg-black border-[3px] border-gray-900 shadow-2xl group-hover:scale-105 transition-transform duration-500">
                      <img
                        src={category.image}
                        alt={category.title}
                        className="h-full w-auto rounded-[18px] object-contain"
                      />
                    </div>
                    <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs border border-orange-100 text-xs font-bold text-[#EA580C] shadow-xs">
                      {category.projectCount}
                    </span>
                  </div>
                ) : (
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-orange-100 bg-slate-950">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs border border-orange-100 text-xs font-bold text-[#EA580C] shadow-xs">
                      {category.projectCount}
                    </span>
                  </div>
                )}

                {/* Content */}
                <div className="flex flex-col flex-grow p-7 sm:p-8">
                  <div className="w-11 h-11 rounded-xl bg-[#FFF7ED] border border-[#FB923C]/40 flex items-center justify-center text-[#F97316] mb-5">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 mb-3">
                    {category.title}
                  </h2>

                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8 flex-grow">
                    {category.description}
                  </p>

                  <div className="inline-flex items-center gap-2 text-sm font-bold text-[#EA580C] group-hover:gap-3 transition-all">
                    <span>{category.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
