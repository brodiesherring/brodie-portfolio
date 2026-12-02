# Brodie Sherring — AI & Automation Portfolio

## Overview

A personal portfolio for Brodie Sherring (AI & automation specialist). Single-page, scroll-driven, editorial design with a warm light theme by default and a refined dark mode. Sections: Hero, AI Workflows for Creatives (with inline PDF embed), Selected Work case studies, Testimonials, Contact.

## User Preferences

Preferred communication style: Simple, everyday language.

## Design System

- **Themes**: Light (warm cream `hsl(38,28%,95%)`) is the default; dark (`hsl(30,8%,10%)`) is opt-in via the nav toggle. Choice persists in `localStorage`. Pre-paint script in `client/index.html` prevents theme flash.
- **Accent**: Single warm gold (`hsl(36,55%,42%)` light / `hsl(38,55%,65%)` dark). No multi-color accents.
- **Typography**: Cormorant Garamond (display, italic accents) + DM Sans (body), via Google Fonts in `client/index.html`.
- **Motion**: Framer Motion `useScroll` + `useTransform` driving hero parallax, image scale, sticky media on each project card, mouse-tilt 3D portrait. All effects respect `prefers-reduced-motion` via `useReducedMotion`.
- **Layout**: Editorial, generous whitespace, single-column case studies that alternate text/media sides.

## Architecture

### Frontend
- React + TypeScript + Vite
- Routing: Wouter (single page)
- Styling: Tailwind CSS + CSS variables for light/dark; `darkMode: 'class'`
- Animation: Framer Motion
- Icons: lucide-react

### Backend
- Express + TypeScript (serves only the frontend; no API routes used by the page)

### Key Files
- `client/src/App.tsx` — wraps app in `ThemeProvider`
- `client/src/hooks/use-theme.tsx` — theme context, `localStorage` persistence
- `client/src/pages/home.tsx` — page composition, sticky-pinned project case studies
- `client/src/components/nav-bar.tsx` — sticky nav, theme toggle, mobile drawer
- `client/src/components/hero-section.tsx` — full-bleed B&W headshot, scroll parallax + mouse tilt
- `client/src/components/ai-workflows-section.tsx` — Market trends, pull quote, tool stack, **inline PDF viewer** (iframe on desktop, styled card+link on mobile)
- `client/src/components/testimonials-section.tsx` — quote cards
- `client/src/components/contact-section.tsx` — email + LinkedIn CTAs
- `client/src/index.css` — light + dark CSS variable themes, utility classes
- `client/index.html` — Google Fonts, pre-paint theme init, Vapi widget (hidden)
- `client/src/components/external-embed.tsx` — iframe embeds with an artifact-safe fallback
- `client/public/ai-workflows.pdf` — embedded inline in the AI Workflows section
- `tailwind.config.ts` — font families, brand color tokens

### Assets
- `attached_assets/headshot_brodie_1777736431387.png` — primary B&W hero portrait
- `attached_assets/AI_Workflows_for_Creative_Agencies_(4)_1777736546861.pdf` — copied to `client/public/ai-workflows.pdf` for inline embed

### Removed
- `client/src/components/three-background.tsx` (legacy particle bg)
- `client/src/components/project-card.tsx` (replaced by inline `ProjectCard` in `home.tsx`)

## Recent Changes (May 2026)

Consolidated the immersive scroll redesign + revisions into one pass:
- New B&W hero portrait, full-bleed, with scroll parallax and 3D mouse tilt
- AI Workflows for Creatives section with inline PDF viewer (`/ai-workflows.pdf`)
- Testimonials section between Work and Contact
- Switched from dark cyan/violet/amber to warm cream + gold; added theme toggle
- Sticky-pinned media on each project case study; alternating layout
- Mobile nav drawer; fully responsive padding/typography
- Removed unused legacy components

## Running and building

- Dev: `npm run dev` (Express + Vite on port 5000)
- Build: `npm run build` (Vite → `dist/public`; ESBuild → server bundle in `dist/index.js`), then `npm start`
- Artifact build: `npm run build:artifact` → `dist/artifact`, a static build with relative paths for publishing as a Claude artifact
- `dist/public` is fully static, so it can also go straight to Netlify, Vercel or any static host

## Moved out of Replit (Dec 2026)

- `replit.md` renamed to this file
- Vite `base` is `./` so the build works from any path; Replit vite plugins only load when `REPL_ID` is set
- Replit dev banner script removed from `client/index.html`
- Router also serves Home at `/index.html` (and as the fallback in the artifact build)
- `client/src/components/external-embed.tsx` wraps the YouTube, Loom and Miro iframes. With `VITE_ARTIFACT=true` it renders a link card instead, because artifact sandboxes block third-party iframes
- The Vapi widget in `client/index.html` is present but hidden (`display: none`)
