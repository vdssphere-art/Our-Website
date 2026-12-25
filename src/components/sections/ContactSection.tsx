"use client";

import { SectionHeader } from "../ui/Typography";
import { InquiryForm } from "../ui/InquiryForm";
import WebThreads from "../WebThreads";

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 md:py-28 relative bg-black overflow-hidden text-white scroll-mt-16">
      {/* Background WebThreads canvas */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <WebThreads
          color1="#3b82f6"
          color2="#8b5cf6"
          color3="#ffffff"
          speed={0.4}
          threadCount={6}
          frequency={4.0}
          opacity={0.7}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <SectionHeader
          badge="Get In Touch"
          title={<span className="text-white">Let&apos;s Build Something Great Together</span>}
          subtitle={<span className="text-neutral-300">Have an upcoming project or need dedicated freelance talent for your team? Reach out to VDS_SPHERE.</span>}
        />

        <InquiryForm className="mt-8 max-w-xl mx-auto" />
      </div>
    </section>
  );
};
