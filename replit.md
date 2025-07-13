# Portfolio Website - Alex Morgan Product Designer

## Overview

This is a modern portfolio website built for a product designer showcasing their work and expertise. The application is built as a full-stack web application using React for the frontend and Express.js for the backend, with a focus on clean design and user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Build Tool**: Vite for fast development and building
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: Radix UI components with shadcn/ui component library
- **State Management**: TanStack Query (React Query) for server state management
- **Animations**: Framer Motion for smooth animations and transitions

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Session Management**: PostgreSQL session store with connect-pg-simple

### Key Components

#### Frontend Components
- **Hero Section**: Landing page with animated introduction
- **Project Cards**: Expandable portfolio project showcases
- **Contact Section**: Contact form and information
- **UI Library**: Comprehensive set of reusable components including buttons, cards, dialogs, forms, and navigation elements

#### Backend Components
- **Storage Interface**: Abstracted data layer with in-memory storage implementation
- **Route Registration**: Centralized API route management
- **Error Handling**: Global error handling middleware
- **Development Tools**: Hot reload and development banner integration

### Data Flow

1. **Client Requests**: React frontend makes API calls through TanStack Query
2. **API Processing**: Express.js backend processes requests through registered routes
3. **Data Storage**: Storage interface handles CRUD operations (currently in-memory, designed for PostgreSQL)
4. **Response Handling**: Structured JSON responses with error handling
5. **State Management**: Client-side state managed through React Query with caching

### External Dependencies

#### Core Dependencies
- **Database**: Neon Database for PostgreSQL hosting
- **Styling**: Tailwind CSS for utility-first styling
- **Component Library**: Radix UI for accessible component primitives
- **Form Handling**: React Hook Form with Zod validation
- **Animation**: Framer Motion for animations
- **Icons**: Lucide React for consistent iconography

#### Development Dependencies
- **Build System**: Vite with React plugin
- **Type Checking**: TypeScript for type safety
- **Linting**: ESLint configuration
- **Database Migrations**: Drizzle Kit for schema management

### Deployment Strategy

#### Build Process
- **Frontend**: Vite builds optimized React application to `dist/public`
- **Backend**: ESBuild bundles Express server for production deployment
- **Database**: Drizzle migrations manage schema changes

#### Environment Configuration
- **Development**: Uses Vite dev server with HMR and Express middleware integration
- **Production**: Serves static files from Express with API routes
- **Database**: Requires `DATABASE_URL` environment variable for PostgreSQL connection

#### Hosting Considerations
- **Static Assets**: Frontend built for CDN deployment
- **API Server**: Express server can be deployed to any Node.js hosting platform
- **Database**: Uses serverless PostgreSQL through Neon Database
- **Session Storage**: PostgreSQL-backed sessions for user state persistence

#### Security Features
- **CORS Configuration**: Configured for secure cross-origin requests
- **Session Management**: Secure session handling with PostgreSQL storage
- **Input Validation**: Zod schemas for API request validation
- **Error Handling**: Sanitized error responses to prevent information disclosure

The architecture is designed to be scalable and maintainable, with clear separation of concerns between frontend presentation, backend API logic, and data persistence layers.