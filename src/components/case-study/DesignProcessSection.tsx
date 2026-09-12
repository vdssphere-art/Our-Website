import React from "react";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Empathize",
    icon: "/images/zirise/icon_empathize.svg",
    items: ["User Research", "User Interviews", "Competitor & Entrant Analysis"],
    description: "Conducted 18 in-depth interviews with daily dairy buyers to understand morning routines and pain points.",
  },
  {
    step: "02",
    title: "Define",
    icon: "/images/zirise/icon_define.svg",
    items: ["User Personas", "User Journey Maps", "Goal Statements", "Empathy Maps"],
    description: "Mapped out core recurring subscription anxiety, delivery tracking friction, and trust factors.",
  },
  {
    step: "03",
    title: "Ideate",
    icon: "/images/zirise/icon_ideate.svg",
    items: ["Brainstorming", "Card Sorting", "Information Architecture", "User Flows"],
    description: "Structured an agile 3-step checkout and effortless calendar scheduling system.",
  },
  {
    step: "04",
    title: "Design",
    icon: "/images/zirise/icon_design.svg",
    items: ["Paper Wireframes", "Visual Design System", "Interactive Prototype"],
    description: "Created high-fidelity Figma components, typography tokens, and responsive mobile patterns.",
  },
  {
    step: "05",
    title: "Test",
    icon: "/images/zirise/icon_test.svg",
    items: ["Usability Testing", "Survey Insights", "Iterative Improvements"],
    description: "Ran moderated task-completion tests achieving a 96% first-time subscription success rate.",
  },
];

export const DesignProcessSection: React.FC = () => {
  return (
    <section id="process" className="py-20 md:py-28 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Pill Title (Figma #1:467, #1:468) */}
        <div className="flex flex-col items-center justify-center mb-16">
          <div className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#FFF7ED] shadow-xs mb-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-center">
              <span className="text-[#F97316]">Design Thinking </span>
              <span className="text-black font-extrabold">Process</span>
            </h2>
          </div>
          <p className="mt-2 text-base sm:text-lg text-gray-600 font-normal text-center max-w-2xl">
            A human-centered 5-stage iterative cycle to uncover real user friction and craft intuitive e-commerce flows.
          </p>
        </div>

        {/* 5-Step Process Pipeline (Figma #6:3504 / #6:3505) */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.step}
              className="relative rounded-3xl bg-slate-50 border border-slate-200/80 p-6 flex flex-col justify-between hover:border-[#F97316] hover:shadow-lg transition-all group"
            >
              <div>
                {/* Step Top Badge & Icon Circle (Figma #1:480 - #1:484) */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-[#FFF7ED] border border-[#FB923C]/30 shadow-xs flex items-center justify-center group-hover:scale-110 transition-transform">
                    <img
                      src={step.icon}
                      alt={step.title}
                      className="w-7 h-7 object-contain [filter:invert(48%)_sepia(88%)_saturate(2000%)_hue-rotate(360deg)_brightness(100%)]"
                    />
                  </div>
                  <span className="text-xs font-mono font-bold text-gray-400">
                    PHASE {step.step}
                  </span>
                </div>

                {/* Step Title (Figma #1:470 - #1:474) */}
                <h3 className="text-xl font-extrabold text-gray-900 group-hover:text-[#EA580C] transition-colors mb-2">
                  {step.title}
                </h3>

                <p className="text-xs text-gray-600 font-normal leading-relaxed mb-4">
                  {step.description}
                </p>

                {/* Step Key Deliverables (Figma #1:475 - #1:479) */}
                <div className="pt-4 border-t border-slate-200">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-gray-600 mb-2">
                    Key Activities:
                  </div>
                  <ul className="space-y-1.5">
                    {step.items.map((item, i) => (
                      <li
                        key={i}
                        className="text-xs font-semibold text-gray-800 flex items-center gap-1.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Step indicator arrow for desktop pipeline */}
              {idx < PROCESS_STEPS.length - 1 && (
                <div className="hidden lg:block absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white border border-gray-200 text-gray-400 text-xs flex items-center justify-center font-bold shadow-2xs">
                  &rarr;
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
