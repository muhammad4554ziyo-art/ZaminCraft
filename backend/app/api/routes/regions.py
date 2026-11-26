"""
ZaminCraft – Regions API Routes
GET /api/regions      → list all 13 regions with complete metadata
GET /api/regions/{id} → full region detail
"""

from __future__ import annotations

from fastapi import APIRouter, HTTPException, Path

from app.models.schemas import (
    Climate2028Schema,
    ClimateScenarioSchema,
    RegionDetail,
    RegionListResponse,
)
from app.services.regional_data import (
    Climate2028,
    ClimateScenario,
    RegionData,
    get_region,
    list_regions,
)

router = APIRouter(prefix="/regions", tags=["Regions"])


def _climate_scenario_schema(s: ClimateScenario) -> ClimateScenarioSchema:
    return ClimateScenarioSchema(
        temp_delta_c=s.temp_delta_c,
        precip_pct_change=s.precip_pct_change,
        et0_increase_pct=s.et0_increase_pct,
    )


def _climate_2028_schema(c: Climate2028) -> Climate2028Schema:
    return Climate2028Schema(
        normal=_climate_scenario_schema(c.normal),
        moderate_drought=_climate_scenario_schema(c.moderate_drought),
        severe_scarcity=_climate_scenario_schema(c.severe_scarcity),
    )


def _to_detail(r: RegionData) -> RegionDetail:
    return RegionDetail(
        region_id=r.region_id,
        name_uz=r.name_uz,
        name_ru=r.name_ru,
        name_en=r.name_en,
        center_lat=r.center_lat,
        center_lon=r.center_lon,
        area_km2=r.area_km2,
        elevation_m=r.elevation_m,
        soil_type=r.soil_type,
        baseline_moisture_pct=r.baseline_moisture_pct,
        ndvi=r.ndvi,
        ndwi=r.ndwi,
        lst_celsius=r.lst_celsius,
        grazing_status=r.grazing_status,
        weekly_trend_12w=r.weekly_trend_12w,
        et0_mm_per_day=r.et0_mm_per_day,
        annual_precip_mm=r.annual_precip_mm,
        crop_yield_multiplier=r.crop_yield_multiplier,
        climate_2028=_climate_2028_schema(r.climate_2028),
        water_saving_tips=r.water_saving_tips,
        grazing_description=r.grazing_description,
    )


@router.get("", response_model=RegionListResponse, summary="List all 13 Uzbekistan regions")
async def get_regions() -> RegionListResponse:
    """Return full regional geospatial and agronomic details for all 13 administrative units."""
    regions = list_regions()
    details = [_to_detail(r) for r in regions]
    return RegionListResponse(count=len(details), regions=details)


@router.get(
    "/{region_id}",
    response_model=RegionDetail,
    summary="Get full region details",
)
async def get_region_detail(
    region_id: str = Path(..., pattern=r"^[a-z_]+$", description="Region snake_case identifier"),
) -> RegionDetail:
    """Return complete geospatial, agronomic, and climate data for one region."""
    try:
        region = get_region(region_id)
    except KeyError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
    return _to_detail(region)
