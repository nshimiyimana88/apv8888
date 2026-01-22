# APV Rwanda - Nonprofit Organization Website

## Overview

APV Rwanda is a nonprofit organization website built to showcase the Association for Promotion of the Vulnerable's mission, projects, team, and impact statistics. The application provides information about community empowerment initiatives in Rwanda, featuring project galleries, team member profiles, contact forms, and impact metrics. Founded in 2007, APV focuses on supporting vulnerable communities through education, health support, and economic opportunities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state caching and synchronization
- **Styling**: Tailwind CSS with custom earthy/humanitarian color palette using CSS variables
- **UI Components**: shadcn/ui component library (New York style) built on Radix UI primitives
- **Animations**: Framer Motion for page transitions and interactive elements
- **Build Tool**: Vite with React plugin

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints defined in `shared/routes.ts` with Zod validation
- **Database ORM**: Drizzle ORM with PostgreSQL dialect

### Data Storage
- **Database**: PostgreSQL (connection via `DATABASE_URL` environment variable)
- **Schema Location**: `shared/schema.ts` - defines tables for team members, projects, stats, and contact messages
- **Migrations**: Drizzle Kit for schema migrations (output to `./migrations`)

### Project Structure
```
├── client/           # React frontend application
│   └── src/
│       ├── components/   # Reusable UI components
│       ├── pages/        # Route page components
│       ├── hooks/        # Custom React hooks including API hooks
│       └── lib/          # Utilities and query client
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route handlers
│   ├── storage.ts    # Database operations
│   └── db.ts         # Database connection
├── shared/           # Shared code between client/server
│   ├── schema.ts     # Drizzle database schema
│   └── routes.ts     # API route definitions with Zod schemas
└── migrations/       # Database migration files
```

### Key Design Patterns
- **Shared Schema**: Database types and validation schemas are shared between frontend and backend via `@shared/*` path alias
- **Type-Safe API**: API routes defined with Zod schemas ensure consistent validation on both client and server
- **Custom Hooks**: Resource hooks (`use-resources.ts`) encapsulate API calls with React Query
- **Seed Data**: Storage layer includes automatic seeding of initial project, team, and stats data

## External Dependencies

### Database
- **PostgreSQL**: Primary database, requires `DATABASE_URL` environment variable
- **Drizzle ORM**: Database operations and schema management
- **connect-pg-simple**: PostgreSQL session storage (available for future session management)

### UI/Component Libraries
- **Radix UI**: Comprehensive set of accessible UI primitives (dialog, dropdown, tabs, etc.)
- **shadcn/ui**: Pre-styled component library using Tailwind CSS
- **Lucide React**: Icon library
- **react-countup**: Animated number counters for statistics display
- **embla-carousel-react**: Carousel/slider functionality

### Form & Validation
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Zod resolver for form validation
- **Zod**: Schema validation for API inputs and form data
- **drizzle-zod**: Automatic Zod schema generation from Drizzle tables

### Development Tools
- **Vite**: Frontend build tool with HMR
- **esbuild**: Server bundling for production
- **TypeScript**: Type checking across the codebase
- **Replit Plugins**: Development banner and cartographer for Replit environment