"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { fadeLeft, fadeRight, fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { useCountUp } from "@/hooks/useCountUp";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { STATS } from "@/lib/constants";

// ── Animated stat counter ──────────────────────────────────────────────────────
function StatCounter({
  value,
  suffix,
  label,
  shouldStart,
}: {
  value: number;
  suffix: string;
  label: string;
  shouldStart: boolean;
}) {
  const count = useCountUp(value, 2000, shouldStart);
  return (
    <div className="text-center">
      <div
        className="text-4xl md:text-5xl font-bold"
        style={{
          fontFamily: "var(--font-display)",
          background: "linear-gradient(135deg, #FF4D00 0%, #FF8A50 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        {count}
        {suffix}
      </div>
      <div className="mt-1 text-sm text-[var(--color-muted)]">{label}</div>
    </div>
  );
}

// ── Tool icon (SVG placeholder with software name) ────────────────────────────
function ToolIcon({ name, emoji }: { name: string; emoji: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      className="flex flex-col items-center gap-2 cursor-default group"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-[var(--color-surface)] text-2xl transition-all duration-200 group-hover:border-[var(--color-accent)]/40 group-hover:shadow-[0_0_20px_rgba(255,77,0,0.15)]">
        {emoji}
      </div>
      <span className="text-xs text-[var(--color-muted)] group-hover:text-[var(--color-primary)] transition-colors">
        {name}
      </span>
    </motion.div>
  );
}

const tools = [
  { name: "Premiere Pro", emoji: "🎬" },
  { name: "After Effects", emoji: "✨" },
  { name: "DaVinci Resolve", emoji: "🎨" },
  { name: "CapCut", emoji: "✂️" },
  { name: "Final Cut Pro", emoji: "🎞️" },
];

export function About() {
  const statsRef = useRef<HTMLDivElement>(null);
  const inView = useInView(statsRef, { once: true, amount: 0.5 });

  return (
    <Section id="about">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* ── Left: Image ── */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative mx-auto w-full max-w-md"
          >
            {/* Glow behind image */}
            <div
              className="absolute -inset-4 rounded-2xl blur-2xl opacity-30"
              style={{ background: "var(--color-accent)" }}
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-2xl border border-[var(--color-accent)]/20 bg-[var(--color-surface)]">
              <div className="relative aspect-[4/5] w-full">
                {/* Placeholder gradient while real photo is unavailable */}
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, #1a0a00 0%, #2a1000 50%, #0a0a0a 100%)",
                  }}
                >
                  <span className="text-8xl opacity-20">🎬</span>
                </div>
                <Image
                  src="/portrait.jpg"
                  alt="Satyam editing a product ad video in his studio"
                  fill
                  className="object-cover"
                  onError={() => {}} // Silently falls back to gradient placeholder
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* BTS label badge */}
              <div className="absolute bottom-4 left-4 rounded-lg bg-black/60 backdrop-blur-sm px-3 py-2 border border-white/10">
                <p className="text-xs text-[var(--color-muted)]">Behind the scenes</p>
                <p className="text-sm font-semibold text-[var(--color-primary)]">
                  Editing Studio 🎞️
                </p>
              </div>
            </div>
          </motion.div>

          {/* ── Right: Bio + Stats ── */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col gap-8"
          >
            {/* Section label */}
            <div className="flex items-center gap-3">
              <span
                className="h-px w-10 block"
                style={{ background: "var(--color-accent)" }}
              />
              <span className="text-sm font-medium uppercase tracking-widest text-[var(--color-accent)]">
                About Me
              </span>
            </div>

            <h2
              className="text-4xl md:text-5xl font-bold leading-tight text-[var(--color-primary)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Turning Vision Into
              <br />
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #FF4D00 0%, #FF8A50 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Visual Stories
              </span>
            </h2>

            <p className="text-base leading-relaxed text-[var(--color-muted)]">
              I&apos;m Satyam — a professional video editor with a passion for
              cinematic storytelling. I specialize in crafting product
              advertisement films and personal branding content that don&apos;t
              just look good, they{" "}
              <span className="text-[var(--color-primary)]">convert</span>.
            </p>
            <p className="text-base leading-relaxed text-[var(--color-muted)]">
              From snappy short-form reels that stop the scroll to full-length
              brand documentaries, I bring brands to life through motion,
              rhythm, and narrative — always with an eye for premium aesthetics.
            </p>

            {/* Stat counters */}
            <div ref={statsRef} className="grid grid-cols-3 gap-6 py-6 border-y border-white/5">
              {STATS.map((stat) => (
                <StatCounter
                  key={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  shouldStart={inView}
                />
              ))}
            </div>

            {/* Tools row */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="flex items-center gap-4 flex-wrap"
            >
              {tools.map((tool) => (
                <motion.div key={tool.name} variants={fadeUp}>
                  <ToolIcon {...tool} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
