import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  BlogReadingProgress,
  BlogTableOfContents,
  BlogShareBar,
  BlogContentRenderer,
  BlogCard,
} from "@/components/blog";
import {
  getAllBlogs,
  getBlogBySlug,
  getRelatedBlogs,
  BLOG_POSTS,
} from "@/data/blogs";
import {
  Calendar,
  Clock,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { FaXTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa6";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Generate static params for static export and CI/CD pipelines
 */
export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

/**
 * Dynamic SEO Metadata generation
 */
export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found | VDS_SPHERE",
    };
  }

  return {
    title: post.title,
    description: post.subtitle || post.excerpt,
    keywords: post.tags,
    authors: [{ name: post.author.name }],
    alternates: {
      canonical: `/blogs/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.subtitle || post.excerpt,
      url: `/blogs/${post.slug}`,
      type: "article",
      publishedTime: post.date,
      authors: [post.author.name],
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.subtitle || post.excerpt,
      images: [post.coverImage],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const allPosts = getAllBlogs();
  const currentIndex = allPosts.findIndex((p) => p.slug === post.slug);
  const prevPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const nextPost =
    currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;

  const relatedPosts = getRelatedBlogs(post.slug, post.category, 3);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Top Reading Progress Bar */}
      <BlogReadingProgress />

      {/* Global Navigation Bar */}
      <Navbar />

      <main className="flex-grow">
        {/* Article Header & Hero Section */}
        <header className="relative pt-12 pb-14 sm:pt-16 sm:pb-20 bg-gradient-to-b from-slate-50 via-white to-white border-b border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            {/* Breadcrumbs */}
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 mb-6 flex-wrap justify-center"
            >
              <Link href="/" className="hover:text-black transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3 h-3 text-gray-400" />
              <Link href="/blogs" className="hover:text-black transition-colors">
                Blogs
              </Link>
              <ChevronRight className="w-3 h-3 text-gray-400" />
              <span className="text-gray-900 line-clamp-1">{post.category}</span>
            </nav>

            {/* Category Badge & Metadata */}
            <div className="flex justify-center items-center gap-3 mb-5">
              <span className="px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#EA580C] bg-[#FFF7ED] border border-[#FB923C]/30 rounded-full shadow-2xs">
                {post.category}
              </span>
              <span className="text-gray-300">•</span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 leading-[1.15] mb-6">
              {post.title}
            </h1>

            {/* Subtitle / Excerpt */}
            {post.subtitle && (
              <p className="text-lg sm:text-xl text-gray-600 font-normal leading-relaxed max-w-3xl mx-auto mb-8">
                {post.subtitle}
              </p>
            )}

            {/* Author Profile Summary */}
            <div className="flex items-center justify-center gap-4 pt-4 border-t border-gray-100 max-w-md mx-auto">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-11 h-11 rounded-full object-cover border border-gray-200 shadow-xs bg-white"
              />
              <div className="text-left">
                <h4 className="text-sm font-bold text-gray-900">
                  {post.author.name}
                </h4>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span>{post.author.role}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-gray-400" />
                    {post.date}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Article Cover Image */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-10 relative z-20">
          <div className="aspect-[21/9] sm:aspect-[2/1] rounded-3xl overflow-hidden border border-gray-200 shadow-2xl bg-gray-100">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Main Content Layout with Sticky Sidebar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Main Reading Column (Article Content) */}
            <article className="lg:col-span-8 max-w-3xl">
              <BlogContentRenderer blocks={post.content} />

              {/* Tags Section */}
              <div className="pt-10 mt-12 border-t border-gray-100 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500 mr-2">
                  Tags:
                </span>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-semibold px-3 py-1 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Author Bio Box */}
              <div className="my-12 p-6 sm:p-8 rounded-3xl bg-slate-50 border border-gray-100 flex flex-col sm:flex-row gap-6 items-start">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-16 h-16 rounded-2xl object-cover border border-gray-200 shadow-sm bg-white shrink-0"
                />
                <div className="space-y-2 flex-grow">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="text-base font-bold text-gray-900">
                        Written by {post.author.name}
                      </h4>
                      <p className="text-xs text-orange-600 font-semibold">
                        {post.author.role}
                      </p>
                    </div>

                    {/* Author Socials */}
                    <div className="flex items-center gap-2 text-gray-500">
                      {post.author.twitter && (
                        <a
                          href={post.author.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg hover:bg-gray-200 hover:text-black transition-colors"
                          aria-label="Twitter profile"
                        >
                          <FaXTwitter className="w-4 h-4" />
                        </a>
                      )}
                      {post.author.linkedin && (
                        <a
                          href={post.author.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg hover:bg-gray-200 hover:text-[#0A66C2] transition-colors"
                          aria-label="LinkedIn profile"
                        >
                          <FaLinkedinIn className="w-4 h-4" />
                        </a>
                      )}
                      {post.author.github && (
                        <a
                          href={post.author.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg hover:bg-gray-200 hover:text-black transition-colors"
                          aria-label="GitHub profile"
                        >
                          <FaGithub className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed font-normal">
                    {post.author.bio}
                  </p>
                </div>
              </div>

              {/* Prev / Next Article Navigation Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
                {prevPost ? (
                  <Link
                    href={`/blogs/${prevPost.slug}`}
                    className="group p-5 rounded-2xl border border-gray-100 bg-white hover:border-gray-200 hover:shadow-md transition-all text-left flex flex-col justify-between"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                      <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                      <span>Previous Article</span>
                    </div>
                    <h5 className="text-sm font-bold text-gray-900 group-hover:text-orange-600 transition-colors line-clamp-2">
                      {prevPost.title}
                    </h5>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {nextPost ? (
                  <Link
                    href={`/blogs/${nextPost.slug}`}
                    className="group p-5 rounded-2xl border border-gray-100 bg-white hover:border-gray-200 hover:shadow-md transition-all text-right flex flex-col justify-between sm:col-start-2"
                  >
                    <div className="flex items-center justify-end gap-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                      <span>Next Article</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <h5 className="text-sm font-bold text-gray-900 group-hover:text-orange-600 transition-colors line-clamp-2">
                      {nextPost.title}
                    </h5>
                  </Link>
                ) : null}
              </div>
            </article>

            {/* Sticky Sidebar (Table of Contents & Share Widget) */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="sticky top-28 space-y-6">
                {/* Table of Contents */}
                {post.tableOfContents && post.tableOfContents.length > 0 && (
                  <BlogTableOfContents items={post.tableOfContents} />
                )}

                {/* Social Share Bar */}
                <BlogShareBar title={post.title} slug={post.slug} />

                {/* Agency Hire Us Mini Box */}
                <div className="p-6 rounded-2xl bg-gradient-to-br from-black to-zinc-900 text-white border border-zinc-800 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-[11px] font-bold uppercase tracking-wider">
                    <Sparkles className="w-3 h-3" />
                    <span>Work with VDS_SPHERE</span>
                  </div>
                  <h4 className="text-base font-bold text-white leading-snug">
                    Need high-performance software engineered for your startup?
                  </h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    We architect scalable web apps, mobile solutions, and custom cloud systems. Let&apos;s discuss your project.
                  </p>
                  <Link
                    href="/#contact"
                    className="block w-full py-2.5 px-4 text-center rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs transition-all shadow-md active:scale-95"
                  >
                    Schedule Free Discovery Call
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Related Articles Section */}
        {relatedPosts.length > 0 && (
          <section className="bg-slate-50/70 border-t border-gray-100 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                    Related Insights
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Continue exploring engineering & design articles from VDS_SPHERE
                  </p>
                </div>

                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-1 text-sm font-bold text-gray-900 hover:text-orange-600 transition-colors"
                >
                  <span>View all articles</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedPosts.map((rPost) => (
                  <BlogCard key={rPost.slug} post={rPost} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
