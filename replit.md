# Customer Feedback Dashboard

A professional two-frontend feedback management system for D2C brands, featuring a public-facing customer submission page and an internal analytics dashboard for team insights.

## Project Overview

This application provides separate interfaces for customers and internal teams:

### Public Feedback Page (/)
- **Purpose**: Customer-facing page for submitting product ratings and feedback
- **Features**:
  - Clean, welcoming interface with feedback form
  - Product name, 1-5 star rating, and comment fields
  - Success message animation after submission
  - Dark/light theme toggle
  - Link to internal dashboard

### Internal Dashboard (/dashboard)
- **Purpose**: Team analytics view for analyzing customer feedback
- **Features**:
  - Real-time stats (total feedback, products reviewed, average rating)
  - Product performance grid with top/bottom performer badges
  - Complete feedback list with sentiment analysis
  - Sentiment tagging (Positive/Neutral/Negative)
  - Admin controls (seed demo data, clear all data)
  - Auto-refresh every 5 seconds
  - Dark/light theme toggle

## Technology Stack

### Frontend
- **React** with TypeScript
- **Wouter** for routing
- **TanStack Query** for data fetching and caching
- **Shadcn UI** components with Tailwind CSS
- **React Hook Form** with Zod validation

### Backend
- **Express** server
- **MemStorage** in-memory database
- **REST API** endpoints
- **Zod** schema validation

### Design System
- **Color Palette**: Blue/gray theme
  - Primary Blue: HSL(217, 91%, 60%)
  - Background: White (light mode) / Dark gray (dark mode)
  - Text: Gray-blue tones for hierarchy
- **Sentiment Colors**:
  - Positive: Green (142, 71%, 45%)
  - Neutral: Yellow/Gold (45, 93%, 47%)
  - Negative: Red (0, 84%, 60%)
- **Typography**: Inter font family
- **Spacing**: Consistent 4/6/8/12/16/24px units

## Features

### Sentiment Analysis
Automatic keyword-based sentiment tagging:
- **Positive**: Contains "love", "great", "amazing", "perfect", "awesome", "excellent", "fantastic", "wonderful"
- **Negative**: Contains "bad", "hate", "poor", "terrible", "awful", "worst", "horrible", "disappointing"
- **Neutral**: All other cases

### Product Performance
- Calculates average ratings per product
- Identifies top 3 performers (green badges)
- Identifies bottom 3 products needing improvement (red badges)
- Displays total review count per product

### Data Persistence
- In-memory storage via MemStorage
- Demo data seeding capability
- Clear all data functionality
- Real-time updates with auto-refresh

## API Endpoints

- `GET /api/feedback` - Fetch all feedback (sorted by timestamp)
- `POST /api/feedback` - Create new feedback (auto-generates sentiment)
- `POST /api/feedback/seed` - Seed 5 demo feedback entries
- `DELETE /api/feedback` - Clear all feedback data

## Data Model

```typescript
Feedback {
  id: string
  product: string
  rating: number (1-5)
  comment: string
  sentiment: "Positive" | "Neutral" | "Negative"
  timestamp: number
}

ProductSummary {
  product: string
  averageRating: number
  totalReviews: number
  performance?: "top" | "bottom"
}
```

## Routes

- `/` - Public feedback submission page
- `/dashboard` - Internal team analytics dashboard

## Recent Changes

### Two-Frontend Architecture (October 23, 2025)
- Split application into customer-facing and internal views
- Public page focuses on simple, clean feedback submission
- Internal dashboard provides comprehensive analytics
- Both pages share backend API and design system
- Auto-refresh on dashboard for real-time team monitoring

### Architecture Refactoring
- Implemented proper fullstack_js patterns
- Backend handles all business logic (sentiment analysis, performance calculation)
- Frontend uses TanStack Query for data fetching
- Zod schema validation on both client and server
- Shadcn Form with React Hook Form for validated submissions

## User Preferences

- Dark mode toggle available on both pages
- Theme preference persists in localStorage
- Seamless navigation between public and internal views

## Development

The application follows the fullstack_js development methodology:
- Schema-first approach with shared TypeScript types
- In-memory storage for rapid prototyping
- Component-based architecture with Shadcn UI
- Responsive design (mobile-first)
- Professional blue/gray color palette
- Accessibility-first with proper test IDs
