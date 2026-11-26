"""
ZaminCraft – Curated District Dataset, Mahallas, Fermer Xojaliklari & Suitability Rules
Loads 81 key agricultural & pasture districts across all 13 Uzbekistan regions.
"""

from __future__ import annotations

import json
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

from app.services.regional_data import RegionData, get_region


@dataclass(frozen=True)
class DistrictData:
    id: str
    region_id: str
    name_uz: str
    name_ru: str
    name_en: str
    lat: float
    lng: float
    soil_type_key: str  # Clay | Loamy | Sandy | Sandy-Loam | Silty
    soil_type: Dict[str, str]
    soil_moisture_pct: float
    ndvi: float
    ndwi: float
    surface_temp_c: float
    pasture_status: str  # optimal | moderate | drought_risk
    base_et0_mm_day: float
    water_cost_per_m3_uzs: int
    crop_multipliers: Dict[str, float]
    top_crops: List[Dict[str, Any]] = field(default_factory=list)
    excluded_crops: List[Dict[str, Any]] = field(default_factory=list)
    mahallas: List[Dict[str, Any]] = field(default_factory=list)
    fermer_xojaliklari: List[Dict[str, Any]] = field(default_factory=list)


@dataclass(frozen=True)
class EffectiveLocationProfile:
    """Resolved agronomic & geospatial telemetry for either a District or a whole Region."""

    region: RegionData
    district: Optional[DistrictData]
    lat: float
    lon: float
    radius_meters: int
    soil_type_key: str
    baseline_moisture_pct: float
    ndvi: float
    ndwi: float
    lst_celsius: float
    et0_mm_per_day: float
    water_cost_per_m3_uzs: int
    pasture_status: str
    grazing_status: str
    weekly_trend_12w: List[float]

    def multiplier_for_crop(self, crop_id: str) -> float:
        if self.district is not None and crop_id in self.district.crop_multipliers:
            return float(self.district.crop_multipliers[crop_id])
        return float(self.region.crop_yield_multiplier)


_DATA_FILE = Path(__file__).resolve().parent.parent / "data" / "districts_data.json"


def _load_districts() -> Dict[str, DistrictData]:
    if not _DATA_FILE.is_file():
        raise FileNotFoundError(f"District geospatial dataset not found: {_DATA_FILE}")

    raw_items = json.loads(_DATA_FILE.read_text(encoding="utf-8"))
    districts: Dict[str, DistrictData] = {}
    for item in raw_items:
        d = DistrictData(
            id=str(item["id"]),
            region_id=str(item["region_id"]),
            name_uz=str(item["name_uz"]),
            name_ru=str(item["name_ru"]),
            name_en=str(item["name_en"]),
            lat=float(item["lat"]),
            lng=float(item["lng"]),
            soil_type_key=str(item["soil_type_key"]),
            soil_type={k: str(v) for k, v in item["soil_type"].items()},
            soil_moisture_pct=float(item["soil_moisture_pct"]),
            ndvi=float(item["ndvi"]),
            ndwi=float(item["ndwi"]),
            surface_temp_c=float(item["surface_temp_c"]),
            pasture_status=str(item["pasture_status"]),
            base_et0_mm_day=float(item["base_et0_mm_day"]),
            water_cost_per_m3_uzs=int(item["water_cost_per_m3_uzs"]),
            crop_multipliers={k: float(v) for k, v in item["crop_multipliers"].items()},
            top_crops=list(item.get("top_crops", [])),
            excluded_crops=list(item.get("excluded_crops", [])),
            mahallas=list(item.get("mahallas", [])),
            fermer_xojaliklari=list(item.get("fermer_xojaliklari", [])),
        )
        districts[d.id] = d
    return districts


DISTRICTS: Dict[str, DistrictData] = _load_districts()


def list_districts(region_id: Optional[str] = None) -> List[DistrictData]:
    """Return districts ordered consistently; filter by region_id when specified."""
    if region_id is not None:
        get_region(region_id)
        return [d for d in DISTRICTS.values() if d.region_id == region_id]
    return list(DISTRICTS.values())


def get_district(district_id: str, region_id: Optional[str] = None) -> DistrictData:
    """Return one district by ID, optionally asserting ownership under region_id."""
    district = DISTRICTS.get(district_id)
    if district is None:
        raise KeyError(f"District '{district_id}' not found.")
    if region_id is not None and district.region_id != region_id:
        raise KeyError(
            f"District '{district_id}' does not belong to region '{region_id}'."
        )
    return district


def check_crop_suitability(
    region_id: str,
    crop_id: str,
    district_id: Optional[str] = None,
) -> Tuple[bool, Optional[Dict[str, str]]]:
    """Return (is_suitable, reason_dict) checking factual regional & district exclusions."""
    region = get_region(region_id)
    if district_id is not None:
        district = get_district(district_id, region_id=region_id)
        for item in district.excluded_crops:
            if item.get("crop_id") == crop_id:
                return False, dict(item.get("reason", {}))
    for item in region.excluded_crops:
        if item.get("crop_id") == crop_id:
            return False, dict(item.get("reason", {}))
    return True, None


def _pasture_to_grazing_status(pasture_status: str) -> str:
    if pasture_status == "optimal":
        return "Tayyor"
    if pasture_status == "moderate":
        return "O'rtacha"
    return "Xavf"


def _region_to_pasture_status(grazing_status: str) -> str:
    if grazing_status == "Tayyor":
        return "optimal"
    if grazing_status == "O'rtacha":
        return "moderate"
    return "drought_risk"


def resolve_location_profile(
    region_id: str,
    district_id: Optional[str] = None,
) -> EffectiveLocationProfile:
    """Build a unified location telemetry profile for whole region (15km) or district (7.5km)."""
    region = get_region(region_id)
    if district_id is None:
        return EffectiveLocationProfile(
            region=region,
            district=None,
            lat=region.center_lat,
            lon=region.center_lon,
            radius_meters=15_000,
            soil_type_key=region.soil_type,
            baseline_moisture_pct=region.baseline_moisture_pct,
            ndvi=region.ndvi,
            ndwi=region.ndwi,
            lst_celsius=region.lst_celsius,
            et0_mm_per_day=region.et0_mm_per_day,
            water_cost_per_m3_uzs=350,
            pasture_status=_region_to_pasture_status(region.grazing_status),
            grazing_status=region.grazing_status,
            weekly_trend_12w=list(region.weekly_trend_12w),
        )

    district = get_district(district_id, region_id=region_id)
    moisture_delta = district.soil_moisture_pct - region.baseline_moisture_pct
    district_trend = [
        round(max(8.0, min(80.0, v + moisture_delta)), 1)
        for v in region.weekly_trend_12w
    ]

    return EffectiveLocationProfile(
        region=region,
        district=district,
        lat=district.lat,
        lon=district.lng,
        radius_meters=7_500,
        soil_type_key=district.soil_type_key,
        baseline_moisture_pct=district.soil_moisture_pct,
        ndvi=district.ndvi,
        ndwi=district.ndwi,
        lst_celsius=district.surface_temp_c,
        et0_mm_per_day=district.base_et0_mm_day,
        water_cost_per_m3_uzs=district.water_cost_per_m3_uzs,
        pasture_status=district.pasture_status,
        grazing_status=_pasture_to_grazing_status(district.pasture_status),
        weekly_trend_12w=district_trend,
    )
