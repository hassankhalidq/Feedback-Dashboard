# Customer Feedback Dashboard Design Guidelines

## Design Approach
**Utility-Focused Design System**: Professional dashboard interface optimized for the CX team's daily workflow. Clean, data-dense layout prioritizing readability and quick insights over decorative elements.

## Color Palette

### Primary Colors
- **Background**: 0 0% 100% (Pure white)
- **Surface**: 220 13% 98% (Light gray for cards)
- **Border**: 220 13% 91% (Subtle borders)

### Functional Colors
- **Primary Blue**: 217 91% 60% (Actions, headers)
- **Text Primary**: 220 9% 20% (Dark gray-blue)
- **Text Secondary**: 220 9% 46% (Medium gray)

### Sentiment Colors (as specified)
- **Positive/Top Performer**: 142 71% 45% (Green)
- **Neutral**: 45 93% 47% (Yellow/Gold)
- **Negative/Needs Improvement**: 0 84% 60% (Red)

## Typography
**Font Family**: 'Inter', 'Roboto', -apple-system, sans-serif

### Hierarchy
- **Dashboard Title**: 32px, 700 weight, Primary text
- **Section Headers**: 20px, 600 weight, Primary text
- **Product Names**: 16px, 600 weight, Primary text
- **Metrics/Labels**: 14px, 500 weight, Secondary text
- **Body/Comments**: 14px, 400 weight, Primary text
- **Small Labels**: 12px, 500 weight, Secondary text

## Layout System

### Spacing Primitives
Use Tailwind units: **4, 6, 8, 12, 16, 24** (p-4, gap-6, mb-8, etc.)

### Structure
- **Container**: max-w-7xl, mx-auto, px-6
- **Split Pane** (Desktop): Two-column grid (40% form / 60% dashboard)
- **Mobile**: Stack vertically, form first, then dashboard

### Component Spacing
- Card padding: p-6
- Section gaps: gap-8
- Form field spacing: mb-4
- Button spacing: px-6 py-3

## Component Library

### Cards
- Background: Surface color (220 13% 98%)
- Border radius: 12px (rounded-xl)
- Shadow: subtle (0 1px 3px rgba(0,0,0,0.1))
- Padding: 24px (p-6)

### Form Elements
- **Inputs/Textareas**: 
  - Border: 1px solid Border color
  - Border radius: 8px (rounded-lg)
  - Padding: 12px (p-3)
  - Focus state: Blue ring, 2px
- **Dropdown**: 
  - Same styling as inputs
  - Include arrow icon
- **Labels**: 
  - 14px, 600 weight, mb-2
  - Secondary text color

### Buttons
- **Primary (Submit)**:
  - Background: Primary Blue
  - Text: White, 14px, 600 weight
  - Padding: 12px 24px (px-6 py-3)
  - Border radius: 8px
  - Hover: Slightly darker blue
- **Secondary (Seed/Clear)**:
  - Border: 1px Primary Blue
  - Text: Primary Blue
  - Background: Transparent
  - Same padding/radius as primary
  - Hover: Light blue background

### Badge System
- **Top Performer**: 
  - Background: Green with 10% opacity
  - Text: Dark green, 12px, 600 weight
  - Padding: 4px 12px (px-3 py-1)
  - Border radius: 6px (rounded-md)
- **Needs Improvement**: 
  - Same structure, Red colors
- **Sentiment Tags**:
  - Positive: Green (as above)
  - Neutral: Yellow/Gold with same structure
  - Negative: Red (as above)

### Dashboard Summary Cards
- **Product Card**:
  - White background with border
  - Display: Product name (bold, 16px)
  - Average rating: Large number (24px, 700 weight) + star icon
  - Total reviews: 14px, secondary text
  - Badge positioned top-right corner
  - Hover: Subtle shadow increase

### Feedback List Items
- **Layout**: Horizontal flex
- Left: Product name (bold) + Rating stars
- Center: Comment text (flex-1, gray text)
- Right: Sentiment badge
- Border-bottom: 1px divider
- Padding: 16px vertical

## Interactive States
- **Form Validation**: Red border + error message below field (12px, red text)
- **Empty State**: Center-aligned, gray text, "No feedback yet" message
- **Loading**: Subtle opacity change on actions

## Responsive Breakpoints
- **Desktop** (1024px+): Split-pane layout, 3-column product grid
- **Tablet** (768px-1023px): Split-pane with adjusted ratios, 2-column grid
- **Mobile** (<768px): Stacked layout, single column, full-width components

## Visual Hierarchy
1. Dashboard title + action buttons (top)
2. Split pane: Form prominence left, data visualization right
3. Product cards: Top/bottom performers stand out with badges
4. Feedback list: Chronological, sentiment-coded for scanning

## Data Visualization
- **Rating Display**: Star icons (filled/empty) + numeric value
- **Average Calculation**: Display as "X.X ★" format
- **Performance Indicators**: Green/red badges (top 3/bottom 3)

## Micro-interactions
- Form field focus: smooth blue ring transition
- Button hover: subtle background darken
- Card hover: shadow elevation increase
- Sentiment tag: static (no hover effects needed)

## No Images Required
This is a data dashboard - no hero images or decorative photography needed. Focus on clean, functional UI with clear data presentation.