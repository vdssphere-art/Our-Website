"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface ScreenItem {
  src: string;
  label: string;
  span: string; // tailwind col/row span
  aspect?: string;
}

const screens: ScreenItem[] = [
  {
    src: "/images/vayumandal/vm-10.png",
    label: "Homepage — Sub-250g FPV Drones",
    span: "col-span-2 row-span-2",
    aspect: "aspect-[16/10]",
  },
  {
    src: "/images/vayumandal/vm-2.png",
    label: "Kamikaze Defense Product Cards",
    span: "col-span-1 row-span-1",
    aspect: "aspect-[16/10]",
  },
  {
    src: "/images/vayumandal/vm-9.png",
    label: "Complete Drone Repair Support",
    span: "col-span-1 row-span-1",
    aspect: "aspect-[16/10]",
  },
  {
    src: "/images/vayumandal/vm-3.png",
    label: "LED Advertising Drone Platform",
    span: "col-span-1 row-span-1",
    aspect: "aspect-[16/10]",
  },
  {
    src: "/images/vayumandal/vm-4.png",
    label: "Army Field Camp Training",
    span: "col-span-2 row-span-2",
    aspect: "aspect-[16/10]",
  },
  {
    src: "/images/vayumandal/vm-5.png",
    label: "Ready to Fly Kit Components",
    span: "col-span-1 row-span-1",
    aspect: "aspect-[16/10]",
  },
  {
    src: "/images/vayumandal/vm-6.png",
    label: "Flagship Education Programs",
    span: "col-span-2 row-span-1",
    aspect: "aspect-[16/9]",
  },
  {
    src: "/images/vayumandal/vm-1.png",
    label: "Interactive 3D Drone Visualizer",
    span: "col-span-1 row-span-1",
    aspect: "aspect-[16/10]",
  },
  {
    src: "/images/vayumandal/vm-7.png",
    label: "Choose Your Kit — Store",
    span: "col-span-2 row-span-1",
    aspect: "aspect-[16/9]",
  },
  {
    src: "/images/vayumandal/vm-8.png",
    label: "RTF Kit Hero — Dark Theme",
    span: "col-span-1 row-span-1",
    aspect: "aspect-[16/10]",
  },
  {
    src: "/images/vayumandal/vm-11.png",
    label: "VTOL & Fixed-Wing UAS",
    span: "col-span-2 row-span-1",
    aspect: "aspect-[16/9]",
  },
];

const ScreenCard: React.FC<{ item: ScreenItem; index: number }> = ({
  item,
  index,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.4), ease: "easeOut" }}
      className={`${item.span} group relative rounded-2xl overflow-hidden bg-[#0d1525] border border-white/[0.06] hover:border-cyan-400/20 transition-all duration-500`}
    >
      <div className={`relative w-full ${item.aspect || "aspect-[16/10]"} overflow-hidden`}>
        <img
          src={item.src}
          alt={item.label}
          loading="lazy"
          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
        />
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#060d1a]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {/* Label */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <span className="text-xs sm:text-sm font-semibold text-white tracking-wide">
            {item.label}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export const VMScreenShowcase: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      id="showcase"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#060d1a] via-[#0a1628] to-[#060d1a]"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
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
            Visual Design Gallery
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Every Screen.{" "}
            <span className="text-white/30">Every Pixel.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/40 max-w-xl mx-auto">
            A deep-dive into the 15+ pages we designed and engineered — from product showcases
            to interactive configurators.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {screens.map((item, i) => (
            <ScreenCard key={item.src} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};
