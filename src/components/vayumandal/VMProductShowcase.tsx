"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface Showcase {
  image: string;
  label: string;
  tag: string;
  title: string;
  description: string;
  specs: { label: string; value: string }[];
  reversed?: boolean;
}

const showcases: Showcase[] = [
  {
    image: "/images/vayumandal/vm-6.png",
    label: "EDUCATION",
    tag: "STEM Programs",
    title: "Flight Seeds · Sky Cadets · NextGen Pilots",
    description:
      "Three carefully designed tiers for every age group — from foundational exploration (Class 3rd–5th) through advanced simulations (Class 6th–8th) to competitive drone engineering (Class 9th–12th). Each program includes capstone projects, certification, and hands-on kit building.",
    specs: [
      { label: "Tiers", value: "3 Programs" },
      { label: "Sessions", value: "12–14 per tier" },
      { label: "Includes", value: "Custom Kit" },
      { label: "Coverage", value: "Pan-India" },
    ],
    reversed: false,
  },
  {
    image: "/images/vayumandal/vm-8.png",
    label: "E-COMMERCE",
    tag: "RTF Kits",
    title: "Ready to Fly — Complete Drone Kits",
    description:
      "7 kits available — from educational micro-drones to professional long-range setups. Each kit ships with a pre-built drone, radio transmitter, FPV goggles, and LiPo batteries. We built a filterable store with Education, Pro, and Ready-to-Fly categories and direct sales contact flows.",
    specs: [
      { label: "Kits", value: "7 Available" },
      { label: "Categories", value: "Education & Pro" },
      { label: "Components", value: "4 per kit" },
      { label: "Origin", value: "Built in India" },
    ],
    reversed: true,
  },
  {
    image: "/images/vayumandal/vm-11.png",
    label: "DEFENSE",
    tag: "Long-Endurance",
    title: "VTOL & Fixed-Wing UAS Platforms",
    description:
      "Long-endurance systems for ISR, GNSS-denied reconnaissance, and strategic coverage — built around the Agni-Aetos hybrid VTOL (10 hrs endurance) and Vayu-Daidalos fixed-wing platform (24 hrs). Full product carousel with thumbnail navigation and spec sheets.",
    specs: [
      { label: "VTOL Endurance", value: "10 hrs" },
      { label: "Fixed-Wing", value: "24 hrs" },
      { label: "Navigation", value: "GNSS-denied" },
      { label: "Application", value: "ISR / Recon" },
    ],
    reversed: false,
  },
];

const ShowcaseBlock: React.FC<{ item: Showcase; index: number }> = ({
  item,
  index,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.1 }}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center ${
        item.reversed ? "lg:direction-rtl" : ""
      }`}
    >
      {/* Image */}
      <div
        className={`relative group rounded-2xl overflow-hidden bg-[#0d1525] border border-white/[0.06] ${
          item.reversed ? "lg:order-2" : ""
        }`}
      >
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-700"
          />
        </div>
        {/* Label overlay */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300">
            {item.label}
          </span>
        </div>
      </div>

      {/* Content */}
      <div
        className={`space-y-5 ${item.reversed ? "lg:order-1 lg:text-right lg:direction-ltr" : ""}`}
      >
        <span className="inline-block px-3 py-1 rounded-full bg-cyan-400/[0.08] border border-cyan-400/[0.12] text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-400/80">
          {item.tag}
        </span>
        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-snug">
          {item.title}
        </h3>
        <p className="text-sm sm:text-base text-white/50 leading-relaxed">
          {item.description}
        </p>

        {/* Specs grid */}
        <div
          className={`grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 ${
            item.reversed ? "lg:justify-items-end" : ""
          }`}
        >
          {item.specs.map((s) => (
            <div
              key={s.label}
              className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 text-left"
            >
              <div className="text-[10px] uppercase tracking-wider font-semibold text-cyan-400/60">
                {s.label}
              </div>
              <div className="text-sm font-bold text-white mt-0.5 font-mono">
                {s.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export const VMProductShowcase: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#060d1a] via-[#0a1628] to-[#060d1a]"
    >
      {/* Grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-400">
            Product Deep-Dives
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            PLATFORM{" "}
            <span className="text-white/30">HIGHLIGHTS</span>
          </h2>
        </motion.div>

        {/* Showcase blocks */}
        <div className="space-y-20 sm:space-y-28">
          {showcases.map((item, i) => (
            <ShowcaseBlock key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};
