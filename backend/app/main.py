"""
ZaminCraft – FastAPI Application Entry Point
"""

from __future__ import annotations

import logging
from contextlib import asynccontextmanager
from typing import AsyncGenerator

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api.routes import crops, regions, satellite, simulator
from app.core.config import get_settings

settings = get_settings()

logging.basicConfig(
    level=logging.DEBUG if settings.DEBUG else logging.INFO,
    format="%(asctime)s | %(levelname)-8s | %(name)s | %(message)s",
    datefmt="%Y-%m-%dT%H:%M:%S",
)
logger = logging.getLogger("zamincraft")


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None, None]:
    logger.info("ZaminCraft API v%s starting up (debug=%s)", settings.APP_VERSION, settings.DEBUG)
    logger.info("GEE configured: %s", bool(settings.GEE_SERVICE_ACCOUNT))
    logger.info("STAC token configured: %s", bool(settings.STAC_API_TOKEN))
    yield
    logger.info("ZaminCraft API shutting down.")


app = FastAPI(
    title=settings.APP_TITLE,
    version=settings.APP_VERSION,
    description=settings.APP_DESCRIPTION,
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan,
)

allow_creds = "*" not in settings.CORS_ORIGINS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=allow_creds,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization", "Accept"],
)

app.state.session_store = simulator.SESSION_STORE

app.include_router(regions.router, prefix="/api")
app.include_router(satellite.router, prefix="/api")
app.include_router(simulator.router, prefix="/api")
app.include_router(crops.router, prefix="/api")

# Versioned /api/v1 contract alongside legacy /api routes
app.include_router(regions.router, prefix="/api/v1")
app.include_router(satellite.router, prefix="/api/v1")
app.include_router(simulator.router, prefix="/api/v1")
app.include_router(crops.router, prefix="/api/v1")


@app.get("/health", tags=["Health"], summary="Service health check")
async def health() -> JSONResponse:
    return JSONResponse(
        content={
            "status": "ok",
            "service": settings.APP_TITLE,
            "version": settings.APP_VERSION,
        }
    )


@app.get("/", include_in_schema=False)
async def root() -> JSONResponse:
    return JSONResponse(
        content={
            "message": "ZaminCraft API — visit /docs for interactive documentation.",
            "docs": "/docs",
            "health": "/health",
        }
    )
