"use client";

import React, { useState } from "react";
import Link from "next/link";

interface PreviewImage {
  label: string;
  src: string;
}

interface WebProjectCardProps {
  badge?: string;
  titlePrefix: string;
  titleAccent: string;
  description: string;
  liveUrl: string;
  caseStudyUrl?: string;
  tags: string[];
  images: PreviewImage[];
}

export const WebProjectCard: React.FC<WebProjectCardProps> = ({
  badge,
  titlePrefix,
  titleAccent,
  description,
  liveUrl,
  caseStudyUrl,
  tags,
  images,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex];

  return (
    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-orange-50/50 via-white to-amber-50/20 text-gray-900 border border-orange-100/90 shadow-xl p-6 sm:p-10 lg:p-12">
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[500px] h-[350px] bg-gradient-to-br from-orange-200/30 to-amber-100/20 blur-3xl opacity-70 rounded-full"
      />

      {/* Header & CTA */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-orange-100">
        <div className="space-y-3">
          {badge && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF7ED] border border-[#FB923C]/40 text-[#EA580C] text-xs font-bold uppercase tracking-wider shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#F97316]" />
              {badge}
            </div>
          )}

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight">
            {titlePrefix}{" "}
            <span className="text-[#F97316]">{titleAccent}</span>
          </h2>

          <p className="text-gray-600 text-base sm:text-lg max-w-3xl leading-relaxed font-normal">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white font-bold text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95 flex items-center gap-2"
          >
            <span>Launch Live Website</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
          {caseStudyUrl && (
            <Link
              href={caseStudyUrl}
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-orange-50/50 border border-gray-200 text-gray-900 font-bold text-sm transition-all shadow-xs active:scale-95 flex items-center gap-2"
            >
              <span>Read Case Study</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          )}
        </div>
      </div>

      {/* Tags */}
      <div className="relative z-10 flex flex-wrap gap-2 py-6 border-b border-orange-100 text-xs">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 rounded-lg bg-white border border-orange-100/80 font-semibold text-gray-700 shadow-2xs"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Screenshot Preview */}
      <div className="relative z-10 mt-8 space-y-4">
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block relative rounded-2xl overflow-hidden bg-slate-950 border border-gray-200 shadow-xl aspect-[16/10] max-h-[640px] group"
        >
          <img
            src={activeImage.src}
            alt={`${titlePrefix} ${titleAccent} — ${activeImage.label}`}
            className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
          />
        </a>

        {images.length > 1 && (
          <div className="flex flex-wrap gap-2">
            {images.map((img, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={img.src}
                  onClick={() => setActiveIndex(index)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    isActive
                      ? "bg-white border-[#F97316] text-[#EA580C] ring-2 ring-orange-500/20 shadow-sm"
                      : "bg-white/80 border-gray-200 text-gray-700 hover:bg-white hover:border-orange-200"
                  }`}
                >
                  {img.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
