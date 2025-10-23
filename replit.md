# Customer Feedback Dashboard

## Overview

A single-page web application for D2C brands to collect, analyze, and visualize customer product feedback. The dashboard enables CX teams to submit product reviews, track sentiment analysis, calculate average ratings per product, and identify top and bottom performers through an intuitive interface.

**Core Features:**
- Feedback submission form with product name, rating (1-5), and comments
- Real-time dashboard displaying product performance metrics
- Automatic sentiment analysis (Positive/Neutral/Negative)
- Performance categorization highlighting top 3 and bottom 3 products
- Persistent data storage with seed and clear functionality

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework Stack:**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing

**UI Component System:**
- shadcn/ui component library (New York style variant) for consistent, accessible components
- Radix UI primitives providing unstyled, accessible component foundations
- Tailwind CSS for utility-first styling with custom design tokens
- Design system following "utility-focused" approach prioritizing data density and readability

**State Management:**
- TanStack Query (React Query) for server state management and caching
- React Hook Form with Zod validation for form state and validation
- Local component state via React hooks

**Design Tokens:**
- Custom color palette with HSL values for backgrounds, borders, and surfaces
- Sentiment-specific colors: Green (Positive), Yellow (Neutral), Red (Negative)
- Performance indicators: Green for top performers, Red for needs improvement
- Typography: Inter/Roboto font stack with defined hierarchy (32px titles to 12px labels)

### Backend Architecture

**Server Framework:**
- Express.js REST API serving JSON responses
- ESM (ES Modules) throughout the codebase
- TypeScript for type safety across client and server

**API Structure:**
- RESTful endpoints under `/api` prefix
- `GET /api/feedback` - Retrieve all feedback entries
- `POST /api/feedback` - Create new feedback with validation
- `POST /api/feedback/seed` - Populate demo data
- `DELETE /api/feedback` - Clear all feedback data

**Data Layer:**
- In-memory storage implementation (`MemStorage` class)
- Interface-based storage abstraction (`IStorage`) allowing future database implementations
- Sentiment analysis logic embedded in storage layer using keyword detection

**Validation:**
- Zod schemas shared between client and server (in `/shared` directory)
- Runtime validation on API endpoints
- Type inference from schemas for TypeScript types

**Development Setup:**
- Vite middleware integration for HMR during development
- Custom logging middleware for API request tracking
- Replit-specific plugins for error overlays and development banners

### Data Model

**Feedback Schema:**
```typescript
{
  id: string (UUID)
  product: string (required)
  rating: number (1-5)
  comment: string (required)
  sentiment: "Positive" | "Neutral" | "Negative" (auto-generated)
  timestamp: number (Unix timestamp)
}
```

**Product Summary (Computed):**
```typescript
{
  product: string
  averageRating: number (1 decimal)
  totalReviews: number
  performance?: "top" | "bottom" (for top 3 / bottom 3)
}
```

**Sentiment Analysis Rules:**
- Positive: Comments containing "love", "great", "amazing", "perfect", "awesome"
- Negative: Comments containing "bad", "hate", "poor", "terrible", "awful"
- Neutral: All other comments (default)

### Architectural Decisions

**In-Memory vs Database Storage:**
- **Current:** In-memory storage for simplicity and zero-configuration deployment
- **Rationale:** Enables quick prototyping without database setup requirements
- **Trade-off:** Data lost on server restart; not suitable for production
- **Future Path:** Interface-based design allows drop-in database replacement (Drizzle ORM configured but not actively used)

**Monorepo Structure:**
- **Decision:** Single repository with `/client`, `/server`, and `/shared` directories
- **Rationale:** Shared TypeScript types between frontend and backend reduce duplication
- **Benefit:** Type safety across API boundaries without code generation

**Component Library Choice:**
- **Decision:** shadcn/ui over fully-packaged component libraries
- **Rationale:** Copy-paste components provide full customization control
- **Benefit:** No runtime dependency overhead; components can be modified directly

**Build Strategy:**
- **Client:** Vite bundles React app to `dist/public`
- **Server:** esbuild bundles Express server to `dist/index.js`
- **Deployment:** Single production server serves both API and static assets

**Form Validation Approach:**
- **Decision:** Zod schemas as single source of truth
- **Rationale:** Same validation rules on client and server prevent inconsistencies
- **Implementation:** `react-hook-form` integrates with Zod via `@hookform/resolvers`

## External Dependencies

### UI Component Libraries
- **Radix UI**: Headless component primitives (accordion, dialog, dropdown, select, tooltip, etc.)
- **Lucide React**: Icon library for consistent iconography
- **class-variance-authority**: Type-safe variant API for component styles
- **cmdk**: Command palette component
- **embla-carousel-react**: Carousel/slider functionality
- **vaul**: Drawer component
- **input-otp**: OTP input component
- **react-day-picker**: Date picker component
- **recharts**: Charting library (configured but not actively used)

### State & Form Management
- **TanStack Query**: Server state synchronization and caching
- **React Hook Form**: Form state management with validation
- **Zod**: Schema validation library

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **tailwind-merge**: Utility for merging Tailwind classes
- **clsx**: Conditional class name builder

### Backend Runtime
- **Express**: Web server framework
- **tsx**: TypeScript execution for development

### Database (Configured but Unused)
- **Drizzle ORM**: SQL query builder and migration tool
- **@neondatabase/serverless**: Neon Postgres serverless driver
- **connect-pg-simple**: PostgreSQL session store (for future session management)
- **Note:** Database configuration exists in `drizzle.config.ts` but storage currently uses in-memory implementation

### Build Tools
- **Vite**: Frontend build tool and dev server
- **esbuild**: Server bundler for production
- **TypeScript**: Type system and compiler
- **PostCSS**: CSS processing with Tailwind

### Development Tools
- **@replit/vite-plugin-runtime-error-modal**: Error overlay for Replit
- **@replit/vite-plugin-cartographer**: Replit-specific development tool
- **@replit/vite-plugin-dev-banner**: Development mode indicator

### Utilities
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation
- **@jridgewell/trace-mapping**: Source map utilities