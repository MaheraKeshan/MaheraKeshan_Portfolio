# Mahera Keshan – Portfolio (Next.js)

Personal portfolio of **Mahera Keshan** — Software Engineering Graduate / Full-Stack Developer (Colombo, Sri Lanka).

Next.js 16 (App Router) + React 19 + TypeScript.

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
    en/cv/page.tsx        printable CV page
  components/
    sections/             Header, Hero, Projects, About, Stats, Services,
                          Skills, Github, Education, Footer
    ui/                   ProjectCard, ServiceRow, CountUp, AvailabilityBadge
  data/
    site.ts               name, links, contact info   <- edit your details here
    projects.ts           the 6 project cards (each links to its GitHub repo)
    services.ts           the 4 services
  styles/
    globals.css           the site's compiled Tailwind + component CSS
    fonts.css             @font-face (files in /public/fonts)
public/
  data/github-contributions.json   bundled GitHub snapshot (offline fallback)
  images/                hero illustration
  logos/projects/        project card logos (SVG)
```

## What is live / interactive
Menu + theme toggle (saved in localStorage), GitHub contribution graph with year
switch (public API, falls back to a bundled snapshot), stats count-up, skill
folders, project cards linking to GitHub repos.

## Notes
- Only /en and /en/cv exist. Language switcher buttons are visual only (English content only).
- Styling is compiled CSS; Tailwind is not configured, so new utility classes won't exist
  unless you add Tailwind or write CSS.
- Hero image is a generated illustration (`public/images/hero-illustration.png`) —
  swap in a real photo by replacing that file.
