import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  VMHero,
  VMProjectOverview,
  VMScreenShowcase,
  VMFeatureBreakdown,
  VMProductShowcase,
  VMResultsSection,
  VMCaseStudyNav,
} from "@/components/vayumandal";

export const metadata: Metadata = {
  title:
    "Vayumandal Innovations — Drone Technology Platform Case Study | VDS_SPHERE",
  description:
    "Full-stack website design & engineering case study for Vayumandal Innovations — India's indigenous drone technology startup. FPV racing drones, defense UAVs, LED advertising drones, and STEM education programs.",
};

export default function VayumandalCaseStudyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#060d1a]">
      {/* Global Navigation */}
      <Navbar />

      {/* Case Study Content */}
      <main className="flex-grow">
        {/* Cinematic Hero with Video Background */}
        <VMHero />

        {/* Project Overview & Brief */}
        <VMProjectOverview />

        {/* Full-Bleed Screenshot Gallery */}
        <VMScreenShowcase />

        {/* What We Built — Feature Breakdown */}
        <VMFeatureBreakdown />

        {/* Product Deep-Dives */}
        <VMProductShowcase />

        {/* Impact & Results */}
        <VMResultsSection />

        {/* Next Case Study & CTA */}
        <VMCaseStudyNav />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
