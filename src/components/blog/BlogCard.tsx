import React from "react";
import Link from "next/link";
import { BlogPost } from "@/types/blog";
import { Clock, Calendar, ArrowUpRight } from "lucide-react";

interface BlogCardProps {
  post: BlogPost;
}

export const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  return (
    <article className="group flex flex-col bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-xs hover:shadow-xl hover:border-gray-200 transition-all duration-300 transform hover:-translate-y-1">
      {/* Cover Image */}
      <Link
        href={`/blogs/${post.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-gray-100"
      >
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        {/* Category Badge overlay */}
        <div className="absolute top-3.5 left-3.5">
          <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-white/95 backdrop-blur-md text-gray-900 rounded-full shadow-sm border border-gray-200/60">
            {post.category}
          </span>
        </div>
      </Link>

      {/* Content Body */}
      <div className="flex flex-col flex-grow p-6 sm:p-7">
        {/* Meta details: Date & Reading Time */}
        <div className="flex items-center gap-3 text-xs font-medium text-gray-500 mb-3">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-gray-400" />
            {post.date}
          </span>
          <span className="text-gray-300">•</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-gray-400" />
            {post.readTime}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#EA580C] transition-colors leading-snug line-clamp-2 mb-3">
          <Link href={`/blogs/${post.slug}`} className="focus:outline-hidden">
            {post.title}
          </Link>
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-3 mb-6 flex-grow">
          {post.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-gray-50 text-gray-600 border border-gray-100"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Card Footer: Author & Read Link */}
        <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
          <div className="flex items-center gap-2.5">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-7 h-7 rounded-full object-cover border border-gray-200 bg-white"
            />
            <span className="text-xs font-semibold text-gray-800">
              {post.author.name}
            </span>
          </div>

          <Link
            href={`/blogs/${post.slug}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-gray-900 group-hover:text-[#EA580C] group-hover:translate-x-0.5 transition-all"
            aria-label={`Read article: ${post.title}`}
          >
            <span>Read Post</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
};
