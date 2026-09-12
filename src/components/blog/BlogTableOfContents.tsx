"use client";

import React, { useEffect, useState } from "react";
import { TableOfContentsItem } from "@/types/blog";
import { ListCollapse, Bookmark } from "lucide-react";

interface BlogTableOfContentsProps {
  items: TableOfContentsItem[];
}

export const BlogTableOfContents: React.FC<BlogTableOfContentsProps> = ({
  items,
}) => {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (!items || items.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-80px 0% -60% 0%",
        threshold: 0.1,
      }
    );

    items.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [items]);

  if (!items || items.length === 0) return null;

  const scrollToHeading = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -100;
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setActiveId(id);
    }
  };

  return (
    <div className="bg-slate-50/70 backdrop-blur-xs rounded-2xl p-5 border border-gray-100 shadow-2xs">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-900 mb-4 pb-2 border-b border-gray-200">
        <ListCollapse className="w-4 h-4 text-orange-600" />
        <span>Table of Contents</span>
      </div>

      <nav className="space-y-1.5 text-xs">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => scrollToHeading(e, item.id)}
              className={`block py-1.5 px-2.5 rounded-lg transition-all duration-150 leading-relaxed ${
                item.level === 3 ? "pl-5 text-gray-500" : "font-medium"
              } ${
                isActive
                  ? "bg-orange-500/10 text-orange-600 font-semibold border-l-2 border-orange-500"
                  : "text-gray-600 hover:text-black hover:bg-gray-100/70"
              }`}
            >
              {item.title}
            </a>
          );
        })}
      </nav>
    </div>
  );
};
