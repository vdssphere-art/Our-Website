import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { CONTACT_EMAIL } from "@/lib/contact";
import FloatingContactButtons from "@/components/ui/FloatingContactButtons";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://vds-sphere.com";
const DEFAULT_TITLE = "VDS Sphere | Web & Mobile App Development Agency";
const DEFAULT_DESCRIPTION =
  "VDS Sphere (VDS_SPHERE) builds custom web apps, mobile apps, UI/UX, and software for startups and businesses. Explore services and recent client work.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | VDS Sphere",
  },
  description: DEFAULT_DESCRIPTION,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "VDS Sphere",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/images/vdslogo.png",
        alt: "VDS Sphere",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/images/vdslogo.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "VDS Sphere",
      alternateName: ["VDS_SPHERE", "vds-sphere"],
      description: DEFAULT_DESCRIPTION,
      inLanguage: "en",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "VDS Sphere",
      alternateName: ["VDS_SPHERE"],
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/vdslogo.png`,
      description:
        "A freelance software and digital product agency building web applications, mobile apps, UI/UX design systems, and custom software.",
      email: CONTACT_EMAIL,
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body className="min-h-screen flex flex-col bg-white text-black selection:bg-black selection:text-white relative">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <FloatingContactButtons />
      </body>
    </html>
  );
}
