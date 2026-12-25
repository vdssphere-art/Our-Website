"use client";

import React, { useId, useState } from "react";
import { Check, Mail } from "lucide-react";
import { buildInquiryMailto, CONTACT_EMAIL } from "@/lib/contact";

interface InquiryFormProps {
  className?: string;
}

export const InquiryForm: React.FC<InquiryFormProps> = ({ className = "" }) => {
  const fieldId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [draftUrl, setDraftUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const url = buildInquiryMailto({ name, email, details });
    setDraftUrl(url);
    window.location.assign(url);
  };

  if (draftUrl) {
    return (
      <div
        className={`p-6 sm:p-8 rounded-2xl bg-black/70 backdrop-blur-md border border-neutral-700 text-left shadow-lg space-y-4 ${className}`}
        role="status"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold uppercase tracking-wider">
          <Check className="w-4 h-4" />
          <span>Email draft ready</span>
        </div>
        <h3 className="text-xl font-bold text-white">
          Finish sending in your email app
        </h3>
        <p className="text-sm text-neutral-400 leading-relaxed">
          We&apos;ve prepared your inquiry with all the details. If your email
          app didn&apos;t open automatically, use the button below or write to{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-white underline underline-offset-4 hover:text-neutral-300"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={draftUrl}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold text-white bg-[#e60067] hover:bg-[#c40058] transition-colors"
          >
            <Mail className="w-4 h-4" />
            Open Email Draft
          </a>
          <button
            type="button"
            onClick={() => setDraftUrl(null)}
            className="px-5 py-2.5 rounded-lg text-sm font-semibold text-neutral-300 border border-neutral-700 hover:text-white hover:border-neutral-500 transition-colors cursor-pointer"
          >
            Edit Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`p-6 sm:p-8 rounded-2xl bg-black/60 backdrop-blur-md border border-neutral-800 text-left space-y-5 shadow-lg ${className}`}
    >
      <div>
        <label
          htmlFor={`${fieldId}-name`}
          className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-2"
        >
          Your Name
        </label>
        <input
          id={`${fieldId}-name`}
          name="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. John Doe"
          className="w-full px-4 py-3 rounded-lg bg-neutral-900/50 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
        />
      </div>

      <div>
        <label
          htmlFor={`${fieldId}-email`}
          className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-2"
        >
          Email Address
        </label>
        <input
          id={`${fieldId}-email`}
          name="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="john@example.com"
          className="w-full px-4 py-3 rounded-lg bg-neutral-900/50 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
        />
      </div>

      <div>
        <label
          htmlFor={`${fieldId}-details`}
          className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-2"
        >
          Project Details
        </label>
        <textarea
          id={`${fieldId}-details`}
          name="details"
          rows={4}
          required
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Tell us about your project requirements..."
          className="w-full px-4 py-3 rounded-lg bg-neutral-900/50 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full py-3.5 rounded-lg text-sm font-bold text-white bg-black border border-white hover:bg-white hover:text-black transition-all shadow-lg active:scale-95 cursor-pointer"
      >
        Send Inquiry
      </button>
      <p className="text-xs text-neutral-500 text-center">
        Opens a pre-filled email to {CONTACT_EMAIL} in your mail app.
      </p>
    </form>
  );
};
