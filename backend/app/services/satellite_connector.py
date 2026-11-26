"""
ZaminCraft – Satellite Connector Facade (Delegates to SatelliteService)
Preserves existing import paths cleanly while adding district + 30-min TTL cache support.
"""

from __future__ import annotations

from typing import Optional

from app.services.satellite_service import (
    VALID_LAYERS,
    SatelliteLayerResult,
    SatelliteService,
)

__all__ = ["VALID_LAYERS", "SatelliteLayerResult", "SatelliteService", "get_satellite_data"]


async def get_satellite_data(
    region_id: str,
    layer: str,
    stac_token: Optional[str] = None,
    district_id: Optional[str] = None,
) -> SatelliteLayerResult:
    """Three-tier fallback satellite telemetry fetch with 30-minute TTL caching."""
    radius = 7500 if district_id else 15000
    return await SatelliteService.fetch_live_sentinel_metrics(
        region_id=region_id,
        layer=layer,
        district_id=district_id,
        radius_meters=radius,
        stac_token=stac_token,
    )
