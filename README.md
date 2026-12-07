# PennyWise

Goal-based personal savings app for Uganda. Set savings goals, track progress in Uganda shillings (UGX), and review deposits and withdrawals.

> **Status:** frontend demo. All data is mock data in `web/src/data/`, and login, deposits and withdrawals are simulated. The API (Node.js + PostgreSQL) is planned in `api/`.

## Stack

- React 19 + TypeScript, Vite
- React Router, Recharts, lucide-react
- Plain CSS with design tokens (`web/src/styles/tokens.css`)

## Run locally

```bash
cd web
npm install
npm run dev      # http://localhost:5173
```

Sign in with any email or username and any password (demo mode).

## Scripts (in `web/`)

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build to `web/dist` |
| `npm run preview` | Serve the production build |
| `npm run lint` | Lint with oxlint |

## Pages

Landing, sign in, register, password reset, dashboard, savings goals, goal details (simulated deposit and withdrawal), transactions, currency converter, notifications, and profile.

The currency converter uses live reference rates from [Frankfurter](https://frankfurter.dev).
