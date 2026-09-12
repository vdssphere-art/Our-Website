import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CaseStudyHero } from "@/components/case-study/CaseStudyHero";
import { ProblemSolutionSection } from "@/components/case-study/ProblemSolutionSection";
import { WireframesGallery } from "@/components/case-study/WireframesGallery";
import { DesignProcessSection } from "@/components/case-study/DesignProcessSection";
import { ProjectTimeline } from "@/components/case-study/ProjectTimeline";
import { VisualDesignSection } from "@/components/case-study/VisualDesignSection";
import { TypographyColorSection } from "@/components/case-study/TypographyColorSection";
import { CaseStudyNav } from "@/components/case-study/CaseStudyNav";

export const metadata: Metadata = {
  title: "Zirise App - UI/UX & Mobile E-Commerce Case Study | VDS_SPHERE",
  description:
    "Comprehensive UI/UX design and frontend development case study for Zirise App - an organic biotic milk & fresh dairy e-commerce mobile platform.",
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

        {/* 12-Week Project Timeline */}
        <ProjectTimeline />

        {/* Visual Design Spotlight with Hotspots */}
        <VisualDesignSection />

        {/* Typography & Color Architecture */}
        <TypographyColorSection />

        {/* Next Case Study & CTA Footer */}
        <CaseStudyNav />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
