"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isBlogsActive = pathname.startsWith("/blogs") || pathname.startsWith("/blog");
  const isPortfolioActive = pathname.startsWith("/portfolio");

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/90 border-b border-gray-100 transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <img
            src="/images/vdslogo.png"
            alt="VDS Sphere"
            className="h-8 w-auto object-contain group-hover:scale-105 transition-transform"
          />
          <span className="font-extrabold text-lg sm:text-xl tracking-tight text-black">
            VDS<span className="text-black">_SPHERE</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link
            href="/#about"
            className="text-gray-600 hover:text-black font-medium transition-colors"
          >
            About
          </Link>
          <Link
            href="/#services"
            className="text-gray-600 hover:text-black font-medium transition-colors"
          >
            Services
          </Link>
          <Link
            href="/portfolio"
            className={`transition-colors ${
              isPortfolioActive
                ? "text-black font-semibold"
                : "text-gray-600 hover:text-black font-medium"
            }`}
          >
            Portfolio
          </Link>
          <Link
            href="/blogs"
            className={`transition-colors ${
              isBlogsActive
                ? "text-black font-semibold"
                : "text-gray-600 hover:text-black font-medium"
            }`}
          >
            Blogs
          </Link>
          <Link
            href="/#contact"
            className="text-gray-600 hover:text-black font-medium transition-colors"
          >
            Contact
          </Link>
        </nav>

        {/* CTA Button & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/#contact"
            className="hidden sm:inline-flex px-4 py-2 rounded-lg text-sm font-semibold text-white bg-black hover:bg-gray-800 transition-all shadow-sm active:scale-95"
          >
            Hire Us
          </Link>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:text-black hover:bg-gray-100 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-gray-100 bg-white/95 backdrop-blur-lg px-4 pt-2 pb-6 space-y-1.5 shadow-lg">
          <Link
            href="/#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-gray-700 hover:text-black hover:bg-gray-50 transition-colors"
          >
            About
          </Link>
          <Link
            href="/#services"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-gray-700 hover:text-black hover:bg-gray-50 transition-colors"
          >
            Services
          </Link>
          <Link
            href="/portfolio"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg text-base transition-colors ${
              isPortfolioActive
                ? "font-semibold text-black bg-gray-100"
                : "font-medium text-gray-700 hover:text-black hover:bg-gray-50"
            }`}
          >
            Portfolio
          </Link>
          <Link
            href="/blogs"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg text-base transition-colors ${
              isBlogsActive
                ? "font-semibold text-black bg-gray-100"
                : "font-medium text-gray-700 hover:text-black hover:bg-gray-50"
            }`}
          >
            Blogs
          </Link>
          <Link
            href="/#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-gray-700 hover:text-black hover:bg-gray-50 transition-colors"
          >
            Contact
          </Link>
          <div className="pt-2">
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-black hover:bg-gray-800 shadow-md"
            >
              Hire Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
