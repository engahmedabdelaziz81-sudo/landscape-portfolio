# Landscape Engineer — Portfolio & Business Landing Page

A premium, fully responsive portfolio site for a Senior Landscape Engineer
(Landscape Construction · Softscape · Irrigation · Resort & Hotel Landscaping · Project Management).

Built with **Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Motion · Lucide Icons**.

> ⚠️ The name, contact details, project entries, photos and CV are **placeholders**.
> Replace them before publishing — see [docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md).

---

## Features

- **Sections:** Hero · About · Services · Projects Portfolio (with category filter) · Technical Expertise · Work Process · Contact
- **Project pages:** every project gets its own static page at `/projects/<slug>`, generated from one data file
- **Working contact form:** server-side validation, spam honeypot, e-mail delivery via [Resend](https://resend.com) — and an automatic fallback that opens the visitor's e-mail app when e-mail delivery isn't configured
- **Download CV**, e-mail, LinkedIn and WhatsApp links driven from one config file
- **SEO:** metadata, Open Graph & Twitter cards, a generated social image, `sitemap.xml`, `robots.txt`, web manifest, schema.org JSON-LD (Person + ProfessionalService)
- **Accessibility:** semantic landmarks, skip link, keyboard-friendly mobile menu (Esc closes), visible focus styles, `prefers-reduced-motion` support, ARIA labels
- **Performance:** static pre-rendering, `next/image` (AVIF/WebP, responsive sizes), self-hosted fonts via `next/font`, hero animation in pure CSS (no JS needed for first paint)
- **Security headers** and no secrets in the repository
- Custom **404 page**

## Tech stack

| Area      | Choice                                   |
| --------- | ---------------------------------------- |
| Framework | Next.js 16 (App Router, static + 1 API route) |
| Language  | TypeScript (strict)                      |
| Styling   | Tailwind CSS 4 (design tokens in `src/app/globals.css`) |
| Motion    | `motion` (Framer Motion)                 |
| Icons     | `lucide-react` + inline brand SVGs       |
| Hosting   | Vercel                                   |

## Getting started

Requirements: **Node.js 20.9+** (LTS recommended) and npm.

```bash
npm install        # install dependencies
npm run dev        # start the dev server → http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript check
```

> The `dev` and `build` scripts use the webpack bundler (`--webpack`). On some Windows setups
> Next.js 16's default Turbopack bundler crashes natively; webpack builds identically everywhere,
> including on Vercel.

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx            # fonts, global metadata, navbar/footer
│  ├─ page.tsx              # home page (all sections + JSON-LD)
│  ├─ not-found.tsx         # custom 404
│  ├─ projects/[slug]/      # project detail pages (static)
│  ├─ api/contact/route.ts  # contact form endpoint
│  ├─ sitemap.ts · robots.ts · manifest.ts · opengraph-image.tsx · icon.svg
│  └─ globals.css           # Tailwind + design tokens (colors, fonts)
├─ config/site.ts           # ← name, contact links, CV path, navigation
├─ content/
│  ├─ home.ts               # ← hero, about, services, expertise, process texts
│  ├─ projects.ts           # ← portfolio entries
│  └─ images.ts             # ← image paths (placeholders)
├─ components/
│  ├─ layout/               # Navbar, Footer, Logo
│  ├─ sections/             # one component per home-page section
│  ├─ projects/             # ProjectCard, ProjectGrid (filter)
│  ├─ contact/              # ContactForm
│  └─ ui/                   # ButtonLink, SectionHeading, Reveal, icons
└─ lib/                     # helpers (cn, JSON-LD)
public/
├─ cv/                      # ← put your CV PDF here
└─ images/                  # ← put your own photos here
scripts/make-placeholder-cv.mjs
docs/
├─ CONTENT-GUIDE.md         # how to edit content, images and add projects
└─ DEPLOYMENT.md            # GitHub + Vercel step by step
```

## Environment variables

All optional — copy `.env.example` to `.env.local` for local use, and add them on Vercel for production.

| Variable               | Purpose                                                            |
| ---------------------- | ------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for SEO (falls back to Vercel's production URL)       |
| `RESEND_API_KEY`       | Enables e-mail delivery of the contact form                         |
| `CONTACT_TO_EMAIL`     | Inbox that receives contact messages                                 |
| `CONTACT_FROM_EMAIL`   | Verified sender, e.g. `Portfolio <contact@your-domain.com>`          |

Never commit `.env*` files with real values — they are ignored by `.gitignore`.

## Editing content & deploying

- Content, images, CV and new projects → **[docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md)**
- GitHub, Vercel, automatic deployments and custom domain → **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)**

## Credits

Placeholder photography from [Unsplash](https://unsplash.com/license) (free to use). Replace with your own project photos.
