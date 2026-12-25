import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  BlogHero,
  BlogFeatured,
  BlogList,
  BlogNewsletter,
} from "@/components/blog";
import { getAllBlogs, getFeaturedBlog, getAllCategories } from "@/data/blogs";
import { ContactSection } from "@/components/sections";

export const metadata: Metadata = {
  title: "Blogs & Engineering Insights",
  description:
    "Explore engineering blueprints, UI/UX design case studies, performance optimization guides, and digital product strategy by VDS Sphere.",
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    title: "Blogs & Engineering Insights | VDS Sphere",
    description:
      "Deep dives into high-performance web systems, mobile architectures, and modern product design by VDS Sphere.",
    url: "/blogs",
    type: "website",
  },
};

export default function BlogsPage() {
  const allPosts = getAllBlogs();
  const featuredPost = getFeaturedBlog();
  const categories = getAllCategories();

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Global Navigation Bar */}
      <Navbar />

      {/* Main Blog Page Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <BlogHero totalCount={allPosts.length} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
          {/* Spotlight Featured Article */}
          {featuredPost && (
            <section aria-label="Featured Story">
              <BlogFeatured post={featuredPost} />
            </section>
          )}

          {/* Interactive Articles Directory (Search & Categories) */}
          <section aria-label="All Articles">
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                All Publications
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Filter by technical discipline or search for specific concepts
              </p>
            </div>

            <BlogList initialPosts={allPosts} categories={categories} />
          </section>

          {/* Newsletter Dispatch */}
          <section aria-label="Newsletter">
            <BlogNewsletter />
          </section>
        </div>

        {/* Global Contact / CTA */}
        <ContactSection />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
