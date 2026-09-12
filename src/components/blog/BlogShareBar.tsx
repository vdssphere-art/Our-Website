"use client";

import React, { useState } from "react";
import { Link as LinkIcon, Check, Share2 } from "lucide-react";
import { FaXTwitter, FaLinkedinIn } from "react-icons/fa6";

interface BlogShareBarProps {
  title: string;
  slug: string;
}

export const BlogShareBar: React.FC<BlogShareBarProps> = ({ title, slug }) => {
  const [copied, setCopied] = useState(false);

  const getUrl = () => {
    if (typeof window !== "undefined") {
      return window.location.href;
    }
    return `https://vds-sphere.com/blogs/${slug}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error("Failed to copy link", err);
    }
  };

  const shareOnTwitter = () => {
    const url = encodeURIComponent(getUrl());
    const text = encodeURIComponent(`"${title}" by @vds_sphere`);
    window.open(
      `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const shareOnLinkedIn = () => {
    const url = encodeURIComponent(getUrl());
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-900 mb-3 pb-2 border-b border-gray-100">
        <Share2 className="w-4 h-4 text-orange-600" />
        <span>Share Article</span>
      </div>

      <div className="flex items-center gap-2">
        {/* Twitter / X */}
        <button
          onClick={shareOnTwitter}
          className="flex-1 py-2 px-3 rounded-xl bg-gray-50 hover:bg-black hover:text-white text-gray-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors border border-gray-100 cursor-pointer"
          aria-label="Share on X / Twitter"
        >
          <FaXTwitter className="w-3.5 h-3.5" />
          <span>Post</span>
        </button>

        {/* LinkedIn */}
        <button
          onClick={shareOnLinkedIn}
          className="flex-1 py-2 px-3 rounded-xl bg-gray-50 hover:bg-[#0A66C2] hover:text-white text-gray-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors border border-gray-100 cursor-pointer"
          aria-label="Share on LinkedIn"
        >
          <FaLinkedinIn className="w-3.5 h-3.5" />
          <span>Share</span>
        </button>

        {/* Copy Link */}
        <button
          onClick={handleCopy}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all border cursor-pointer ${
            copied
              ? "bg-emerald-500 text-white border-emerald-500 shadow-xs"
              : "bg-gray-50 hover:bg-gray-200 text-gray-700 border-gray-100"
          }`}
          aria-label="Copy link to clipboard"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <LinkIcon className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
