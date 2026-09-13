"use client";

import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const metadata = [
  { label: "Client", value: "Vayumandal Innovations" },
  { label: "Timeline", value: "8 Weeks" },
  { label: "Platform", value: "Web (Next.js)" },
  { label: "Our Role", value: "Design & Full-stack Dev" },
  { label: "Industry", value: "Drone / Defense Tech" },
];

const techStack = [
  "Next.js 15",
  "React 19",
  "TypeScript",
  "Tailwind CSS 4",
  "Three.js",
  "Framer Motion",
  "Figma",
  "Vercel",
];

export const VMProjectOverview: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="overview"
      className="relative py-20 sm:py-28 bg-[#060d1a]"
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-b from-cyan-500/[0.06] to-transparent blur-3xl rounded-full"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-400">
            Project Overview
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            India&apos;s Indigenous Drone
            <br />
            <span className="text-white/40">Technology Platform</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7 space-y-5"
          >
            <p className="text-base sm:text-lg text-white/60 leading-relaxed">
              Vayumandal Innovations is a Pune-based drone technology startup building
              indigenous FPV racing drones, defense-grade tactical UAVs, LED screen advertising
              drones, and comprehensive STEM education programs for schools and military
              institutions.
            </p>
            <p className="text-base sm:text-lg text-white/60 leading-relaxed">
              VDS_SPHERE designed and engineered their entire digital presence from scratch —
              a 15+ page Next.js platform featuring interactive 3D drone visualizers, a custom
              product configurator, training program enrollment flows, and an e-commerce store.
              Every pixel is purpose-built to match the precision of their hardware.
            </p>

            {/* Tech Stack */}
            <div className="pt-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-3 block">
                Technology Stack
              </span>
              <div className="flex flex-wrap gap-2">
                {techStack.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/[0.08] text-xs font-semibold text-white/60 hover:bg-white/[0.08] hover:text-white/80 transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Metadata Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] backdrop-blur-md p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-white/[0.06]">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-400/20 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-cyan-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Project Brief</div>
                  <div className="text-[11px] text-white/40">Quick glance details</div>
                </div>
              </div>

              {metadata.map((m, i) => (
                <div
                  key={m.label}
                  className="flex items-center justify-between py-2.5 border-b border-white/[0.04] last:border-0"
                >
                  <span className="text-xs uppercase tracking-wider font-semibold text-white/35">
                    {m.label}
                  </span>
                  <span className="text-sm font-semibold text-white/80">{m.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
