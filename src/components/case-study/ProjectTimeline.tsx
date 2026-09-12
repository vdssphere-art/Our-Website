import React from "react";

const TIMELINE_PHASES = [
  {
    track: "UX Design",
    trackColor: "bg-[#F97316] text-white",
    trackBg: "bg-orange-50/50 border-[#FB923C]/30",
    tasks: [
      {
        name: "Strategy & Market Research",
        detail: "E-Commerce ecosystem analysis & user surveys",
        startWeek: 1,
        durationWeeks: 2,
        weeksLabel: "W1 - W2",
      },
      {
        name: "Interviews, Empathy & Journey Maps",
        detail: "Qualitative research & persona mapping",
        startWeek: 2,
        durationWeeks: 3,
        weeksLabel: "W2 - W4",
      },
      {
        name: "Problem & Goal Statements",
        detail: "Synthesizing friction points & KPIs",
        startWeek: 4,
        durationWeeks: 3,
        weeksLabel: "W4 - W6",
      },
      {
        name: "Competitive Analysis & IA",
        detail: "Information architecture & navigation taxonomies",
        startWeek: 5,
        durationWeeks: 4,
        weeksLabel: "W5 - W8",
      },
    ],
  },
  {
    track: "UI Design & Prototyping",
    trackColor: "bg-gray-900 text-white",
    trackBg: "bg-slate-50 border-slate-200",
    tasks: [
      {
        name: "Paper & Low-Fi Wireframes",
        detail: "Rapid layout iteration & checkout wireframing",
        startWeek: 9,
        durationWeeks: 2,
        weeksLabel: "W9 - W10",
      },
      {
        name: "Visual Design & Interactive Prototyping",
        detail: "Design system tokens, mobile components & animations",
        startWeek: 9,
        durationWeeks: 3,
        weeksLabel: "W9 - W11",
      },
      {
        name: "Usability Testing & Refinements",
        detail: "Task-based user evaluation & design handoff",
        startWeek: 11,
        durationWeeks: 2,
        weeksLabel: "W11 - W12",
      },
    ],
  },
];

export const ProjectTimeline: React.FC = () => {
  return (
    <section id="timeline" className="py-20 md:py-28 bg-slate-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF7ED] border border-[#FB923C]/30 shadow-2xs mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              Execution Roadmap
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Project <span className="text-[#F97316]">Timeline</span> (12 Weeks)
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 font-normal">
            Structured delivery schedule spanning intensive UX discovery, high-fidelity UI creation, and usability validation.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200/80 shadow-md">
          {/* Week Headers Bar */}
          <div className="hidden md:grid grid-cols-12 gap-1 pb-4 border-b border-gray-200 text-center">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="text-xs font-bold text-gray-500">
                W{i + 1}
              </div>
            ))}
          </div>

          {/* Tracks */}
          <div className="space-y-8 mt-6">
            {TIMELINE_PHASES.map((phase) => (
              <div
                key={phase.track}
                className={`rounded-2xl p-5 sm:p-6 border ${phase.trackBg}`}
              >
                {/* Track Title */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${phase.trackColor}`}
                  >
                    {phase.track}
                  </span>
                  <span className="text-xs font-semibold text-gray-600">
                    {phase.track === "UX Design" ? "Weeks 1 - 8" : "Weeks 9 - 12"}
                  </span>
                </div>

                {/* Tasks List */}
                <div className="space-y-3">
                  {phase.tasks.map((task, idx) => {
                    const startPercent = ((task.startWeek - 1) / 12) * 100;
                    const widthPercent = (task.durationWeeks / 12) * 100;

                    return (
                      <div key={idx} className="relative">
                        {/* Desktop Gantt Bar */}
                        <div className="hidden md:block h-14 bg-white/70 rounded-xl relative overflow-hidden border border-gray-200/70">
                          <div
                            className={`absolute top-1 bottom-1 rounded-lg px-3.5 flex items-center justify-between text-xs font-bold shadow-xs transition-transform hover:scale-[1.01] ${
                              phase.track === "UX Design"
                                ? "bg-[#FFF7ED] text-gray-900 border border-[#FB923C]/40"
                                : "bg-gray-100 text-gray-900 border border-gray-300"
                            }`}
                            style={{
                              left: `${startPercent}%`,
                              width: `${widthPercent}%`,
                            }}
                          >
                            <span className="truncate">{task.name}</span>
                            <span className="shrink-0 text-[10px] uppercase text-gray-600 font-mono ml-2">
                              {task.weeksLabel}
                            </span>
                          </div>
                        </div>

                        {/* Mobile Stacked Card */}
                        <div className="md:hidden bg-white p-3.5 rounded-xl border border-gray-200 flex items-center justify-between">
                          <div>
                            <div className="text-xs font-bold text-gray-900">
                              {task.name}
                            </div>
                            <div className="text-[11px] text-gray-600 mt-0.5">
                              {task.detail}
                            </div>
                          </div>
                          <span className="shrink-0 px-2.5 py-1 rounded-md bg-gray-100 text-xs font-mono font-bold text-gray-700">
                            {task.weeksLabel}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Timeline Summary Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-gray-200 text-center">
            <div className="p-3">
              <div className="text-2xl font-extrabold text-gray-900">8 Weeks</div>
              <div className="text-xs text-gray-600 mt-0.5">In-depth UX Research & IA</div>
            </div>
            <div className="p-3">
              <div className="text-2xl font-extrabold text-gray-900">4 Weeks</div>
              <div className="text-xs text-gray-600 mt-0.5">Visual Design & Usability Testing</div>
            </div>
            <div className="p-3">
              <div className="text-2xl font-extrabold text-[#EA580C]">100% On Time</div>
              <div className="text-xs text-gray-600 mt-0.5">Handoff to Engineering Sprint</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
