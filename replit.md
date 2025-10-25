# Truth or Dare Web Application

## Overview

A sophisticated Truth or Dare web application designed for adult party settings featuring deep-dive connection questions and engaging dare activities. The app supports multiple players with personalized profiles and uses AI (Gemini) to generate customized truths and dares based on player preferences, boundaries, and personality traits. Built with a modular architecture allowing easy switching between hardcoded content and AI-generated content.

## Recent Changes (October 25, 2025)

### Multi-Player Support Implementation
- Added comprehensive player management system with CRUD operations
- Built player profile system with fields: name, preferences, boundaries, spicy level (1-10 scale), capabilities, and other notes
- Created dedicated Setup page for managing player profiles
- Implemented player selection dropdown on game page
- Added strategy selector to choose between hardcoded and AI-generated content

### AI Integration
- Integrated Gemini AI for personalized content generation
- Implemented modular strategy pattern with HardcodedStrategy and AIGeneratedStrategy
- AI generates truths and dares tailored to individual player profiles
- Graceful error handling with fallback to hardcoded content on API failures

### UI/UX Enhancements
- Added navigation between Home and Setup pages
- Implemented slider control with hidden input for automated testing
- Enhanced player profile cards with complete information display
- Added visual indicators (Zap icon) for AI-generated content
- Maintained 3D flip card animation for content reveal

### Testing
- Comprehensive e2e test coverage for player management and game flow
- Validated both hardcoded and AI-generated content strategies
- Confirmed proper round tracking and game state management

## User Preferences

**Communication Style:** Simple, everyday language

**Design Philosophy:** Mobile-first, card-based interface with playful yet mature aesthetics

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR (Hot Module Replacement)
- Single-page application (SPA) architecture using Wouter for lightweight client-side routing
- Mobile-first responsive design targeting phones as the primary use case

**State Management**
- React hooks (useState, useEffect) for local component state
- TanStack Query (React Query) for server state management and caching
- Frontend state includes: player selection, strategy selection, game state (current question/dare, history, rounds, reveal states)
- No backend persistence - all player data stored in-memory

**UI Component System**
- shadcn/ui component library (New York style variant) providing comprehensive pre-built components
- Radix UI primitives for accessible, unstyled component foundations
- Tailwind CSS for utility-first styling with custom theme configuration
- Card-based layout pattern with central content display and generous touch targets
- Custom Slider component with synchronized hidden input for testing accessibility

**Design System**
- Custom CSS variables defined for light/dark mode theming
- Material Design foundation with playful card game aesthetics
- Typography hierarchy using Google Fonts (Inter/DM Sans for UI, Playfair Display/Crimson Pro for content)
- Consistent spacing units (4, 6, 8, 12, 16) and border radius system
- Hover and active state elevation effects using overlay patterns
- 3D transform animations (rotateY, scale) for card flip effects

**Pages & Navigation**
- Home Page (`/`) - Main game interface with player/strategy selection and gameplay
- Setup Page (`/setup`) - Player profile management with CRUD operations
- Navigation via Header buttons (Settings icon, Back arrow)

### Backend Architecture

**Server Setup**
- Express.js server with minimal configuration
- Serves static assets compiled by Vite in production
- Vite development middleware integrated for HMR during development
- RESTful API endpoints for player management and content generation

**API Routes**
- `GET /api/players` - Fetch all players
- `POST /api/players` - Create new player
- `PUT /api/players/:id` - Update existing player
- `DELETE /api/players/:id` - Delete player
- `POST /api/generate` - Generate truth or dare content (requires: type, strategy, playerId, usedIds)

**Content Generation Strategy Pattern**
- `TruthDareStrategy` interface defining common contract
- `HardcodedStrategy` - Returns predefined content from TRUTHS/DARES arrays
- `AIGeneratedStrategy` - Uses Gemini AI to generate personalized content
- `ContentGenerator` facade managing strategy selection and execution
- Graceful error handling with fallback to hardcoded content

### Data Storage

**Current Implementation**
- In-memory storage using MemStorage class
- Player data stored in Map with UUID keys
- Hardcoded truths and dares in shared/schema.ts (40 total items)
- No database persistence in current version
- Question/dare tracking prevents repetition until pool is exhausted, then resets

**Player Data Model**
```typescript
{
  id: string (UUID)
  name: string
  preferences: string | null
  boundaries: string | null
  spicyLevel: number (1-10, default 5)
  capabilities: string | null
  otherNotes: string | null
}
```

**Prepared for Future Extension**
- Drizzle ORM configured with PostgreSQL dialect
- Database schema placeholder exists in shared/schema.ts
- Connection configuration via DATABASE_URL environment variable
- Migration system ready via drizzle-kit

### External Dependencies & Integrations

**AI Integration**
- Google Gemini AI (via @google/genai package)
- Model: gemini-1.5-flash for fast, cost-effective generation
- Requires GEMINI_API_KEY environment secret
- Generates personalized content based on player profiles and existing content database

**UI & Styling**
- Radix UI component primitives (@radix-ui/*) - Comprehensive suite of accessible components
- Tailwind CSS - Utility-first CSS framework
- class-variance-authority & clsx - Conditional class name composition
- Lucide React - Icon library (MessageCircle, Flame, Sparkles, Settings, Zap, etc.)

**Development Tools**
- TypeScript - Static type checking
- Vite - Build tool and development server
- tsx - TypeScript execution for development server
- esbuild - Production bundling

**Data Management**
- TanStack Query - Asynchronous state management for API calls
- React Hook Form - Form validation and management
- Zod - Schema validation library
- Drizzle Zod - Schema to validator conversion

**Database (Configured but Unused)**
- Drizzle ORM - TypeScript-first ORM
- @neondatabase/serverless - Serverless PostgreSQL driver
- drizzle-zod - Schema to Zod validator conversion

**Session Management (Installed but Unused)**
- connect-pg-simple - PostgreSQL session store for Express (prepared for future multiplayer features)

## Key Features

### Player Management
- Create, edit, and delete player profiles
- Comprehensive profile fields for personalization
- Visual player cards showing all profile information
- Player selection for targeted content generation

### Content Generation
- Toggle between hardcoded and AI-generated strategies
- AI generates content personalized to player preferences, boundaries, and spicy level
- Prevents repetition by tracking used content IDs
- Automatic pool reset when all content exhausted

### Game Flow
- Choose between Truth or Dare
- Beautiful 3D flip card animation for content reveal
- Round counter tracking game progress
- Switch between truth and dare mid-game
- Restart option to begin fresh session

### User Experience
- Mobile-first responsive design
- Accessible form controls with proper ARIA labels
- Toast notifications for user feedback
- Smooth animations and transitions
- Dark mode support (configured)

## Future Integration Opportunities
- Persistent storage with PostgreSQL database
- Multiplayer game sessions with shared state
- User-submitted custom questions/dares with moderation
- Game history and statistics tracking
- Social sharing features
- OpenAI GPT integration (see ROADMAP.md)
- Additional AI providers for content generation

## Development Notes

### Testing Strategy
- Hidden numeric input synced with visual slider enables automated e2e testing
- Comprehensive data-testid attributes for all interactive elements
- End-to-end tests validate complete user flows (player management, game play, AI generation)

### Code Quality
- Clean separation of concerns (schema, storage, routes, strategies)
- Modular strategy pattern for extensibility
- Type-safe with TypeScript throughout
- React Query for efficient server state management
- Thin API routes delegating to storage layer
