import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactSection } from "@/components/sections";
import { PortfolioCategoryNav } from "@/components/portfolio/PortfolioCategoryNav";
import { ZiriseCard } from "@/components/portfolio/ZiriseCard";

export const metadata: Metadata = {
  title: "Mobile Apps",
  description:
    "Explore mobile applications and product case studies designed and engineered by VDS Sphere.",
  alternates: {
    canonical: "/portfolio/mobile",
  },
  openGraph: {
    title: "Mobile Apps | VDS Sphere",
    description:
      "Explore mobile applications and product case studies designed and engineered by VDS Sphere.",
    url: "/portfolio/mobile",
    type: "website",
  },
};

export default function MobilePortfolioPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />

      <main className="flex-grow">
        <section className="relative overflow-hidden pt-16 pb-12 bg-gradient-to-b from-slate-50 to-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 max-w-4xl mx-auto leading-[1.1]">
              Mobile Apps
            </h1>
            <p className="mt-4 text-base sm:text-xl text-gray-600 max-w-2xl mx-auto font-normal leading-relaxed">
              Intuitive mobile products and end-to-end case studies crafted for
              modern users.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <PortfolioCategoryNav active="mobile" />
            <div className="space-y-16">
              <ZiriseCard />
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
