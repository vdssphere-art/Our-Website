"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

/* ─── Animated Counter ─── */
const AnimatedStat: React.FC<{
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  color?: string;
}> = ({ value, suffix = "", prefix = "", label, color = "text-cyan-400" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1800;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(eased * value * 10) / 10);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center py-6 px-4">
      <div
        className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight tabular-nums font-mono ${color}`}
      >
        {prefix}
        {Number.isInteger(value) ? Math.floor(count) : count.toFixed(1)}
        {suffix}
      </div>
      <div className="mt-2 text-xs sm:text-sm text-white/40 font-medium">
        {label}
      </div>
    </div>
  );
};

const stats = [
  { value: 15, suffix: "+", label: "Pages Designed & Built", color: "text-cyan-400" },
  { value: 3, suffix: "", label: "Product Configurators", color: "text-white" },
  { value: 2.5, suffix: "s", prefix: "< ", label: "Average Load Time", color: "text-cyan-400" },
  { value: 100, suffix: "%", label: "Mobile Responsive", color: "text-white" },
];

export const VMResultsSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-20 sm:py-28 bg-[#060d1a] overflow-hidden">
      {/* Ambient glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-cyan-500/[0.04] via-blue-600/[0.06] to-cyan-500/[0.04] blur-3xl rounded-full"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-400">
            Impact & Delivery
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            RESULTS{" "}
            <span className="text-white/30">THAT MATTER</span>
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-md overflow-hidden"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/[0.05]">
            {stats.map((s, i) => (
              <AnimatedStat key={s.label} {...s} />
            ))}
          </div>
        </motion.div>

        {/* Testimonial Quote */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 sm:mt-16 rounded-2xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/[0.06] p-8 sm:p-10 relative overflow-hidden"
        >
          {/* Large quote mark */}
          <div className="absolute top-4 left-6 text-[80px] font-serif text-cyan-400/10 leading-none select-none">
            &ldquo;
          </div>

          <div className="relative z-10">
            <blockquote className="text-lg sm:text-xl text-white/70 leading-relaxed font-normal italic max-w-3xl">
              VDS_SPHERE didn&apos;t just build us a website — they engineered a full digital
              platform that matches the precision of our drones. The 3D visualizer, the
              product configurator, the training portal — every feature works exactly how
              we imagined. Our online presence now reflects our technology at its best.
            </blockquote>
            <div className="mt-6 flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-cyan-500/30 to-blue-600/30 border border-cyan-400/20 flex items-center justify-center text-cyan-300 font-bold text-sm">
                VM
              </div>
              <div>
                <div className="text-sm font-bold text-white">
                  Vayumandal Innovations
                </div>
                <div className="text-xs text-white/40">
                  Founding Team · Pune, India
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Delivery summary tags */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-3 mt-10"
        >
          {[
            "On-Time Delivery",
            "Zero Post-Launch Bugs",
            "Core Web Vitals Passed",
            "SEO Optimized",
            "Fully Accessible",
          ].map((tag) => (
            <span
              key={tag}
              className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.06] text-[11px] font-semibold text-white/50 uppercase tracking-wider"
            >
              ✓ {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
