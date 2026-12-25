import React from "react";
import Link from "next/link";
import { Heading, Subheading, SectionHeader } from "../ui/Typography";

interface FeaturedProject {
  title: string;
  category: string;
  description: string;
  image: string;
  link: string;
  external?: boolean;
  isPhoneMockup?: boolean;
  liveDemo?: string;
  tags: string[];
}

const projects: FeaturedProject[] = [
  {
    title: "AR Legal — International Trade Law Firm",
    category: "Client Website",
    description:
      "Website for a boutique international trade law practice in Brussels and New Delhi, covering WTO disputes, trade defence, customs, and ESG compliance.",
    image: "/images/portfolio/rainalegal.png",
    link: "https://www.rainalegal.com/",
    external: true,
    tags: ["Law Firm", "Corporate Website", "Editorial Design", "Responsive UX"],
  },
  {
    title: "Vayumandal Innovations — UAV & Defense Tech",
    category: "Client Website",
    description:
      "Website for an indigenous Indian UAV manufacturer showcasing FPV drones, VTOL platforms, training programs, defense reach, and hardware store.",
    image: "/images/portfolio/vayumandalinnovations-products.png",
    link: "https://www.vayumandalinnovations.com/",
    external: true,
    tags: ["UAV & Defense Tech", "Product Catalog", "Interactive UI"],
  },
  {
    title: "Modern Clothing Brand E-Commerce Template",
    category: "Next.js + Tailwind CSS Storefront",
    description:
      "A high-fashion apparel storefront engineered with Next.js App Router and Tailwind CSS. Features dynamic lookbook carousels, responsive product grids, instant color swatches, and video reels.",
    image: "/images/portfolio/clothing/1_hero.png",
    link: "/portfolio/clothing-brand",
    liveDemo: "https://dripcroc-tau.vercel.app/",
    tags: ["Next.js", "Tailwind CSS", "TypeScript", "E-Commerce"],
  },
  {
    title: "Zirise App - Mobile E-Commerce Platform",
    category: "Mobile App & UI/UX Design",
    description:
      "A mobile e-commerce shopping platform featuring curated collections, transparent bag & bill details, wishlist controls, and Razorpay checkout integration.",
    image: "/images/zirise/home-screen.jpg",
    link: "/portfolio/zirise",
    isPhoneMockup: true,
    tags: ["Mobile App", "UI/UX Design", "Razorpay", "E-Commerce"],
  },
];

export const PortfolioSection: React.FC = () => {
  return (
    <section id="portfolio" className="py-20 md:py-28 border-b border-slate-200 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Featured Projects"
          title="Recent Flagship Work"
          subtitle="Explore some of the high-impact web platforms, mobile applications, and digital experiences crafted by VDS_SPHERE."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group rounded-3xl bg-white border border-slate-200 overflow-hidden flex flex-col justify-between hover:border-black/50 hover:shadow-xl transition-all"
            >
              <div>
                {/* Thumbnail Preview */}
                {project.external ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block relative aspect-[16/10] overflow-hidden bg-black"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-xs font-bold text-gray-900 shadow-sm">
                      {project.category}
                    </div>
                  </a>
                ) : project.isPhoneMockup ? (
                  <Link
                    href={project.link}
                    className="flex items-center justify-center p-4 relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-orange-50/70 via-white to-amber-50/50 border-b border-slate-100"
                  >
                    <div className="h-full rounded-[24px] p-1.5 bg-black border-[3px] border-gray-900 shadow-2xl group-hover:scale-105 transition-transform duration-500">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-auto rounded-[18px] object-contain"
                        loading="lazy"
                      />
                    </div>
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-xs font-bold text-gray-900 shadow-sm">
                      {project.category}
                    </div>
                  </Link>
                ) : (
                  <Link href={project.link} className="block relative aspect-[16/10] overflow-hidden bg-black">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-xs font-bold text-gray-900 shadow-sm">
                      {project.category}
                    </div>
                  </Link>
                )}

                {/* Content */}
                <div className="p-6 sm:p-8">
                  <Heading level={3} size="md" className="mb-3 group-hover:text-black transition-colors font-bold">
                    {project.external ? (
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        {project.title}
                      </a>
                    ) : (
                      <Link href={project.link}>{project.title}</Link>
                    )}
                  </Heading>
                  <Subheading className="text-sm leading-relaxed text-gray-600 mb-6">
                    {project.description}
                  </Subheading>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 text-xs font-semibold text-gray-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="px-6 sm:px-8 py-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
                {project.external ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs sm:text-sm font-bold text-black group-hover:translate-x-1 transition-transform flex items-center gap-1.5"
                  >
                    <span>Visit Live Website</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                ) : (
                  <Link
                    href={project.link}
                    className="text-xs sm:text-sm font-bold text-black group-hover:translate-x-1 transition-transform flex items-center gap-1.5"
                  >
                    <span>View Case Study</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                )}

                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-orange-600 hover:text-orange-700 flex items-center gap-1"
                  >
                    <span>Live Demo</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-black text-white font-bold text-sm hover:bg-gray-800 transition-all shadow-md active:scale-95"
          >
            <span>Explore Full Portfolio</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
};
