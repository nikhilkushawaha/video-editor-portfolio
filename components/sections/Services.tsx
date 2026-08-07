"use client";

import { motion } from "framer-motion";
import { Film, User, Smartphone } from "lucide-react";

// Inline YouTube SVG (lucide-react removed brand icons in recent versions)
function IconYoutube({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";

const services = [
  {
    icon: Film,
    title: "Ad Editing",
    description:
      "Cinematic product ads that convert — color-graded, paced for attention, built to perform.",
  },
  {
    icon: User,
    title: "Personal Branding",
    description:
      "Build your authority with professional video content that tells your founder story.",
  },
  {
    icon: Smartphone,
    title: "Short-Form Reels",
    description:
      "Scroll-stopping 9:16 content engineered for Instagram, YouTube Shorts, and TikTok.",
  },
  {
    icon: IconYoutube,
    title: "Long-Form YouTube",
    description:
      "Full-length YouTube videos with expert structure, retention hooks, and premium post-production.",
  },
];

const tools = [
  { name: "Adobe Premiere Pro", emoji: "🎬" },
  { name: "After Effects", emoji: "✨" },
  { name: "DaVinci Resolve", emoji: "🎨" },
  { name: "CapCut", emoji: "✂️" },
  { name: "Final Cut Pro", emoji: "🎞️" },
  { name: "Adobe Audition", emoji: "🔊" },
  { name: "Photoshop", emoji: "🖼️" },
  { name: "Illustrator", emoji: "✏️" },
  // Duplicated for seamless loop
  { name: "Adobe Premiere Pro", emoji: "🎬" },
  { name: "After Effects", emoji: "✨" },
  { name: "DaVinci Resolve", emoji: "🎨" },
  { name: "CapCut", emoji: "✂️" },
  { name: "Final Cut Pro", emoji: "🎞️" },
  { name: "Adobe Audition", emoji: "🔊" },
  { name: "Photoshop", emoji: "🖼️" },
  { name: "Illustrator", emoji: "✏️" },
];

export function Services() {
  return (
    <Section id="services" className="overflow-hidden">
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
              What I Do
            </span>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[var(--color-primary)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Tools & Services
          </h2>
          <p className="max-w-md text-[var(--color-muted)]">
            Everything you need to elevate your brand through video — end to
            end.
          </p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={fadeUp}
              className="group relative flex flex-col gap-4 rounded-2xl border border-white/5 bg-[var(--color-surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/30 hover:shadow-[0_8px_40px_rgba(255,77,0,0.12)]"
            >
              {/* Subtle glow on hover */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at top left, rgba(255,77,0,0.06) 0%, transparent 60%)",
                }}
              />

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[var(--color-accent)]/10 text-[var(--color-accent)] transition-all duration-200 group-hover:bg-[var(--color-accent)] group-hover:text-white">
                <service.icon size={22} />
              </div>
              <h3
                className="text-lg font-bold text-[var(--color-primary)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {service.title}
              </h3>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Tools marquee */}
        <div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mb-6 text-center text-sm uppercase tracking-[0.2em] text-[var(--color-muted)]"
          >
            Tools I use
          </motion.p>
          <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-[var(--color-surface)] py-6">
            {/* Left fade */}
            <div
              className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 z-10"
              style={{
                background:
                  "linear-gradient(to right, var(--color-surface), transparent)",
              }}
            />
            {/* Right fade */}
            <div
              className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 z-10"
              style={{
                background:
                  "linear-gradient(to left, var(--color-surface), transparent)",
              }}
            />

            <div className="flex animate-marquee items-center gap-10 w-max">
              {tools.map((tool, i) => (
                <div
                  key={`${tool.name}-${i}`}
                  className="flex items-center gap-2.5 rounded-lg border border-white/5 bg-[var(--color-background)] px-4 py-2.5 whitespace-nowrap"
                >
                  <span className="text-xl">{tool.emoji}</span>
                  <span className="text-sm font-medium text-[var(--color-muted)]">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
