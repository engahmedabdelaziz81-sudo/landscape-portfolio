# Content Guide — دليل تعديل المحتوى

Everything you need to change lives in **four files**. You don't need to touch the components.

| What                                   | File                     |
| -------------------------------------- | ------------------------ |
| Name, title, e-mail, LinkedIn, WhatsApp, CV path, menu | `src/config/site.ts` |
| Hero, About, Services, Expertise, Process texts | `src/content/home.ts` |
| Projects portfolio                     | `src/content/projects.ts` |
| Photos used across the site            | `src/content/images.ts`  |

After any change: run `npm run dev` to preview, then commit and push — Vercel redeploys automatically.

---

## ✅ Before you publish — checklist

- [ ] `src/config/site.ts` → `name`, `initials`, `email`, `linkedin`, `whatsapp`
- [ ] Replace `public/cv/Landscape-Engineer-CV.pdf` with your real CV (same file name)
- [ ] Replace or delete the **sample projects** in `src/content/projects.ts`
- [ ] Replace the **placeholder photos** in `src/content/images.ts` with your own
- [ ] Review the About text and the expertise levels in `src/content/home.ts`
- [ ] Set `NEXT_PUBLIC_SITE_URL` on Vercel once you have a domain

---

## 1. Personal details — `src/config/site.ts`

```ts
name: "Eng. Ahmed …",           // shown in the logo, title tags and footer
initials: "AA",                 // 2 letters in the round logo mark
contact: {
  email: "you@your-domain.com",
  linkedin: "https://www.linkedin.com/in/your-handle",
  whatsapp: "9665XXXXXXXX",     // digits only, with country code, no "+" or spaces
  whatsappMessage: "Hello, …",  // pre-filled WhatsApp greeting
  location: "Egypt · Saudi Arabia — available for regional projects",
},
cvPath: "/cv/Landscape-Engineer-CV.pdf",
```

WhatsApp format examples: Egypt `2010XXXXXXXX` · Saudi Arabia `9665XXXXXXXX`.

## 2. Your CV

Put your PDF at `public/cv/Landscape-Engineer-CV.pdf` (overwrite the placeholder).
To use another file name, also change `cvPath` in `site.ts`.

## 3. Photos

1. Export photos as **JPG or WebP, ~2000 px wide, under ~500 KB** each.
2. Copy them into `public/images/` (e.g. `public/images/projects/resort-1.jpg`).
3. In `src/content/images.ts` (or directly in a project entry) use the path **without** `public`:

```ts
hero: "/images/hero.jpg",
```

`next/image` automatically resizes and converts them to AVIF/WebP for each screen size.
Once no image uses Unsplash any more, you may remove the `remotePatterns` entry in `next.config.ts`.

Always write a meaningful `alt` text — it helps accessibility and Google Images.

## 4. Add a new project

Open `src/content/projects.ts`, copy an existing object inside the `projects` array, and edit it:

```ts
{
  slug: "red-sea-resort-softscape",          // unique, lowercase, dashes — becomes /projects/red-sea-resort-softscape
  title: "Red Sea Resort — Softscape & Irrigation",
  client: "Confidential",                    // or the client's name if you may disclose it
  location: "Hurghada, Egypt",
  year: "2023",
  category: "Resort & Hotel",                // one of: Resort & Hotel | Construction | Maintenance | Irrigation
  role: "Landscape Project Manager",
  summary: "One or two sentences for the card.",
  description: ["Paragraph 1…", "Paragraph 2…"],
  scope: ["Softscape installation", "Drip irrigation network"],
  stats: [
    { label: "Area", value: "85,000 m²" },
    { label: "Duration", value: "14 months" },
    { label: "Team", value: "60 staff" },
  ],
  cover: "/images/projects/red-sea-resort-cover.jpg",
  coverAlt: "Palm-lined pool garden at the resort",
  gallery: [
    { src: "/images/projects/red-sea-resort-2.jpg", alt: "Drip lines under new planting" },
  ],
  featured: true,                             // optional — shows first, in the large card
},
```

That's all: the card, the filter count, the project page and the sitemap update automatically.

**New category?** Add it to `projectCategories` at the top of the same file.

## 5. Texts & sections — `src/content/home.ts`

- `hero` — headline, description and the three stats
- `about` — paragraphs and highlight bullets
- `services` — title, description and icon (any icon from [lucide.dev/icons](https://lucide.dev/icons), imported at the top)
- `expertise` — title, description and `level` (0–100 bar)
- `processSteps` — the five project stages

## 6. Colours & fonts

Design tokens are at the top of `src/app/globals.css` (`--color-forest-*`, `--color-sand-*`, …).
Fonts (Fraunces for headings, Manrope for text) are set in `src/app/layout.tsx`.

## 7. Contact form e-mails

Without configuration the form opens the visitor's e-mail app with the message pre-filled (it still works).
To receive messages directly in your inbox:

1. Create a free account at [resend.com](https://resend.com) and verify your domain.
2. Create an API key.
3. On Vercel → Project → Settings → Environment Variables, add
   `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (your inbox) and `CONTACT_FROM_EMAIL` (e.g. `Portfolio <contact@your-domain.com>`).
4. Redeploy.
