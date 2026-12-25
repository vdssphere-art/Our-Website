"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

/* ─── Animated Counter ─── */
const Counter: React.FC<{ value: number; suffix?: string; label: string }> = ({
  value,
  suffix = "",
  label,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1600;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white tabular-nums font-mono">
        {count}
        {suffix}
      </div>
      <div className="mt-1.5 text-[11px] sm:text-xs uppercase tracking-[0.18em] font-semibold text-cyan-300/70">
        {label}
      </div>
    </div>
  );
};

/* ─── Hero Section ─── */
export const VMHero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [0.55, 0.85]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[100svh] min-h-[640px] max-h-[1000px] overflow-hidden bg-[#060d1a]"
    >
      {/* ── Video Background ── */}
      <motion.div
        style={{ scale: videoScale }}
        className="absolute inset-0 w-full h-full"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
          poster="/images/vayumandal/vm-10.png"
        >
          <source src="/images/vayumandal/hero-bg.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* ── Gradient Overlays ── */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-[#060d1a]/80 via-[#060d1a]/50 to-[#060d1a]/95"
      />
      {/* Scanline texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.05) 2px, rgba(255,255,255,0.05) 4px)",
        }}
      />
      {/* Side vignettes */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#060d1a_100%)] pointer-events-none" />

      {/* ── Content ── */}
      <motion.div
        style={{ y: titleY }}
        className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center"
      >
        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-6"
        >
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-cyan-400/20 bg-white/[0.04] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-300">
              Client Project
            </span>
            <span className="w-px h-3.5 bg-white/20" />
            <span className="text-[11px] font-medium text-white/50 uppercase tracking-wider">
              Drone Technology Platform
            </span>
          </div>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="text-5xl sm:text-7xl lg:text-[5.5rem] font-black tracking-[-0.03em] text-white leading-[0.95] max-w-5xl"
        >
          <span className="block">VAYUMANDAL</span>
          <span className="block mt-1 bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
            INNOVATIONS
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-5 text-base sm:text-lg lg:text-xl text-white/50 font-normal tracking-wide max-w-2xl leading-relaxed"
        >
          Engineered for the Sky. Built for India.
          <br className="hidden sm:block" />
          <span className="text-white/70">
            Full-stack website for India&apos;s indigenous drone technology startup.
          </span>
        </motion.p>

        {/* Pill Tags */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-2.5 mt-7"
        >
          {["FPV Racing Drones", "Defense & Training", "STEM Education", "LED Drone Ads"].map(
            (tag) => (
              <span
                key={tag}
                className="px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-semibold uppercase tracking-wider text-white/60 backdrop-blur-sm"
              >
                {tag}
              </span>
            )
          )}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85 }}
          className="flex flex-wrap items-center justify-center gap-4 mt-10"
        >
          <a
            href="#showcase"
            className="group px-7 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-bold tracking-wide hover:shadow-[0_0_30px_rgba(34,211,238,0.3)] transition-all duration-300 active:scale-95 flex items-center gap-2"
          >
            <span>Explore the Build</span>
            <span className="group-hover:translate-y-0.5 transition-transform" aria-hidden>
              ↓
            </span>
          </a>
          <a
            href="#overview"
            className="px-7 py-3 rounded-xl bg-white/[0.06] border border-white/10 text-white/80 text-sm font-semibold hover:bg-white/10 hover:border-white/20 transition-all backdrop-blur-sm"
          >
            Project Overview
          </a>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="absolute bottom-10 left-0 right-0 px-6"
        >
          <div className="max-w-3xl mx-auto grid grid-cols-3 gap-6 py-5 px-8 rounded-2xl bg-white/[0.04] border border-white/[0.06] backdrop-blur-lg">
            <Counter value={6} suffix="+" label="Drone Product Lines" />
            <Counter value={3} suffix="" label="Education Tiers" />
            <Counter value={150} suffix=" km/h" label="Max Speed" />
          </div>
        </motion.div>
      </motion.div>

      {/* ── Bottom fade ── */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#060d1a] to-transparent pointer-events-none z-20" />
    </section>
  );
};
