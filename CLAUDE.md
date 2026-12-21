# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio website for Rafdy Amestira, hosted via GitHub Pages at `n3kohacker.github.io`. Built with React + Vite. Originally based on the iPortfolio Bootstrap template (archived in `_archive/`).

## Development

```bash
npm run dev      # Start dev server (http://localhost:5173)
npm run build    # Production build to dist/
npm run preview  # Preview production build
npm run og-image # Re-render the link-preview card and raster icons into public/ (needs Google Chrome; macOS sips)
```

No test suite. No linter configured.

## Architecture

Single-page React app with component-per-section design. No router — sections are plain anchor links (`#about`, `#resume`, `#projects`, `#contact`; the hero is `#top`). Smooth scrolling and the sticky-header offset are handled in CSS (`scroll-behavior`, `scroll-padding-top`), not JS.

- **`src/main.jsx`** — Entry point. Imports the single global stylesheet.
- **`src/App.jsx`** — Layout shell. Calls `useReveal` for scroll-in animations.
- **`src/components/`** — One component per page section: `Header` (sticky top nav + mobile menu), `Hero`, `About`, `Resume`, `Projects`, `Contact`, `Footer`, `BackToTop`. Reusable sub-components: `SectionTitle` (numbered heading), `ResumeItem`, `ProjectCard`.
- **`src/data/`** — Content separated from UI. `profile.js` (name, email, location, photo, hero typing roles, social links: GitHub, LinkedIn, Discord), `resumeData.js` (experience, certifications, education, mentoring/awards — kept in line with the LinkedIn profile; an experience entry can list a `roles` progression, each role with optional `highlights`, and `skills` tags), `projectsData.js` (project cards), `navLinks.js` (nav items).
- **`src/hooks/`** — `useTyped` (wraps typed.js for the hero), `useScrollSpy` (active nav section), `useReveal` (adds `is-visible` to `[data-reveal]` elements as they enter the viewport).
- **`src/styles/style.css`** — Hand-written CSS, no framework. Design tokens (colors, fonts, sizes) are CSS variables in `:root`.
- **`public/`** — Static files served as-is: `favicon.svg`, `img/mainprofile.jpg` (compressed to 800px; the original is in `_archive/assets/img/`), and the generated `og-image.jpg` (1200×630 link-preview card), `apple-touch-icon.png` and `favicon.ico`.
- **`scripts/og-image/`** — Sources for those generated files: `card.html` (the preview card), `icon.html` (raster copies of `favicon.svg`), `render.sh` (headless-Chrome render, run via `npm run og-image`). Commit the regenerated files in `public/`.

## Key details

- Clean, minimal light design: Inter + JetBrains Mono (Google Fonts, loaded in `index.html`), monochrome palette with one accent (`--accent`).
- All icons are Tabler icons via `react-icons/tb`. No icon CDNs.
- No Bootstrap and no AOS. Layout uses CSS grid/flex; scroll-in animation is `data-reveal` + `useReveal`, with stagger via the `--reveal-delay` CSS variable. Animations (reveal, typing, smooth scroll) are disabled under `prefers-reduced-motion`.
- Don't put `data-reveal` on an element that also has its own hover `transform`/`transition` (the transitions collide) — wrap it instead, as `Projects.jsx` does.
- SEO/social meta tags (description, Open Graph, X card, JSON-LD `Person`) live in `index.html`. When the headline role, employer or location changes, update them, the text in `scripts/og-image/card.html`, and re-run `npm run og-image`. Keep the meta description under ~155 characters. LinkedIn, Discord and others cache previews: refresh LinkedIn's with its Post Inspector.
- Deployment: GitHub Actions workflow (`.github/workflows/deploy.yml`, Node 24, separate `build` and `deploy` jobs — if a deploy fails, re-run only the failed job) builds and deploys to GitHub Pages on push to `main`, or manually via "Run workflow". In GitHub repo Settings > Pages, source must be set to "GitHub Actions".
