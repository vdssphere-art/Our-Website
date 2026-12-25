import React from "react";
import Link from "next/link";
import { Subheading } from "../ui/Typography";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white border-t border-zinc-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-zinc-800">
          {/* Brand Info */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <img
                src="/images/vdslogo.png"
                alt="VDS Sphere"
                className="h-9 w-auto object-contain"
              />
              <span className="font-extrabold text-xl tracking-tight text-white">
                VDS<span className="text-white">_SPHERE</span>
              </span>
            </Link>
            <Subheading className="max-w-md text-sm leading-relaxed text-gray-400">
              VDS Sphere (VDS_SPHERE) is a modern freelance software &amp; digital product agency.
              We build scalable web applications, mobile experiences, and custom cloud solutions for modern teams.
            </Subheading>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-bold text-white mb-4 text-sm tracking-wider uppercase">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <Link href="/#about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-white transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-white transition-colors">
                  Portfolio & Work
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-white transition-colors">
                  Blogs & Insights
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-white transition-colors">
                  Get In Touch
                </Link>
              </li>
            </ul>
          </div>

          {/* Agency Focus */}
          <div>
            <h2 className="font-bold text-white mb-4 text-sm tracking-wider uppercase">
              Capabilities
            </h2>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>Website Design</li>
              <li>UI UX Design</li>
              <li>Web Development</li>
              <li>Corporate Website Design</li>
              <li>Digital Marketing</li>
              <li>Video Production</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} VDS Sphere. All rights reserved.</p>
          <p className="mt-4 sm:mt-0">Built with Next.js & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};
