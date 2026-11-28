import { images } from "./images";

/**
 * ─────────────────────────────────────────────────────────────
 *  PROJECTS PORTFOLIO
 *  To add a project: copy one object below, give it a unique
 *  `slug`, and fill in the fields. It appears automatically on
 *  the home page, gets its own page at /projects/<slug>, and is
 *  added to the sitemap.
 *
 *  All entries below are SAMPLE / PLACEHOLDER data — they are not
 *  real clients or real projects. Replace them with your own.
 * ─────────────────────────────────────────────────────────────
 */

export const projectCategories = [
  "Resort & Hotel",
  "Construction",
  "Maintenance",
  "Irrigation",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  slug: string;
  title: string;
  /** Client / owner. Keep "Confidential" if you cannot disclose it. */
  client: string;
  location: string;
  year: string;
  category: ProjectCategory;
  /** Your role on the project. */
  role: string;
  /** One or two sentences for the card. */
  summary: string;
  /** Longer description for the project page (one paragraph per item). */
  description: string[];
  /** Scope items shown as a list. */
  scope: string[];
  /** Key figures, e.g. { label: "Area", value: "120,000 m²" }. */
  stats: { label: string; value: string }[];
  /** Main image (local path in /public or an allowed remote URL). */
  cover: string;
  coverAlt: string;
  /** Optional extra photos for the project page. */
  gallery?: { src: string; alt: string }[];
  /** Set to true to show the project first. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "sample-red-sea-resort-landscape",
    title: "Sample Project — Beach Resort Landscape",
    client: "Sample Client (placeholder)",
    location: "Red Sea Coast, Egypt",
    year: "20XX",
    category: "Resort & Hotel",
    role: "Landscape Project Manager",
    summary:
      "Placeholder entry: full softscape and irrigation delivery for a beachfront resort, from planting plan to handover.",
    description: [
      "This is sample content that shows how a project page is laid out. Replace it with a short story of the project: the brief, the site conditions and what you delivered.",
      "Mention constraints you solved — salinity, wind exposure, water budget, phased opening — and the result for the owner or operator.",
    ],
    scope: [
      "Softscape installation (trees, palms, shrubs, groundcover)",
      "Drip & sprinkler irrigation network",
      "Turf establishment",
      "Handover & maintenance programme",
    ],
    stats: [
      { label: "Area", value: "— m²" },
      { label: "Duration", value: "— months" },
      { label: "Team", value: "— staff" },
    ],
    cover: images.projects.resort,
    coverAlt: "Resort pool surrounded by palm trees and tropical planting (placeholder photo)",
    gallery: [
      { src: images.projects.poolDeck, alt: "Pool deck with planting (placeholder photo)" },
      { src: images.projects.planting, alt: "Planting detail (placeholder photo)" },
    ],
    featured: true,
  },
  {
    slug: "sample-hotel-gardens-maintenance",
    title: "Sample Project — Hotel Gardens Maintenance",
    client: "Sample Client (placeholder)",
    location: "Saudi Arabia",
    year: "20XX",
    category: "Maintenance",
    role: "Landscape Maintenance Manager",
    summary:
      "Placeholder entry: year-round softscape maintenance programme with fertilization, pest control and monthly reporting.",
    description: [
      "Sample content. Describe the maintenance contract: areas covered, team size, the schedule you set up and how quality was measured.",
    ],
    scope: [
      "Annual maintenance plan",
      "Fertilization & IPM pest control",
      "Irrigation inspection & repairs",
      "Monthly performance reports",
    ],
    stats: [
      { label: "Area", value: "— m²" },
      { label: "Contract", value: "— years" },
      { label: "Team", value: "— staff" },
    ],
    cover: images.projects.hotelGarden,
    coverAlt: "Hotel garden with manicured lawn and trees (placeholder photo)",
  },
  {
    slug: "sample-residential-compound-construction",
    title: "Sample Project — Residential Landscape Construction",
    client: "Sample Client (placeholder)",
    location: "Cairo, Egypt",
    year: "20XX",
    category: "Construction",
    role: "Site Engineer / Construction Manager",
    summary:
      "Placeholder entry: landscape construction package for a residential development — earthworks, planting and irrigation.",
    description: [
      "Sample content. Summarise the construction package, coordination with the main contractor and consultant, and how the programme was met.",
    ],
    scope: ["Soil preparation & grading", "Tree and palm planting", "Irrigation mainline & controllers", "Snag & handover"],
    stats: [
      { label: "Area", value: "— m²" },
      { label: "Trees", value: "—" },
      { label: "Duration", value: "— months" },
    ],
    cover: images.projects.villa,
    coverAlt: "Modern residence with landscaped garden (placeholder photo)",
  },
  {
    slug: "sample-irrigation-network-upgrade",
    title: "Sample Project — Irrigation Network Upgrade",
    client: "Sample Client (placeholder)",
    location: "Saudi Arabia",
    year: "20XX",
    category: "Irrigation",
    role: "Irrigation Engineer",
    summary:
      "Placeholder entry: audit and upgrade of an irrigation network to cut water use and improve coverage.",
    description: [
      "Sample content. Explain the audit findings, the redesign (zoning, emitters, controllers) and measurable results such as water saved.",
    ],
    scope: ["Network audit & mapping", "Zoning redesign", "Controller & valve replacement", "Water-use reporting"],
    stats: [
      { label: "Zones", value: "—" },
      { label: "Water saved", value: "— %" },
      { label: "Duration", value: "— months" },
    ],
    cover: images.projects.nursery,
    coverAlt: "Green garden landscape (placeholder photo)",
  },
  {
    slug: "sample-resort-pool-gardens",
    title: "Sample Project — Resort Pool Gardens",
    client: "Sample Client (placeholder)",
    location: "South Sinai, Egypt",
    year: "20XX",
    category: "Resort & Hotel",
    role: "Landscape Engineer",
    summary: "Placeholder entry: planting design and implementation around resort pools and guest areas.",
    description: ["Sample content. Replace with your project details."],
    scope: ["Planting design", "Implementation", "Irrigation", "Maintenance handover"],
    stats: [
      { label: "Area", value: "— m²" },
      { label: "Duration", value: "— months" },
    ],
    cover: images.projects.poolDeck,
    coverAlt: "Resort pool with surrounding landscape (placeholder photo)",
  },
  {
    slug: "sample-softscape-renovation",
    title: "Sample Project — Softscape Renovation",
    client: "Sample Client (placeholder)",
    location: "Egypt",
    year: "20XX",
    category: "Maintenance",
    role: "Landscape Maintenance Manager",
    summary: "Placeholder entry: renovation of mature planting beds, replanting and soil improvement.",
    description: ["Sample content. Replace with your project details."],
    scope: ["Condition survey", "Soil improvement", "Replanting", "Maintenance plan"],
    stats: [
      { label: "Area", value: "— m²" },
      { label: "Duration", value: "— months" },
    ],
    cover: images.projects.planting,
    coverAlt: "Potted plants and garden planting (placeholder photo)",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Featured first, then in the order written above. */
export function getSortedProjects(): Project[] {
  return [...projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
}
