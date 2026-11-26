"""
ZaminCraft – Satellite & Pasture API Routes
GET /api/v1/satellite/{region_id}?layer=moisture|ndvi|ndwi|lst&district_id=...
GET /api/v1/pastures/{region_id}?district_id=...
"""

from __future__ import annotations

from typing import Optional

from fastapi import APIRouter, HTTPException, Path, Query

from app.core.config import get_settings
from app.models.schemas import ColorStopSchema, PastureAdvisoryResponse, SatelliteLayerResponse
from app.services.district_data import resolve_location_profile
from app.services.regional_data import get_region
from app.services.satellite_service import VALID_LAYERS, SatelliteService

router = APIRouter(tags=["Satellite & Pastures"])


@router.get(
    "/satellite/{region_id}",
    response_model=SatelliteLayerResponse,
    summary="Fetch satellite-derived layer for a region or district",
)
async def get_satellite_layer(
    region_id: str = Path(..., pattern=r"^[a-z_]+$", description="Region snake_case identifier"),
    layer: str = Query("moisture", description="Layer: moisture | ndvi | ndwi | lst"),
    district_id: Optional[str] = Query(
        None,
        pattern=r"^[a-z0-9_]+$",
        description="Optional district identifier (uses 7500m AOI when set, else 15000m region AOI)",
    ),
) -> SatelliteLayerResponse:
    """Three-tier EO telemetry fetch: GEE → Planetary Computer → Offline fallback (30-min TTL cached)."""
    if layer not in VALID_LAYERS:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid layer '{layer}'. Valid options: {list(VALID_LAYERS)}",
        )
    try:
        resolve_location_profile(region_id, district_id=district_id)
    except KeyError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc

    settings = get_settings()
    result = await SatelliteService.fetch_live_sentinel_metrics(
        region_id=region_id,
        layer=layer,
        district_id=district_id,
        radius_meters=7500 if district_id else 15000,
        stac_token=settings.STAC_API_TOKEN or None,
    )
    return SatelliteLayerResponse(
        region_id=result.region_id,
        district_id=result.district_id,
        aoi_radius_m=result.aoi_radius_m,
        layer=result.layer,
        value=result.value,
        unit=result.unit,
        timestamp=result.timestamp,
        source=result.source,
        weekly_trend=result.weekly_trend,
        color_stops=[ColorStopSchema(**cs) for cs in result.color_stops],
        description=result.description,
    )


@router.get(
    "/pastures/{region_id}",
    response_model=PastureAdvisoryResponse,
    summary="Get pasture and grazing advisory for a region or district",
)
async def get_pasture_advisory(
    region_id: str = Path(..., pattern=r"^[a-z_]+$", description="Region snake_case identifier"),
    district_id: Optional[str] = Query(None, pattern=r"^[a-z0-9_]+$"),
) -> PastureAdvisoryResponse:
    """Returns pasture health indicators, grazing status, and multilingual advisory."""
    try:
        profile = resolve_location_profile(region_id, district_id=district_id)
    except KeyError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc

    region = get_region(region_id)
    dist = profile.district
    return PastureAdvisoryResponse(
        region_id=region.region_id,
        name_uz=dist.name_uz if dist else region.name_uz,
        name_ru=dist.name_ru if dist else region.name_ru,
        name_en=dist.name_en if dist else region.name_en,
        grazing_status=profile.grazing_status,
        ndvi=profile.ndvi,
        ndwi=profile.ndwi,
        lst_celsius=profile.lst_celsius,
        baseline_moisture_pct=profile.baseline_moisture_pct,
        weekly_trend_12w=profile.weekly_trend_12w,
        grazing_description=region.grazing_description,
        water_saving_tips=region.water_saving_tips,
        et0_mm_per_day=profile.et0_mm_per_day,
        annual_precip_mm=region.annual_precip_mm,
    )
