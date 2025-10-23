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
  - Product performance grid with top/bottom performer badges (clickable for drill-down)
  - Complete feedback list with sentiment analysis
  - Sentiment tagging (Positive/Neutral/Negative)
  - **Filtering**: Product, rating range (5, 4+, 3+, 2+, 1+), sentiment, date range (All Time, Last 24h/7d/30d/90d)
  - **Sorting**: Newest/Oldest, Highest/Lowest Rating, Product A-Z/Z-A
  - **Data Export**: Download as CSV or JSON with all fields
  - **Edit/Delete**: Inline edit and delete buttons with modal and confirmation dialogs
  - Timestamp display with relative time and hover tooltips
  - Admin controls (seed demo data, clear all data)
  - Auto-refresh every 5 seconds
  - Dark/light theme toggle

### Product Detail Page (/dashboard/product/:productName)
- **Purpose**: Detailed analytics for a specific product
- **Features**:
  - Product statistics (average rating, total reviews, sentiment breakdown)
  - Visual sentiment analysis with progress bars (Positive/Neutral/Negative)
  - Rating distribution chart (5/4/3/2/1 star breakdown)
  - Complete feedback list for the product
  - Back to dashboard navigation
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
- `PATCH /api/feedback/:id` - Update existing feedback (re-analyzes sentiment if comment changes)
- `DELETE /api/feedback/:id` - Delete specific feedback by ID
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
- `/dashboard/product/:productName` - Product-specific analytics and feedback

## Recent Changes

### Advanced Dashboard Features (October 23, 2025)
- **Database Migration**: Migrated from MemStorage to PostgreSQL (Neon) for persistent data storage with Drizzle ORM
- **Timestamp Display**: Relative time formatting ("2 hours ago") with keyboard-accessible tooltips showing absolute dates
- **Data Export**: CSV and JSON export functionality with proper quote escaping and URL cleanup
- **Filtering & Sorting**: Comprehensive filters (product, rating range 5/4+/3+/2+/1+, sentiment, date ranges) and six-way sorting (newest/oldest, highest/lowest rating, product A-Z/Z-A) with memoized performance
- **Edit & Delete**: Full CRUD operations with edit modal, delete confirmation, automatic sentiment re-analysis, and toast notifications
- **Product Drill-Down**: Detailed product page showing stats, sentiment breakdown, rating distribution, and all feedback for a specific product

### Two-Frontend Architecture (October 23, 2025)
- Split application into customer-facing and internal views
- Public page focuses on simple, clean feedback submission
- Internal dashboard provides comprehensive analytics
- Both pages share backend API and design system
- Auto-refresh on dashboard for real-time team monitoring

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
