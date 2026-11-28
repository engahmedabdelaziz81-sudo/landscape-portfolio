import { getSiteUrl, siteConfig } from "@/config/site";
import { services } from "@/content/home";

/** Structured data (schema.org) so search engines understand who this site is about. */
export function personJsonLd() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${url}/#person`,
        name: siteConfig.name,
        jobTitle: siteConfig.title,
        description: siteConfig.description,
        url,
        email: `mailto:${siteConfig.contact.email}`,
        sameAs: [siteConfig.contact.linkedin],
        knowsAbout: services.map((s) => s.title),
        workLocation: [
          { "@type": "Country", name: "Egypt" },
          { "@type": "Country", name: "Saudi Arabia" },
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${url}/#service`,
        name: `${siteConfig.name} — Landscape Engineering`,
        url,
        description: siteConfig.description,
        areaServed: ["Egypt", "Saudi Arabia"],
        founder: { "@id": `${url}/#person` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Landscape services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.description },
          })),
        },
      },
    ],
  };
}
