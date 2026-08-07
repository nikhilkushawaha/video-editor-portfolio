import type { VideoItem } from "@/lib/youtube";

// ─── Placeholder Short Videos (9:16) ─────────────────────────────────────────
// Using popular public YouTube videos as placeholders.
// Replace videoId values with Satyam's real video IDs in Phase 9.

export const SHORT_VIDEOS: VideoItem[] = [
  {
    id: "short-1",
    title: "Product Reveal — Cinematic Cut",
    videoId: "FOIzC2wLkag",
    category: "short",
    tags: ["Ads", "Product"],
  },
  {
    id: "short-2",
    title: "Personal Brand Reel — Founder Story",
    videoId: "9bZkp7q19f0",
    category: "short",
    tags: ["Personal Branding"],
  },
  {
    id: "short-3",
    title: "Fashion Brand — Short Ad",
    videoId: "kJQP7kiw5Fk",
    category: "short",
    tags: ["Ads", "Fashion"],
  },
  {
    id: "short-4",
    title: "Tech Product Launch Reel",
    videoId: "RgKAFK5djSk",
    category: "short",
    tags: ["Ads", "Tech"],
  },
  {
    id: "short-5",
    title: "Lifestyle Brand — Instagram Reel",
    videoId: "OPf0YbXqDm0",
    category: "short",
    tags: ["Personal Branding", "Lifestyle"],
  },
];

// ─── Placeholder Long Videos (16:9) ──────────────────────────────────────────
export const LONG_VIDEOS: VideoItem[] = [
  {
    id: "long-1",
    title: "Full Brand Film — Product Campaign 2024",
    videoId: "SjgKScbA818",
    category: "long",
    tags: ["Ads", "Brand Film"],
  },
  {
    id: "long-2",
    title: "Personal Brand Documentary — Entrepreneur Journey",
    videoId: "-EMNboKRgr4",
    category: "long",
    tags: ["Personal Branding"],
  },
  {
    id: "long-3",
    title: "YouTube Series — Behind the Brand",
    videoId: "kJQP7kiw5Fk",
    category: "long",
    tags: ["Personal Branding", "YouTube"],
  },
  {
    id: "long-4",
    title: "Ad Film — E-commerce Product Showcase",
    videoId: "RgKAFK5djSk",
    category: "long",
    tags: ["Ads", "E-commerce"],
  },
  {
    id: "long-5",
    title: "Travel Brand — Cinematic Promo",
    videoId: "OPf0YbXqDm0",
    category: "long",
    tags: ["Ads", "Travel"],
  },
  {
    id: "long-6",
    title: "Corporate Story — Founder Interview",
    videoId: "dQw4w9WgXcQ",
    category: "long",
    tags: ["Personal Branding", "Corporate"],
  },
];

export const ALL_VIDEOS = [...SHORT_VIDEOS, ...LONG_VIDEOS];
