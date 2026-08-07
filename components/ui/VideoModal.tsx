"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { fadeIn, scaleIn } from "@/lib/motion";

interface VideoModalProps {
  videoId: string | null;
  title: string;
  aspectRatio: "9:16" | "16:9";
  onClose: () => void;
}

export function VideoModal({
  videoId,
  title,
  aspectRatio,
  onClose,
}: VideoModalProps) {
  // Close on Escape key
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (videoId) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [videoId, handleKeyDown]);

  const is916 = aspectRatio === "9:16";

  return (
    <AnimatePresence>
      {videoId && (
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Playing: ${title}`}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md" />

          {/* Modal Content */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full"
            style={{
              maxWidth: is916 ? "min(380px, 90vw)" : "min(900px, 95vw)",
            }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[var(--color-accent)] transition-colors duration-200"
              aria-label="Close video player"
            >
              <X size={18} />
            </button>

            {/* Title */}
            <p className="mb-3 text-sm font-medium text-[var(--color-muted)] truncate">
              {title}
            </p>

            {/* iframe wrapper with enforced aspect ratio */}
            <div
              className="relative overflow-hidden rounded-xl border border-white/10 bg-black shadow-2xl"
              style={{ aspectRatio: is916 ? "9/16" : "16/9" }}
            >
              <iframe
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
                title={title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
