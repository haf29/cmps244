# Econ MGMT Frontend

React + TypeScript dashboard aligned with the existing MySQL `econ_mgmt` backend. Each panel now calls the FastAPI service in `/api/v1`, which wraps the deliverable SQL queries:

- `analysis.py` → `LABOR_STRESS_QUERY` (labor stress hotspots)
- `analysis.py` → `SECTOR_CONCENTRATION_QUERY` (sector revenue chart)
- `queries.sql` → #12 policy impact by sector, #13 registration bottlenecks
- `queries.sql` → CRUD/analytics metadata surfaced via `/api/sql-modules`

## Getting started

```bash
# terminal 1 – API
cd api
uvicorn api.main:app --reload --port 8000

# terminal 2 – frontend
cd frontend
npm install              # already run once, repeat after dependency changes
npm run dev              # http://localhost:5173 (proxies /api -> http://127.0.0.1:8000)
```

`npm run build` still performs a type-check + Vite build (the d3/Recharts chunk-size warning is harmless).

## Project layout

```
src/
├─ App.tsx          # layout + fetch logic for each backend requirement
├─ App.css          # theme, grid, and card styles
├─ index.css        # minimal reset
└─ types.ts         # shared TypeScript contracts for API responses
```

API calls default to the same-origin `/api/v1` path during development. Vite now proxies that path to `http://127.0.0.1:8000`, so the dashboard automatically talks to the FastAPI process without manual env setup. For other environments you can override:

- `VITE_API_BASE_URL` - set the browser-facing endpoint (e.g., `/api/v1` behind nginx or `https://myhost/api/v1` in production).
- `VITE_PROXY_TARGET` - dev-only knob when the FastAPI server lives somewhere other than `127.0.0.1:8000`.
- `VITE_API_KEY` - forwarded via the `X-API-Key` header when the backend requires authentication (set this in production builds if `API_KEYS` is configured).

## Extending the design

- Reuse the CSS custom properties (`--accent`, `--panel`, ...) for new widgets.
- Drop additional Recharts primitives (AreaChart, Treemap) if you expose more analytics.
- Promote the CTA buttons ("Open API docs", "View SQL playbook") to actual routes once the backend services are live.
