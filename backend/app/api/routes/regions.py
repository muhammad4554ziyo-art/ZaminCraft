"""
ZaminCraft – Regions, Districts, Mahallas & Fermer Xojaliklari API Routes
GET /api/v1/regions?lang={uz|ru|en}
GET /api/v1/regions/{region_id}?lang={uz|ru|en}
GET /api/v1/regions/{region_id}/districts?lang={uz|ru|en}
GET /api/v1/regions/{region_id}/districts/{district_id}?lang={uz|ru|en}
"""

from __future__ import annotations

from fastapi import APIRouter, HTTPException, Path, Query

from app.models.schemas import (
    Climate2028Schema,
    ClimateScenarioSchema,
    CropExclusionSchema,
    DistrictDetail,
    DistrictListResponse,
    FermerXojalikSchema,
    MahallaSchema,
    RegionDetail,
    RegionListResponse,
    RegionalCropShareSchema,
)
from app.services.district_data import DistrictData, get_district, list_districts
from app.services.regional_data import (
    Climate2028,
    ClimateScenario,
    RegionData,
    get_region,
    list_regions,
)

router = APIRouter(prefix="/regions", tags=["Regions & Districts"])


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


def _to_detail(r: RegionData, lang: str = "uz") -> RegionDetail:
    localized = getattr(r, f"name_{lang}", r.name_uz)
    return RegionDetail(
        region_id=r.region_id,
        name_uz=r.name_uz,
        name_ru=r.name_ru,
        name_en=r.name_en,
        localized_name=localized,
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
        top_crops=[RegionalCropShareSchema(**tc) for tc in r.top_crops],
        excluded_crops=[CropExclusionSchema(**ec) for ec in r.excluded_crops],
    )


def _district_to_detail(d: DistrictData, lang: str = "uz") -> DistrictDetail:
    localized = getattr(d, f"name_{lang}", d.name_uz)
    return DistrictDetail(
        id=d.id,
        region_id=d.region_id,
        name_uz=d.name_uz,
        name_ru=d.name_ru,
        name_en=d.name_en,
        localized_name=localized,
        lat=d.lat,
        lng=d.lng,
        soil_type_key=d.soil_type_key,
        soil_type=d.soil_type,
        soil_moisture_pct=d.soil_moisture_pct,
        ndvi=d.ndvi,
        ndwi=d.ndwi,
        surface_temp_c=d.surface_temp_c,
        pasture_status=d.pasture_status,
        base_et0_mm_day=d.base_et0_mm_day,
        water_cost_per_m3_uzs=d.water_cost_per_m3_uzs,
        crop_multipliers=d.crop_multipliers,
        top_crops=[RegionalCropShareSchema(**tc) for tc in d.top_crops],
        excluded_crops=[CropExclusionSchema(**ec) for ec in d.excluded_crops],
        mahallas=[MahallaSchema(**m) for m in d.mahallas],
        fermer_xojaliklari=[FermerXojalikSchema(**f) for f in d.fermer_xojaliklari],
    )


@router.get("", response_model=RegionListResponse, summary="List all 13 Uzbekistan regions")
async def get_regions(
    lang: str = Query("uz", pattern=r"^(uz|ru|en)$", description="Preferred language code"),
) -> RegionListResponse:
    """Return full regional geospatial and agronomic details for all 13 administrative units."""
    regions = list_regions()
    details = [_to_detail(r, lang=lang) for r in regions]
    return RegionListResponse(count=len(details), regions=details)


@router.get(
    "/{region_id}",
    response_model=RegionDetail,
    summary="Get full region details with crop statistics and suitability rules",
)
async def get_region_detail(
    region_id: str = Path(..., pattern=r"^[a-z_]+$", description="Region snake_case identifier"),
    lang: str = Query("uz", pattern=r"^(uz|ru|en)$", description="Preferred language code"),
) -> RegionDetail:
    """Return complete geospatial, agronomic, crop stats, and climate data for one region."""
    try:
        region = get_region(region_id)
    except KeyError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
    return _to_detail(region, lang=lang)


@router.get(
    "/{region_id}/districts",
    response_model=DistrictListResponse,
    summary="List agricultural & pasture districts inside a region",
)
async def get_region_districts(
    region_id: str = Path(..., pattern=r"^[a-z_]+$", description="Region snake_case identifier"),
    lang: str = Query("uz", pattern=r"^(uz|ru|en)$", description="Preferred localization language"),
) -> DistrictListResponse:
    """Return 5–8 curated agricultural and pasture districts belonging to the given region."""
    try:
        districts = list_districts(region_id)
    except KeyError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
    return DistrictListResponse(
        region_id=region_id,
        count=len(districts),
        districts=[_district_to_detail(d, lang=lang) for d in districts],
    )


@router.get(
    "/{region_id}/districts/{district_id}",
    response_model=DistrictDetail,
    summary="Get district telemetry, mahallas, fermer xojaliklari & crop rules",
)
async def get_region_district_detail(
    region_id: str = Path(..., pattern=r"^[a-z_]+$", description="Region snake_case identifier"),
    district_id: str = Path(..., pattern=r"^[a-z0-9_]+$", description="District snake_case identifier"),
    lang: str = Query("uz", pattern=r"^(uz|ru|en)$", description="Preferred localization language"),
) -> DistrictDetail:
    """Return telemetry, mahallas, fermer xojaliklari, soil type, water cost, and crop suitability."""
    try:
        get_region(region_id)
        district = get_district(district_id, region_id=region_id)
    except KeyError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
    return _district_to_detail(district, lang=lang)
