import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactSection } from "@/components/sections";
import { PortfolioCategoryNav } from "@/components/portfolio/PortfolioCategoryNav";
import { WebProjectCard } from "@/components/portfolio/WebProjectCard";
import { ClothingBrandCard } from "@/components/portfolio/ClothingBrandCard";

export const metadata: Metadata = {
  title: "Web Platforms",
  description:
    "Explore client websites and web platforms engineered by VDS Sphere — including AR Legal, Vayumandal Innovations, and custom storefront templates.",
  alternates: {
    canonical: "/portfolio/web",
  },
  openGraph: {
    title: "Web Platforms | VDS Sphere",
    description:
      "Explore client websites and web platforms engineered by VDS Sphere — including AR Legal, Vayumandal Innovations, and custom storefront templates.",
    url: "/portfolio/web",
    type: "website",
  },
};

export default function WebPortfolioPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />

      <main className="flex-grow">
        <section className="relative overflow-hidden pt-16 pb-12 bg-gradient-to-b from-slate-50 to-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 max-w-4xl mx-auto leading-[1.1]">
              Web Platforms
            </h1>
            <p className="mt-4 text-base sm:text-xl text-gray-600 max-w-2xl mx-auto font-normal leading-relaxed">
              Client websites, web applications, and storefronts built for
              speed, clarity, and scale.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <PortfolioCategoryNav active="web" />
            <div className="space-y-16">
              <WebProjectCard
                badge="Client Website"
                titlePrefix="AR Legal —"
                titleAccent="International Trade Law Firm"
                description="Website for a boutique international trade law practice based in Brussels and New Delhi, advising governments and companies on WTO disputes, trade defence, customs, and ESG regulatory compliance."
                liveUrl="https://www.rainalegal.com/"
                tags={[
                  "Law Firm",
                  "International Trade",
                  "Corporate Website",
                  "Editorial Design",
                  "Responsive UX",
                ]}
                images={[
                  {
                    label: "Homepage",
                    src: "/images/portfolio/rainalegal.png",
                  },
                ]}
              />

              <WebProjectCard
                badge="Client Website"
                titlePrefix="Vayumandal Innovations —"
                titleAccent="UAV & Defense Tech"
                description="Website for an indigenous Indian UAV manufacturer featuring FPV drones, VTOL platforms, kamikaze drones, drone training programs, components store, and an operational reach showcase."
                liveUrl="https://www.vayumandalinnovations.com/"
                caseStudyUrl="/portfolio/vayumandal"
                tags={[
                  "UAV & Defense Tech",
                  "Product Catalog",
                  "Interactive UI",
                  "Responsive UX",
                ]}
                images={[
                  {
                    label: "Operational Footprint",
                    src: "/images/portfolio/vayumandalinnovations-products.png",
                  },
                  {
                    label: "Hero Showcase",
                    src: "/images/portfolio/vayumandalinnovations.png",
                  },
                ]}
              />

              <ClothingBrandCard />
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
