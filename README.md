# Abdalla Ahmed – Portfolio (Next.js)

Next.js 15 (App Router) + React 19 + TypeScript. Rebuilt from a saved copy of the live site,
using the site's original stylesheet so the design is identical.

## Run
```bash
npm install
npm run dev          # http://localhost:3000  (redirects to /en)
npm run build && npm start   # production
```
Requires Node.js 18.18+ (20/22 recommended).

## Structure
```
src/
  app/
    layout.tsx            fonts + global CSS, SEO metadata, no-flash theme script
    page.tsx              "/" -> redirect to /en
    en/page.tsx           the homepage: composes all sections
  components/
    sections/             Header, Hero, Projects, AiModels, About, Stats, Services,
                          Skills, Github, Certifications, Testimonials, Footer
    ui/                   ProjectCard, ServiceRow, CountUp, AvailabilityBadge,
                          IntroVideoButton, CookieBanner, WhatsAppButton
  data/
    site.ts               name, links, API URLs   <- edit your details here
    projects.ts           the 6 project cards     <- add/edit projects here
    services.ts           the 4 services
  styles/
    globals.css           the site's compiled Tailwind + component CSS
    fonts.css             @font-face (files in /public/fonts)
public/                   logos, fonts, bundled GitHub snapshot (data/)
```

## What is live / interactive
Menu + theme toggle (saved in localStorage), availability badge (status API), GitHub contribution
graph with year switch (public API, falls back to a bundled snapshot), stats count-up, skill folders,
testimonial deck (keyboard accessible), intro-video modal, cookie banner (saved choice).

## Known gaps
- Only the home page (/en) exists. Links such as /en/projects, /en/cv, /en/blog have no page yet (404).
- AI Models, Certificates (carousel + filters) and Footer terminal input are static markup.
- Language switcher buttons are visual only (English content only).
- Styling is the original compiled CSS; Tailwind is not configured, so new utility classes won't exist
  unless you add Tailwind or write CSS.
- `/api/track` analytics from the original site is not included.
