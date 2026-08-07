// ─── Contact Details ────────────────────────────────────────────────────────
// Update these values once Satyam's real details are confirmed.

export const CONTACT = {
  whatsapp: "+91XXXXXXXXXX",
  whatsappLink: "https://wa.me/91XXXXXXXXXX?text=Hi%20Satyam%2C%20I%20found%20your%20portfolio%20and%20would%20love%20to%20discuss%20a%20project!",
  email: "satyam@example.com",
  phone: "+91XXXXXXXXXX",
  phoneLink: "tel:+91XXXXXXXXXX",
} as const;

// ─── Social Links ────────────────────────────────────────────────────────────
export const SOCIALS = {
  instagram: "https://instagram.com/satyamagix",
  youtube: "https://youtube.com/@satyamagix",
  linkedin: "https://linkedin.com/in/satyam",
} as const;

// ─── Site Info ───────────────────────────────────────────────────────────────
export const SITE = {
  name: "Satyam",
  title: "Satyam | Video Editor — Ad Films & Personal Branding Content",
  description:
    "Satyam is a professional video editor specializing in product advertisement films and personal branding content — both short-form reels and long-form YouTube edits.",
  url: "https://satyam.video", // Update with real domain
  ogImage: "/og-image.jpg",
} as const;

// ─── Nav Links ───────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;

// ─── Stats ───────────────────────────────────────────────────────────────────
export const STATS = [
  { value: 150, suffix: "+", label: "Projects Delivered" },
  { value: 5, suffix: "+", label: "Years Experience" },
  { value: 20, suffix: "+", label: "Brands Worked With" },
] as const;
