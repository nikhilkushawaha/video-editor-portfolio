import { Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SOCIALS, CONTACT } from "@/lib/constants";

// Inline SVG brand icons (lucide-react removed these in recent versions)
function IconInstagram({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
function IconYoutube({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}
function IconLinkedin({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-[var(--color-background)] py-10">
      <Container>
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          {/* Wordmark */}
          <span
            className="text-xl font-bold text-[var(--color-primary)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Satyam
          </span>

          {/* Copyright */}
          <p className="text-sm text-[var(--color-muted)]">
            © {year} Satyam. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href={SOCIALS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Satyam on Instagram"
              className="p-2 text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors duration-200 hover:scale-110 transform"
            >
              <IconInstagram size={18} />
            </a>
            <a
              href={SOCIALS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Satyam on YouTube"
              className="p-2 text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors duration-200 hover:scale-110 transform"
            >
              <IconYoutube size={18} />
            </a>
            <a
              href={SOCIALS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Satyam on LinkedIn"
              className="p-2 text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors duration-200 hover:scale-110 transform"
            >
              <IconLinkedin size={18} />
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              aria-label="Email Satyam"
              className="p-2 text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors duration-200 hover:scale-110 transform"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
