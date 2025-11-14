from __future__ import annotations

import logging
from datetime import date, datetime
from decimal import Decimal
from typing import Any, Iterable, Iterator, List

from fastapi import APIRouter, Depends, FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from mysql.connector import Error as MySQLError, pooling
from mysql.connector.connection import MySQLConnection
from pydantic import BaseModel

from .config import get_settings
from .security import enforce_rate_limit


LABOR_STRESS_QUERY = """
WITH national_avg AS (
    SELECT AVG(UnemploymentRate) AS AvgUnemployment
    FROM ECONOMICINDICATOR
    WHERE UnemploymentRate IS NOT NULL
)
SELECT
    ci.CountryName AS country,
    ci.CityName AS city,
    AVG(ei.AvgWage) AS avg_wage_usd,
    AVG(ei.UnemploymentRate) AS avg_unemployment_rate,
    AVG(ei.UnemploymentRate) - na.AvgUnemployment AS stress_delta
FROM ECONOMICINDICATOR AS ei
JOIN CITY AS ci
    ON ci.CountryName = ei.CountryName
   AND ci.CityName = ei.CityName
JOIN ECONOMICPERIOD AS ep
    ON ep.Id = ei.EconomicPeriodId
CROSS JOIN national_avg AS na
WHERE ei.AvgWage IS NOT NULL
  AND ei.UnemploymentRate IS NOT NULL
GROUP BY ci.CountryName, ci.CityName, na.AvgUnemployment
HAVING AVG(ei.UnemploymentRate) > na.AvgUnemployment
ORDER BY stress_delta DESC
LIMIT 100;
"""

SECTOR_CONCENTRATION_QUERY = """
SELECT
    s.Name AS sector,
    SUM(r.RevenueUSD) AS revenue_usd
FROM SECTOR AS s
JOIN BUSINESS AS b
    ON b.SectorName = s.Name
JOIN REVENUE AS r
    ON r.BusinessId = b.Id
GROUP BY s.Name
HAVING SUM(r.RevenueUSD) IS NOT NULL;
"""

REGISTRATION_BOTTLENECK_QUERY = """
SELECT
    reg.RegistrationType AS registration_type,
    COALESCE(reg.Status, 'Unknown') AS registration_status,
    COUNT(reg.Id) AS registration_count,
    SUM(CASE WHEN reg.Status = 'Pending' THEN 1 ELSE 0 END) AS pending_count,
    SUM(CASE WHEN reg.Status = 'Approved' THEN 1 ELSE 0 END) AS approved_count,
    COUNT(DISTINCT b.Id) AS businesses_linked
FROM REGISTRATION AS reg
LEFT JOIN BUSINESS AS b
    ON b.RegistrationId = reg.Id
GROUP BY reg.RegistrationType, COALESCE(reg.Status, 'Unknown')
HAVING pending_count > approved_count
ORDER BY pending_count DESC, reg.RegistrationType;
"""

POLICY_SECTOR_TARGET_QUERY = """
WITH sector_revenue AS (
    SELECT
        b.SectorName,
        SUM(r.RevenueUSD) AS sector_revenue_usd
    FROM BUSINESS AS b
    JOIN REVENUE AS r
        ON r.BusinessId = b.Id
    GROUP BY b.SectorName
)
SELECT
    pi.PolicyTitle AS policy_title,
    si.SectorName AS sector_name,
    COUNT(DISTINCT pi.Id) AS impact_count,
    SUM(pi.TargetValue) AS target_value_sum,
    sr.sector_revenue_usd,
    SUM(pi.TargetValue) / NULLIF(sr.sector_revenue_usd, 0) AS target_value_per_revenue
FROM POLICYIMPACT AS pi
JOIN SECTORIMPACT AS si
    ON si.PolicyImpactId = pi.Id
LEFT JOIN sector_revenue AS sr
    ON sr.SectorName = si.SectorName
GROUP BY pi.PolicyTitle, si.SectorName, sr.sector_revenue_usd
HAVING SUM(pi.TargetValue) IS NOT NULL
ORDER BY target_value_per_revenue DESC;
"""

SQL_MODULES = [
    {
        "title": "Business CRUD",
        "tables": ["BUSINESS", "REGISTRATION", "REVENUE"],
        "focus": "Seed Baltic Logistics, relink registrations, inspect revenue leaders.",
        "actions": [
            "Insert consulting business tied to Mumbai permit",
            "Update to 2029 export license",
            "Delete sandbox entity post-test",
            "Select top businesses via vw_business_period_revenue",
        ],
    },
    {
        "title": "Employee lifecycle",
        "tables": ["EMPLOYEE", "BUSINESS", "ESTABLISHMENT"],
        "focus": "Contractor onboarding, raises, and cleanup.",
        "actions": [
            "Insert Dev Arora temporary teacher",
            "Apply 5% retention raise",
            "Delete contract after validation",
            "Select top earners with business names",
        ],
    },
    {
        "title": "Policy management",
        "tables": ["POLICY", "POLICYVOTE", "CITIZEN"],
        "focus": "Capture civic feedback and status updates.",
        "actions": [
            "Insert Water Security Strategy",
            "Advance statuses per roadmap",
            "Delete sandbox policy variants",
            "Select approval/oppose counts by age band",
        ],
    },
    {
        "title": "Analytics block",
        "tables": ["ECONOMICPERIOD", "REVENUE", "SECTOR", "POLICYIMPACT"],
        "focus": "Holiday effect, sector concentration, registration pipeline, labor vs GDP.",
        "actions": [
            "Correlate holiday counts with revenue",
            "Compare policy target values vs sector revenue",
            "Highlight registration bottlenecks",
            "Benchmark sector labor share vs GDP contribution",
        ],
    },
]


