# Altaf Shekali — Portfolio

Personal portfolio for Altaf Shekali — AI Engineer, Generative AI Engineer, building Yaqzan Technologies.

Built with **React + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide**.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build to /dist
npm run preview    # preview the production build
```

## Editing content

All content is data-driven — edit these files, no component changes needed:

| File | Controls |
| --- | --- |
| `src/data/profile.ts` | name, hero copy, status, **contact links & resume path** |
| `src/data/experience.ts` | professional experience |
| `src/data/yaqzan.ts` | Yaqzan products (KAVAL, HADI, The Inference) |
| `src/data/projects.ts` | featured projects + case studies |
| `src/data/skills.ts` | skills by capability |
| `src/data/about.ts` | about text, focus areas, timeline |
| `src/data/philosophy.ts` | engineering principles + "currently building" |
| `src/data/nav.ts` | navigation items (must match section ids) |

## Before deploying

- **Resume:** drop `Altaf-Shekali-Resume.pdf` into `/public` (or update `profile.links.resume`).
- **OG image:** add a 1200×630 `public/og-image.png` for social share cards.
- **Domain:** update the canonical/OG URLs in `index.html` if not using `altafshekali.dev`.

## Deploy

Static site — deploy `/dist` to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages).
On Vercel/Netlify: framework preset **Vite**, build `npm run build`, output `dist`.

## Structure

```
src/
  components/   reusable UI (Navbar, FlowDiagram, CaseStudyModal, Reveal, ui, icons, Footer)
  sections/     page sections (Hero, About, Experience, Yaqzan, Projects, Skills, Philosophy, Contact)
  data/         all content
  hooks/        useActiveSection (scroll-spy)
  index.css     theme tokens + utilities
  App.tsx       section composition
```
