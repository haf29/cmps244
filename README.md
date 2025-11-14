# Econ Management SQL Lab

Full-stack playground for the `econ_mgmt` SQL curriculum. The repo bundles:

1. **API (`api/`)** – FastAPI service that wraps the deliverable SQL queries, exposes `/api/v1/*`, normalizes responses, enforces API-key authentication + CORS, and connects to MySQL through a pooled dependency.
2. **Frontend (`frontend/`)** – React + TypeScript dashboard with a sidebar layout, CRUD workflows for every table, analytics join/aggregation pages (with charts + filters), and an in-app SQL cheatsheet.
3. **Database utilities (`mysql/`)** – Schema, seed data, and the original visualization script (`analysis.py`) for generating figures directly from the database.

## Prerequisites

- Node.js 20+
- Python 3.11+
- MySQL 8 with the `econ_mgmt` schema loaded (use `mysql/schema.sql` + sample data files)

## Running locally

### Backend

```powershell
cd api
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt

set MYSQL_HOST=localhost
set MYSQL_USER=root
set MYSQL_PASSWORD=...
set MYSQL_DATABASE=econ_mgmt
set CORS_ALLOW_ORIGINS=http://localhost:5173
set API_KEYS=dev-key

uvicorn api.main:app --reload --port 8000
```

Key env vars (see `api/config.py`): `APP_ENV`, `API_PREFIX`, `API_KEYS`, `RATE_LIMIT_*`, and all `MYSQL_*` settings. The service exposes health + analytics endpoints at `/api/v1/...`.

### Frontend

```powershell
cd frontend
npm install
$env:VITE_API_BASE_URL = "http://localhost:8000/api/v1"
$env:VITE_API_KEY = "dev-key"
npm run dev   # http://localhost:5173
```

- The UI falls back to rich mock data, so it also works without the backend running.
- `npm run build` bundles the static site; the output lives in `frontend/dist/`.

## Features

- **CRUD hub** – Every table (Businesses, Employees, Establishments, …) has Browse/Insert/Bulk tabs, filters, row actions, and a “Show SQL” excerpt. Local state lets you demo inserts/updates without a live DB.
- **Analytics suite** – Dedicated read-only routes for revenue timelines, registration bottlenecks, policy voting breakdowns, labor stress, etc., each with filters, charts (Recharts), and SQL snippets.
- **SQL reference** – Static page documenting CRUD, join, grouping, and sorting patterns used across the project.
- **Security-ready API** – Config-driven FastAPI app with connection pooling, API key auth, rate limiting, and JSON error envelopes so it’s production friendly once deployed.

## Repository structure

```
api/        FastAPI backend
frontend/   React + Vite frontend
mysql/      Schema, seeds, visualizations
README.md   This file
```

## Next steps

- Replace mock datasets in the frontend with actual API requests (the UI is already wired for `VITE_API_BASE_URL`/`VITE_API_KEY`).
- Add proper DB migrations (Alembic/Flyway) and document backup/indexing strategy.
- Introduce theme toggles or a global command palette for extra polish if you demo the UI frequently.