class ErrorResponse(BaseModel):
    error: str
    code: str


class HealthResponse(BaseModel):
    status: str


class LaborStressRow(BaseModel):
    country: str
    city: str
    avg_wage_usd: float
    avg_unemployment_rate: float
    stress_delta: float


class SectorRevenue(BaseModel):
    sector: str
    revenue_usd: float


class ComplianceGap(BaseModel):
    registration_type: str
    registration_status: str
    pending_count: int
    approved_count: int
    registration_count: int
    businesses_linked: int


class PolicyTarget(BaseModel):
    policy_title: str
    sector_name: str
    impact_count: int
    target_value_sum: float
    sector_revenue_usd: float | None
    target_value_per_revenue: float | None


class SqlModule(BaseModel):
    title: str
    tables: List[str]
    focus: str
    actions: List[str]


def normalize_value(value: Any) -> Any:
    if isinstance(value, Decimal):
        return float(value)
    if isinstance(value, (datetime, date)):
        return value.isoformat()
    return value


def normalize_rows(rows: Iterable[dict[str, Any]]) -> list[dict[str, Any]]:
    normalized: list[dict[str, Any]] = []
    for row in rows:
        normalized.append({key: normalize_value(val) for key, val in row.items()})
    return normalized


settings = get_settings()
logging.basicConfig(level=settings.log_level)
logger = logging.getLogger("econ_mgmt.api")

app = FastAPI(title="econ_mgmt API", debug=settings.debug)
public_router = APIRouter(prefix=settings.api_prefix)
secure_router = APIRouter(
    prefix=settings.api_prefix,
    dependencies=[Depends(enforce_rate_limit)],
)

allow_credentials = not settings.allow_all_origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_allow_origins,
    allow_credentials=allow_credentials,
    allow_methods=["*"],
    allow_headers=["*"],
)

_db_pool: pooling.MySQLConnectionPool | None = None


def _get_pool() -> pooling.MySQLConnectionPool:
    global _db_pool
    if _db_pool is None:
        _db_pool = pooling.MySQLConnectionPool(
            pool_name="econ_mgmt_pool",
            pool_size=settings.database.pool_size,
            **settings.database.connector_kwargs(),
        )
    return _db_pool


def get_db_connection() -> Iterator[MySQLConnection]:
    try:
        connection = _get_pool().get_connection()
    except MySQLError as exc:
        logger.exception("Failed to obtain MySQL connection")
        raise HTTPException(status_code=503, detail="Database connection unavailable") from exc
    try:
        yield connection
    finally:
        connection.close()


def fetch_query(sql: str, conn: MySQLConnection) -> list[dict[str, Any]]:
    cursor = conn.cursor(dictionary=True)
    try:
        cursor.execute(sql)
        rows = cursor.fetchall()
    finally:
        cursor.close()
    return normalize_rows(rows)


@public_router.get("/health", response_model=HealthResponse)
def healthcheck() -> HealthResponse:
    return HealthResponse(status="ok")


@secure_router.get("/labor-stress", response_model=list[LaborStressRow])
def labor_stress(conn: MySQLConnection = Depends(get_db_connection)) -> list[dict[str, Any]]:
    return fetch_query(LABOR_STRESS_QUERY, conn)


@secure_router.get("/sector-concentration", response_model=list[SectorRevenue])
def sector_concentration(conn: MySQLConnection = Depends(get_db_connection)) -> list[dict[str, Any]]:
    return fetch_query(SECTOR_CONCENTRATION_QUERY, conn)


@secure_router.get("/compliance-gaps", response_model=list[ComplianceGap])
def registration_bottlenecks(conn: MySQLConnection = Depends(get_db_connection)) -> list[dict[str, Any]]:
    return fetch_query(REGISTRATION_BOTTLENECK_QUERY, conn)


@secure_router.get("/policy-targets", response_model=list[PolicyTarget])
def policy_targets(conn: MySQLConnection = Depends(get_db_connection)) -> list[dict[str, Any]]:
    return fetch_query(POLICY_SECTOR_TARGET_QUERY, conn)


@secure_router.get("/sql-modules", response_model=list[SqlModule])
def sql_modules() -> list[SqlModule]:
    return SQL_MODULES


@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException) -> JSONResponse:
    detail = exc.detail if isinstance(exc.detail, str) else "Request failed"
    payload = ErrorResponse(error=detail, code="http_error")
    return JSONResponse(status_code=exc.status_code, content=payload.model_dump())


@app.exception_handler(MySQLError)
async def mysql_exception_handler(request: Request, exc: MySQLError) -> JSONResponse:
    logger.exception("Database error during request")
    payload = ErrorResponse(error="Database error", code="database_error")
    return JSONResponse(status_code=500, content=payload.model_dump())


@app.exception_handler(Exception)
async def unhandled_exception_handler(request: Request, exc: Exception) -> JSONResponse:
    logger.exception("Unhandled error")
    payload = ErrorResponse(error="Internal server error", code="internal_error")
    return JSONResponse(status_code=500, content=payload.model_dump())
app.include_router(public_router)
app.include_router(secure_router)
