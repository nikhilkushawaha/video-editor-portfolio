"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { VideoCard } from "@/components/ui/VideoCard";
import { VideoModal } from "@/components/ui/VideoModal";
import { Footer } from "@/components/layout/Footer";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";
import type { VideoItem } from "@/lib/youtube";
import { ALL_VIDEOS, SHORT_VIDEOS, LONG_VIDEOS } from "@/data/videos";

type FilterTab = "all" | "short" | "long";

const TABS: { id: FilterTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "short", label: "Short Videos" },
  { id: "long", label: "Long Videos" },
];

function MyWorkClient() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const filtered =
    activeTab === "all"
      ? ALL_VIDEOS
      : activeTab === "short"
      ? SHORT_VIDEOS
      : LONG_VIDEOS;

  return (
    <>
      <div
        className="min-h-screen pt-32 pb-24"
        style={{ backgroundColor: "var(--color-background)" }}
      >
        <Container>
          {/* Header */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mb-12 flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              <span
                className="h-px w-10 block"
                style={{ background: "var(--color-accent)" }}
              />
              <span className="text-sm font-medium uppercase tracking-widest text-[var(--color-accent)]">
                Full Portfolio
              </span>
            </div>
            <h1
              className="text-5xl md:text-6xl font-bold text-[var(--color-primary)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              My Work
            </h1>
            <p className="max-w-md text-[var(--color-muted)]">
              The complete archive — every project, every frame. Browse by
              format or explore everything.
            </p>
          </motion.div>

          {/* Filter tabs */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mb-10 flex flex-wrap gap-3"
          >
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-[var(--color-accent)] text-white shadow-[0_0_20px_rgba(255,77,0,0.3)]"
                    : "border border-white/10 text-[var(--color-muted)] hover:border-white/20 hover:text-[var(--color-primary)]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </motion.div>

          {/* Count */}
          <p className="mb-6 text-xs text-[var(--color-muted)]">
            {filtered.length} projects
          </p>

          {/* Grid */}
          <motion.div
            key={activeTab}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                aspectRatio={video.category === "short" ? "9:16" : "16:9"}
                onPlay={setActiveVideo}
              />
            ))}
          </motion.div>
        </Container>
      </div>

      <Footer />

      <VideoModal
        videoId={activeVideo?.videoId ?? null}
        title={activeVideo?.title ?? ""}
        aspectRatio={activeVideo?.category === "short" ? "9:16" : "16:9"}
        onClose={() => setActiveVideo(null)}
      />
    </>
  );
}

export default MyWorkClient;
