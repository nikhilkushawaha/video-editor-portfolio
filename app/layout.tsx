import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { SITE } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "video editor",
    "product advertisement video",
    "personal branding video",
    "short form reels",
    "long form YouTube editing",
    "ad film editor",
    "Satyam video editor",
  ],
  authors: [{ name: "Satyam" }],
  creator: "Satyam",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [
      {
        url: SITE.ogImage,
        width: 1200,
        height: 630,
        alt: "Satyam — Video Editor specializing in ad films and personal branding",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: [SITE.ogImage],
    creator: "@satyam",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// ── JSON-LD Structured Data ───────────────────────────────────────────────────
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Satyam",
  jobTitle: "Video Editor",
  description: SITE.description,
  url: SITE.url,
  sameAs: [
    "https://instagram.com/satyamagix",
    "https://youtube.com/@satyamagix",
    "https://linkedin.com/in/satyam",
  ],
  knowsAbout: [
    "Video Editing",
    "Product Advertisement Films",
    "Personal Branding Content",
    "Short-Form Video",
    "Long-Form YouTube Content",
    "Adobe Premiere Pro",
    "DaVinci Resolve",
    "After Effects",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* Fontshare — Clash Display */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap"
          rel="stylesheet"
        />
        {/* JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="page-enter"
        style={{
          fontFamily: "var(--font-inter), Inter, system-ui, sans-serif",
        }}
      >
        <ScrollProgressBar />
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
