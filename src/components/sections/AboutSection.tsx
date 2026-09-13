"use client";

import React from "react";
import { SectionHeader } from "../ui/Typography";
import Particles from "../Particles";
import Carousel from "../Carousel";
import { FiZap, FiLayers, FiMessageCircle } from "react-icons/fi";

const aboutItems = [
  {
    id: 1,
    title: "01. Lightning Sprints",
    description: "From concept to production-grade deployment at breakneck speed. Zero bureaucratic red tape.",
    icon: <FiZap className="carousel-icon text-[#FF9F1C]" style={{ width: '24px', height: '24px' }} />
  },
  {
    id: 2,
    title: "02. Lethal Architecture",
    description: "Obsessively optimized codebases with Next.js, reactive 3D graphics, and bulletproof scalability.",
    icon: <FiLayers className="carousel-icon text-[#FF9F1C]" style={{ width: '24px', height: '24px' }} />
  },
  {
    id: 3,
    title: "03. Direct Founder Comms",
    description: "Work directly with elite systems architects and designers. Transparent updates, zero games.",
    icon: <FiMessageCircle className="carousel-icon text-[#FF9F1C]" style={{ width: '24px', height: '24px' }} />
  }
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative min-h-screen lg:min-h-0 lg:h-screen lg:max-h-[960px] flex flex-col justify-center border-b border-neutral-800 bg-black text-white overflow-hidden py-10 lg:py-0"
      style={{ backgroundColor: "#000000" }}
    >
      {/* Background Particles canvas */}
      <div className="absolute inset-0 pointer-events-none z-0 bg-black">
        <Particles
          particleCount={180}
          particleSpread={12}
          speed={0.12}
          particleColors={["#ffffff"]}
          moveParticlesOnHover={true}
          particleHoverFactor={0.8}
          alphaParticles={true}
          particleBaseSize={80}
          sizeRandomness={0.7}
          cameraDistance={20}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-center">
        {/* Split Screen: Left = Center-aligned Copy & Moving Circle | Right = CTA Contact Us */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column: Center-aligned Header + Animated Moving Circle */}
          <div className="flex flex-col items-center justify-center text-center">
            {/* Center-aligned funky header above the circle */}
            <div className="max-w-lg mx-auto mb-4 sm:mb-5">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white leading-tight">
                Code That Hits Different.{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF9F1C] via-amber-400 to-orange-500">
                  Design That Never Quits.
                </span>
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-md mx-auto">
                Zero corporate fluff. Just sprint-based engineering, pixel obsession, and mind-bending digital experiences.
              </p>
            </div>

            {/* Animated Circle Carousel */}
            <div className="flex justify-center items-center h-[330px]">
              <Carousel 
                items={aboutItems} 
                baseWidth={330} 
                autoplay={true} 
                autoplayDelay={3500} 
                pauseOnHover={true} 
                loop={true} 
                round={true}
              />
            </div>
          </div>

          {/* Right Column: CTA Contact Us */}
          <div id="contact" className="flex flex-col justify-center max-w-xl mx-auto w-full">
            <div className="mb-3.5">
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-1">
                Let&apos;s Build Something Iconic
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 font-normal">
                Got an upcoming project or need dedicated freelance talent? Reach out to VDS_SPHERE.
              </p>
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="p-5 sm:p-6 rounded-2xl bg-neutral-950/80 backdrop-blur-md border border-neutral-800 text-left space-y-3 shadow-2xl"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-neutral-300 uppercase tracking-wider mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. John Doe"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-900/60 border border-neutral-700/70 text-white text-sm placeholder-neutral-500 focus:outline-none focus:border-[#FF9F1C] focus:ring-2 focus:ring-[#FF9F1C]/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-neutral-300 uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-900/60 border border-neutral-700/70 text-white text-sm placeholder-neutral-500 focus:outline-none focus:border-[#FF9F1C] focus:ring-2 focus:ring-[#FF9F1C]/20 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-neutral-300 uppercase tracking-wider mb-1.5">
                  Project Details
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your project requirements..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-900/60 border border-neutral-700/70 text-white text-sm placeholder-neutral-500 focus:outline-none focus:border-[#FF9F1C] focus:ring-2 focus:ring-[#FF9F1C]/20 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-lg text-sm font-bold text-black bg-[#FF9F1C] hover:bg-[#ffa733] transition-all shadow-lg hover:shadow-[#FF9F1C]/20 active:scale-98 cursor-pointer"
              >
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
