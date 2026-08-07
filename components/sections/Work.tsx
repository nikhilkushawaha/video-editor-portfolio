"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { VideoCard } from "@/components/ui/VideoCard";
import { VideoModal } from "@/components/ui/VideoModal";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";
import type { VideoItem } from "@/lib/youtube";
import { SHORT_VIDEOS, LONG_VIDEOS } from "@/data/videos";

export function Work() {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const handlePlay = (video: VideoItem) => setActiveVideo(video);
  const handleClose = () => setActiveVideo(null);

  return (
    <>
      <Section id="work">
        <Container>
          {/* Section header */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mb-16 flex flex-col gap-3"
          >
            <div className="flex items-center gap-3">
              <span
                className="h-px w-10 block"
                style={{ background: "var(--color-accent)" }}
              />
              <span className="text-sm font-medium uppercase tracking-widest text-[var(--color-accent)]">
                Portfolio
              </span>
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-[var(--color-primary)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Highlighted Work
            </h2>
            <p className="max-w-md text-[var(--color-muted)]">
              A curated selection of projects — from thumb-stopping reels to
              full-length brand films.
            </p>
          </motion.div>

          {/* ── Short Videos ── */}
          <div className="mb-20">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h3
                  className="text-2xl font-bold text-[var(--color-primary)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Short Form
                </h3>
                <p className="mt-1 text-sm text-[var(--color-muted)]">
                  Reels, ads & thumb-stopping content
                </p>
              </div>
              <span className="rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 px-3 py-1 text-xs font-medium text-[var(--color-accent)]">
                9:16
              </span>
            </div>

            {/* Horizontal scroll row */}
            <div className="relative">
              {/* Fade edge */}
              <div
                className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 z-10"
                style={{
                  background:
                    "linear-gradient(to left, var(--color-background), transparent)",
                }}
              />
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-thin"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {SHORT_VIDEOS.map((video) => (
                  <div key={video.id} className="snap-start">
                    <VideoCard
                      video={video}
                      aspectRatio="9:16"
                      onPlay={handlePlay}
                    />
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* ── Long Videos ── */}
          <div>
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h3
                  className="text-2xl font-bold text-[var(--color-primary)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Long Form
                </h3>
                <p className="mt-1 text-sm text-[var(--color-muted)]">
                  Full brand films, documentaries & YouTube content
                </p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-[var(--color-muted)]">
                16:9
              </span>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {LONG_VIDEOS.map((video) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  aspectRatio="16:9"
                  onPlay={handlePlay}
                />
              ))}
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Video Modal */}
      <VideoModal
        videoId={activeVideo?.videoId ?? null}
        title={activeVideo?.title ?? ""}
        aspectRatio={activeVideo?.category === "short" ? "9:16" : "16:9"}
        onClose={handleClose}
      />
    </>
  );
}
