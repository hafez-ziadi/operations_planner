# Operations Planner

A comprehensive operations planning tool for managing warehouse inventory, 3PL provider stock, and production scheduling.

## Features

- 📦 Multi-week planning with automatic stock carryover
- 🏭 Warehouse and 3PL inventory tracking
- 📊 Real-time days cover calculations
- 🔴🟡🟢 RAG status indicators for stock levels
- 📦 Bundle product support with automatic component deductions
- ✏️ Manual stock overrides with live updates
- 🎯 Critical/Low/Healthy stock alerts

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

### Build

```bash
npm run build
```

## Deployment to Vercel

### Option 1: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Add New Project"
4. Import your GitHub repository
5. Vercel will auto-detect it's a Vite project
6. Click "Deploy"

### Option 2: Deploy via Vercel CLI

```bash
npm install -g vercel
vercel
```

## How It Works

### Your Warehouse (Blue Section)
- **Stock**: Auto-pulled from previous week (editable)
- **Making**: Units produced this week
- **Send**: Packs sent to 3PL
- **Bundle Use**: Raw items consumed by bundle assembly
- **Final**: Calculated ending stock

### 3PL Provider (Green Section)
- **Stock**: Auto-pulled from previous week (editable)
- **Est Sales**: Expected pack sales
- **Calc Final**: Calculated ending stock
- **Actual Final**: Real stock count from 3PL (overrides calculated)
- **Days**: Stock cover in days

### Status Indicators
- 🔴 **Critical**: <10 days cover
- 🟡 **Low**: 10-21 days cover
- 🟢 **Healthy**: >21 days cover

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Lucide React (icons)
