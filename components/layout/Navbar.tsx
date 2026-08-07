"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { NAV_LINKS } from "@/lib/constants";
import { staggerContainer, fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection();
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const navLinkClass = (href: string) => {
    const sectionId = href.replace("#", "");
    const isActive = isHome && activeSection === sectionId;
    return cn(
      "text-sm font-medium transition-colors duration-200 hover:text-[var(--color-accent)]",
      isActive ? "text-[var(--color-accent)]" : "text-[var(--color-muted)]"
    );
  };

  return (
    <>
      <motion.nav
        initial={false}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-black/70 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20"
            : "bg-transparent"
        )}
        aria-label="Main navigation"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="flex h-20 items-center justify-between">
            {/* Wordmark */}
            <Link
              href="/"
              className="font-display text-2xl font-bold tracking-tight text-[var(--color-primary)] hover:text-[var(--color-accent)] transition-colors duration-200"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Satyam
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) =>
                isHome ? (
                  <a
                    key={link.href}
                    href={link.href}
                    className={navLinkClass(link.href)}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={`/${link.href}`}
                    className="text-sm font-medium text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                )
              )}

              {/* My Work — accent pill */}
              <Link
                href="/my-work"
                className={cn(
                  "text-sm font-semibold px-4 py-2 rounded-full border transition-all duration-200",
                  pathname === "/my-work"
                    ? "bg-[var(--color-accent)] border-[var(--color-accent)] text-white"
                    : "border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white"
                )}
              >
                My Work
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 text-[var(--color-primary)] hover:text-[var(--color-accent)] transition-colors"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile fullscreen overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex flex-col bg-black"
          >
            {/* Close button */}
            <div className="flex justify-between items-center px-6 pt-6 pb-4">
              <span
                className="text-2xl font-bold"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Satyam
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors"
                aria-label="Close menu"
              >
                <X size={28} />
              </button>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex flex-col items-start gap-6 px-8 pt-10"
            >
              {NAV_LINKS.map((link) => (
                <motion.div key={link.href} variants={fadeUp}>
                  {isHome ? (
                    <a
                      href={link.href}
                      className="text-4xl font-bold text-[var(--color-primary)] hover:text-[var(--color-accent)] transition-colors"
                      style={{ fontFamily: "var(--font-display)" }}
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={`/${link.href}`}
                      className="text-4xl font-bold text-[var(--color-primary)] hover:text-[var(--color-accent)] transition-colors"
                      style={{ fontFamily: "var(--font-display)" }}
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  )}
                </motion.div>
              ))}
              <motion.div variants={fadeUp}>
                <Link
                  href="/my-work"
                  className="inline-block text-4xl font-bold text-[var(--color-accent)] hover:opacity-80 transition-opacity"
                  style={{ fontFamily: "var(--font-display)" }}
                  onClick={() => setMenuOpen(false)}
                >
                  My Work ↗
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
