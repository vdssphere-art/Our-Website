import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CaseStudyHero } from "@/components/case-study/CaseStudyHero";
import { ProblemSolutionSection } from "@/components/case-study/ProblemSolutionSection";
import { WireframesGallery } from "@/components/case-study/WireframesGallery";
import { DesignProcessSection } from "@/components/case-study/DesignProcessSection";
import { VisualDesignSection } from "@/components/case-study/VisualDesignSection";
import { CaseStudyNav } from "@/components/case-study/CaseStudyNav";

export const metadata: Metadata = {
  title: "Zirise App — Mobile E-Commerce Case Study",
  description:
    "UI/UX design and frontend development case study for Zirise App — a mobile e-commerce platform featuring curated collections, clear bag breakdowns, and Razorpay checkout integration.",
  alternates: {
    canonical: "/portfolio/zirise",
  },
  openGraph: {
    title: "Zirise App — Mobile E-Commerce Case Study | VDS Sphere",
    description:
      "Mobile e-commerce platform featuring curated collections, clear bag breakdowns, and Razorpay checkout integration.",
    url: "/portfolio/zirise",
    type: "article",
    images: [{ url: "/images/zirise/home-screen.jpg", alt: "Zirise App" }],
  },
};

export default function ZiriseCaseStudyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Global Navigation Bar */}
      <Navbar />

      {/* Case Study Content Sections */}
      <main className="flex-grow">
        {/* Hero & Overview */}
        <CaseStudyHero />

        {/* Problem Statement vs Proposed Solution */}
        <ProblemSolutionSection />

        {/* High-Fidelity Wireframes Gallery */}
        <WireframesGallery />

        {/* 5-Stage Design Thinking Process */}
        <DesignProcessSection />

        {/* Visual Design Spotlight with Hotspots */}
        <VisualDesignSection />

        {/* Next Case Study & CTA Footer */}
        <CaseStudyNav />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
