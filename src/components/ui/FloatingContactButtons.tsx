"use client";

import React from "react";

interface FloatingContactButtonsProps {
  phoneNumber?: string;
  className?: string;
}

export default function FloatingContactButtons({
  phoneNumber = "9667222039",
  className = "",
}: FloatingContactButtonsProps) {
  // Clean phone number for links (India country code +91 prefix)
  const numericOnly = phoneNumber.replace(/\D/g, "");
  const formattedPhone = numericOnly.length === 10 ? `+91${numericOnly}` : `+${numericOnly}`;
  const waUrl = `https://wa.me/${numericOnly.length === 10 ? `91${numericOnly}` : numericOnly}`;

  return (
    <aside
      aria-label="Quick contact options"
      className={`fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2.5 select-none ${className}`.trim()}
    >
      {/* Call Button */}
      <a
        href={`tel:${formattedPhone}`}
        title={`Call us at ${phoneNumber}`}
        aria-label={`Call us at ${phoneNumber}`}
        className="group relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14 bg-white text-[#FF9F1C] rounded-l-2xl md:rounded-l-3xl shadow-[-4px_4px_16px_rgba(0,0,0,0.15)] border-y border-l border-neutral-100 hover:-translate-x-1.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
      >
        {/* Phone SVG Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-6 h-6 md:w-7 md:h-7 transition-transform duration-200 group-hover:scale-110"
        >
          <path
            fillRule="evenodd"
            d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z"
            clipRule="evenodd"
          />
        </svg>

        {/* Hover label tooltip */}
        <span className="pointer-events-none absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-neutral-900/90 backdrop-blur-xs text-white text-xs font-medium whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-md">
          Call: {phoneNumber}
        </span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={`Chat with us on WhatsApp: ${phoneNumber}`}
        aria-label={`Chat with us on WhatsApp: ${phoneNumber}`}
        className="group relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14 bg-white text-[#FF9F1C] rounded-l-2xl md:rounded-l-3xl shadow-[-4px_4px_16px_rgba(0,0,0,0.15)] border-y border-l border-neutral-100 hover:-translate-x-1.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#FF9F1C]"
      >
        {/* WhatsApp SVG Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-6 h-6 md:w-7 md:h-7 transition-transform duration-200 group-hover:scale-110"
        >
          {/* WhatsApp speech bubble outline */}
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          {/* WhatsApp phone inside */}
          <path
            fill="currentColor"
            stroke="none"
            d="M9.5 8.5c-.2 0-.4.1-.6.3-.3.4-.7 1.1-.7 1.7 0 1.2.9 2.5 2.1 3.7 1.2 1.2 2.5 2.1 3.7 2.1.6 0 1.3-.4 1.7-.7.2-.2.3-.4.3-.6v-.8c0-.2-.1-.4-.3-.5l-1.3-.6c-.2-.1-.4 0-.5.1l-.6.7c-.1.1-.3.2-.5.1-.6-.3-1.4-.9-2-1.5-.6-.6-1.2-1.4-1.5-2-.1-.2 0-.4.1-.5l.7-.6c.1-.1.2-.3.1-.5L9.9 8.8c-.1-.2-.2-.3-.4-.3z"
          />
        </svg>

        {/* Hover label tooltip */}
        <span className="pointer-events-none absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-neutral-900/90 backdrop-blur-xs text-white text-xs font-medium whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-md">
          WhatsApp: {phoneNumber}
        </span>
      </a>
    </aside>
  );
}
