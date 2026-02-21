<div align="center">

# HYDROMARKET

### Procurement & Supply Chain Management UI

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss)
![Recharts](https://img.shields.io/badge/Recharts-3-FF6384?style=for-the-badge)
![Radix UI](https://img.shields.io/badge/Radix_UI-1.4-161618?style=for-the-badge)

**A modern frontend UI prototype for B2B procurement management, designed for hydraulic equipment sourcing and supply chain operations. Built with Next.js 16, React 19, TypeScript 5, and Tailwind CSS 4.**

> **Note:** This is a **frontend-only** project. All data is simulated using mock data. Backend API, database, and real ML model integration are planned for future development.

[Features](#-features) &bull; [Pages](#-pages-overview) &bull; [Tech Stack](#-tech-stack) &bull; [Getting Started](#-getting-started)

---

</div>

## Overview

**HYDROMARKET** is a frontend UI prototype for an enterprise procurement platform. It showcases modern UI/UX design, complex data visualization, interactive dashboards, and component architecture — built as a demonstration of frontend engineering skills.

The interface is designed to visualize how procurement automation, supplier management, and data-driven decision making would look in a real-world B2B application.

---

## Features

### Chat Widget
- Floating chat interface accessible from every page
- Keyword-based response system (simulated)
- Quick action buttons: `Inventory Status` `Best Supplier?` `Cost Savings` `Demand Forecast`
- Chat history with typing animation effect
- Expandable/minimizable UI

### Automation Dashboard (`/automation`)
- **Live statistics cards** with animated counters
- **6 automation rule cards** — each showing name, description, status toggle, execution count, and success rate
- **8-step pipeline visualization** with animated progress indicator
- **Demand prediction table** showing stock levels, predicted demand, and recommended actions
- **Live alerts feed** with categorized notifications
- **Model performance cards** displaying accuracy metrics per model

### Data Visualization
- Interactive line/bar/area charts using Recharts
- Forecast vs actual spending comparison
- Commodity price trend charts
- Supplier performance bar charts
- Real-time animated counters and progress bars

### Responsive Component Library
- Built on **shadcn/ui** + **Radix UI** for accessible, consistent components
- Custom components: Stat Cards, Insight Boxes, Sidebar Navigation
- Dark-themed modern design with consistent color system
- Responsive layout with collapsible sidebar

---

## Pages Overview

| Page | Route | Description |
|------|-------|-------------|
| **Dashboard** | `/` | Main analytics view with KPI cards, spending charts, and insight summaries |
| **Automation** | `/automation` | Automation rules, pipeline visualization, predictions, and alerts |
| **Cost Insights** | `/insights` | Cost breakdown analysis, optimization opportunities, and savings projections |
| **RFQ Generator** | `/rfq` | Request for Quotation form with auto-generated draft letters |
| **Market Intelligence** | `/market` | Commodity tracking, competitor pricing, market news, and trend charts |
| **Purchase Orders** | `/orders` | Order list with status tracking, filtering, and detail views |
| **Suppliers** | `/suppliers` | Supplier directory with scoring, performance metrics, and contact info |
| **Inventory** | `/inventory` | Stock levels, reorder alerts, and product catalog |
| **Delivery Tracking** | `/tracking` | Shipment tracking with status timeline and delay indicators |
| **Settings** | `/settings` | Configuration page for integrations and preferences |

---

## Tech Stack

### Frontend Framework
| Technology | Version | Purpose |
|------------|:-------:|---------|
| **Next.js** | 16.1.6 | React framework with App Router |
| **React** | 19.2.3 | UI component library |
| **TypeScript** | 5 | Type-safe development |
| **Tailwind CSS** | 4 | Utility-first CSS framework |

### UI & Components
| Technology | Version | Purpose |
|------------|:-------:|---------|
| **Radix UI** | 1.4.3 | Accessible headless component primitives |
| **shadcn/ui** | — | Pre-styled component library on top of Radix |
| **Lucide React** | 0.575.0 | Icon library |
| **Recharts** | 3.7.0 | Charts and data visualization |

### Utilities
| Technology | Purpose |
|------------|---------|
| **class-variance-authority** | Component variant management |
| **clsx** | Conditional classname utility |
| **tailwind-merge** | Smart Tailwind class merging |
| **tw-animate-css** | CSS animation utilities |

---

## Project Structure

```
procurement-ai/
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Dashboard
│   │   ├── layout.tsx               # Root layout (Sidebar + Header + Chat)
│   │   ├── automation/page.tsx      # Automation dashboard
│   │   ├── insights/page.tsx        # Cost insights
│   │   ├── rfq/page.tsx             # RFQ generator
│   │   ├── market/page.tsx          # Market intelligence
│   │   ├── orders/page.tsx          # Purchase orders
│   │   ├── suppliers/page.tsx       # Supplier management
│   │   ├── inventory/page.tsx       # Inventory management
│   │   ├── tracking/page.tsx        # Delivery tracking
│   │   ├── settings/page.tsx        # Settings
│   │   └── globals.css              # Global styles
│   │
│   ├── components/
│   │   ├── ai-chat.tsx              # Floating chat widget
│   │   ├── ai-insight-box.tsx       # Insight display boxes
│   │   ├── sidebar.tsx              # Navigation sidebar
│   │   ├── header.tsx               # Top header bar
│   │   ├── stat-card.tsx            # KPI metric cards
│   │   └── ui/                      # shadcn/ui components
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── tabs.tsx
│   │       ├── badge.tsx
│   │       ├── dialog.tsx
│   │       ├── table.tsx
│   │       └── ...more
│   │
│   └── lib/
│       ├── mock-data.ts             # Simulated data (no backend)
│       └── utils.ts                 # Utility functions
│
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
└── postcss.config.mjs
```

---

## Getting Started

### Prerequisites
- **Node.js** 20+
- **npm**, **yarn**, **pnpm**, or **bun**

### Installation

```bash
# Clone the repository
git clone https://github.com/santusdominus123/procurement-ai.git

# Navigate to project directory
cd procurement-ai

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create optimized production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint code quality checks |

---

## Architecture Highlights

- **App Router** — Next.js 16 file-based routing
- **Client Components** — `"use client"` for interactive UI with React hooks
- **Component Composition** — Reusable UI primitives via shadcn/ui + Radix UI
- **Type Safety** — Full TypeScript coverage
- **Simulated Real-time** — `setInterval` hooks for animated counters and live data effects
- **Accessible** — Built on Radix UI which handles ARIA attributes and keyboard navigation

---

## What This Project Demonstrates

- Complex **dashboard UI** with multiple data visualization types
- **Multi-page application** architecture with shared layout
- **Reusable component** design patterns
- **Interactive forms** (RFQ generator with live preview)
- **Real-time UI animations** (counters, progress bars, typing effects)
- **Responsive design** with Tailwind CSS
- **State management** using React hooks
- **Data-heavy interfaces** with tables, charts, filters, and search

---

## Planned Improvements

- [ ] Backend API (Node.js or Python FastAPI)
- [ ] Database integration (PostgreSQL / MongoDB)
- [ ] Real ML model integration for predictions
- [ ] User authentication & role-based access
- [ ] Real-time data via WebSocket
- [ ] Email notification system
- [ ] ERP/accounting integration
- [ ] Deploy to production

---

<div align="center">

**Built with Next.js 16 &bull; React 19 &bull; TypeScript &bull; Tailwind CSS**

Frontend UI prototype for modern procurement management

</div>
