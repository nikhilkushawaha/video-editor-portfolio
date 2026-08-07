import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "My Work — Full Video Portfolio",
  description:
    "Browse Satyam's complete portfolio of video editing work — product ad films, personal branding content, short-form reels, and long-form YouTube videos.",
  alternates: {
    canonical: `${SITE.url}/my-work`,
  },
  openGraph: {
    title: "My Work — Satyam Video Editor Portfolio",
    description:
      "The complete archive of Satyam's video editing projects — from short-form reels to full-length brand films.",
    url: `${SITE.url}/my-work`,
  },
};

export default function MyWorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
