# Truth or Dare Web Application

## Overview

A sophisticated Truth or Dare web application designed for adult party settings. The app presents 20 deep-dive connection truth questions and 20 engaging dare activities in a mobile-first, card-based interface. Built as a frontend-focused single-page application with hardcoded content, emphasizing immediate usability and playful yet mature aesthetics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR (Hot Module Replacement)
- Single-page application (SPA) architecture using Wouter for lightweight client-side routing
- Mobile-first responsive design targeting phones as the primary use case

**State Management**
- React hooks (useState) for local component state
- TanStack Query (React Query) for data fetching patterns (configured but minimal usage in current MVP)
- Frontend-only state with no backend persistence required
- Game state tracking includes: current question/dare, history of asked items, round counting, and reveal states

**UI Component System**
- shadcn/ui component library (New York style variant) providing a comprehensive set of pre-built, customizable components
- Radix UI primitives for accessible, unstyled component foundations
- Tailwind CSS for utility-first styling with custom theme configuration
- Card-based layout pattern with central content display and generous touch targets

**Design System**
- Custom CSS variables defined for light/dark mode theming
- Material Design foundation with playful card game aesthetics
- Typography hierarchy using Google Fonts (Inter/DM Sans for UI, Playfair Display/Crimson Pro for content)
- Consistent spacing units (4, 6, 8, 12, 16) and border radius system
- Hover and active state elevation effects using overlay patterns

### Backend Architecture

**Server Setup**
- Express.js server with minimal configuration
- Serves static assets compiled by Vite in production
- Vite development middleware integrated for HMR during development
- No API routes or business logic (placeholder structure exists for future extensions)

**Routing Strategy**
- Client-side routing handles all navigation
- Server acts as a static file server with catch-all routing to support SPA
- Development and production modes handled differently via NODE_ENV

### Data Storage

**Current Implementation**
- Hardcoded data arrays in shared schema file (TRUTHS and DARES)
- No database or persistent storage in MVP
- In-memory game state managed entirely on frontend
- Question/dare tracking prevents repetition until pool is exhausted, then resets

**Prepared for Future Extension**
- Drizzle ORM configured with PostgreSQL dialect
- Database schema placeholder exists in shared/schema.ts
- Connection configuration via DATABASE_URL environment variable
- Migration system ready via drizzle-kit

### External Dependencies

**UI & Styling**
- Radix UI component primitives (@radix-ui/*) - Comprehensive suite of accessible component foundations
- Tailwind CSS - Utility-first CSS framework
- class-variance-authority & clsx - Conditional class name composition
- Lucide React - Icon library

**Development Tools**
- TypeScript - Static type checking
- Vite - Build tool and development server
- tsx - TypeScript execution for development server
- esbuild - Production bundling

**Data Management**
- TanStack Query - Asynchronous state management (configured for future use)
- React Hook Form - Form validation (installed but not yet utilized)
- Zod - Schema validation library

**Database (Configured but Unused)**
- Drizzle ORM - TypeScript-first ORM
- @neondatabase/serverless - Serverless PostgreSQL driver
- drizzle-zod - Schema to Zod validator conversion

**Session Management (Installed but Unused)**
- connect-pg-simple - PostgreSQL session store for Express (prepared for future multiplayer features)

**Future Integration Opportunities**
- Multiplayer game sessions with shared state
- User-submitted custom questions/dares with moderation
- Game history and statistics tracking
- Social sharing features