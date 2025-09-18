# PCPartPicker Clone Monorepo

This repository contains the foundation for a PCPartPicker clone, structured as a simple monorepo with separate frontend (web) and backend (api) applications.

## Structure

```
.
├── apps
│   ├── api        # Express + TypeScript backend
│   └── web        # React + Vite + TypeScript frontend
├── .gitignore
├── package.json   # npm workspaces + root scripts
└── tsconfig.base.json
```

## Requirements

- Node.js >= 18
- npm >= 8 (with workspaces support)

## Getting Started

1. Install dependencies (from the repo root):

   ```bash
   npm install
   ```

2. Development (runs api and web in parallel):

   ```bash
   npm run dev
   ```

   - API runs on http://localhost:4000
   - Web runs on http://localhost:5173

3. Build all workspaces:

   ```bash
   npm run build
   ```

4. Start the API (after building):

   ```bash
   npm start
   ```

## Environment Variables

Each app has its own `.env.example`. Copy to `.env` and adjust as necessary.

- `apps/api/.env.example`
  - `PORT` (default: 4000)
  - `NODE_ENV` (default: development)

- `apps/web/.env.example`
  - `VITE_API_URL` (default: http://localhost:4000)

## Notes

- This is an initial foundation meant to be iterated upon.
- Linting/formatting are not configured yet; add ESLint/Prettier when ready.
- TypeScript base configuration lives in `tsconfig.base.json` and is extended by each app.
