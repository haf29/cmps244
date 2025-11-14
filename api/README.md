## econ_mgmt API

Simple FastAPI wrapper around the MySQL deliverables. Each endpoint proxies an existing SQL query so the React frontend can rely on live data. The service now loads configuration from a centralized settings module (`config.py`), so you can toggle dev/prod behavior, logging, and API prefixes via environment variables.

### Setup

```bash
cd api
python -m venv .venv
.venv\Scripts\activate      # PowerShell on Windows
pip install -r requirements.txt

# Make sure the database is seeded via mysql/mysql.py + sample_data_extended.sql
```

Environment variables (defaults match the other scripts and feed `config.py`):

| Variable        | Default        | Description                                                |
|-----------------|----------------|------------------------------------------------------------|
| `APP_ENV`       | development    | `development`, `staging`, or `production` (affects debug)  |
| `API_PREFIX`    | /api/v1        | Versioned prefix mounted on the FastAPI router             |
| `LOG_LEVEL`     | DEBUG/INFO     | Overrides logging level (defaults to DEBUG in dev)         |
| `MYSQL_HOST`    | localhost      | Database host                                              |
| `MYSQL_PORT`    | 3306           | Database port                                              |
| `MYSQL_USER`    | root           | Database user                                              |
| `MYSQL_PASSWORD`| (blank)        | Database password                                          |
| `MYSQL_DATABASE`| econ_mgmt      | Target database/schema                                     |
| `MYSQL_POOL_SIZE` | 5            | Connection pool size used by the FastAPI dependency        |
| `API_KEYS`       | (blank)       | Comma-separated list of API keys required in production     |
| `RATE_LIMIT_REQUESTS` | 60      | Max requests per window per API key/IP                      |
| `RATE_LIMIT_WINDOW_SECONDS` | 60 | Rate-limit window in seconds                                |
| `CORS_ALLOW_ORIGINS` | * / blank| Comma-separated origins for the frontend (`*` allowed only outside production) |

### Run the API (dev)

```bash
uvicorn api.main:app --reload --host 0.0.0.0 --port 8000
```

Endpoints (default prefix `/api/v1`):

- `GET /api/v1/health`
- `GET /api/v1/labor-stress`
- `GET /api/v1/sector-concentration`
- `GET /api/v1/compliance-gaps`
- `GET /api/v1/policy-targets`
- `GET /api/v1/sql-modules` (requires API key + rate limit dependency)

All non-health endpoints expect an `X-API-Key` header whenever `API_KEYS` is configured. Built-in middleware enforces CORS, rejects anonymous requests in production, and rate-limits callers per API key (or IP when auth is disabled). These paths align one-to-one with the analytics queries (`analysis.py`, `queries.sql`). Standardized error responses follow `{ "error": "...", "code": "..." }`, and a pooled MySQL dependency powers each request for easier testing and throughput.
