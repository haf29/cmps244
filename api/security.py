from __future__ import annotations

import time
from collections import deque
from typing import Deque, Dict

from fastapi import Depends, HTTPException, Request, Security, status
from fastapi.security import APIKeyHeader

from .config import get_settings

api_key_header = APIKeyHeader(name="X-API-Key", auto_error=False)
_rate_buckets: Dict[str, Deque[float]] = {}


def require_api_key(api_key: str | None = Security(api_key_header)) -> str | None:
    settings = get_settings()
    if not settings.auth_required:
        return None
    if not api_key or api_key not in settings.api_keys:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing API key",
        )
    return api_key


def enforce_rate_limit(
    request: Request,
    api_key: str | None = Depends(require_api_key),
) -> None:
    settings = get_settings()
    identifier = api_key or (request.client.host if request.client else "anonymous")

    bucket = _rate_buckets.setdefault(identifier, deque())
    now = time.time()
    window = settings.rate_limit_window_seconds

    while bucket and now - bucket[0] > window:
        bucket.popleft()

    if len(bucket) >= settings.rate_limit_requests:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Rate limit exceeded. Try again later.",
        )

    bucket.append(now)
