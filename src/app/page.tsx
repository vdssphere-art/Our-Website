import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  HeroSection,
  ServicesSection,
  ProblemSection,
  AboutSection,
  ProjectGallery,
  FAQ,
} from "@/components/sections";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation Bar */}
      <Navbar />

      {/* Main Landing Page Content divided into modular sections */}
      <main className="flex-grow">
        <HeroSection />
        <ServicesSection />
        <ProblemSection />
        <ProjectGallery />
        <AboutSection />
        <FAQ />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
