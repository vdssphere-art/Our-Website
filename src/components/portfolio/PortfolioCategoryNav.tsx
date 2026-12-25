import React from "react";
import Link from "next/link";
import { ArrowLeft, Globe, Smartphone } from "lucide-react";

interface PortfolioCategoryNavProps {
  active: "web" | "mobile";
}

const categories = [
  {
    id: "web" as const,
    label: "Web Platforms",
    href: "/portfolio/web",
    icon: Globe,
  },
  {
    id: "mobile" as const,
    label: "Mobile Apps",
    href: "/portfolio/mobile",
    icon: Smartphone,
  },
];

export const PortfolioCategoryNav: React.FC<PortfolioCategoryNavProps> = ({
  active,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
      <Link
        href="/portfolio"
        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-gray-900 transition-colors w-fit"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Portfolio</span>
      </Link>

      <div className="flex flex-wrap items-center gap-2">
        {categories.map(({ id, label, href, icon: Icon }) => {
          const isActive = active === id;
          return (
            <Link
              key={id}
              href={href}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                isActive
                  ? "bg-[#F97316] text-white shadow-md shadow-orange-500/20"
                  : "bg-orange-50/40 text-gray-700 hover:bg-orange-100/50 border border-orange-100"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
