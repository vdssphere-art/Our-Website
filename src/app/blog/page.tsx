import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Engineering insights, design case studies, and digital product strategy from VDS Sphere.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "/blogs",
  },
};

export default function BlogRedirectPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 bg-white text-gray-900 px-4 text-center">
      <meta httpEquiv="refresh" content="0;url=/blogs" />
      <p className="text-xl font-bold tracking-tight">Moved to Blogs</p>
      <p className="text-sm text-gray-600">
        Taking you to our latest engineering insights and case studies.
      </p>
      <Link
        href="/blogs"
        className="px-5 py-2.5 rounded-lg bg-black text-white text-sm font-semibold hover:bg-gray-800 transition-colors"
      >
        Go to Blogs
      </Link>
    </main>
  );
}
