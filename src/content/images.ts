/**
 * Image library.
 *
 * These are royalty-free PLACEHOLDER photos from Unsplash (unsplash.com/license).
 * They are NOT photos of your projects. Replace them with your own photos:
 *   1. Put the file in /public/images/... (e.g. /public/images/projects/red-sea-resort.jpg)
 *   2. Change the value here to the local path, e.g. "/images/projects/red-sea-resort.jpg"
 */

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2000&q=80`;

export const images = {
  hero: unsplash("1520250497591-112f2f40a3f4"),
  about: unsplash("1585320806297-9794b3e4eeae"),
  processBg: unsplash("1558904541-efa843a96f01"),
  contactBg: unsplash("1501004318641-b39e6451bec6"),
  projects: {
    resort: unsplash("1566073771259-6a8506099945"),
    hotelGarden: unsplash("1571896349842-33c89424de2d"),
    villa: unsplash("1600585154340-be6161a56a0c"),
    poolDeck: unsplash("1582268611958-ebfd161ef9cf"),
    planting: unsplash("1416879595882-3373a0480b5b"),
    nursery: unsplash("1523348837708-15d4a09cfac2"),
  },
} as const;
