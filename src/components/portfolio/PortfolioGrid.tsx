"use client";

import React, { useState } from "react";
import Link from "next/link";

interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  filterTag: "mobile" | "ecommerce" | "web" | "uiux";
  description: string;
  tags: string[];
  metrics: string;
  link: string;
  featured?: boolean;
  image: string;
}

const PROJECTS: PortfolioProject[] = [
  {
    id: "zirise",
    title: "Zirise App - Organic Dairy E-Commerce",
    category: "Mobile App & UI/UX Design",
    filterTag: "mobile",
    description:
      "Farm-to-door organic biotic milk & fresh dairy e-commerce mobile platform with 1-click recurring subscriptions, calendar delivery controls, and real-time freshness tracking.",
    tags: ["Mobile App", "E-Commerce", "UI/UX Design", "Figma", "12 Weeks"],
    metrics: "94% Monthly Retention • 3.2s Fast Checkout",
    link: "/portfolio/zirise",
    featured: true,
    image: "/images/zirise/hero_mockup_2.png",
  },
  {
    id: "vayumandal",
    title: "Vayumandal Innovations",
    category: "Drone Technology Platform",
    filterTag: "web",
    description:
      "Full-stack website for India's indigenous drone technology startup. Featuring interactive 3D drone visualizers, custom product configurators, and an e-commerce store.",
    tags: ["Next.js", "Three.js", "Framer Motion", "Web Platform"],
    metrics: "15+ Pages • 100% Mobile Responsive",
    link: "/portfolio/vayumandal",
    image: "/images/vayumandal/vm-10.png",
  },
  {
    id: "saas-dashboard",
    title: "SaaS Analytics & Operations Suite",
    category: "Full-Stack Web App",
    filterTag: "web",
    description:
      "Real-time interactive business intelligence portal with low-latency telemetry streaming, custom chart builders, and granular role permissions.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Data Viz"],
    metrics: "10k+ Daily Active Users • 99.99% Uptime",
    link: "#",
    image: "/images/projects/project-1.jpg",
  },
  {
    id: "fintech-wallet",
    title: "FinTech Neo-Banking & Multi-Currency Cards",
    category: "Mobile Application",
    filterTag: "mobile",
    description:
      "Sleek financial interface engineered for cross-border merchant payments, instant virtual credit card issuance, and automated yield savings.",
    tags: ["FinTech", "Mobile UI", "React Native", "Security"],
    metrics: "$12M+ Monthly Volume Processed",
    link: "#",
    image: "/images/projects/project-2.jpg",
  },
  {
    id: "cloud-portal",
    title: "Nexus Cloud Infrastructure Orchestrator",
    category: "Cloud Web Platform",
    filterTag: "web",
    description:
      "Enterprise multi-cloud management dashboard simplifying Kubernetes cluster deployments, cost optimization, and automated health checks.",
    tags: ["Cloud Infra", "DevOps", "Next.js", "GraphQL"],
    metrics: "40% Server Cost Reduction",
    link: "#",
    image: "/images/projects/project-3.jpg",
  },
  {
    id: "aura-health",
    title: "Aura Health & Telemedicine Platform",
    category: "Mobile Health UX",
    filterTag: "uiux",
    description:
      "Empathetic patient-first mobile experience connecting patients to verified practitioners with encrypted video consultations and digital prescriptions.",
    tags: ["HealthTech", "UI/UX System", "Mobile Design"],
    metrics: "4.8 App Rating • 50k+ Consultations",
    link: "#",
    image: "/images/projects/project-4.jpg",
  },
  {
    id: "echo-ai",
    title: "Echo AI Content Creation Studio",
    category: "AI & Web Application",
    filterTag: "web",
    description:
      "Next-generation multimodal generative AI suite helping marketing teams ideate, generate, and publish localized copywriting and brand imagery.",
    tags: ["Generative AI", "Web App", "FastAPI", "React"],
    metrics: "5x Content Velocity Boost",
    link: "#",
    image: "/images/projects/project-5.jpg",
  },
];

