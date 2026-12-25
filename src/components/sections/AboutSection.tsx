"use client";

import React from "react";
import { SectionHeader } from "../ui/Typography";
import { InquiryForm } from "../ui/InquiryForm";
import Particles from "../Particles";
import Carousel from "../Carousel";
import { FiZap, FiLayers, FiMessageCircle } from "react-icons/fi";

const aboutItems = [
  {
    id: 1,
    title: "01. Rapid Execution",
    description: "Sprint-based development cycles that get your product to market without unnecessary overhead.",
    icon: <FiZap className="carousel-icon text-[#e60067]" style={{ width: '24px', height: '24px' }} />
  },
  {
    id: 2,
    title: "02. Clean Architecture",
    description: "Scalable codebase setup using modern frameworks, TypeScript, and maintainable component hierarchies.",
    icon: <FiLayers className="carousel-icon text-[#e60067]" style={{ width: '24px', height: '24px' }} />
  },
  {
    id: 3,
    title: "03. Direct Communication",
    description: "Work directly with lead engineers. Transparent updates, clean code handoffs, and ongoing support.",
    icon: <FiMessageCircle className="carousel-icon text-[#e60067]" style={{ width: '24px', height: '24px' }} />
  }
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-20 md:py-28 border-b border-neutral-800 bg-black text-white overflow-hidden scroll-mt-16" style={{ backgroundColor: "#000000" }}>
      {/* Background Particles canvas */}
      <div className="absolute inset-0 pointer-events-none z-0 bg-black">
        <Particles
          particleCount={200}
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

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader
          badge="About VDS_SPHERE"
          title={<span className="text-white">Empowering Brands With High-Caliber Freelance Talent</span>}
          subtitle={<span className="text-neutral-300">A lean, senior freelance team delivering production-grade web, mobile, and design work — without agency overhead.</span>}
        />

        {/* Side-by-side: Carousel (left) + Contact Form (right) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* Left — Carousel Circle */}
          <div className="flex justify-center h-[420px]">
            <Carousel 
              items={aboutItems} 
              baseWidth={380} 
              autoplay={true} 
              autoplayDelay={4000} 
              pauseOnHover={true} 
              loop={true} 
              round={true}
            />
          </div>

          {/* Right — Contact Form */}
          <div id="contact" className="flex flex-col justify-center scroll-mt-20">
            <div className="mb-6">
              <span className="inline-block px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white bg-neutral-800 border border-neutral-700 rounded-full mb-4 shadow-sm">
                Get In Touch
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-3">
                Let&apos;s Build Something Great Together
              </h3>
              <p className="text-sm sm:text-base text-neutral-400 font-normal">
                Have an upcoming project or need dedicated freelance talent? Reach out to VDS_SPHERE.
              </p>
            </div>

            <InquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
};
