"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Mail,
  Phone,
  Copy,
  Check,
  Send,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Footer } from "@/components/layout/Footer";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";
import { CONTACT, SOCIALS } from "@/lib/constants";

// Inline Instagram SVG (lucide-react removed brand icons in recent versions)
function IconInstagram({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function ContactButton({
  icon: Icon,
  label,
  sublabel,
  href,
  style,
  onClick,
}: {
  icon: React.ElementType;
  label: string;
  sublabel: string;
  href?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}) {
  const content = (
    <motion.div
      whileHover={{ scale: 1.04, y: -2 }}
      className="flex items-center gap-4 rounded-2xl border border-white/5 bg-[var(--color-surface)] p-5 transition-all duration-200 hover:border-white/10 min-h-[72px] cursor-pointer"
      style={style}
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 text-white">
        <Icon size={20} />
      </div>
      <div>
        <p className="text-sm font-semibold text-[var(--color-primary)]">
          {label}
        </p>
        <p className="text-xs text-[var(--color-muted)] mt-0.5">{sublabel}</p>
      </div>
    </motion.div>
  );

  if (onClick) {
    return <button onClick={onClick} className="text-left w-full">{content}</button>;
  }

  return (
    <a
      href={href}
      target={href?.startsWith("https") ? "_blank" : undefined}
      rel={href?.startsWith("https") ? "noopener noreferrer" : undefined}
      className="block"
      aria-label={label}
    >
      {content}
    </a>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(CONTACT.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", message: "" });
  };

  const inputClass =
    "w-full rounded-xl border border-white/5 bg-[var(--color-surface)] px-4 py-3.5 text-sm text-[var(--color-primary)] placeholder-[var(--color-muted)] outline-none transition-all duration-200 focus:border-[var(--color-accent)]/60 focus:ring-1 focus:ring-[var(--color-accent)]/30";

  return (
    <>
      <Section
        id="contact"
        className="py-24 md:py-32"
        style={{ backgroundColor: "var(--color-surface-2)" } as React.CSSProperties}
      >
        <Container>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col gap-12"
          >
            {/* Header */}
            <motion.div variants={fadeUp} className="flex flex-col gap-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <span
                  className="h-px w-10 block"
                  style={{ background: "var(--color-accent)" }}
                />
                <span className="text-sm font-medium uppercase tracking-widest text-[var(--color-accent)]">
                  Get in Touch
                </span>
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold text-[var(--color-primary)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Let&apos;s Create Something{" "}
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, #FF4D00 0%, #FF8A50 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Great
                </span>
              </h2>
              <p className="text-[var(--color-muted)] text-base max-w-md">
                Ready to elevate your brand through video? Pick any channel —
                I typically respond within 24 hours.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
              {/* ── Contact Options ── */}
              <motion.div variants={fadeUp} className="flex flex-col gap-4">
                <p className="text-xs uppercase tracking-widest text-[var(--color-muted)] mb-2">
                  Reach me directly
                </p>

                {/* WhatsApp */}
                <ContactButton
                  icon={MessageCircle}
                  label="WhatsApp"
                  sublabel="Click to chat with a pre-filled message"
                  href={CONTACT.whatsappLink}
                  style={{
                    borderColor: "rgba(37,211,102,0.2)",
                    background: "rgba(37,211,102,0.04)",
                  }}
                />

                {/* Email + copy button */}
                <div className="relative">
                  <ContactButton
                    icon={Mail}
                    label="Email"
                    sublabel={CONTACT.email}
                    href={`mailto:${CONTACT.email}`}
                  />
                  <button
                    onClick={copyEmail}
                    className="absolute right-4 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-lg border border-white/5 bg-[var(--color-background)] text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                  </button>
                </div>

                {/* Phone */}
                <ContactButton
                  icon={Phone}
                  label="Call"
                  sublabel={CONTACT.phone}
                  href={CONTACT.phoneLink}
                />

                {/* Instagram */}
                <ContactButton
                  icon={IconInstagram}
                  label="Instagram"
                  sublabel="@satyam — DM me anytime"
                  href={SOCIALS.instagram}
                />
              </motion.div>

              {/* ── Contact Form ── */}
              <motion.form
                variants={fadeUp}
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
              >
                <p className="text-xs uppercase tracking-widest text-[var(--color-muted)] mb-2">
                  Or send a message
                </p>

                <div>
                  <label htmlFor="contact-name" className="sr-only">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    required
                    className={inputClass}
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, name: e.target.value }))
                    }
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="Email address"
                    required
                    className={inputClass}
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, email: e.target.value }))
                    }
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="sr-only">
                    Your message
                  </label>
                  <textarea
                    id="contact-message"
                    placeholder="Tell me about your project…"
                    required
                    rows={5}
                    className={inputClass + " resize-none"}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, message: e.target.value }))
                    }
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-6 py-4 text-sm font-semibold text-white transition-all duration-200 hover:bg-[var(--color-accent)]/85 hover:shadow-[0_0_30px_rgba(255,77,0,0.35)] min-h-[52px]"
                >
                  {submitted ? (
                    <>
                      <Check size={16} />
                      Message sent!
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </motion.form>
            </div>
          </motion.div>
        </Container>
      </Section>

      <Footer />
    </>
  );
}