export const PortfolioGrid: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<
    "all" | "mobile" | "ecommerce" | "web" | "uiux"
  >("all");

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "ecommerce") {
      return project.filterTag === "ecommerce" || project.id === "zirise";
    }
    return project.filterTag === activeFilter;
  });

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
          {[
            { id: "all" as const, label: "All Projects" },
            { id: "mobile" as const, label: "Mobile Apps" },
            { id: "ecommerce" as const, label: "E-Commerce" },
            { id: "web" as const, label: "Web Platforms" },
            { id: "uiux" as const, label: "UI/UX Design Systems" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeFilter === tab.id
                  ? "bg-black text-white shadow-md"
                  : "bg-slate-50 text-gray-700 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Featured Case Study Spotlight (Zirise App) */}
        {PROJECTS.find((p) => p.id === "zirise" && (activeFilter === "all" || activeFilter === "mobile" || activeFilter === "ecommerce")) && (
          <div className="mb-14">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-gray-900 to-black text-white border border-gray-800 shadow-2xl p-8 sm:p-12 lg:p-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                {/* Left Text */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F97316]/20 border border-[#F97316]/40 text-[#FB923C] text-xs font-bold uppercase tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
                    Featured Flagship Case Study
                  </div>

                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                    Zirise App — Organic Dairy & Grocery Mobile Platform
                  </h2>

                  <p className="text-gray-300 text-base sm:text-lg font-normal leading-relaxed">
                    A comprehensive end-to-end design and frontend engineering initiative. Featuring a custom subscription scheduler, 1-click checkout, farm provenance transparency, and full 12-week design thinking execution.
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {["Mobile App", "E-Commerce", "UI/UX Design", "Figma", "12 Weeks"].map(
                      (tag, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-lg bg-white/10 border border-white/10 text-xs font-semibold text-gray-200"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>

                  <div className="pt-4 flex flex-wrap items-center gap-4">
                    <Link
                      href="/portfolio/zirise"
                      className="px-6 py-3.5 rounded-xl bg-white text-black font-bold text-sm hover:bg-gray-200 transition-all shadow-lg active:scale-95 flex items-center gap-2"
                    >
                      <span>Read Full Case Study</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                    <span className="text-xs text-gray-400 font-mono">
                      Impact: 94% Retention • 3.2s Fast Order Flow
                    </span>
                  </div>
                </div>

                {/* Right Image Mockup */}
                <div className="lg:col-span-5 flex justify-center">
                  <Link href="/portfolio/zirise" className="group block relative max-w-[280px]">
                    <div className="rounded-[36px] overflow-hidden border-4 border-gray-700 bg-black shadow-2xl group-hover:scale-105 transition-transform duration-500">
                      <img
                        src="/images/zirise/hero_mockup_2.png"
                        alt="Zirise App Mobile Preview"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Regular Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects
            .filter((p) => p.id !== "zirise")
            .map((project) => (
              <Link
                key={project.id}
                href={project.link}
                className="group rounded-3xl bg-white border border-gray-200 p-6 flex flex-col justify-between hover:border-black/50 hover:shadow-xl transition-all"
              >
                <div>
                  {/* Thumbnail */}
                  <div className="relative rounded-2xl overflow-hidden bg-slate-100 aspect-video mb-6 border border-gray-100">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[11px] font-bold text-gray-900 shadow-2xs">
                      {project.category}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-black transition-colors mb-2">
                    {project.title}
                  </h3>

                  <p className="text-sm text-gray-600 leading-relaxed font-normal mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-md bg-slate-100 text-[11px] font-semibold text-gray-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                  <span className="font-semibold text-gray-500">{project.metrics}</span>
                  <span className="font-bold text-black flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    View Details &rarr;
                  </span>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
};
