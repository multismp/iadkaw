# Overview

StarTiers is a full-stack web application for managing and displaying player rankings in a competitive gaming leaderboard system. The application allows users to view player statistics across multiple game modes, with administrative functionality for managing player data. It features a modern React frontend with shadcn/ui components and an Express.js backend with PostgreSQL database integration.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Data Storage**: In-memory storage implementation with demo data (MemStorage class)
- **API Design**: RESTful API with CRUD operations for player management
- **Middleware**: JSON parsing, URL encoding, and custom logging middleware

## Database Schema
- **Players Table**: Stores player information including username, points, region, title, and tier rankings across multiple game modes
- **Game Modes**: Support for vanilla, UHC, pot, axe, sword, mace, SMP, and nethop game types
- **Tier System**: Six-tier ranking system (HT1, HT2, HT3, LT1, LT2, LT3)
- **Regions**: Four regional classifications (NA, EU, AS, AU)

## Authentication & Authorization
- Simple password-based admin authentication system
- Session-based admin state management on the client side
- Admin-only features for player creation, editing, and deletion

## Key Features
- **Player Leaderboards**: Sortable rankings by game mode with visual tier indicators
- **Admin Panel**: Complete CRUD operations for player management
- **Responsive Design**: Mobile-first design with adaptive layouts
- **Real-time Updates**: Optimistic updates with React Query cache invalidation
- **Minecraft Integration**: Avatar fetching from Crafatar API for player profiles

# External Dependencies

## Core Technologies
- **Database**: PostgreSQL with Neon Database serverless driver
- **UI Framework**: Radix UI primitives for accessible components
- **Validation**: Zod for schema validation and type safety
- **Date Handling**: date-fns for date manipulation

## Third-party Services
- **Minecraft API**: Crafatar service for player avatar and head images
- **Build Tools**: Vite with React plugin for development and production builds
- **Development**: Replit-specific plugins for cartographer and runtime error overlay

## Styling & Design
- **CSS Framework**: Tailwind CSS with PostCSS processing
- **Icons**: Lucide React icon library
- **Fonts**: Google Fonts integration (Inter, Geist Mono, DM Sans, Architects Daughter, Fira Code)
- **Component Variants**: class-variance-authority for component styling variants