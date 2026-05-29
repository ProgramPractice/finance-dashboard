# Finance Dashboard

Personal finance dashboard with monthly spending charts, transaction history, and budget tracking.

**Stack:** React + TypeScript + Vite + Tailwind + Recharts · Node.js + Express + TypeScript · PostgreSQL

---

## Prerequisites

- Node.js 18+
- PostgreSQL 14+

---

## Setup

### 1. Database

```bash
createdb finance_dashboard
cd server
cp .env.example .env       # fill in DATABASE_URL
npm install
npm run migrate            # creates tables
npm run seed               # loads 3 months of sample data
```

### 2. Server

```bash
cd server
npm run dev                # http://localhost:3001
```

### 3. Client

```bash
cd client
cp .env.example .env       # VITE_API_BASE_URL=http://localhost:3001
npm install
npm run dev                # http://localhost:5173
```

---

## API

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/transactions` | List transactions (optional `?month=&year=`) |
| POST | `/api/transactions` | Create a transaction |
| GET | `/api/spending/by-category` | Aggregated spend per category (`?month=&year=` required) |
| GET | `/api/budgets` | Budgets with actual vs variance (`?month=&year=` required) |
| POST | `/api/budgets` | Upsert a budget |

---

## Seed Data

5 categories across 3 months (March–May 2026), ~20 transactions each:

- **March:** Entertainment over budget (concerts + gaming)
- **April:** Transport spike (car repair)
- **May:** Food over budget (extra grocery/restaurant spend)
