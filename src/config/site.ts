/**
 * ─────────────────────────────────────────────────────────────
 *  SITE SETTINGS — edit this file first.
 *  Every value marked "PLACEHOLDER" must be replaced with your
 *  real details before you publish the site.
 * ─────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  /** PLACEHOLDER — your full name as it should appear on the site. */
  name: "Eng. Your Name",
  /** Two letters shown in the logo mark. */
  initials: "YN",
  /** Professional title shown under your name. */
  title: "Senior Landscape Engineer",
  tagline: "Landscape Construction · Softscape · Irrigation · Resort Landscaping",
  description:
    "Senior Landscape Engineer with 20+ years delivering landscape construction, softscape maintenance and irrigation systems for resorts, hotels and developments across Egypt and Saudi Arabia.",
  locale: "en_US",
  keywords: [
    "Landscape Engineer",
    "Landscape Construction",
    "Softscape Maintenance",
    "Irrigation Systems",
    "Resort Landscaping",
    "Hotel Landscaping",
    "Landscape Project Management",
    "BOQ Cost Estimation",
    "Egypt",
    "Saudi Arabia",
  ],

  contact: {
    /** PLACEHOLDER — your professional e-mail. */
    email: "your.name@example.com",
    /** PLACEHOLDER — full LinkedIn profile URL. */
    linkedin: "https://www.linkedin.com/in/your-profile",
    /**
     * PLACEHOLDER — WhatsApp number in international format, digits only
     * (country code + number, no "+", spaces or leading zeros), e.g. 2010XXXXXXXX.
     */
    whatsapp: "201000000000",
    /** Default WhatsApp greeting. */
    whatsappMessage: "Hello, I visited your portfolio and would like to discuss a landscape project.",
    /** Shown in the contact section. */
    location: "Egypt · Saudi Arabia — available for regional projects",
  },

  /** Put your CV at /public/cv/ with this exact file name (PDF recommended). */
  cvPath: "/cv/Landscape-Engineer-CV.pdf",

  /** Navigation (anchors on the home page). */
  nav: [
    { label: "About", href: "/#about" },
    { label: "Services", href: "/#services" },
    { label: "Projects", href: "/#projects" },
    { label: "Expertise", href: "/#expertise" },
    { label: "Process", href: "/#process" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;

/** Canonical site URL used for SEO metadata, sitemap and Open Graph. */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProd) return `https://${vercelProd}`;
  return "http://localhost:3000";
}

export function whatsappLink(): string {
  const { whatsapp, whatsappMessage } = siteConfig.contact;
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
}
