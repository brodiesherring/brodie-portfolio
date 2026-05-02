# Brodie Sherring — AI & Automation Portfolio

## Overview

A personal portfolio website for Brodie Sherring, an AI & automation specialist. The site showcases 4 key projects across AI voice agents, conversational AI, B2B outreach personalisation, and customer journey mapping. Features a cinematic dark design with animated particle/canvas background, glassmorphism cards, and smooth Framer Motion animations.

## User Preferences

Preferred communication style: Simple, everyday language.

## Design System

- **Theme**: Dark (deep navy `hsl(220,20%,6%)`) with electric accent colors
- **Accent palette**: Cyan (`#00f5ff`), Violet (`#9333ea`), Amber (`#fbbf24`)
- **Typography**: Syne 800 (headings via Google Fonts), Inter (body)
- **Cards**: Glassmorphism with colored glow borders per project
- **Animation**: Canvas 2D particle network (mouse-interactive), Framer Motion scroll entrance animations

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Build Tool**: Vite for fast development and building
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: Radix UI components with shadcn/ui component library
- **State Management**: TanStack Query (React Query) for server state management
- **Animations**: Framer Motion for smooth animations and transitions; custom Canvas 2D for particle background

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **Database**: PostgreSQL with Drizzle ORM (currently unused, storage is in-memory)

### Key Files

#### Frontend Components
- `client/src/pages/home.tsx` — main page, all 4 project cards and layout
- `client/src/components/hero-section.tsx` — cinematic hero with headshot + bio card
- `client/src/components/three-background.tsx` — Canvas 2D animated particle field (mouse-interactive)
- `client/src/components/nav-bar.tsx` — sticky frosted-glass navigation
- `client/src/components/contact-section.tsx` — contact CTA with email + LinkedIn
- `client/src/components/chat-widget.tsx` — simulated AI assistant chat widget
- `client/src/index.css` — global dark theme CSS variables and utility classes
- `client/index.html` — Google Fonts (Syne + Inter) loaded here

#### Backend Components
- `server/index.ts` — Express server entry point
- `server/routes.ts` — API route registration
- `server/storage.ts` — in-memory storage interface

### External Dependencies

#### Core Dependencies
- **Styling**: Tailwind CSS for utility-first styling
- **Component Library**: Radix UI for accessible component primitives
- **Animation**: Framer Motion for animations; HTML5 Canvas for 3D-style background
- **Icons**: Lucide React for consistent iconography
- **3D Library**: three / @types/three (installed but replaced with Canvas 2D due to WebGL sandbox limitations)
- **Embeds**: YouTube, Loom, Miro iframes for project demos

### Deployment Strategy

- **Frontend**: Vite builds optimized React application to `dist/public`
- **Backend**: ESBuild bundles Express server for production deployment
- **Development**: `npm run dev` — starts both Express and Vite dev server on port 5000
