# 🧠 Feedback Dashboard  
*A lightweight, full-stack customer feedback analytics platform.*

---

## 🚀 Overview
The **Feedback Dashboard** is a browser-based platform built to collect, manage, and analyze customer feedback with real-time insights.  
It provides filtering, sorting, export, and product-level analytics — all backed by a persistent PostgreSQL database (via **Drizzle ORM**).  

Originally designed for small D2C brands, it now supports end-to-end CRUD, time-based analytics, and sentiment tracking in a clean, accessible interface.

---

## ✅ End-to-End Test Summary
All major modules were successfully verified in the final test run:

| Test Case | Result |
|------------|---------|
| Database Migration (PostgreSQL + Drizzle ORM) | ✅ Data persists across restarts |
| Timestamp Display | ✅ Relative (“2 hours ago”) + accessible tooltips |
| Data Export (CSV / JSON) | ✅ Proper formatting and escaping |
| Filtering & Sorting | ✅ By product, rating range, sentiment, date |
| Edit & Delete Operations | ✅ Full CRUD with dialogs + toasts |
| Product Drill-Down | ✅ Dedicated analytics view per product |

---

## ✨ Features

### 1. Persistent Data Storage
- Migrated from in-memory storage to **PostgreSQL (Neon)** using **Drizzle ORM**
- All feedback data is retained across deployments and restarts  
- Automatic schema migration and safe CRUD transactions  

### 2. Enhanced Timestamp Display
- Relative time display (e.g., “2 hours ago”)  
- Accessible hover tooltips showing absolute dates  
- Fully keyboard-navigable and screen-reader friendly  

### 3. Data Export Capabilities
- Export full dataset as **CSV** or **JSON**  
- Proper quote escaping and line break handling for CSV  
- Includes all feedback fields: product, rating, comment, sentiment, timestamp, formatted date  

### 4. Advanced Filtering & Sorting
- **Filters:**  
  - Product  
  - Rating Range (5, 4+, 3+, 2+, 1+)  
  - Sentiment  
  - Date Range (All Time, 24h, 7d, 30d, 90d)  
- **Sorting Options:**  
  - Newest / Oldest  
  - Highest / Lowest Rating  
  - Product A-Z / Z-A  
- Optimized with memoization and clear-filters button  

### 5. Edit & Delete Operations
- Inline edit modal with pre-filled form + validation  
- Confirmation dialogs for delete actions  
- Automatic sentiment re-analysis after edits  
- Toast notifications for success/error feedback  
- Cache invalidation for instant UI refresh  

### 6. Product Drill-Down Analytics
- Dedicated analytics page for each product: `/dashboard/product/:productName`  
- Displays:  
  - Average rating  
  - Total reviews  
  - Sentiment breakdown (positive / neutral / negative)  
  - Rating distribution charts  
- Click any product card on the main dashboard to open detailed analytics  

---

## 🧰 Tech Stack
| Layer | Technology |
|--------|-------------|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js (Express or Replit server runtime) |
| Database | PostgreSQL (Neon) |
| ORM | Drizzle ORM |
| Charts | Chart.js |
| Notifications | Toastify or custom toast system |
| Hosting | Replit + GitHub integration |

---

## 🧪 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/hassankhalidq/Feedback-Dashboard.git
cd Feedback-Dashboard
