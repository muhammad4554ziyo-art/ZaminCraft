"""
ZaminCraft – Core Configuration
Loads settings from .env file using pydantic-settings.
"""

from __future__ import annotations

from functools import lru_cache
from typing import List, Optional

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment / .env file."""

    # Google Earth Engine (optional live satellite pipeline)
    GEE_SERVICE_ACCOUNT: Optional[str] = Field(
        default=None,
        description="GEE service account email (e.g. sa@project.iam.gserviceaccount.com)",
    )
    GEE_KEY_FILE_PATH: Optional[str] = Field(
        default=None,
        description="Absolute path to GEE service account JSON key file",
    )

    # Microsoft Planetary Computer STAC API (optional token)
    STAC_API_TOKEN: Optional[str] = Field(
        default=None,
        description="Optional Planetary Computer / STAC API bearer token",
    )

    # CORS (safe development defaults; override via CORS_ORIGINS env JSON list)
    CORS_ORIGINS: List[str] = Field(
        default=[
            "http://localhost:5173",
            "http://127.0.0.1:5173",
            "http://localhost:4173",
            "http://localhost:80",
            "http://localhost",
        ],
        description="Allowed CORS origins",
    )

    # Debug flag
    DEBUG: bool = Field(default=False, description="Enable debug logging")

    # Application metadata
    APP_TITLE: str = "ZaminCraft API"
    APP_VERSION: str = "1.0.0"
    APP_DESCRIPTION: str = (
        "FAO-56 Agronomic Simulation & Geospatial Pasture Monitoring Platform for Uzbekistan"
    )

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore",
    )


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    """Return the cached Settings singleton."""
    return Settings()
