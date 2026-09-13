"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

export const VMCaseStudyNav: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#060d1a] to-[#0a0f1c] overflow-hidden"
    >
      {/* Background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-t from-cyan-500/[0.08] to-transparent blur-3xl opacity-60"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Next Case Study Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/portfolio/zirise"
              className="block rounded-2xl bg-white/[0.03] border border-white/[0.06] p-7 sm:p-9 hover:border-cyan-400/20 hover:bg-white/[0.05] transition-all duration-500 group h-full"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
                Next Case Study
              </span>
              <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white group-hover:text-cyan-300 transition-colors tracking-tight">
                Zirise App
              </h3>
              <p className="mt-2 text-sm text-white/40 leading-relaxed">
                Organic biotic milk & fresh dairy e-commerce mobile app — complete UI/UX
                design and frontend development with subscription management.
              </p>
              <div className="mt-6 pt-5 border-t border-white/[0.05] flex items-center justify-between">
                <span className="text-xs text-white/30">
                  Mobile UI/UX • E-Commerce
                </span>
                <span className="text-sm font-semibold text-white/60 group-hover:text-cyan-400 flex items-center gap-1.5 transition-colors">
                  View Project
                  <span className="group-hover:translate-x-1 transition-transform" aria-hidden>
                    →
                  </span>
                </span>
              </div>
            </Link>
          </motion.div>

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            <div className="rounded-2xl bg-gradient-to-br from-[#0c1a30] to-[#060d1a] border border-white/[0.06] p-7 sm:p-9 h-full flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-400">
                  Ready to build?
                </span>
                <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Have a product you want
                  <br />
                  to bring to life?
                </h3>
                <p className="mt-2 text-sm text-white/40 leading-relaxed">
                  VDS_SPHERE crafts high-impact websites, mobile apps, and custom software
                  for ambitious startups and businesses across India and beyond.
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-white/[0.05] flex flex-wrap items-center gap-3">
                <Link
                  href="/#contact"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-bold hover:shadow-[0_0_25px_rgba(34,211,238,0.25)] transition-all active:scale-95"
                >
                  Get In Touch →
                </Link>
                <Link
                  href="/portfolio"
                  className="px-6 py-3 rounded-xl bg-white/[0.06] border border-white/[0.08] text-white/70 text-sm font-semibold hover:bg-white/[0.1] transition-all"
                >
                  View Full Portfolio
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
