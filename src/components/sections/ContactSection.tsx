"use client";

import { SectionHeader } from "../ui/Typography";
import WebThreads from "../WebThreads";

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 md:py-28 relative bg-black overflow-hidden text-white">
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
          title={<span className="text-white">Let's Build Something Great Together</span>}
          subtitle={<span className="text-neutral-300">Have an upcoming project or need dedicated freelance talent for your team? Reach out to VDS_SPHERE.</span>}
        />

        <form
          onSubmit={(e) => e.preventDefault()}
          className="mt-8 p-8 rounded-2xl bg-black/60 backdrop-blur-md border border-neutral-800 text-left space-y-6 max-w-xl mx-auto shadow-lg"
        >
          <div>
            <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-2">
              Your Name
            </label>
            <input
              type="text"
              placeholder="e.g. John Doe"
              className="w-full px-4 py-3 rounded-lg bg-neutral-900/50 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="john@example.com"
              className="w-full px-4 py-3 rounded-lg bg-neutral-900/50 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-2">
              Project Details
            </label>
            <textarea
              rows={4}
              placeholder="Tell us about your project requirements..."
              className="w-full px-4 py-3 rounded-lg bg-neutral-900/50 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-lg text-sm font-bold text-white bg-black border border-white hover:bg-white hover:text-black transition-all shadow-lg active:scale-95"
          >
            Send Inquiry
          </button>
        </form>
      </div>
    </section>
  );
};
