"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import type { VideoItem } from "@/lib/youtube";
import { fadeUp } from "@/lib/motion";

interface VideoCardProps {
  video: VideoItem;
  aspectRatio: "9:16" | "16:9";
  onPlay: (video: VideoItem) => void;
}

export function VideoCard({ video, aspectRatio, onPlay }: VideoCardProps) {
  const thumbnailUrl = `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`;
  const is916 = aspectRatio === "9:16";

  return (
    <motion.div
      variants={fadeUp}
      onClick={() => onPlay(video)}
      className="group relative flex-shrink-0 cursor-pointer overflow-hidden rounded-xl border border-white/5 bg-[var(--color-surface)] transition-all duration-300 hover:border-[var(--color-accent)]/50 hover:shadow-[0_0_30px_rgba(255,77,0,0.12)]"
      style={{
        width: is916 ? "200px" : "100%",
      }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.2 }}
    >
      {/* Thumbnail */}
      <div
        className="relative overflow-hidden"
        style={{ aspectRatio: is916 ? "9/16" : "16/9" }}
      >
        <Image
          src={thumbnailUrl}
          alt={`Thumbnail for "${video.title}" — a ${video.category === "short" ? "short-form reel" : "long-form video"} by Satyam`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes={is916 ? "200px" : "(max-width: 768px) 100vw, 33vw"}
          loading="lazy"
        />

        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/40" />

        {/* Play icon */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-accent)] shadow-lg shadow-[var(--color-accent)]/40">
            <Play size={18} fill="white" className="text-white ml-0.5" />
          </div>
        </div>

        {/* Category tag */}
        {video.tags && video.tags[0] && (
          <div className="absolute top-2 left-2 rounded-md bg-black/60 backdrop-blur-sm px-2 py-1">
            <span className="text-[10px] font-medium uppercase tracking-widest text-[var(--color-accent)]">
              {video.tags[0]}
            </span>
          </div>
        )}
      </div>

      {/* Title */}
      <div className="p-3">
        <p className="text-sm font-medium text-[var(--color-primary)] line-clamp-2 leading-snug">
          {video.title}
        </p>
      </div>
    </motion.div>
  );
}
