import React from "react";
import Link from "next/link";
import { BlogPost } from "@/types/blog";
import { Clock, Calendar, ArrowRight, Sparkles } from "lucide-react";

interface BlogFeaturedProps {
  post: BlogPost;
}

export const BlogFeatured: React.FC<BlogFeaturedProps> = ({ post }) => {
  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-zinc-900 to-black text-white rounded-3xl p-6 sm:p-10 lg:p-12 overflow-hidden shadow-2xl border border-zinc-800">
      {/* Background Decorative Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-orange-500/20 via-amber-500/10 to-transparent blur-3xl rounded-full"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 bg-orange-600/10 blur-3xl rounded-full"
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Copy & Info */}
        <div className="lg:col-span-7 space-y-6">
          {/* Spotlight Badge */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-orange-400" />
              Featured Story
            </span>
            <span className="px-3 py-1 rounded-full bg-zinc-800 text-zinc-300 text-xs font-semibold">
              {post.category}
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight hover:text-orange-300 transition-colors">
            <Link href={`/blogs/${post.slug}`}>
              {post.title}
            </Link>
          </h2>

          {/* Excerpt */}
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
            {post.subtitle || post.excerpt}
          </p>

          {/* Meta & Author */}
          <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-gray-400 pt-2">
            <div className="flex items-center gap-3">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-9 h-9 rounded-full object-cover border border-zinc-700 bg-white"
              />
              <div>
                <p className="font-semibold text-white">{post.author.name}</p>
                <p className="text-xs text-gray-400">{post.author.role}</p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-4 text-gray-400">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-gray-500" />
                {post.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-gray-500" />
                {post.readTime}
              </span>
            </div>
          </div>

          {/* Read CTA Button */}
          <div className="pt-2">
            <Link
              href={`/blogs/${post.slug}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm transition-all shadow-lg hover:shadow-orange-500/25 active:scale-95"
            >
              <span>Read Full Article</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Cover Showcase */}
        <div className="lg:col-span-5">
          <Link
            href={`/blogs/${post.slug}`}
            className="group relative block aspect-[16/11] rounded-2xl overflow-hidden border border-zinc-700 shadow-2xl bg-zinc-800"
          >
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
          </Link>
        </div>
      </div>
    </div>
  );
};
