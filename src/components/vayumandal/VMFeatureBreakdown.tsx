"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
  tag: string;
  screenshot: string;
}

const features: Feature[] = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
      </svg>
    ),
    title: "Interactive 3D Drone Visualizer",
    description:
      "Built a Three.js-powered 3D viewer letting users inspect FPV drones from every angle — rotate, zoom, and click individual components like camera, motors, and VTX.",
    tag: "Three.js",
    screenshot: "/images/vayumandal/vm-1.png",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
      </svg>
    ),
    title: "Custom Product Configurator",
    description:
      "Multi-step configurator for drone lines (Racing/Cinewhoop), video systems (Analog/Digital), and 8 size classes — dynamically updating specs and pricing in real-time.",
    tag: "Configurator",
    screenshot: "/images/vayumandal/vm-1.png",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
      </svg>
    ),
    title: "Kamikaze Defense Drone Showcase",
    description:
      "Product cards for the 7\" and 10\" Kamikaze tactical drones — displaying speed, range, endurance, and payload specs with direct quote request flows.",
    tag: "Defense",
    screenshot: "/images/vayumandal/vm-2.png",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
    title: "LED Screen Advertising Drones",
    description:
      "Immersive dark-themed showcase for their flying billboard product line — LED-fitted drones displaying videos, logos, and brand animations mid-air. DGCA compliant.",
    tag: "Innovation",
    screenshot: "/images/vayumandal/vm-3.png",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.62 48.62 0 0112 20.904a48.62 48.62 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.906 59.906 0 0112 3.493a59.903 59.903 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
      </svg>
    ),
    title: "Army Field Camp Training Portal",
    description:
      "Rugged field-style training environment page for drone operations — tactical movement, mission briefing, repair readiness, and controlled flight practice enrollment.",
    tag: "Training",
    screenshot: "/images/vayumandal/vm-4.png",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.384 3.161c-.84.495-1.91-.22-1.692-1.13l1.393-5.818-4.537-3.93c-.73-.63-.353-1.816.594-1.883l5.94-.445 2.286-5.497c.363-.873 1.637-.873 2 0l2.286 5.497 5.94.445c.946.067 1.324 1.253.594 1.883l-4.537 3.93 1.393 5.818c.218.91-.852 1.625-1.692 1.13l-5.384-3.161z" />
      </svg>
    ),
    title: "Complete Drone Repair System",
    description:
      "Full repair support dashboard covering FPV drone repair, electronics & PCB checks, camera systems, motor replacements, and flight controller setup & tuning.",
    tag: "Services",
    screenshot: "/images/vayumandal/vm-9.png",
  },
];

const FeatureCard: React.FC<{ feature: Feature; index: number }> = ({
  feature,
  index,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.4) }}
      className="group relative rounded-2xl bg-white/[0.02] border border-white/[0.06] p-6 sm:p-7 hover:border-cyan-400/25 hover:bg-white/[0.04] transition-all duration-500 overflow-hidden"
    >
      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyan-500/[0.06] to-transparent rounded-bl-[60px] group-hover:from-cyan-500/[0.12] transition-all duration-500" />

      {/* Icon */}
      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/15 to-blue-600/15 border border-cyan-400/15 flex items-center justify-center text-cyan-400 mb-5 group-hover:border-cyan-400/30 transition-colors">
        {feature.icon}
      </div>

      {/* Tag */}
      <span className="inline-block px-2.5 py-0.5 rounded-md bg-cyan-400/[0.08] border border-cyan-400/[0.12] text-[10px] font-bold uppercase tracking-wider text-cyan-400/70 mb-3">
        {feature.tag}
      </span>

      {/* Title */}
      <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
        {feature.title}
      </h3>

      {/* Description */}
      <p className="mt-2.5 text-sm text-white/45 leading-relaxed">
        {feature.description}
      </p>

      {/* Bottom line accent */}
      <div className="mt-5 h-px w-full bg-gradient-to-r from-cyan-400/20 via-transparent to-transparent" />
    </motion.div>
  );
};

export const VMFeatureBreakdown: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-20 sm:py-28 bg-[#060d1a]">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-20 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-blue-600/[0.06] to-transparent blur-3xl rounded-full"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-400">
            Feature Breakdown
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            WHAT WE{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
              BUILT
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/40 max-w-xl mx-auto">
            Six core engineering deliverables powering the Vayumandal digital ecosystem.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {features.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};
