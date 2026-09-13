import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import FloatingContactButtons from "@/components/ui/FloatingContactButtons";

export const metadata: Metadata = {
  metadataBase: new URL("https://vds-sphere.com"),
  title: "VDS_SPHERE | Freelance Agency",
  description:
    "VDS_SPHERE is a premier digital freelance agency building web applications, mobile apps, and custom software solutions.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", inter.variable)}
    >
      <body className="min-h-screen flex flex-col bg-white text-black selection:bg-black selection:text-white relative">
        {children}
        <FloatingContactButtons />
      </body>
    </html>
  );
}
