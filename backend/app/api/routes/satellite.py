"""
ZaminCraft – Satellite & Pasture API Routes
GET /api/satellite/{region_id}?layer=moisture|ndvi|ndwi|lst
GET /api/pastures/{region_id}
"""

from __future__ import annotations

from fastapi import APIRouter, HTTPException, Path, Query

from app.core.config import get_settings
from app.models.schemas import ColorStopSchema, PastureAdvisoryResponse, SatelliteLayerResponse
from app.services.regional_data import get_region
from app.services.satellite_connector import VALID_LAYERS, get_satellite_data

router = APIRouter(tags=["Satellite & Pastures"])


@router.get(
    "/satellite/{region_id}",
    response_model=SatelliteLayerResponse,
    summary="Fetch satellite-derived layer for a region",
)
async def get_satellite_layer(
    region_id: str = Path(..., pattern=r"^[a-z_]+$", description="Region snake_case identifier"),
    layer: str = Query("moisture", description="Layer: moisture | ndvi | ndwi | lst"),
) -> SatelliteLayerResponse:
    """Three-tier data fetch: GEE → Planetary Computer → Offline fallback."""
    if layer not in VALID_LAYERS:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid layer '{layer}'. Valid options: {list(VALID_LAYERS)}",
        )
    try:
        get_region(region_id)
    except KeyError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc

    settings = get_settings()
    result = await get_satellite_data(
        region_id=region_id,
        layer=layer,
        stac_token=settings.STAC_API_TOKEN or None,
    )
    return SatelliteLayerResponse(
        region_id=result.region_id,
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
    summary="Get pasture and grazing advisory for a region",
)
async def get_pasture_advisory(
    region_id: str = Path(..., pattern=r"^[a-z_]+$", description="Region snake_case identifier"),
) -> PastureAdvisoryResponse:
    """Returns pasture health indicators, grazing status, and multilingual advisory."""
    try:
        region = get_region(region_id)
    except KeyError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc

    return PastureAdvisoryResponse(
        region_id=region.region_id,
        name_uz=region.name_uz,
        name_ru=region.name_ru,
        name_en=region.name_en,
        grazing_status=region.grazing_status,
        ndvi=region.ndvi,
        ndwi=region.ndwi,
        lst_celsius=region.lst_celsius,
        baseline_moisture_pct=region.baseline_moisture_pct,
        weekly_trend_12w=region.weekly_trend_12w,
        grazing_description=region.grazing_description,
        water_saving_tips=region.water_saving_tips,
        et0_mm_per_day=region.et0_mm_per_day,
        annual_precip_mm=region.annual_precip_mm,
    )
