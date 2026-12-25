"use client";

import React, { useState } from "react";
import { BlogContentBlock } from "@/types/blog";
import {
  Info,
  Lightbulb,
  AlertTriangle,
  Flame,
  Check,
  Copy,
  Hash,
  CheckCircle2,
  Quote,
} from "lucide-react";

interface BlogContentRendererProps {
  blocks: BlogContentBlock[];
}

/**
 * Basic markdown parser for inline bold, italic, code, and links
 */
function renderInlineText(text: string): React.ReactNode {
  // Regex to split by bold **word**, inline `code`, links [text](url), italic *text*
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|\*[^*]+\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-gray-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={index}
          className="px-1.5 py-0.5 rounded-md bg-gray-100 text-gray-800 text-[0.875em] font-mono border border-gray-200"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={index} className="italic text-gray-800">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith("[") && part.includes("](")) {
      const match = part.match(/\[([^\]]+)\]\(([^)]+)\)/);
      if (match) {
        return (
          <a
            key={index}
            href={match[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange-600 hover:text-orange-700 underline underline-offset-2 font-medium"
          >
            {match[1]}
          </a>
        );
      }
    }
    return part;
  });
}

/**
 * Code block subcomponent with copy button
 */
const CodeBlockItem: React.FC<{
  code: string;
  language: string;
  filename?: string;
}> = ({ code, language, filename }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="my-8 rounded-2xl overflow-hidden border border-zinc-800 bg-[#0D1117] text-zinc-100 shadow-xl">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#161B22] border-b border-zinc-800/80 text-xs">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
          </div>
          {filename && (
            <span className="ml-2 font-mono text-zinc-400 font-medium text-[11px]">
              {filename}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="uppercase text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-sm bg-zinc-800 text-zinc-400">
            {language}
          </span>
          <button
            onClick={copyToClipboard}
            className="flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 transition-colors cursor-pointer"
            aria-label="Copy code to clipboard"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code contents */}
      <div className="p-4 sm:p-5 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed selection:bg-orange-500 selection:text-white">
        <pre>{code}</pre>
      </div>
    </div>
  );
};

export const BlogContentRenderer: React.FC<BlogContentRendererProps> = ({
  blocks,
}) => {
  return (
    <div className="space-y-6 text-gray-700 text-base sm:text-lg leading-relaxed">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p key={index} className="leading-relaxed">
                {renderInlineText(block.content)}
              </p>
            );

          case "heading": {
            const Tag = block.level === 2 ? "h2" : "h3";
            const sizeClass =
              block.level === 2
                ? "text-2xl sm:text-3xl font-extrabold text-gray-900 mt-12 mb-4 tracking-tight"
                : "text-xl sm:text-2xl font-bold text-gray-900 mt-8 mb-3 tracking-tight";

            return (
              <Tag
                key={index}
                id={block.id}
                className={`group flex items-center gap-2 scroll-mt-28 ${sizeClass}`}
              >
                <span>{block.text}</span>
                <a
                  href={`#${block.id}`}
                  className="opacity-0 group-hover:opacity-100 text-orange-500 transition-opacity p-1"
                  aria-label={`Link to section ${block.text}`}
                >
                  <Hash className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
              </Tag>
            );
          }

          case "code":
            return (
              <CodeBlockItem
                key={index}
                code={block.code}
                language={block.language}
                filename={block.filename}
              />
            );

          case "callout": {
            const styles = {
              info: {
                bg: "bg-blue-50/70 border-blue-200 text-blue-900",
                icon: <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />,
                titleColor: "text-blue-900",
              },
              tip: {
                bg: "bg-emerald-50/70 border-emerald-200 text-emerald-950",
                icon: (
                  <Lightbulb className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ),
                titleColor: "text-emerald-900",
              },
              warning: {
                bg: "bg-amber-50/70 border-amber-200 text-amber-950",
                icon: (
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                ),
                titleColor: "text-amber-900",
              },
              highlight: {
                bg: "bg-orange-50/80 border-orange-200 text-orange-950",
                icon: <Flame className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />,
                titleColor: "text-orange-900",
              },
            }[block.variant];

            return (
              <div
                key={index}
                className={`my-8 p-5 sm:p-6 rounded-2xl border ${styles.bg} shadow-2xs`}
              >
                <div className="flex gap-3.5">
                  {styles.icon}
                  <div className="space-y-1">
                    {block.title && (
                      <h4 className={`text-sm font-bold ${styles.titleColor}`}>
                        {block.title}
                      </h4>
                    )}
                    <div className="text-sm sm:text-base leading-relaxed whitespace-pre-line opacity-90">
                      {renderInlineText(block.content)}
                    </div>
                  </div>
                </div>
              </div>
            );
          }

          case "quote":
            return (
              <figure
                key={index}
                className="my-10 p-6 sm:p-8 rounded-2xl bg-gray-50 border-l-4 border-black relative overflow-hidden shadow-2xs"
              >
                <Quote className="absolute top-4 right-4 w-12 h-12 text-gray-200/60 pointer-events-none" />
                <blockquote className="text-lg sm:text-xl font-medium text-gray-900 italic leading-relaxed mb-4">
                  &quot;{block.quote}&quot;
                </blockquote>
                {block.author && (
                  <figcaption className="text-xs sm:text-sm font-semibold text-gray-600">
                    — {block.author}
                    {block.role && (
                      <span className="font-normal text-gray-400 ml-1.5">
                        ({block.role})
                      </span>
                    )}
                  </figcaption>
                )}
              </figure>
            );

          case "list":
            if (block.ordered) {
              return (
                <ol
                  key={index}
                  className="my-6 space-y-2.5 list-decimal list-inside text-gray-700 pl-2"
                >
                  {block.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="leading-relaxed">
                      {renderInlineText(item)}
                    </li>
                  ))}
                </ol>
              );
            }
            return (
              <ul key={index} className="my-6 space-y-3 pl-2">
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-orange-500 mt-2 shrink-0" />
                    <span className="leading-relaxed">
                      {renderInlineText(item)}
                    </span>
                  </li>
                ))}
              </ul>
            );

          case "keyTakeaways":
            return (
              <div
                key={index}
                className="my-10 bg-gradient-to-br from-slate-900 via-zinc-900 to-black text-white p-6 sm:p-8 rounded-3xl border border-zinc-800 shadow-xl"
              >
                <div className="flex items-center gap-2.5 mb-6">
                  <div className="w-8 h-8 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-white">
                    {block.title || "Key Takeaways & Best Practices"}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {block.takeaways.map((takeaway, tIdx) => (
                    <div
                      key={tIdx}
                      className="p-4 rounded-2xl bg-zinc-800/60 border border-zinc-700/60 space-y-1.5"
                    >
                      <h4 className="text-sm font-bold text-orange-400">
                        {takeaway.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                        {takeaway.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );

          case "image":
            return (
              <figure key={index} className="my-10">
                <div className="rounded-2xl overflow-hidden border border-gray-200 bg-gray-100 shadow-md">
                  <img
                    src={block.src}
                    alt={block.alt}
                    className="w-full h-auto object-cover"
                  />
                </div>
                {block.caption && (
                  <figcaption className="text-center text-xs text-gray-500 mt-2.5 font-medium">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          default:
            return null;
        }
      })}
    </div>
  );
};
