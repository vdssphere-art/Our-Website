"use client";

import React, { useState } from "react";
import { Mail, Check, ArrowRight, Sparkles } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/contact";

export const BlogNewsletter: React.FC = () => {
  const [email, setEmail] = useState("");
  const [draftUrl, setDraftUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    const subject = "VDS_SPHERE Dispatch Subscription";
    const body = `Please add ${email.trim()} to the VDS_SPHERE Dispatch mailing list.`;
    const url = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraftUrl(url);
    window.location.assign(url);
  };

  return (
    <div className="relative bg-gradient-to-br from-black via-zinc-900 to-zinc-950 text-white rounded-3xl p-8 sm:p-12 overflow-hidden border border-zinc-800 shadow-2xl">
      {/* Decorative Blur */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-orange-600/15 blur-3xl rounded-full"
      />

      <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>VDS_SPHERE Dispatch</span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
          Architectural Insights Delivered Monthly
        </h3>

        <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
          Get curated engineering deep dives, design system breakdowns, and startup tech stack blueprints straight to your inbox. No spam, ever.
        </p>

        {draftUrl ? (
          <div className="inline-flex flex-col items-center gap-3 px-5 py-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-sm font-semibold animate-fade-in">
            <span className="inline-flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Your subscription email draft is ready</span>
            </span>
            <a
              href={draftUrl}
              className="text-xs text-white underline underline-offset-4 hover:text-emerald-200"
            >
              Open email draft again
            </a>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <div className="relative flex-grow">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your work email"
                className="w-full pl-10 pr-4 py-3 bg-zinc-800/80 border border-zinc-700 rounded-xl text-sm text-white placeholder:text-zinc-400 focus:outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-orange-500/20 active:scale-95 shrink-0 cursor-pointer"
            >
              <span>Subscribe</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
