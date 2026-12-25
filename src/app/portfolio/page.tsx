import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PortfolioHero } from "@/components/portfolio/PortfolioHero";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { ContactSection } from "@/components/sections";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description:
    "Explore case studies and digital products built by VDS Sphere — spanning web platforms and mobile applications.",
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: "Portfolio & Case Studies | VDS Sphere",
    description:
      "Explore case studies and digital products built by VDS Sphere — spanning web platforms and mobile applications.",
    url: "/portfolio",
    type: "website",
  },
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
