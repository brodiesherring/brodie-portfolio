# Brodie Sherring portfolio

Personal portfolio site for Brodie Sherring: AI voice agents, conversational AI, CRM systems and creative AI workflows. Single-page React site with a warm light theme and an optional dark mode.

Originally built on Replit, now maintained here.

## Run it

```bash
npm install
npm run dev          # http://localhost:5000
```

## Build

```bash
npm run build        # static site in dist/public, server in dist/index.js
npm start            # serves the production build on port 5000

npm run build:artifact   # static build in dist/artifact for a Claude artifact
```

`dist/public` is plain static files, so any static host works (Netlify, Vercel, GitHub Pages).

## Stack

React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, react-pdf, Wouter. A small Express server serves the built files; there are no API routes.

See `CLAUDE.md` for the design system, file map and change history.
