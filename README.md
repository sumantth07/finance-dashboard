# Ledger — Finance Dashboard

A professional, production-quality finance dashboard built with React, Tailwind CSS, Zustand, and Recharts.

---

## Features

- **Black & White Design** — Minimal, editorial aesthetic with dark/light mode toggle
- **Dashboard** — Summary cards, area chart trends, category donut chart, recent transactions
- **Transactions** — Full table with search, filter by type/category, sortable columns, pagination
- **Analytics** — Income vs expense bar chart, category breakdown table
- **Budgets** — Monthly budget tracking per category with alerts
- **CSV Import** — Drag-and-drop CSV upload via PapaParse (Admin only)
- **Manual Entry** — Add transactions via modal form (Admin only)
- **Export CSV** — Export filtered transactions
- **Role System** — Viewer / Admin toggle (persisted via Zustand + localStorage)
- **Performance** — Debounced search, memoized computations, pagination

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Tailwind CSS 3 | Utility-first styling |
| Zustand | Global state + localStorage persistence |
| Recharts | Area, bar, and pie charts |
| PapaParse | CSV parsing |
| date-fns | Date formatting |

---

## Setup Instructions

### 1. Extract the ZIP

```bash
unzip finance-dashboard.zip
cd finance-dashboard
```

### 2. Open in VS Code

```bash
code .
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run Locally

```bash
npm start
```

Opens at **http://localhost:3000**

### 5. Build for Production

```bash
npm run build
```

---

## CSV Import Format

```
date,description,category,type,amount
2024-01-15,Grocery Store,Food & Dining,expense,85.40
2024-01-16,Freelance Work,Freelance,income,500.00
```

---

## Project Structure

```
src/
├── components/
│   ├── charts/         # TrendsChart, CategoryChart
│   ├── layout/         # Sidebar, Header
│   ├── transactions/   # TransactionsTable, AddTransactionModal, CSVImport
│   └── ui/             # SummaryCards
├── pages/              # Dashboard, Transactions, Analytics, Budgets
├── store/              # Zustand store
├── hooks/              # useTransactions (filter, sort, paginate)
├── utils/              # helpers (format, aggregate, export)
├── data/               # sampleData + categories
└── styles/             # globals.css
```

## Deployment

**Vercel:** `npx vercel --prod`  
**Netlify:** Upload the `build/` folder
