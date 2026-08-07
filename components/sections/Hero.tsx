"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/motion";

export function Hero() {
  const [scrolled, setScrolled] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const indicatorOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Attempt to autoplay (may be blocked in some browsers without user interaction)
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* ── Background Video (desktop only) ── */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover hidden sm:block"
        autoPlay
        muted
        loop
        playsInline
        poster="/hero-poster.jpg"
        aria-hidden="true"
      >
        {/* Free cinematic Pexels clip — swap with Satyam's real showreel */}
        <source
          src="https://www.pexels.com/download/video/2278095/?fps=24.0&h=1080&w=1920"
          type="video/mp4"
        />
      </video>

      {/* ── Static Poster Fallback (mobile) ── */}
      <div
        className="absolute inset-0 sm:hidden"
        style={{
          background:
            "linear-gradient(135deg, #0a0a0a 0%, #1a0a00 50%, #0a0a0a 100%)",
        }}
        aria-hidden="true"
      />

      {/* ── Dark Gradient Overlay ── */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.75) 60%, rgba(10,10,10,0.95) 100%)",
        }}
        aria-hidden="true"
      />

      {/* ── Accent glow ── */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(255,77,0,0.08) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* ── Content ── */}
      <div className="relative z-20 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Badge */}
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 px-4 py-1.5 text-sm text-[var(--color-accent)] font-medium backdrop-blur-sm"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse" />
            Available for new projects
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-none tracking-tight text-[var(--color-primary)] max-w-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Crafting{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #FF4D00 0%, #FF8A50 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Stories
            </span>{" "}
            Through Motion
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            className="max-w-xl text-lg sm:text-xl text-[var(--color-muted)] leading-relaxed"
          >
            Video editor specializing in{" "}
            <span className="text-[var(--color-primary)]">product ad films</span>{" "}
            and{" "}
            <span className="text-[var(--color-primary)]">personal branding</span>{" "}
            — short-form reels to long-form cinematic content.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center gap-4 mt-2"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:bg-[var(--color-accent)]/85 hover:shadow-[0_0_30px_rgba(255,77,0,0.4)] hover:scale-105 min-h-[48px]"
            >
              View My Work
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-base font-semibold text-[var(--color-primary)] backdrop-blur-sm transition-all duration-300 hover:border-white/40 hover:bg-white/5 hover:scale-105 min-h-[48px]"
            >
              Let&apos;s Talk
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Scroll Down Indicator ── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        style={{ opacity: indicatorOpacity }}
      >
        <span className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
          Scroll
        </span>
        <ChevronDown
          size={20}
          className="text-[var(--color-muted)] animate-bounce-slow"
        />
      </motion.div>
    </section>
  );
}
