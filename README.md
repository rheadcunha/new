# Rhea Dcunha — Portfolio (Next.js / TypeScript / Tailwind / Framer Motion)

A from-scratch rebuild of https://rheadcunha.github.io/portfolio/ as a premium,
Apple-inspired storytelling site. All personal facts, figures, dates, and links
are preserved exactly as published on the original site — nothing was invented.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. For production:

```bash
npm run build
npm run start
```

> Note: the build fetches Fraunces, Inter, and IBM Plex Mono from Google Fonts
> at build time via `next/font/google`, so an internet connection is required
> the first time you build.

## Project structure

```
src/
  app/
    layout.tsx        Root layout — fonts, SEO metadata, theme provider, nav/footer chrome
    page.tsx           Assembles every section in order for the home route
    globals.css        Design tokens (CSS variables), base styles, utility classes
    sitemap.ts          Dynamic sitemap.xml
    robots.ts           Dynamic robots.txt

  components/
    layout/
      Navbar.tsx         Sticky glass nav, active-section underline, mobile menu
      Footer.tsx         Footer links and credit line
      ThemeToggle.tsx    Light/dark switch (light is default)
    sections/            One file per page section (see below)
    ui/
      Reveal.tsx         Scroll-triggered fade/rise wrapper (Framer Motion)
      SectionHeading.tsx Eyebrow + display heading used by every section
      Tag.tsx            Pill used for skills/tags
      EvidencePlot.tsx   Decorative forest-plot-style SVG illustration

  context/ThemeProvider.tsx   Light/dark theme state, persisted to localStorage
  data/profile.ts              Single source of truth for all real content
  hooks/useActiveSection.ts    IntersectionObserver-based nav highlighting
  lib/utils.ts                 className helper
  types/index.ts                Shared TypeScript interfaces
```

## Where each section lives

| Page section | File |
|---|---|
| Hero | `components/sections/Hero.tsx` |
| About / "The pivot" | `components/sections/About.tsx` |
| Experience timeline | `components/sections/Experience.tsx` |
| Featured projects | `components/sections/Projects.tsx` |
| Skills & certifications | `components/sections/Skills.tsx` |
| Education | `components/sections/Education.tsx` |
| Publications | `components/sections/Publications.tsx` |
| Recommendations | `components/sections/Recommendations.tsx` |
| Awards and Honors | `components/sections/Awards.tsx` |
| Contact | `components/sections/Contact.tsx` |

All of the above are imported and ordered in `app/page.tsx`. The navbar and
footer are mounted once in `app/layout.tsx` so they persist across the single
page's scroll journey.

## Editing content

Every fact on the site — name, dates, GPA, organizations, bullet points,
publication titles, recommendation quotes, links — lives in **one file**:
`src/data/profile.ts`. Update content there; the components only handle
layout and animation, never hardcode copy.

## Design system

- **Type**: Fraunces (display serif, editorial) for headings, Inter for body
  copy, IBM Plex Mono for statistics/data figures (OR, HR, n=, GPA).
- **Color**: warm paper white background with two pastel section tints — a
  teal-leaning "mist" and a blue-leaning "powder" — plus a deep clinical teal
  as the primary accent and a soft coral as the secondary "highlight" accent.
  Dark mode swaps to a deep teal-black surface with brighter teal/coral
  accents; light mode is the default.
- **Signature motif**: project cards surface each study's headline statistic
  (e.g. `OR 2.07`, `HR 0.982`, `n=8,744`) the way a results table or forest
  plot would — since no project screenshots exist, the data itself becomes
  the visual.
- **Motion**: word-by-word headline reveal on load, scroll-linked parallax in
  the hero, a scroll-drawn connecting line in the experience timeline, a
  sticky left rail in the skills section, and staggered card reveals
  throughout — all gated behind `prefers-reduced-motion`.

## Accessibility & performance notes

- Skip-to-content link, visible focus rings, semantic landmarks/headings.
- All motion respects `prefers-reduced-motion` (Framer Motion's
  `useReducedMotion` plus a global CSS override).
- Fonts are loaded via `next/font` (self-hosted, no layout shift, no
  render-blocking request).
- No client-side state libraries; data is statically imported, so the page
  pre-renders fully at build time.
