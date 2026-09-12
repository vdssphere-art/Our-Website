import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PortfolioHero } from "@/components/portfolio/PortfolioHero";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { ContactSection } from "@/components/sections";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies | VDS_SPHERE Freelance Agency",
  description:
    "Explore case studies and digital products built by VDS_SPHERE — spanning mobile applications, web platforms, and design systems.",
};

export default function PortfolioPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Global Navigation Bar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow">
        <PortfolioHero />
        <PortfolioGrid />
        <ContactSection />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
