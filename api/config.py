from __future__ import annotations

from dataclasses import dataclass
from functools import lru_cache
import os
from typing import Any


def _split_csv(value: str) -> list[str]:
    parts = [item.strip() for item in value.split(",")]
    return [item for item in parts if item]


def _to_bool(value: str | None, default: bool) -> bool:
    if value is None:
        return default
    return value.lower() in {"1", "true", "yes", "on"}


@dataclass(frozen=True)
class DatabaseSettings:
    host: str
    port: int
    user: str
    password: str
    database: str
    charset: str = "utf8mb4"
    collation: str = "utf8mb4_unicode_ci"
    pool_size: int = 5

    def connector_kwargs(self) -> dict[str, Any]:
        return {
            "host": self.host,
            "port": self.port,
            "user": self.user,
            "password": self.password,
            "database": self.database,
            "charset": self.charset,
            "collation": self.collation,
        }


@dataclass(frozen=True)
class Settings:
    env: str
    debug: bool
    log_level: str
    api_prefix: str
    cors_allow_origins: list[str]
    database: DatabaseSettings
    api_keys: list[str]
    rate_limit_requests: int
    rate_limit_window_seconds: int

    @property
    def allow_all_origins(self) -> bool:
        return self.cors_allow_origins == ["*"]

    @property
    def auth_required(self) -> bool:
        return bool(self.api_keys)

    @property
    def is_production(self) -> bool:
        return self.env == "production"


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    env = os.environ.get("APP_ENV", "development").lower()
    is_production = env == "production"
    debug = _to_bool(os.environ.get("DEBUG"), not is_production)

    cors_default = "*" if not is_production else ""
    cors_env = os.environ.get("CORS_ALLOW_ORIGINS", cors_default)
    cors_allow_origins = _split_csv(cors_env)
    if not cors_allow_origins:
        cors_allow_origins = ["*"]
    if is_production and cors_allow_origins == ["*"]:
        raise ValueError("CORS_ALLOW_ORIGINS must be set to explicit origins in production")

    db_settings = DatabaseSettings(
        host=os.environ.get("MYSQL_HOST", "localhost"),
        port=int(os.environ.get("MYSQL_PORT", "3306")),
        user=os.environ.get("MYSQL_USER", "root"),
        password=os.environ.get("MYSQL_PASSWORD", ""),
        database=os.environ.get("MYSQL_DATABASE", "econ_mgmt"),
        charset=os.environ.get("MYSQL_CHARSET", "utf8mb4"),
        collation=os.environ.get("MYSQL_COLLATION", "utf8mb4_unicode_ci"),
        pool_size=int(os.environ.get("MYSQL_POOL_SIZE", "5")),
    )

    api_prefix = os.environ.get("API_PREFIX", "/api/v1").rstrip("/") or "/api/v1"
    api_keys = _split_csv(os.environ.get("API_KEYS", ""))
    if is_production and not api_keys:
        raise ValueError("API_KEYS must be set in production to protect the API")

    rate_limit_requests = int(os.environ.get("RATE_LIMIT_REQUESTS", "60"))
    rate_limit_window_seconds = int(os.environ.get("RATE_LIMIT_WINDOW_SECONDS", "60"))

    return Settings(
        env=env,
        debug=debug,
        log_level=os.environ.get("LOG_LEVEL", "DEBUG" if debug else "INFO"),
        api_prefix=api_prefix,
        cors_allow_origins=cors_allow_origins,
        database=db_settings,
        api_keys=api_keys,
        rate_limit_requests=rate_limit_requests,
        rate_limit_window_seconds=rate_limit_window_seconds,
    )
